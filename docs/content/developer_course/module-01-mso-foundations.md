# Developer · Module 1 — MSO Foundations

Before writing code against Claude, learn the vocabulary and mechanics that shape model behavior. This module establishes the model, reasoning, prompting, and technical foundations used throughout the course.

## Learning outcomes

By the end, you should be able to:

- Explain how tokens, context limits, sampling, and non-determinism affect cost and reliability.
- Select a model and reasoning configuration against measured task requirements rather than habit.
- Choose zero-, one-, or few-shot prompting and justify the quality-versus-token-cost tradeoff.
- Select an SDK or REST integration and the right synchronous, streaming, async, or batch request pattern.

## 1. Orientation

### What you are building

A Claude-powered application is a system, not just a prompt. Its behavior depends on the selected model, instructions, conversation history, tools, application logic, and the way outputs are validated and presented. Keep those responsibilities distinct when diagnosing a surprising result.

```mermaid
flowchart LR
    U[User request] --> A[Application validates input and builds context]
    A --> M[Model inference generates a response]
    M --> C{Response complete and valid?}
    C -->|Yes| P[Application presents the result]
    C -->|No or incomplete| R[Application handles error or recovery]
    M -->|Tool request| T[Application authorizes and executes tool]
    T -->|Tool result| A
```

### Working vocabulary

- **Model:** the learned system that generates a continuation from input. **Example:** an application selects a model to draft a response from a customer's question. **How it contributes:** the model's capabilities and limits affect the quality, speed, context capacity, and cost of that response; the application's policy is not part of the model unless it is supplied.
- **Token:** a unit used to represent input and output; it may be a word, part of a word, or punctuation, so token counts are not the same as words or characters. **Example:** the tokenizer splits `Hello, world!` into units, with the exact split depending on the tokenizer. **How it contributes:** the API reports input and output usage in tokens; those counts consume context and determine usage cost. The token-counting endpoint can estimate input size before a request.
- **Context:** the information available to the model for a particular request, such as instructions, messages, tool definitions and results, or supplied documents. **Example:** an application includes a customer's question and the relevant policy excerpt. **How it contributes:** context gives the model information to work from and uses the request's token budget; conversation history is available only when the application includes it.
- **Message:** a role-labelled part of a conversation, such as a user or assistant turn, made up of a role and its content. **Example:** a user message asks for a refund policy and an assistant message gives an answer. **How it contributes:** roles distinguish who supplied each part, while the content carries the text or other input the model should process.
- **Inference:** generating a response from a model given a request and its context. **Example:** the model processes the question and policy excerpt above and generates a draft answer. **How it contributes:** inference is the runtime work that uses time and tokens; it does not by itself verify the answer, execute an application-side tool, or retain memory for a later request.

**Checkpoint:** In one sentence each, distinguish the model, the prompt, and the application surrounding the model.

<details>
<summary>Show answer</summary>

- **Model:** the learned system that generates a response from its input.
- **Prompt:** the instructions and task-specific information supplied to guide that response.
- **Application:** the surrounding software that assembles the request, enforces permissions, handles tools and failures, validates the result, and presents it.

For example, in a policy assistant, the model drafts a response, the prompt includes the question and relevant policy, and the application retrieves approved policy and checks or gates the draft before showing it.

</details>

## 2. How LLMs Behave

### Generation, not lookup

A language model generates likely next tokens conditioned on its input. Fluent output is not proof that a claim is true, that a tool ran, or that a task completed. Treat generated content as a proposal to evaluate against the task and available evidence.

### Context and limits

The model can use only information supplied in the current request context and information it can obtain through explicitly available mechanisms. Long inputs consume context capacity and can make relevant details harder to use. Applications should select relevant information rather than assume that adding more text always improves results.

