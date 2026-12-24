# Developer · Module 4 — Production Engineering, Evals, and Security

Working behavior is only a starting point. Production systems need measurable acceptance criteria, regression tests and traces, explicit recovery behavior, sustainable budgets, and defensible security boundaries.

## Learning outcomes

Define measurable success criteria before implementation and select exact-match, code-based, or calibrated model-judge grading; test and trace unit-through-end-to-end behavior; distinguish retriable from terminal failures; instrument per-call cost, latency, and reliability budgets across agent workflows; and defend identity, secrets, data boundaries, and tools against prompt injection and other untrusted input.

## 1. Module Introduction

Production readiness means the system behaves acceptably across representative inputs and failures, not just a successful demonstration. Establish measurable criteria before tuning. Identify what evidence demonstrates correctness, safety, and operational health.

Before implementation, capture the intended output and acceptance criteria, recoverable and terminal failures, cost and latency ceilings, and the trust boundary in a short design record. Use that record to keep the evaluation, failure handling, budget instrumentation, and security controls aligned.

**Checkpoint:** Name one quality metric, one operational metric, and one security property for a model-backed feature.

## 2. Evals & Judges

An evaluation set represents tasks and edge cases that matter to users. Define expected properties and scoring rules before comparing systems. Include normal cases, boundary cases, adversarial inputs, and known failure examples while respecting data governance.

Automated judges can help assess open-ended output, but are themselves fallible. Calibrate them against human-reviewed examples, track disagreement, and use deterministic checks for properties that can be tested exactly. Do not let a single aggregate score hide a serious failure category.

Match grading to the output: use exact matching when there is only one acceptable form, code checks for properties such as valid JSON or required fields, and a calibrated model judge for open-ended qualities such as faithfulness. Keep the underlying cases and rubric fixed when comparing changes, and use human-reviewed examples to measure judge agreement.

**Exercise:** Build a small evaluation table with input, expected properties, severity, scoring method, and rationale. Include at least one case where a plausible answer is still unacceptable.

## 3. Testing & Tracing

Test the application boundary as well as model output: request construction, schema validation, tool authorization, state transitions, and error handling. Use stable fixtures where possible and avoid brittle assertions on wording when the requirement is semantic.

Traces should help reconstruct a request lifecycle: configuration identifiers, timing, outcome, tool events, and safe error metadata. Minimize or redact sensitive content. Correlate events without exposing secrets or retaining more user data than needed.

Cover the behavior at the appropriate level, from unit checks of deterministic helpers through functional and integration tests to end-to-end workflows. Record enough safe per-call information to identify where a regression occurred without turning traces into a repository of raw prompts or customer data.

**Exercise:** Define a trace record that can diagnose a repeated tool call without storing raw confidential prompts. Add a regression test for the discovered behavior.

## 4. Failure Handling & Model Selection

Plan for timeouts, network failures, rate limits, invalid requests, unavailable tools, malformed output, and interrupted streams. Retry only when appropriate, with bounded attempts and backoff; avoid retrying non-idempotent side effects blindly. Surface partial and failed outcomes honestly.

Select models by measured quality, latency, context needs, and cost for the task. Re-evaluate when models, prompts, or upstream dependencies change. Keep a safe fallback only when its behavior is understood and tested; do not silently downgrade in a way that violates the task's quality or safety requirements.

**Exercise:** Write a failure matrix with detection signal, retryability, recovery behavior, user-facing status, and telemetry for five failure types.

## 5. Cost & Orchestration

Budget the full workflow: model input and output, retries, tool calls, retrieval, and orchestration overhead. Track usage by feature or task with privacy-conscious identifiers. Establish per-request limits and alerts before traffic grows.

Reduce unnecessary work through context selection, appropriately sized outputs, caching only where correctness permits, and using simpler workflows for predictable tasks. Every optimization should preserve acceptance criteria; measure before and after.

**Exercise:** Estimate the cost drivers for an agent that performs several tool steps. Identify caps and the behavior when the budget is exhausted.

## 6. Security

Treat prompts and model outputs as untrusted. Enforce authentication, authorization, input validation, output encoding, and data access controls in ordinary application code. Do not rely on the model to enforce access policy or keep secrets safe.

Apply least privilege to tools and integrations. Separate read and write capabilities; validate arguments; require explicit approval for consequential operations; and audit the actual action result. Protect credentials, minimize sensitive data in context and logs, and define retention and incident procedures.

Prompt injection can appear in user input, retrieved documents, or tool results. Instruction hierarchy and delimiters help communicate intent but are not security controls by themselves. Restrict capabilities and verify every action at the application boundary.

**Exercise:** Threat-model a feature that summarizes retrieved documents and can create a ticket. Identify assets, trust boundaries, abuse cases, controls, and residual risks.

## 7. Cumulative Task

Take an existing model-backed workflow and prepare it for a production review. Submit:

- an evaluation set and acceptance thresholds;
- tests for schema, tool permission, and failure behavior;
- a trace design with data-minimization rules;
- a retry and recovery matrix;
- a cost budget and limit behavior;
- a threat model and security controls.

The review is complete only when each requirement has evidence and each known limitation has an owner or an explicit decision to accept the risk.

## 8. Key Takeaways

- Define success before tuning, and evaluate meaningful failure cases.
- Use deterministic tests for deterministic requirements and calibrated judgment for open-ended quality.
- Traces need to support diagnosis without becoming a sensitive-data repository.
- Retries, fallbacks, and budget limits must preserve truthful status and safety.
- Enforce security in application code and capability boundaries, not in prompt text alone.

## Self-check

1. Why can an aggregate evaluation score conceal an unacceptable regression?
2. When is retrying a failed tool action unsafe?
3. What kinds of information help diagnose a request without retaining raw prompts?
4. Which controls mitigate prompt injection beyond prompt wording?
5. What should happen when a workflow reaches its cost or step limit?
