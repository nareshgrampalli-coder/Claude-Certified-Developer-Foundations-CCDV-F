# Developer · Module 2 — Production-Grade Prompting, Agents & Tool-use

Programmatically using Claude requires more than a good interactive prompt. This module covers reliable prompting, tool interfaces, streaming, context management, agent control flow, memory, and multimodal or batch inputs.

## Learning outcomes

Diagnose prompt failures and apply system prompts, XML boundaries, examples, and output constraints; configure extended thinking appropriately; define disambiguated tool schemas and correctly pair tool-use and tool-result blocks; assemble streams only after completion; manage context with pruning, compaction, clearing, or scoped subagent handoffs; build bounded agents with human approval for irreversible actions; and choose appropriate persistence, Files API, multimodal, and batch patterns.

## 1. Orientation

An application owns the control flow around the model. Decide what the model may propose, what the application must validate, and which actions require user approval. Build reliability into the surrounding program rather than relying on prompt wording alone.

**Checkpoint:** Draw the boundary between model-generated decisions and application-enforced rules for one feature.

## 2. Prompting Craft

### Make requirements operational

State the task, relevant context, constraints, and what a successful result looks like. Separate instructions from supplied data, especially when that data may contain adversarial or irrelevant text. Do not treat user-provided content as a higher-priority instruction.

### Use examples and output contracts

Use examples to clarify conventions and edge cases. If downstream code needs a specific structure, describe the schema and still validate the returned data in code. Handle missing, malformed, or unexpected fields explicitly.

Diagnose the failure before lengthening a prompt: wrong shape calls for an output constraint, scope drift calls for a clearer persistent instruction, and a correctly understood task with invented formatting may need examples. Use explicit boundaries such as descriptive XML tags when instructions and supplied data appear together. Treat structured-output features as an additional API contract, not a replacement for validating results.

### Iterate from failures

Keep representative inputs and observed failure cases. Change one prompt element at a time where practical, and compare outputs against a rubric rather than selecting the most appealing response.

**Exercise:** Create a prompt for extracting named fields from noisy text. Test missing values, conflicting values, and irrelevant embedded instructions.

## 3. Extended Thinking

Some complex tasks can benefit from model configurations that support more deliberate reasoning. Use current API documentation for the supported parameters and response behavior. More reasoning may consume additional time or budget, and it does not replace verification.

Keep the user-facing result focused on the required answer. Establish limits appropriate to the task, measure quality and latency, and compare against a simpler configuration before adopting a more expensive one.

**Exercise:** Define a small set of multi-step tasks and compare quality, latency, and usage under two supported configurations. Record the acceptance criteria before running the comparison.

## 4. Tool-use and Schema Design

### Tools as typed capabilities

A tool definition communicates a name, purpose, and input schema. Make descriptions precise, fields narrowly scoped, and required values explicit. Validate tool inputs in application code even when a schema is supplied.

### The tool cycle

The model may request a tool call; the application checks that it is permitted, validates the arguments, executes the capability, and returns a result in the expected conversation format. A tool request is not itself proof that the action occurred. Handle tool errors and repeated or invalid requests without silently reporting success.

Tool definitions need a specific name, a description that says when to use the tool and when not to use it, and an input schema with only genuinely required fields. In a Messages API conversation, preserve the assistant's full content blocks; return each tool result in the next user turn with the matching tool-use ID. Run dependent calls sequentially, and parallelize independent calls only when the application can safely do so.

### Least privilege

Expose only actions necessary for the task. Separate read-only capabilities from actions that change state. For consequential operations, require policy checks or human confirmation outside the model.

**Exercise:** Design a read-only lookup tool and a state-changing tool. Specify schemas, validation rules, permission checks, and error responses for each.

## 5. Streaming Responses

Streaming sends response content incrementally, allowing an interface to display progress sooner. A stream is not necessarily a complete or valid final result until its terminal event and response metadata have been handled.

Consume events according to the current API's documented event types. Handle interrupted connections, cancellation, partial output, tool-use events, and final completion. Do not execute side effects based on incomplete streamed text.

Assemble content by block index and wait for each block to close before parsing streamed tool arguments. Treat the turn as complete only after the documented terminal message event; if a stream is interrupted first, discard the partial turn rather than adding malformed content to conversation history. Check the final stop reason before entering another tool-use cycle.

