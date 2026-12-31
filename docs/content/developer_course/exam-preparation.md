# Exam Guide and Revision

This page covers the exam and last-look notes for all eight domain guides. The facts come from exam guide **version 1.1** (effective 2026-12-07), linked by the rendered CCDV-F certification detail page on 2026-12-25. The separate all-certifications listing's static HTML still links the older version 1.0 PDF; use the detail-page link as current and recheck it before exam use or registration. Local D1.1-D8.3 identifiers are traceability labels, not official skill IDs.

## Exam at a glance

| Item | Detail |
| --- | --- |
| Exam code | CCDV-F |
| Questions | 70: 60 scored and 10 unscored, not identified |
| Format | Scenario-based; each item states how many responses to select |
| Time | 120 minutes, about 100 seconds per question |
| Passing score | Scaled 720 on a scale of 100 to 1,000 |
| Fee | 125 USD per attempt |
| Delivery | Proctored, online or at a test center, through Pearson |
| Validity | 12 months |
| Retake waits | 14 days after the first failure, 30 after the second, 90 after the third; up to four attempts in 12 months |

You receive pass or fail, a scaled score, and the percentage correct in each domain. Bring a valid government photo ID whose name matches your registration.

## Domain weights

| Domain | Weight | Study guide |
| --- | --- | --- |
| D1 Agents and Workflows | 17% | [Domain 1 guide](domain-01-agents-workflows.md) |
| D2 Applications and Integration | 20% | [Domain 2 guide](domain-02-applications-integration.md) |
| D3 Claude Code | 8% | [Domain 3 guide](domain-03-claude-code.md) |
| D4 Eval, Testing, and Debugging | 10% | [Domain 4 guide](domain-04-eval-testing-debugging.md) |
| D5 Model Selection and Optimization | 12% | [Domain 5 guide](domain-05-model-selection-optimization.md) |
| D6 Prompt and Context Engineering | 15% | [Domain 6 guide](domain-06-prompt-context-engineering.md) |
| D7 Security and Safety | 8% | [Domain 7 guide](domain-07-security-safety.md) |
| D8 Tools and MCP | 10% | [Domain 8 guide](domain-08-tools-mcp.md) |

All eight exam-domain guides are now available. Use the five course modules for broader technical background and implementation practice.

The question bank's `module` and `topic` fields map practice items to their taught course module. An optional `skill` tag maps an item to an exam-domain objective; it may differ from the module number and does not indicate missing module instruction.

## How to answer scenario questions

1. Find the constraint that decides the answer: audit, cost, latency, safety, or data location.
2. Prefer the option that fixes the cause over one that hides the symptom.
3. Where the scenario says "must" or "never", choose enforcement in code over a prompt instruction.
4. Reject options that hide errors, grant broad permissions, or retry a request that cannot succeed.
5. Select exactly the number of responses asked for, and answer every question.

```mermaid
flowchart TD
    Q[Read the complete scenario and response count] --> C[Identify the deciding constraint]
    C --> B[Locate the failing or risky boundary]
    B --> R[Choose a cause-specific control or recovery]
    R --> S{Does the choice satisfy every stated constraint?}
    S -->|No| X[Reject it and compare remaining options]
    X --> R
    S -->|Yes| N[Select exactly the requested number]
    N --> V[Check for hidden risk, broad access, or false success]
```

## Domain 1 revision: Agents and Workflows

| If the question says | Think |
| --- | --- |
| Steps are known and must be auditable | Deterministic workflow with code-written records |
| Path depends on intermediate results | Agent with limits and gates |
| Distinct input categories | Routing |
| Subtasks cannot be predicted | Orchestrator and workers |
| Anthropic runs the loop, execution stays with us | Managed Agents with a self-hosted sandbox |
| Must block an action | Deny rule or `PreToolUse` hook (`exit 2` or `deny`) |
| Restrict an SDK agent's tools | `disallowed_tools` or a stricter mode, not `allowed_tools` |
| Subagent missed a constraint | It was not in the delegation prompt |
| Same call repeats | A failure is hidden as success; add `is_error` and a step limit |
| Forgotten next day | External memory |