The context window is a finite, model-specific token budget for the complete request and generated response, not just the user's latest message. Instructions, conversation history, tool definitions and results, supplied documents, and generated output all compete for that budget. If the input itself exceeds the selected model's limit, the request can fail before generation. On Claude 4.5 and newer, a request can be accepted even when `input_tokens` plus the requested `max_tokens` exceeds the context window; if generation fills the remaining context, the response stops with `model_context_window_exceeded`. Earlier models can reject that request during validation. Treat the context-window stop as truncated, inspect the current API's reported stop reason, and plan how the application will trim or summarize long-running history. See the [context-window guide](https://platform.claude.com/docs/en/build-with-claude/context-windows) and [stop-reason guidance](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons).

### Variability and reliability

Generation behavior and the task itself influence variation. Even when a request appears deterministic, ambiguous instructions, incomplete context, and model updates can change results. For critical outputs, constrain the task, validate the response, and test representative cases instead of relying on a single successful example.

Sampling is one source of variation: the same request can produce different wording or choices on different runs. Sampling controls are API-version-specific. As checked on 2026-12-24, the Messages API version `2026-10-21` rejects `temperature`, `top_p`, and `top_k` with HTTP 400 for all models; omit them for requests using that version and consult the [migration guide](https://platform.claude.com/docs/en/api/migration-2026-10-21) before copying older examples. The migration guide documents no replacement parameter, so test legacy behavior before upgrading requests that depended on non-default sampling values. Prompting and evaluation can guide and measure behavior, but no setting guarantees correctness. An evaluation uses representative inputs and expected properties or a rubric to measure whether a configuration meets its quality bar. Prefer testing meaning, structure, or grounding over exact text when multiple answers are valid; see the [evaluation guidance](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).

### Practical exercise

Give a model a short factual task twice: once with no supplied source and once with a small source excerpt. Compare the answers. Mark which statements are supported by the excerpt and which would need independent verification.

<details>
<summary>Show answer</summary>

For example, ask, "What days and hours is the help desk open?" Then provide this excerpt for the second run: "The help desk is open Monday through Friday, 09:00–17:00 UTC."

- Without the excerpt, any claimed schedule is unsupported by the request; an answer that says it does not know is preferable to a confident guess.
- With the excerpt, "Monday through Friday, 09:00–17:00 UTC" is supported.
- Claims about weekend or holiday coverage, or response times, are not supported by this excerpt and need another source.

Model wording can vary, so evaluate whether each claim is grounded rather than expecting an exact response.

</details>

## 3. Models & Reasoning

### Match capability to work

Different models and model configurations can trade off quality, latency, and cost. Choose against the actual task: complexity, required accuracy, response time, input size, and operational budget. Avoid assuming that the largest or newest option is automatically the right choice.

Start with a representative evaluation set and the least costly configuration likely to meet the quality bar. Move to a more capable model when measured failures justify the cost; use a less expensive option only when its quality remains acceptable for the task. Re-check current model names, capabilities, and API parameters at implementation time because they evolve.

Model, reasoning, and prompt configuration are separate but composable choices. Start with the least costly model and simplest prompting and reasoning setup that meets the evaluation bar; add capability only when repeatable evaluation cases show a measured gap.

### Reasoning is not a correctness certificate

Some tasks benefit from allowing more deliberate reasoning, but a detailed explanation can still be mistaken. Separate internal problem-solving needs from the answer format your application requires. Assess outcomes using tests, grounded evidence, or explicit acceptance criteria.

Model selection and reasoning settings are separate decisions: select the model against the task's quality, latency, context, and cost needs, then enable supported reasoning depth only when the task benefits from it. Check current model and API documentation before relying on specific model tiers or request parameters.

On models that support [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive), the model decides whether and how much to think for each request. The supported [effort](https://platform.claude.com/docs/en/build-with-claude/effort) setting influences the quality and token-efficiency tradeoff; it is not a correctness guarantee or a fixed per-request spending cap. Compare configurations on representative cases and enforce operational budgets in the application.

### Selection exercise

For three tasks—classification, summarizing a long document, and planning a multi-step operation—make a table with columns for quality bar, latency tolerance, context needs, how to measure success, model/configuration choice, and a small evaluation set. Use the evaluation set to verify that the choice meets the requirements.

<details>
<summary>Show answer</summary>

| Task | Quality bar | Latency tolerance | Context needs | How to measure success | Model/configuration choice | Small evaluation set |
|---|---|---|---|---|---|---|
| Classification | Correct permitted label and required fields; abstain or flag ambiguous cases | Low; use the product's measured response-time target | Short record plus label definitions | Per-class precision/recall, invalid-field rate, and correct handling of ambiguous inputs | Start with the least costly supported configuration likely to meet the quality bar; validate labels and fields in application code | 30 labeled examples spanning every class, uneven class frequencies, ambiguous cases, and missing fields |
| Long-document summary | Cover required points and avoid unsupported claims | Moderate latency may be acceptable; set a target from the user workflow | Long source document or authorized retrieved passages within the context limit | Score required-point coverage and source support against a rubric; inspect omissions and unsupported claims | Choose a supported configuration with sufficient context and acceptable measured quality; provide relevant source material and validate claims | 10 documents of varied length and structure, with reference key points, missing-answer cases, and tempting unsupported details |
| Multi-step planning | Include required steps, honor constraints, and propose no unauthorized action | A few seconds may be acceptable; enforce an explicit time/token budget | Task, constraints, relevant state, and permitted capabilities | Check required and prohibited steps, constraint violations, and completion on normal, edge, and adversarial cases | Compare a simpler configuration with a more capable supported reasoning configuration; use the least costly one meeting the bar and enforce action limits in the application | 10 plans covering routine work, dependencies, conflicting constraints, missing information, and an attempted out-of-scope action |

These are illustrative starting sets and criteria, not universal thresholds or model rankings. Tune the examples and limits to the product, compare supported configurations on the same cases, and choose based on measured quality, latency, context fit, and cost.

</details>

## 4. Prompting Modes

### Direct instructions

Use a direct prompt when the task and expected response are simple. State the action, relevant context, constraints, and output expectation. Avoid burying the actual request in unrelated prose.

### Examples and structured inputs

Examples can demonstrate a pattern when a description alone is ambiguous. Use representative examples, including boundary cases, and ensure the examples do not conflict with the written rules. Delimit untrusted or quoted content so it is clear which text is instruction and which is data.

Zero-shot prompting uses instructions without examples; one-shot adds one input-output example; few-shot adds several. Examples consume tokens on every request, so start with the simplest mode that meets the evaluation bar and add examples only when they clarify a format, convention, or edge case.

The choice is an engineering tradeoff, not a ranking: a clear task may work zero-shot, while a strict format or unusual boundary case may benefit from one or two examples. Compare the variants on the same cases and keep only examples that produce a measurable improvement.

### Systematic prompt structure

A useful prompt often separates role or task framing, instructions, context, examples, and the current user input. This is a design aid, not a required magic template. Prefer the shortest structure that reliably communicates the task and constraints.

### Practical exercise

Turn an ambiguous request into a prompt with an explicit objective, supplied context, constraints, and a response shape. Test it against one normal input and one edge case; revise based on observed failures rather than intuition alone.

<details>
<summary>Show answer</summary>

One possible prompt for the ambiguous request "Make this easier to read" is:

> Rewrite the supplied support email for clarity for a general audience. Preserve all facts, dates, and amounts; do not add information. Keep it under 120 words and return only the revised email.

- **Normal case:** Supply an email with awkward wording and verify that the rewrite is clearer while retaining its facts and details.
- **Edge case:** Supply no email text and verify that the system asks for the missing text instead of inventing one.

If the rewrite changes a date or adds a promise, tighten the constraint and test again.

</details>

## 5. Technical Substrate

### Request lifecycle

A typical application constructs a request from messages and configuration, sends it through an SDK or HTTP client, receives a response, and then decides what to do with it. The model response is data to parse and handle—not an instruction to bypass application policy.

The Claude Messages API is an HTTP REST API, commonly called through an official SDK. The SDK can reduce request-construction and response-parsing boilerplate; a direct HTTP client is also an option. In either case, the application owns credential handling, validation, error reporting, and authorization.

### Operational basics

- Keep credentials on a trusted server side; do not ship secret API keys in browser code.
- Set explicit timeouts and handle transport, authentication, rate-limit, and server errors.
- Inspect the response structure and finish reason using current API documentation.
- Track usage and latency with privacy-conscious metadata.
- Validate any structured output before it affects application state.

Use a synchronous response when waiting for the complete result is acceptable, stream when a person benefits from seeing long output arrive incrementally, and use asynchronous client calls when the application must serve concurrent real-time work. Async/await is an application-language concurrency pattern, not a separate Messages API response mode. For offline bulk work where users can wait, a batch API can be a better fit than a synchronous call loop.

These request patterns solve different needs:

- **Synchronous:** wait for one complete response; simplest for short work and backend jobs.
- **Streaming:** receive response events incrementally; useful for interactive output, but the client must assemble and validate the final message.
- **Async concurrency:** issue real-time calls without blocking the application while they wait; this is a client/runtime design choice.
- **Batch processing:** submit independent offline work and collect results later; design for per-item status and delayed completion.

### Messages API integration decisions

The Messages API request is a structured exchange, not a single prompt string. Build and validate the message list, system instructions, tool definitions, and request options in the application. Parse the response by content block and inspect its stop reason before deciding whether the turn is complete, needs another tool cycle, or ended for another documented reason.

Features such as structured outputs, vision/PDF input, prompt caching, and reusable file handling have distinct request shapes and constraints. Use the current API documentation for supported content blocks, cache breakpoints, file lifetimes, limits, and model compatibility. Validate structured responses against the application's schema; do not treat a format request as a substitute for parsing and validation. Choose real-time calls for interactive work and batches for independent offline work where delayed results are acceptable.

When diagnosing an integration, separate request-construction and transport failures from model outcomes. Record the request configuration, safe usage and timing metadata, tool outcomes, and finish/stop reason; keep secrets and unnecessary user content out of logs.

### Practical exercise

Sketch a minimal request lifecycle for a small feature. Identify where input validation, credential access, timeout handling, response validation, user-facing errors, and usage logging belong.

<details>
<summary>Show answer</summary>

For a support-answer feature, a minimal lifecycle is:

1. Validate the incoming question and authorize the user before building a request.
2. On the trusted server, read the API credential and build the request from the question and approved context.
3. Call the API with a timeout; handle transport, authentication, rate-limit, and server errors without exposing credentials.
4. Parse the response and finish reason, validate the content for the feature, and only then present it or take an allowed next step.
5. On failure, show a safe, actionable error. Log outcome, latency, and usage metadata without logging secrets or unnecessary user content.

Exact ordering can vary, but credentials stay server-side and unvalidated model output must not directly change application state.

</details>

## 6. Course Integration

Bring model choice and request-pattern selection together for an offline classification workload. First set the required quality and cost bar, then compare supported configurations on representative records. When records are independent and users do not need immediate responses, an asynchronous batch pattern fits better than streaming each result to a waiting user.

```mermaid
flowchart TD
    R[Define quality bar and budget] --> E[Evaluate candidate configurations on representative records]
    E --> G{Quality and cost requirements pass?}
    G -->|No| A[Revise the candidate and evaluate again]
    G -->|Yes| B[Submit the offline workload as a batch]
    B --> V[Validate each result and completion status]
    V --> F[Handle failed or invalid records explicitly]
```

**Integration exercise:** Propose a plan for classifying a large offline backlog. Include how you will measure quality, compare configurations, choose a request pattern, and handle incomplete or invalid results.

<details>
<summary>Show answer</summary>

Set a quality threshold for the required labels, then build a representative set that includes each class, uneven class frequencies, and ambiguous or missing inputs. Compare candidate configurations on that same set; select the least costly configuration that passes the quality bar and measure cost per successful classification. Because the backlog is independent offline work, submit it as a batch and track each record's result and status. Validate the returned labels, and handle failed or invalid records explicitly instead of treating an aggregate completion as proof every item succeeded.

</details>

## Module wrap-up

You should now be able to explain why fluent output is not guaranteed truth, why context selection matters, and how model, prompt, and application responsibilities differ. Before continuing, summarize the request lifecycle and name at least three failure cases your application must handle.

<details>
<summary>Show answer</summary>

A typical lifecycle is: validate and authorize input; assemble messages, instructions, context, tools, and options; send the request using a trusted server-side credential and a timeout; handle transport or API errors; parse the response and inspect its completion/stop reason; validate the result before presenting it or taking an approved next step; and record privacy-conscious usage and outcome metadata.

Failure cases include invalid input, authentication or rate-limit errors, network timeout, unavailable tools, refusal, malformed output, and a response cut off before completion. Retry only eligible transient failures, and do not treat an ambiguous write timeout as proof that the action failed.

</details>

## Self-check

**1.** Which parts of a request consume context-window capacity, and what should the application do when the response is incomplete?

<details>
<summary>Show answer</summary>

Instructions, messages, tool definitions and results, supplied content, and generated output all use context. Inspect completion metadata and manage history or output when a response stops early.

</details>

**2.** Why should a test usually check required properties instead of one exact sentence?

<details>
<summary>Show answer</summary>

Sampling can produce different valid wording, so test the required meaning, structure, or permitted values rather than incidental phrasing.

</details>

**3.** How are model selection and a per-request reasoning configuration different decisions?

<details>
<summary>Show answer</summary>

Model selection chooses the model for the workload; reasoning is a separate request configuration where supported.

</details>

**4.** When does adding a one-shot or few-shot example justify its extra token cost?

<details>
<summary>Show answer</summary>

Add examples when they measurably clarify a format, convention, or edge case; their token cost is paid on each request.

</details>

**5.** When would you choose streaming, asynchronous calls, or an offline batch instead of a synchronous response?

<details>
<summary>Show answer</summary>

Stream for interactive incremental output, use async calls for concurrent real-time work, and use batches for independent offline work where delayed results are acceptable.

</details>

## Key Takeaways

1. **Tokens are the unit of input, output, and cost.** The API reports usage in token counts, and the context window is measured in tokens; budget tokens rather than words when estimating request size and spend.
2. **The context window is a finite token budget for the whole request.** Input beyond the selected model's limit can be rejected before generation. On Claude 4.5 and newer, a request whose input plus `max_tokens` exceeds the window can be accepted, then stop with `model_context_window_exceeded` if generation fills the remaining context. Treat that response as truncated and manage history in the application.
3. **Sampling makes generation non-deterministic.** The same prompt can produce different valid wording, so evaluate required properties across representative cases rather than requiring exact text.
4. **Model choice and reasoning mode are separate, composable levers.** Start with the least costly model and simplest reasoning and prompting that meet the evaluation bar; add capability only when evaluation shows a need.
5. **The Messages API is REST, commonly used through an SDK.** Choose synchronous, streaming, async/await, or batch based on whether a user is waiting and whether the workload is interactive, concurrent, or offline bulk.

## Sources

- Skilljar sources supplied for this module: Claude 101; Building with the Claude API; AI Fluency: Framework & Foundations. See the [Anthropic course catalog](https://anthropic.skilljar.com/).
- Claude Platform documentation: [Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting), [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows), [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons), [Models overview](https://platform.claude.com/docs/en/models/overview), [Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive), [Effort](https://platform.claude.com/docs/en/build-with-claude/effort), and [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).
- API integration and evaluation: [Using the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), [Message Batches](https://platform.claude.com/docs/en/build-with-claude/batch-processing), [API version migration](https://platform.claude.com/docs/en/api/migration-2026-10-21), and [evaluation guidance](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests).
