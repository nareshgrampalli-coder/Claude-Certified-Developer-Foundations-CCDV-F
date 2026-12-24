# Developer · Module 2 — Production-Grade Prompting, Agents & Tool-use

Programmatically using Claude requires more than a good interactive prompt. This module covers reliable prompting, tool interfaces, streaming, context management, agent control flow, memory, and multimodal or batch inputs.

## Learning outcomes

By the end, you should be able to:

- Diagnose a prompt failure and choose between clearer system instructions, XML boundaries, examples, and output constraints.
- Configure extended thinking for tasks that benefit from it and preserve returned thinking blocks correctly across tool turns.
- Define narrow, distinguishable tool schemas and implement a valid tool-use/tool-result loop.
- Assemble streamed responses safely and recover from incomplete streams without corrupting conversation history.
- Manage context, retrieval, and memory deliberately; choose between a deterministic workflow and a bounded agent.
- Choose appropriate wiring, human approval points, multimodal inputs, file reuse, and batch processing.

## 1. Orientation

An application owns the control flow around the model. Decide what the model may propose, what the application must validate, and which actions require user approval. Build reliability into the surrounding program rather than relying on prompt wording alone.

**Checkpoint:** Draw the boundary between model-generated decisions and application-enforced rules for one feature.

## 2. Prompting Craft

### Make requirements operational

State the task, relevant context, constraints, and what a successful result looks like. Separate instructions from supplied data, especially when that data may contain adversarial or irrelevant text. Do not treat user-provided content as a higher-priority instruction.

### Use examples and output contracts

Use examples to clarify conventions and edge cases. If downstream code needs a specific structure, describe the schema and still validate the returned data in code. Handle missing, malformed, or unexpected fields explicitly.

Diagnose the failure before lengthening a prompt: wrong shape calls for an output constraint, scope drift calls for a clearer persistent instruction, and a correctly understood task with invented formatting may need examples. Use explicit boundaries such as descriptive XML tags when instructions and supplied data appear together. Treat structured-output features as an additional API contract, not a replacement for validating results.

[Structured output](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) constrains representation, not whether a claim is true. Check completion and refusal metadata, parse the returned block, and validate both the schema and the application's business rules before taking action. A truncated, refused, or otherwise incomplete response needs an explicit failure or recovery path.

### Iterate from failures

Keep representative inputs and observed failure cases. Change one prompt element at a time where practical, and compare outputs against a rubric rather than selecting the most appealing response.

Use the failure shape to choose a fix. Scope drift usually points to a persistent instruction that is vague; a response with the right meaning but wrong shape points to an output constraint; an invented convention may need a representative example; and failures on variants point to missing edge-case rules or test coverage. If a prompt is growing longer without improving results, stop and diagnose before adding more text.

**Exercise:** Create a prompt for extracting named fields from noisy text. Test missing values, conflicting values, and irrelevant embedded instructions.

## 3. Extended Thinking

Some complex tasks can benefit from model configurations that support more deliberate reasoning. Use current API documentation for the supported parameters and response behavior. More reasoning may consume additional time or budget, and it does not replace verification.

Keep the user-facing result focused on the required answer. Establish limits appropriate to the task, measure quality and latency, and compare against a simpler configuration before adopting a more expensive one.

For API requests that return thinking blocks, treat those blocks as structured conversation content. When the API requires them to be carried into a later tool turn, preserve each block exactly as returned—including any signature or redacted block—instead of deleting, rewriting, or summarizing it. The model's reasoning configuration and returned block behavior are API-specific; verify the current contract before implementing.

**Exercise:** Define a small set of multi-step tasks and compare quality, latency, and usage under two supported configurations. Record the acceptance criteria before running the comparison.

## 4. Tool-use and Schema Design

### Tools as typed capabilities

A tool definition communicates a name, purpose, and input schema. Make descriptions precise, fields narrowly scoped, and required values explicit. Validate tool inputs in application code even when a schema is supplied.

Help the model distinguish similar tools by describing both when a tool applies and when it does not. Mark only essential inputs as required; optional fields should remain optional so the model does not have to invent values. When tool descriptions or parameter shapes overlap, explicitly identify the use case that differentiates them.

### The tool cycle

The model may request a tool call; the application checks that it is permitted, validates the arguments, executes the capability, and returns a result in the expected conversation format. A tool request is not itself proof that the action occurred. Handle tool errors and repeated or invalid requests without silently reporting success.

Tool definitions need a specific name, a description that says when to use the tool and when not to use it, and an input schema with only genuinely required fields. In a Messages API conversation, preserve the assistant's full content blocks; return each tool result in the next user turn with the matching tool-use ID. Run dependent calls sequentially, and parallelize independent calls only when the application can safely do so.

The application—not the model—executes the tool. A tool-use block contains the requested tool and arguments; the application authorizes and validates that request, executes it, and returns a tool-result block linked by the original ID. Preserve any text or other content blocks in the assistant turn as well as the tool-use block. Return tool failures explicitly as errors so the model cannot mistake a missing result for successful data.