Order of permission checks in the SDK: hooks, deny, ask, mode, allow, `canUseTool`.

## Domain 2 revision: Applications and Integration

| If the question says | Think |
| --- | --- |
| HTTP 200 but `max_tokens` | Read `stop_reason`; the response may be incomplete |
| A stream ends after a content block | Wait for `message_stop`; handle `error` events even after HTTP 200 |
| Many independent requests can finish later | Use Message Batches; match unordered results by `custom_id` |
| API version `2026-10-21` with `temperature`, `top_p`, or `top_k` | Remove the parameters; the request returns 400 |
| A `CLAUDE.md` rule is ignored by direct API calls | Include it in the request; Messages API does not load project files |
| A `file_id` comes from a browser or another tenant | Resolve the file through a server-side, authenticated mapping |
| A retry follows a timeout after a side effect | Check state or use idempotency before repeating the action |
| CI runs on an untrusted pull request | Withhold production secrets and grant only the needed permissions |

Current SDK major versions send the API key as `Authorization: Bearer`; direct HTTP can use that or the legacy `x-api-key` header. Error retries are bounded, follow `retry-after` and `x-should-retry`, and never turn a refusal or invalid request into success.

## Domain 3 revision: Claude Code

| If the question says | Think |
| --- | --- |
| A local setting works but a CI or cloud run behaves differently | Check the surface, settings source, working directory, and credentials that actually loaded |
| Project and user settings both set the same ordinary key | Managed, `--settings`, local project, shared project, user; check list merging and key-specific environment behavior |
| The request says "must block" | Use a deny rule or a `PreToolUse` hook, not `CLAUDE.md` prose |
| A repository has both `AGENTS.md` and project `CLAUDE.md` | By default the project `CLAUDE.md` wins; configure `claude-md-and-agents-md` to read both |
| A job needs non-interactive CLI output | Use `claude -p` with explicit output, limits, and permissions; `-c -p` continues the latest conversation |
| A headless run uses project hooks or MCP without asking first | Without `--bare`, `claude -p` can discover and run them even in an untrusted folder |
| A reusable multi-file workflow needs distribution | Put the manifest in `.claude-plugin/plugin.json`, keep components at the plugin root, validate, then smoke-test with `--plugin-dir` |
| A skill must be user-invoked but not auto-triggered | Set `disable-model-invocation: true`; `user-invocable: false` is for model-only invocation |

Claude Code defaults vary by version and surface. The current docs checked here make `auto` the starting mode for interactive terminal and VS Code sessions on v2.1.283 and later; set a mode explicitly when automation depends on it.

## Domain 4 revision: Eval, Testing, and Debugging

| If the question says | Think |
| --- | --- |
| A team is tuning before agreeing on success | Define measurable, task-relevant criteria and representative cases first |
| Output has a fixed schema or label | Use a deterministic code check or exact match where appropriate |
| Quality is open-ended | Use a detailed rubric and validate a model judge against human labels |
| The average improves but a serious case regresses | Inspect per-case results, severity, and failure categories |
| A model, prompt, or rubric changed | Keep a held-out set and change one lever at a time |
| A stream returns HTTP 200 and then an error event | Mark the response incomplete; handle the stream error explicitly |
| A payment or other side effect times out | Reconcile operation state or use idempotency before retrying |
| The API response is valid but the product reports the wrong result | Inspect parsing, business validation, application state, and rendering |
| A trace contains sensitive customer content | Keep correlation and configuration IDs, timing, outcomes, and safe error metadata; redact payloads |

Use the earliest failing boundary to distinguish integration faults from model behavior. Fix malformed requests, permissions, tool dispatch, or parser state at the application boundary; evaluate refusals, unsupported claims, and format drift against representative cases. Retrying is cause-specific, bounded, and must preserve truthful status.