**Exercise:** Draw a streaming state machine with states for connecting, receiving, completed, cancelled, and failed. Identify what the UI displays in each state.

## 6. Context Engineering

### Curate, don't accumulate

Context should contain information useful to the current task: instructions, user input, relevant history, retrieved references, and tool results. Unrelated or stale history can obscure important requirements and consume limited capacity.

### Retrieval and boundaries

Retrieve relevant source material when appropriate and preserve enough provenance to verify claims. Clearly separate retrieved or user-supplied content from trusted instructions. Apply access controls before retrieval; the model is not an authorization layer.

### Compaction and summarization

When carrying a long task across turns, summarize decisions, constraints, and unresolved work rather than blindly retaining every message. Summaries can lose details, so preserve authoritative state and re-check critical facts.

Choose the context-management action to fit the task: prune an unproductive branch, compact when continuing the same task with a concise state summary, clear history when starting unrelated work, or hand an independent subtask to a scoped subagent. For recurring stable prompts and tool definitions, consider prompt caching; use token counting to check context pressure before a request. Retrieval quality also depends on chunk boundaries, matching, and how retrieved material is assembled into the prompt.

**Exercise:** Given a long conversation, create a compact task state containing goal, constraints, decisions, evidence, and open questions. Compare it with the original before using it as context.

## 7. Agent Construction

An agent combines model decisions with tools and a control loop. Build a bounded loop with explicit termination conditions, a maximum work budget, tool allow-lists, and observable outcomes. Prefer a deterministic workflow when the steps are known; use agentic choice when adapting to uncertain intermediate results is valuable.

### Core loop

1. Provide the task and permitted capabilities.
2. Obtain a model response.
3. Validate whether it is a final response or a requested action.
4. Authorize and execute permitted actions.
5. Return results and continue only within defined limits.
6. Stop, report status, and surface unresolved errors.

Do not let a model grant itself permissions, expand its own tools, or declare an external side effect successful without application evidence.

**Exercise:** Implement or pseudocode a bounded agent for a read-only research task. Include a termination rule, tool-call limit, error path, and final evidence summary.

## 8. Agent Memory

Distinguish short-lived conversation context from durable application state. Persist only information that is useful and appropriate, define its source and lifetime, and provide update or deletion behavior. Treat retrieved memory as data that may be stale or incorrect; verify it before high-impact use.

Avoid storing secrets or unnecessary sensitive information in model context or agent memory. Apply access controls and retention rules in the application.

**Exercise:** Define a memory record for a project assistant. Specify fields, provenance, expiry/update behavior, and which data must never be stored.

## 9. Cumulative Debug Task

A support agent sometimes repeats a tool call, occasionally produces malformed output, and can stream a partial answer before the connection fails.

Investigate in layers: reproduce with a recorded input; inspect request and response events; check schema validation and tool results; review loop termination and retry behavior; then add a regression case for each confirmed failure. Make user-visible status distinguish completed, partial, and failed work.

**Deliverable:** A short incident note with reproduction steps, root cause, fix, tests, and remaining risks.

## 10. Multimodal and Batch Ingestion

Multimodal requests can include non-text inputs such as images or other supported media. Confirm supported formats, size limits, and interpretation behavior in current documentation. Validate and minimize uploads, respect user consent and data handling rules, and do not assume that a model can reliably infer every detail from media.

Use the documented message-block structure for images and PDFs, and consider a file API when assets need to be reused rather than retransmitted. Batch processing can suit independent workloads where asynchronous completion is acceptable. Design for partial failures, retries, idempotency, result association, and delayed completion. Use the current API contract rather than assuming batch behavior matches synchronous requests.

**Exercise:** Design an ingestion path for a set of documents and images. Include validation, privacy controls, per-item status, retry policy, and result traceability.

## Module wrap-up

Choose a workflow or agent based on uncertainty and control needs. Validate tool inputs and outputs, bound loops and costs, and treat streaming and multimodal content as structured, failure-prone inputs rather than plain text.

## Self-check

1. What must application code verify before executing a requested tool?
2. Why should partial streamed content not trigger a side effect?
3. Name two signals that a deterministic workflow is preferable to an agent.
4. What information belongs in a task summary when context is compacted?
5. How should a batch ingestion system represent partial failures?