Shape successful results to include the fields, identifiers, and provenance needed for the next step without returning unnecessary sensitive data. Test empty results, invalid arguments, upstream failures, and oversized responses; do not disguise an unavailable service as a successful empty lookup.

### Least privilege

Expose only actions necessary for the task. Separate read-only capabilities from actions that change state. For consequential operations, require policy checks or human confirmation outside the model.

**Exercise:** Design a read-only lookup tool and a state-changing tool. Specify schemas, validation rules, permission checks, and error responses for each.

## 5. Streaming Responses

Streaming sends response content incrementally, allowing an interface to display progress sooner. A stream is not necessarily a complete or valid final result until its terminal event and response metadata have been handled.

Consume events according to the current API's documented event types. Handle interrupted connections, cancellation, partial output, tool-use events, and final completion. Do not execute side effects based on incomplete streamed text.

Assemble content by block index and wait for each block to close before parsing streamed tool arguments. Treat the turn as complete only after the documented terminal message event; if a stream is interrupted first, discard the partial turn rather than adding malformed content to conversation history. Check the final stop reason before entering another tool-use cycle.

In a Messages API stream, the lifecycle includes a message start, content-block start/deltas/stops, message-level metadata, and a terminal message event. Accumulate deltas into the correct block; tool input may be partial JSON until its block closes. A read loop ending is not proof of completion. Only a fully completed turn is safe to append to history or use as the basis for a consequential action.

**Exercise:** Draw a streaming state machine with states for connecting, receiving, completed, cancelled, and failed. Identify what the UI displays in each state.

## 6. Context Engineering

### Curate, don't accumulate

Context should contain information useful to the current task: instructions, user input, relevant history, retrieved references, and tool results. Unrelated or stale history can obscure important requirements and consume limited capacity.

### Retrieval and boundaries

Retrieve relevant source material when appropriate and preserve enough provenance to verify claims. Clearly separate retrieved or user-supplied content from trusted instructions. Apply access controls before retrieval; the model is not an authorization layer.

Retrieval has three failure points: the source can be chunked so context is lost or diluted, search can return a semantically related but incorrect passage, or assembly can omit the retrieved evidence from the prompt. Test retrieval separately from generation and retain enough source identifiers to check what the answer was based on. For exact identifiers, lexical search may complement semantic search.