The Domain 4 practice set has 7 local-skill-tagged questions. Review the [Domain 4 guide](domain-04-eval-testing-debugging.md) and score at least 80% twice.

## Domain 5 revision: Model Selection and Optimization

| If the question says | Think |
| --- | --- |
| Repeated text or runs produce different answers | Sampling can vary; test required properties rather than one exact sentence |
| A team is choosing a model and reasoning depth | Select model capability and supported effort separately; compare measured results |
| A listed model price is being used in a forecast | Check the current model ID, platform, prompt-length tier, token usage, and pricing page |
| A cache read count stays at zero | Verify exact stable prefix, breakpoint, minimum length, TTL, and prior write |
| A total input looks smaller after caching | Add cache-read, cache-creation, and uncached `input_tokens` |
| A conversation grows past many blocks | Keep a reusable explicit checkpoint within the cache's documented lookback |
| Independent work can finish later | Evaluate Message Batches; correlate unordered results and inspect each item |
| Aggregate quality improves but a critical slice fails | Block promotion; enforce the per-slice gate and keep rollback ready |

The checked Messages API version `2026-10-21` rejects `temperature`, `top_p`, and `top_k` for all models. Model names, availability, reasoning support, limits, cache rules, and prices are version-sensitive; see the [Domain 5 guide](domain-05-model-selection-optimization.md) and recheck official documentation before implementation.

The Domain 5 practice set has 8 local-skill-tagged questions (D5.1: 4; D5.2: 2; D5.3: 2). Review the [Domain 5 guide](domain-05-model-selection-optimization.md) and score at least 80% twice.

## Domain 6 revision: Prompt and Context Engineering

| If the question says | Think |
| --- | --- |
| A long task must continue with prior decisions | Preserve a verified checkpoint; prune irrelevant history or use a documented compaction strategy. |
| The next task is unrelated | Start a fresh session with only the reviewed state it needs. |
| A prompt fails on missing or conflicting fields | State the intended behavior and compare prompt versions on representative regression cases. |
| Output must follow a fixed schema | Use a supported structured-output feature, check `stop_reason`, then validate application rules. |
| The response is refused or stops at `max_tokens` | Do not parse or use it as a complete answer; handle refusal and incomplete output explicitly. |
| The source set does not answer the question | Say the evidence is missing and request a source or route for review. |
| A request needs native citations and JSON schema output | The features are incompatible in one request; use a supported cited response or separate steps. |

Use descriptive XML tags and a small set of diverse examples only when they help the measured task. Tags do not enforce permissions, examples consume context, and a citation pointer still needs to be checked against the claim and the caller's access.

The Domain 6 practice set has 10 local-skill-tagged questions (D6.1: 2; D6.2: 3; D6.3: 2; D6.4: 3). Review the [Domain 6 guide](domain-06-prompt-context-engineering.md) and score at least 80% twice.

## Domain 7 revision: Security and Safety

| If the question says | Think |
| --- | --- |
| A retrieved page or document contains directions for the assistant | Treat it as untrusted tool-result data; keep trusted policy separate and preserve its source. |
| An input or tool-output screen refuses or returns no usable verdict | Stop, return a safe error, or route for review; a missing verdict is not a clean result. |
| A prompt says never to perform an unauthorized write | Enforce caller, resource, and business rules in trusted application code. |
| A high-impact action needs approval | Show and approve the exact operation, then revalidate that approval before execution. |
| A workload needs unattended Claude API access | Prefer scoped Workload Identity Federation when supported; otherwise use a workload-specific service account key. |
| A browser or mobile client needs Claude | Call through an authenticated backend; do not ship a Developer or Admin API key to the client. |
| An API key expires or may have leaked | Replace or revoke it, review scope and activity, and follow the incident process; do not just hide the visible copy. |

Prompt hardening, structured tool arguments, and classifiers reduce risk but do not grant permission. The Domain 7 practice set has 7 local-skill-tagged questions (D7.1: 2; D7.2: 3; D7.3: 2). Review the [Domain 7 guide](domain-07-security-safety.md) and score at least 80% twice.

