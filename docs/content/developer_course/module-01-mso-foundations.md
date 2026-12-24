# Developer · Module 1 — MSO Foundations

Before writing code against Claude, learn the vocabulary and mechanics that shape model behavior. This module establishes the model, reasoning, prompting, and technical foundations used throughout the course.

## Learning outcomes

By the end, you should be able to explain tokens, context-window budgeting, sampling, and non-determinism; distinguish model selection from per-request reasoning settings; choose zero-, one-, or few-shot prompting against quality and token cost; and select between SDK or REST calls, synchronous responses, streaming, async concurrency, and offline batches.

## 1. Orientation

### What you are building

A Claude-powered application is a system, not just a prompt. Its behavior depends on the selected model, instructions, conversation history, tools, application logic, and the way outputs are validated and presented. Keep those responsibilities distinct when diagnosing a surprising result.

### Working vocabulary

- **Model:** the learned system that generates a continuation from input.
- **Token:** a unit used to represent input and output; token counts are not the same as words or characters.
- **Context:** the information available to the model for a particular request.
- **Message:** a role-labelled part of a conversation, such as a user or assistant turn.
- **Inference:** generating a response from a model given a request.

**Checkpoint:** In one sentence each, distinguish the model, the prompt, and the application surrounding the model.

## 2. How LLMs Behave

### Generation, not lookup

A language model generates likely next tokens conditioned on its input. Fluent output is not proof that a claim is true, that a tool ran, or that a task completed. Treat generated content as a proposal to evaluate against the task and available evidence.

### Context and limits

The model can use only information supplied in the current request context and information it can obtain through explicitly available mechanisms. Long inputs consume context capacity and can make relevant details harder to use. Applications should select relevant information rather than assume that adding more text always improves results.

### Variability and reliability

Generation settings and the task itself influence variation. Even when a request appears deterministic, ambiguous instructions, incomplete context, and model updates can change results. For critical outputs, constrain the task, validate the response, and test representative cases instead of relying on a single successful example.

### Practical exercise

Give a model a short factual task twice: once with no supplied source and once with a small source excerpt. Compare the answers. Mark which statements are supported by the excerpt and which would need independent verification.

## 3. Models & Reasoning

### Match capability to work

Different models and model configurations can trade off quality, latency, and cost. Choose against the actual task: complexity, required accuracy, response time, input size, and operational budget. Avoid assuming that the largest or newest option is automatically the right choice.

### Reasoning is not a correctness certificate

Some tasks benefit from allowing more deliberate reasoning, but a detailed explanation can still be mistaken. Separate internal problem-solving needs from the answer format your application requires. Assess outcomes using tests, grounded evidence, or explicit acceptance criteria.

Model selection and reasoning settings are separate decisions: select the model against the task's quality, latency, context, and cost needs, then enable supported reasoning depth only when the task benefits from it. Check current model and API documentation before relying on specific model tiers or request parameters.

### Selection exercise

For three tasks—classification, summarizing a long document, and planning a multi-step operation—list the quality bar, latency tolerance, context needs, and how you would measure success. Use those constraints to justify a model/configuration choice, then verify it with a small evaluation set.

## 4. Prompting Modes

### Direct instructions

Use a direct prompt when the task and expected response are simple. State the action, relevant context, constraints, and output expectation. Avoid burying the actual request in unrelated prose.

### Examples and structured inputs

Examples can demonstrate a pattern when a description alone is ambiguous. Use representative examples, including boundary cases, and ensure the examples do not conflict with the written rules. Delimit untrusted or quoted content so it is clear which text is instruction and which is data.

Zero-shot prompting uses instructions without examples; one-shot adds one input-output example; few-shot adds several. Examples consume tokens on every request, so start with the simplest mode that meets the evaluation bar and add examples only when they clarify a format, convention, or edge case.

### Systematic prompt structure

A useful prompt often separates role or task framing, instructions, context, examples, and the current user input. This is a design aid, not a required magic template. Prefer the shortest structure that reliably communicates the task and constraints.

### Practical exercise

Turn an ambiguous request into a prompt with an explicit objective, supplied context, constraints, and a response shape. Test it against one normal input and one edge case; revise based on observed failures rather than intuition alone.

## 5. Technical Substrate

### Request lifecycle

A typical application constructs a request from messages and configuration, sends it through an SDK or HTTP client, receives a response, and then decides what to do with it. The model response is data to parse and handle—not an instruction to bypass application policy.

### Operational basics

- Keep credentials on a trusted server side; do not ship secret API keys in browser code.
- Set explicit timeouts and handle transport, authentication, rate-limit, and server errors.
- Inspect the response structure and finish reason using current API documentation.
- Track usage and latency with privacy-conscious metadata.
- Validate any structured output before it affects application state.

An official SDK and a direct REST client reach the same API; the SDK generally handles request construction and response parsing. Use a synchronous response when waiting for the complete result is acceptable, stream when a person benefits from seeing long output arrive incrementally, and use async/await for non-blocking real-time concurrency. For offline bulk work where users can wait, a batch API can be a better fit than a synchronous call loop.

### Practical exercise

Sketch a minimal request lifecycle for a small feature. Identify where input validation, credential access, timeout handling, response validation, user-facing errors, and usage logging belong.

## Module wrap-up

You should now be able to explain why fluent output is not guaranteed truth, why context selection matters, and how model, prompt, and application responsibilities differ. Before continuing, summarize the request lifecycle and name at least three failure cases your application must handle.

## Self-check

1. Why is generated confidence or fluency insufficient evidence of correctness?
2. What factors besides model choice affect application behavior?
3. When might examples help more than additional prose?
4. Where should API credentials be held in a typical web application?
5. What would you measure before deciding a model is suitable for a task?