For a small authorized source set that fits the request budget, supplying the relevant documents directly may avoid a separate retrieval step; for larger or frequently changing collections, evaluate retrieval quality and permissions independently. Ask the assistant to distinguish supported claims from missing evidence and to say when the supplied material does not answer the question. Where supported, [citations](https://platform.claude.com/docs/en/build-with-claude/citations) connect an answer to source locations, but the application must still check that the cited text supports the claim and that the caller may access it.

As of the cited documentation, enabling citations on a supplied document or search result cannot be combined with JSON structured output via `output_config.format` in the same request; the API returns an error. If both are needed, design separate steps or defensively parse a cited response, preserving and validating the link between each claim and its source.

### Compaction and summarization

When carrying a long task across turns, summarize decisions, constraints, and unresolved work rather than blindly retaining every message. Summaries can lose details, so preserve authoritative state and re-check critical facts.

Choose the context-management action to fit the task: prune an unproductive branch, compact when continuing the same task with a concise state summary, clear history when starting unrelated work, or hand an independent subtask to a scoped subagent. For recurring stable prompts and tool definitions, consider prompt caching; use token counting to check context pressure before a request. Retrieval quality also depends on chunk boundaries, matching, and how retrieved material is assembled into the prompt.

Each strategy has a continuity tradeoff: pruning removes later conversation, compaction can lose details omitted from its summary, clearing removes session context, and a subagent handoff returns only the result explicitly passed back. Keep important decisions and state in an authoritative source rather than relying on a summary to preserve everything.

**Exercise:** Given a long conversation, create a compact task state containing goal, constraints, decisions, evidence, and open questions. Compare it with the original before using it as context.

## 7. Agent Construction

An agent combines model decisions with tools and a control loop. Build a bounded loop with explicit termination conditions, a maximum work budget, tool allow-lists, and observable outcomes. Prefer a deterministic workflow when the steps are known; use agentic choice when adapting to uncertain intermediate results is valuable.

Choose the pattern before writing the loop. Use a workflow when steps and branches are enumerable; use an agent when the path depends on results that are not known in advance and the available actions can still be constrained. A raw API loop gives the application direct control but also makes it responsible for iterations, context, retries, and stopping. An SDK or hosted runtime can own more of that machinery, so compare control, data handling, operational dependencies, and compliance needs before selecting one.

The Claude Agent SDK is one option for building an agent with managed loop and tool behavior; a custom harness is appropriate when the application needs explicit control over orchestration or execution boundaries. Compare capabilities against the task rather than selecting a runtime by name: check supported tools, state handling, isolation, observability, policy controls, deployment model, and data handling. Managed or sandboxed execution does not remove the need to define permissions, validate results, budget work, or review consequential actions.

Use deterministic hooks or equivalent application controls for required actions such as policy checks, approval gates, audit events, and cleanup. Keep model-selectable behavior separate from controls that must happen on every execution. For an agent failure, inspect the task state, tool request/result history, hook or policy outcomes, termination condition, and resource budget to locate the failed boundary before changing the prompt.

### Core loop

1. Provide the task and permitted capabilities.
2. Obtain a model response.
3. Validate whether it is a final response or a requested action.
4. Authorize and execute permitted actions.
5. Return results and continue only within defined limits.
6. Stop, report status, and surface unresolved errors.

Do not let a model grant itself permissions, expand its own tools, or declare an external side effect successful without application evidence.

Place human-in-the-loop checks where the cost of an unchecked action is highest: before destructive or external writes, after a plan that changes sensitive scope, or when a tool returns an unexpected result. Keep read-only and state-changing tools distinct, and have the application—not model confidence—enforce the approval requirement.

For a deeper, exam-focused treatment, see the [Domain 1 guide](domain-01-agents-workflows.md).

**Exercise:** Implement or pseudocode a bounded agent for a read-only research task. Include a termination rule, tool-call limit, error path, and final evidence summary.

## 8. Agent Memory

Distinguish short-lived conversation context from durable application state. Persist only information that is useful and appropriate, define its source and lifetime, and provide update or deletion behavior. Treat retrieved memory as data that may be stale or incorrect; verify it before high-impact use.

Avoid storing secrets or unnecessary sensitive information in model context or agent memory. Apply access controls and retention rules in the application.

Choose a memory scope deliberately: task/session state supports one active job, project memory can support related future work, and user-level preferences should be kept separate from project facts. Store provenance and freshness, define how conflicting facts are resolved, and provide an explicit correction or deletion path.

**Exercise:** Define a memory record for a project assistant. Specify fields, provenance, expiry/update behavior, and which data must never be stored.

## 9. Cumulative Debug Task

A support agent sometimes repeats a tool call, occasionally produces malformed output, and can stream a partial answer before the connection fails.

Investigate in layers: reproduce with a recorded input; inspect request and response events; check schema validation and tool results; review loop termination and retry behavior; then add a regression case for each confirmed failure. Make user-visible status distinguish completed, partial, and failed work.

**Deliverable:** A short incident note with reproduction steps, root cause, fix, tests, and remaining risks.

## 10. Multimodal and Batch Ingestion

Multimodal requests can include non-text inputs such as images or other supported media. Confirm supported formats, size limits, and interpretation behavior in current documentation. Validate and minimize uploads, respect user consent and data handling rules, and do not assume that a model can reliably infer every detail from media.

Use the documented message-block structure for images and PDFs, and consider a file API when assets need to be reused rather than retransmitted. Batch processing can suit independent workloads where asynchronous completion is acceptable. Design for partial failures, retries, idempotency, result association, and delayed completion. Use the current API contract rather than assuming batch behavior matches synchronous requests.

Validate media types, size limits, and user permission before upload. For bulk workloads, track each request independently so partial completion is visible; retry only eligible failures with bounded attempts, and make result-to-input association deterministic. Reusable file handles and batch jobs have their own lifecycle and retention behavior, which should be checked in current documentation.

**Exercise:** Design an ingestion path for a set of documents and images. Include validation, privacy controls, per-item status, retry policy, and result traceability.

## Module wrap-up

Choose a workflow or agent based on uncertainty and control needs. Validate tool inputs and outputs, bound loops and costs, and treat streaming and multimodal content as structured, failure-prone inputs rather than plain text.

## Self-check

**1.** Which prompt change fits wrong output shape, scope drift, or invented formatting?

<details>
<summary>Show answer</summary>

Use output constraints for wrong shape, clearer persistent instructions for scope drift, examples for invented formatting, and explicit edge cases for variant failures.

</details>

**2.** What must be preserved and paired when the assistant requests a tool?

<details>
<summary>Show answer</summary>

Validate and authorize the request, preserve the complete assistant content, and return a matching tool-result ID in the next user turn. Surface failures instead of returning success-shaped empty data.

</details>

**3.** When is a streamed tool call complete enough to parse and add to conversation history?

<details>
<summary>Show answer</summary>

Parse a tool input after its content block closes; add the assistant turn to history only after the terminal message-complete event.

</details>

**4.** How do pruning, compaction, clearing, and a subagent handoff differ in the context they preserve?

<details>
<summary>Show answer</summary>

Pruning removes a later branch, compaction summarizes a continuing task, clearing starts without prior conversation, and a subagent handoff returns only the explicitly supplied task context and result.

</details>

**5.** What termination, budget, approval, and per-item status controls belong in an agent or batch workflow?

<details>
<summary>Show answer</summary>

Enforce stop and resource limits in application code, constrain tools, gate consequential writes with human approval, and report each batch item's status with bounded retries.

</details>

**6.** What should an application do when retrieved sources do not support an answer?

<details>
<summary>Show answer</summary>

Report the missing evidence rather than inventing a claim. Preserve source identifiers, verify any citations, and enforce access checks independently of the model.

</details>