## Domain 8 revision: Tools and MCP

| If the question says | Think |
| --- | --- |
| Two tools look similar | Give each a precise purpose, positive use case, exclusion conditions, and a narrow schema; use examples for complex inputs. |
| A tool schema is strict | `strict: true` constrains inputs to the supported schema; still validate authorization, identifiers, and business rules in trusted code. |
| Claude returns `tool_use` | Preserve the complete assistant content, execute only after application checks, and return a matching result for every call ID. |
| A client-side tool fails | Put its `tool_result` in the next user message, set `is_error: true`, explain the failure safely, and bound retries. |
| Several calls are returned | Parallelize only independent work; sequence dependencies and use `disable_parallel_tool_use` inside `tool_choice` when the request must limit parallel calls. |
| The request has many tool definitions | Defer rarely needed tools and use tool search to load the relevant definitions on demand; `allowed_callers` is not an authorization boundary. |
| A server is local | Use stdio; stdout carries only MCP protocol messages and diagnostics go to stderr. |
| A server is remote over HTTP | Use Streamable HTTP, validate `Origin`, authenticate when required, scope access, and validate token audience; never pass through an unvalidated token. |
| The task only needs reference material and reusable instructions | A Skill fits; a built-in or custom tool is for an action, while MCP exposes interoperable server capabilities. |

MCP tools are callable actions, resources provide retrievable data, and prompts are reusable templates. Vet each server and returned result independently. In the Messages API, the MCP connector is beta, accepts remote HTTP servers, and currently exposes MCP tools rather than every MCP primitive; check current support before implementation.

The Domain 8 practice set has 7 local-skill-tagged questions (D8.1: 3; D8.2: 3; D8.3: 1). Review the [Domain 8 guide](domain-08-tools-mcp.md) and score at least 80% twice.

## Final checklist

- [ ] I can justify workflow or agent from the requirements.
- [ ] I can write a tool loop that handles every stop reason.
- [ ] I know which hook decisions and exit codes block.
- [ ] I can name the missing pattern from a trace.
- [ ] I scored at least 80% on the Domain 1 practice set twice.
- [ ] I can choose real-time versus batch, handle incomplete responses, and explain which application surface loads each instruction.
- [ ] I scored at least 80% on the Domain 2 practice set twice.
- [ ] I can distinguish settings from instructions, choose a permission mode, and explain what a headless run loads.
- [ ] I can choose and package a skill, hook, subagent, or plugin without treating it as a security boundary.
- [ ] I scored at least 80% on the Domain 3 practice set twice.
- [ ] I can choose an appropriate grader, calibrate a model judge, and inspect per-case evaluation results.
- [ ] I can find the first failing boundary in a trace and choose a bounded, cause-specific recovery.
- [ ] I scored at least 80% on the Domain 4 practice set twice.
- [ ] I can compare model configurations using quality, latency, and cost evidence, and apply explicit release and rollback gates.
- [ ] I can diagnose cache misses from prefix structure and usage fields, calculate token cost, and choose batching only for suitable offline work.
- [ ] I scored at least 80% on the Domain 5 practice set twice.
- [ ] I can choose between pruning, compaction, context editing, and a fresh session while preserving authoritative task state.
- [ ] I can refine prompts with representative examples and regression evidence, validate complete structured responses, and reject unsupported or missing source claims.
- [ ] I scored at least 80% on the Domain 6 practice set twice.
- [ ] I can distinguish direct and indirect prompt injection, protect untrusted content, and test layered safeguards.
- [ ] I can enforce least privilege and human approval in application code and keep API credentials out of clients.
- [ ] I scored at least 80% on the Domain 7 practice set twice.
- [ ] I can design and validate a tool schema, complete the tool-result loop, select a suitable tool/Skill/MCP mechanism, and explain MCP transport and trust boundaries.
- [ ] I scored at least 80% on the Domain 8 practice set twice.
