# Domain 2 — Applications and Integration (20%)

This is the largest domain. It tests Messages API mechanics, what different surfaces do with your instructions, configuration across environments, and resilient integration code. Facts were checked against official documentation on 2026-12-24.

| Exam skill | What you must be able to do |
| --- | --- |
| D2.1 Messages API mechanics | Build correct requests; handle tools, streaming, vision, thinking, caching, structured output, stop reasons, and batch |
| D2.2 Boundaries and surfaces | Predict how instructions behave on each surface and what crosses the application boundary |
| D2.3 Configuration and SDLC | Choose the right configuration for an environment and predict the effect of a change |
| D2.4 Integration resilience | Find the defect in failing integration code and apply error semantics correctly |

## D2.1 The request and response

A request goes to `POST /v1/messages` with an API key, the header `anthropic-version: 2026-10-21`, and three required fields: `model`, `max_tokens`, and `messages`. Current SDK major versions send the key as `Authorization: Bearer`; direct HTTP can also use the legacy `x-api-key` header. Send only one.

```json
{
  "model": "claude-sonnet-5-6",
  "max_tokens": 1024,
  "system": "You answer questions about the refund policy.",
  "messages": [
    {"role": "user", "content": "Can I return an opened item?"}
  ]
}
```

- Standard Messages API calls are **stateless by default**: your application stores the full history and resends it on each turn. The beta Message Threads feature sends the full conversation, `system`, and `tools` on create, then only new messages and the previous response ID (`thread.previous_message_id`) on continue. Threads are best-effort: plan for 5 minutes, at most 1 hour; keep an application-owned copy and replay path, and replay the full history in a new thread if the API returns `thread_not_found`. See the [Message Threads documentation](https://platform.claude.com/docs/en/build-with-claude/message-threads).
- `system` is a top-level field. Content is a string or a list of blocks: `text`, `image`, `document`, `search_result`, `tool_use`, `tool_result`, `thinking`, and `redacted_thinking`.
- **Prefill is not supported** on Claude 4.6 and later: a request whose last message is a partial assistant turn returns 400. Use structured outputs or instructions instead.
- A response includes `content`, `stop_reason`, `stop_sequence`, and `usage`; `stop_details` can be `null`.

### What changed in API version 2026-10-21

| Change | Result |
| --- | --- |
| `temperature`, `top_p`, or `top_k` sent | 400 error, even at the default value |
| `document` block placed directly in an assistant message | 400 error |
| `citations` on a `text` block in a user message | 400 error |
| SDK authentication | Current SDK major versions send the key as `Authorization: Bearer`; direct HTTP also accepts legacy `x-api-key`. Update proxies that read `X-Api-Key`, and do not send both headers. |

## D2.1 Stop reasons

A stop reason is part of a **successful** response. An error is a 4xx or 5xx status. Always read `stop_reason` before using the content.

| `stop_reason` | Meaning | What your code does |
| --- | --- | --- |
| `end_turn` | Finished naturally | Use the answer |
| `max_tokens` | Hit your output limit | Treat as incomplete; raise the limit or continue |
| `stop_sequence` | Emitted one of your stop strings | Read `stop_sequence` |
| `tool_use` | Wants a client tool run | Run it and return `tool_result` |
| `pause_turn` | A server-tool loop hit its iteration limit | Send the assistant content back to continue |
| `refusal` | Declined | Read `stop_details`; do not treat it as a transient error |
| `model_context_window_exceeded` | Output filled the context window | Treat as truncated; trim or compact history |
| `schema_enforcement_failed` | Output did not match a strict schema | Discard it and do not run its tool calls |
| `server_timeout` (Resumable Messages beta) | The server-side timeout ended the request | Treat as incomplete; resume only when `stop_details.resumption` says it is available |

If the **input alone** exceeds the context window, the request fails with a 400 "prompt is too long". If input fits but generation reaches the window, the response stops with `model_context_window_exceeded`.

```mermaid
flowchart TD
    Q[Send validated Messages API request] --> H{HTTP response?}
    H -->|4xx or 5xx| E[Classify API error and recover by cause]
    H -->|Successful response| S[Inspect stop_reason and completion]
    S -->|end_turn| V[Validate final output]
    S -->|tool_use| A[Authorize, execute, and return matching tool_result]
    A --> Q
    S -->|max_tokens or context exceeded| I[Mark incomplete; trim, continue, or retry safely]
    S -->|refusal| F[Handle refusal explicitly]
    S -->|Other documented reason| D[Apply reason-specific handling]
    V -->|Valid| O[Present or use permitted result]
    V -->|Invalid| I
```

## D2.1 Tool use, thinking, and structured output

- **Tools:** send definitions in `tools`; run requested calls; return every result in the next user message. See [Module 2](module-02-production-prompting-agents-tool-use.md) for tool-use and schema design.
- **Thinking:** `{"type": "adaptive"}` lets the model decide how much to think. Return thinking blocks unchanged during a tool loop. See [Module 2](module-02-production-prompting-agents-tool-use.md) for extended thinking.
- **Caching:** add `cache_control` to reuse a stable prefix; measure cache reads and writes before claiming savings.
- **Structured output:** set `output_config.format` to a JSON schema and still validate the result in application code.

## D2.1 and D2.4 Streaming

With `"stream": true` the response arrives as server-sent events in this order:

1. `message_start` with an empty message.
2. For each content block: `content_block_start`, many `content_block_delta`, then `content_block_stop`.
3. One or more `message_delta` events carrying `stop_reason` and **cumulative** usage.
4. `message_stop`, the only terminal event.

| Delta type | Contains |
| --- | --- |
| `text_delta` | Text to append |
| `input_json_delta` | A **partial** JSON string for tool input; parse only after the block stops |
| `thinking_delta` | Thinking text or summary (empty when `display` is `omitted`) |
| `signature_delta` | The thinking block's signature, just before the block stops |

Rules the exam likes:

- `content_block_stop` closes one block, **not** the message. A handler that finishes there cuts off multi-block answers.
- Check the stop reason from `message_delta`; a `max_tokens` stop must not be shown as a complete answer.
- `ping` events can appear anywhere, and new event types may be added, so ignore unknown events.
- An `error` event (for example `overloaded_error`) can arrive **after** HTTP 200. The SDK does not retry errors inside a stream.
- Run tool calls only when the stream reached `message_stop` with `stop_reason` `tool_use`.

```python
with client.messages.stream(model="claude-sonnet-5-6", max_tokens=4000,
                            messages=messages) as stream:
    for text in stream.text_stream:
        render(text)
    final = stream.get_final_message()

if final.stop_reason != "end_turn":
    mark_incomplete(final.stop_reason)
```

**Recovering an interrupted stream** on Claude 4.6 and later: send a new user message that includes the partial text and asks the model to continue. Partial tool-use and thinking blocks cannot be recovered. If the request used structured outputs or strict tools, discard the partial output and send the request again.

## D2.1 Real-time or batch

| Choose real-time (streaming or not) when | Choose Message Batches when |
| --- | --- |
| A person or system is waiting | Results can arrive later |
| Each step depends on the previous answer | Requests are independent |
| You need fast mode or server-side fallback | Volume is high and cost matters |

Batch facts:

- Up to **100,000 requests or 256 MB**. Most finish within an hour; requests not processed within **24 hours** expire.
- Results stay available for **29 days** after creation, in `.jsonl`, **in any order**. Match them with your unique `custom_id`.
- Result types are `succeeded`, `errored`, `canceled`, and `expired`. You are not billed for the last three.
- **50% discount** on input and output; it stacks with prompt caching (cache hits are best effort, so consider the 1-hour duration).
- Not supported in a batch: `stream: true`, fast mode `speed`, `fallbacks`, `max_tokens: 0`, and async tools.

```json
{"requests": [
  {"custom_id": "invoice-0001",
   "params": {"model": "claude-haiku-5-5", "max_tokens": 300,
              "messages": [{"role": "user", "content": "Classify: ..."}]}}
]}
```

## D2.1 and D2.4 Vision, PDFs, and the Files API

**Images:** JPEG, PNG, GIF, or WebP (only the first frame of an animation). Maximum 8000 x 8000 px and 10 MB per image (base64-encoded) on the Claude API (5 MB on Amazon Bedrock). Up to 600 images per request, or 100 on 200k-context models; more than 20 images applies a stricter size limit to each. Cost is about `ceil(width/28) * ceil(height/28)` visual tokens, after downscaling to the model's maximum.

**PDFs:** each page is processed as extracted text **and** an image. Limits are 128 MB per request and 600 pages (100 when the context window is under 1M). No password-protected files. Put documents before the question.

**Files API:** upload once, then reference `file_id` instead of resending bytes. It is generally available and needs no beta header.

| File | Block to use |
| --- | --- |
| PDF or plain text | `document` |
| JPEG, PNG, GIF, WebP | `image` |
| Datasets for code execution | `container_upload` |
| `.docx`, `.xlsx` | Not supported as a document; convert to text first |

- Limits: 500 MB per file and 1 TB per organization. Files cannot be edited; upload a new one.
- Files persist until deleted, or until `expires_in_seconds` (1 hour to 90 days, set at upload).
- You can download only files created by skills or code execution, not your own uploads.
- **Security:** files are visible to every key in the workspace. Never accept a `file_id` from an end user; map your users to file IDs on the server.

| Failure | Typical response |
| --- | --- |
| Wrong block type for the file (image in a `document` block) | 400 |
| File ID missing, deleted, or in another workspace | 404 |
| File expired | The Messages request fails before inference |
| File too large for the upload limit | 413 |

## D2.2 Application boundary and surface behaviour

Instructions apply only where they are loaded.

| Surface | Instructions it uses |
| --- | --- |
| Messages API | Only what you send in `system` and `messages`. No project files |
| Claude Code | `CLAUDE.md`, rules, skills, settings, and permissions from the machine or clone |
| Agent SDK | A minimal system prompt by default; loads filesystem settings unless `setting_sources` excludes them |
| Managed Agents | The agent definition and session events; nothing from your laptop |
| claude.ai and desktop chat | Product-level instructions and features that your API calls do not inherit |

So a rule in `CLAUDE.md` has **no effect** on a direct API call, and behaviour seen in a chat app is not evidence of API behaviour.

**What crosses the boundary:**

- Trusted: your system prompt and your code's instructions.
- Untrusted: user text, uploaded files, web pages, emails, and tool results.
- Never send: secrets, other users' data, or fields the task does not need.
- On the way out, validate model output before it reaches a database, shell, browser, or another system.

**Schema decisions:** ask only for fields you use, make fields that may be missing nullable, and validate business rules in code.

**Session decisions:** keep one history per user and conversation; decide when to trim, summarise, or start fresh; and only append to histories that contain thinking blocks, because editing earlier content can invalidate them.

## D2.3 Configuration and the development lifecycle

| Artifact | Controls | Reaches |
| --- | --- | --- |
| `CLAUDE.md` and `.claude/rules/` | Instructions | Everyone who has the files |
| `.claude/settings.json` (committed) | Team permissions, hooks, plugins, model | Every clone, after workspace trust |
| `.claude/settings.local.json` | Personal overrides | Only your machine, not CI or cloud sessions |
| Managed settings | Organization policy | Everyone it is deployed to; nothing overrides it |
| `.mcp.json` | Project MCP servers | Every clone |
| `plugin.json` dependencies | Plugin versions | Anyone installing the plugin |
| Application config | Model ID, prompt version, limits | The deployed environment |

### Model and prompt pinning

- Since the 4.6 generation, a dateless ID such as `claude-sonnet-5-6` is a **pinned snapshot**, not a pointer to the latest model.
- Older aliases such as `claude-haiku-4-5` resolve to the newest dated snapshot; pin the dated ID when reproducibility matters.
- Keep prompts in version control, run the regression evaluation on every prompt or model change, and record both versions in traces.

### Plugin dependency ranges

`~2.1.0` accepts only 2.1.x patches, `^2.0` accepts minor and patch releases, and `=2.1.0` pins one version.

### Continuous integration

Use `claude -p` for scripted runs, or the official GitHub Action.

```yaml
name: ai-review
on: pull_request
permissions:
  contents: read
  pull-requests: write
jobs:
  review:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v7
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          prompt: "Review this pull request for security problems."
          claude_args: '--max-turns 10 --allowedTools "Read,Grep,Glob"'
```

The environment-specific checks to make: the secret comes from the CI secret store, tools are limited to what the job needs, turns and budget are capped, and production credentials are never available to pull-request jobs.

## D2.4 Errors, retries, and fallback

| Status | Error type | Retry the same request? |
| --- | --- | --- |
| 400 | `invalid_request_error` | No. Fix the request (also returned at a spend limit you set) |
| 401 | `authentication_error` | No. Fix or replace the credential |
| 402 | `billing_error` | No. Fix billing |
| 403 | `permission_error` | No. Fix access |
| 404 | `not_found_error` | No. Fix the path or ID |
| 409 | `conflict_error` | After resolving the conflict |
| 413 | `request_too_large` | No. Reduce the payload or use the Files API |
| 429 | `rate_limit_error` | Yes, after `retry-after`; a spend-cap 429 has none and keeps failing |
| 500 | `api_error` | Yes, with backoff, unless `x-should-retry: false` |
| 504 | `timeout_error` | Stream or batch long requests |
| 529 | `overloaded_error` | Yes, with backoff |

Request size limits: Messages and token counting 128 MB, Batches 256 MB, Files 500 MB.

```json
{"type": "error",
 "error": {"type": "not_found_error", "message": "..."},
 "request_id": "req_..."}
```

Log the `request_id`; support needs it.

### SDK retry behaviour

- Official SDKs retry **twice by default** (three attempts).
- They retry connection errors, timeouts, 408, 409, 429, and 500 or higher, and follow `x-should-retry` when present.
- They wait for `retry-after`, otherwise back off exponentially from 0.5 to 8 seconds.
- Configure `max_retries`; `0` disables. Do not stack your own loop on top without accounting for it.

### Fallback decisions

- **Overloaded or rate limited:** back off; fall back to another model only if it was tested for the task.
- **Refusal:** it is a 200 response, not an outage. Fix the prompt or use a tested fallback; do not retry unchanged.
- **Timeout after a side effect:** the action may have happened. Check state or use an idempotency key before trying again.

Rate limits are requests, input tokens, and output tokens per minute. Cache reads do not count toward the input-token limit, and response headers such as `anthropic-ratelimit-requests-remaining` show what is left.

## Exam traps

- Ending a stream at the first `content_block_stop`, or never reading the stop reason.
- Retrying 400, 401, or 413 errors.
- Catching every exception and returning an empty success.
- Expecting batch results in request order.
- Accepting a `file_id` from the client.
- Assuming `CLAUDE.md` or a chat app's behaviour applies to your API calls.
- Copying an old example that still sends `temperature`.

## Self-check

**1.** Long answers in a web app sometimes stop mid-sentence with no error. What do you check first?

<details>
<summary>Show answer</summary>

That the handler waits for `message_stop` rather than the first `content_block_stop`, and reads the stop reason from `message_delta` so a `max_tokens` stop is flagged.

</details>

**2.** A nightly job classifies 60,000 independent records and nobody waits for it. Which API and what must the code handle?

<details>
<summary>Show answer</summary>

Message Batches: unique `custom_id` values, unordered results, per-item `errored` or `expired` outcomes, and result retrieval within 29 days.

</details>

**3.** An integration loops forever on 400 errors. What is wrong?

<details>
<summary>Show answer</summary>

A deterministic invalid request is being treated as transient. Do not retry it; fix or reject the request and surface the error.

</details>

**4.** A team's `.claude/settings.local.json` rule works on laptops but not in CI. Why?

<details>
<summary>Show answer</summary>

Local settings are personal and uncommitted, so CI never receives them. Move shared rules to `.claude/settings.json` or managed settings.

</details>

## Official references

- [Messages API and stop reasons](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) and [API version 2026-10-21 migration](https://platform.claude.com/docs/en/api/migration-2026-10-21)
- [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming) and [Message Batches](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Files API](https://platform.claude.com/docs/en/build-with-claude/files), [Vision](https://platform.claude.com/docs/en/build-with-claude/vision), and [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
- [API authentication](https://platform.claude.com/docs/en/manage-claude/api-keys) and [error handling](https://platform.claude.com/docs/en/api/errors)
- [Claude Code settings](https://code.claude.com/docs/en/settings), [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview), and [GitHub Actions](https://code.claude.com/docs/en/github-actions)
