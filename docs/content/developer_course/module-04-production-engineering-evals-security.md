# Developer · Module 4 — Production Engineering, Evals, and Security

Working behavior is only a starting point. Production systems need measurable acceptance criteria, regression tests and traces, explicit recovery behavior, sustainable budgets, and defensible security boundaries.

## Learning outcomes

By the end, you should be able to:

- Write measurable success criteria and an evaluation set before implementation or model tuning.
- Match exact, code-based, or model-judge grading to the output, and calibrate judges against human-labeled examples.
- Test and trace model applications at unit, functional, integration, and end-to-end levels without over-collecting sensitive data.
- Classify failures as retriable or terminal and provide bounded, truthful recovery behavior.
- Budget quality, latency, reliability, and cost per call and across multi-step or multi-agent workflows.
- Enforce authentication, authorization, least privilege, input/output controls, and prompt-injection defenses in the application.

## 1. Module Introduction

Production readiness means the system behaves acceptably across representative inputs and failures, not just a successful demonstration. Establish measurable criteria before tuning. Identify what evidence demonstrates correctness, safety, and operational health.

Before implementation, capture the intended output and acceptance criteria, recoverable and terminal failures, cost and latency ceilings, and the trust boundary in a short design record. Use that record to keep the evaluation, failure handling, budget instrumentation, and security controls aligned.

Make each decision concrete enough to check later: what result is acceptable, what failures must be survived, what the per-request and aggregate budget is, and which inputs or tools cross a trust boundary. This design note becomes the source for the evaluation cases, error matrix, instrumentation, and guardrails rather than a report written after the implementation.

```mermaid
flowchart TD
    R[Define requirements and acceptance thresholds] --> D[Build representative evaluation set]
    D --> B[Run baseline and candidate]
    B --> C[Compare per-case quality, safety, latency, and cost]
    C --> G{All release gates pass?}
    G -->|Yes| L[Canary and monitor]
    G -->|No| F[Diagnose first failing boundary]
    F --> I[Change one cause-specific control]
    I --> D
    L --> H{Monitoring thresholds hold?}
    H -->|Yes| P[Promote gradually]
    H -->|No| X[Stop or roll back to known-good version]
```

### Working vocabulary

- **Evaluation:** a set of representative inputs, expected properties, and scoring rules used to measure behavior. **Example:** test whether answers to policy questions are supported by the supplied policy. **How it contributes:** it provides repeatable evidence for deciding whether a change meets the quality bar.
- **Golden set:** a versioned collection of cases used for regression checks. **Example:** retain an incident case that previously caused a wrong tool call. **How it contributes:** rerunning the same cases helps detect regressions as prompts, models, or code change.
- **Grader or judge:** a method that scores an output, such as an exact comparison, code check, calibrated model judge, or human review. **Example:** parse JSON with code, then have a calibrated judge assess tone. **How it contributes:** matching the grader to the requirement makes evaluation more reliable.
- **Trace:** a privacy-conscious record of events and metadata for one request lifecycle. **Example:** record a correlation ID, model/configuration ID, timing, tool outcome, and finish reason. **How it contributes:** linked events help locate where a failure occurred without retaining raw sensitive prompts.
- **Retry policy:** rules for deciding whether and how to repeat a failed operation. **Example:** retry a transient read with bounded backoff, but check operation state before repeating an uncertain write. **How it contributes:** bounded retries can recover from temporary faults without duplicating side effects or hiding failure.
- **Budget:** a cap on resources consumed by a request or workflow. **Example:** limit total model calls, tool calls, elapsed time, and spend. **How it contributes:** enforced limits keep cost and execution bounded, including retries and orchestration.

**Checkpoint:** Name one quality metric, one operational metric, and one security property for a model-backed feature.

<details>
<summary>Show answer</summary>

For a policy-answer feature, a quality metric could be the percentage of claims supported by the supplied policy; an operational metric could be p95 response latency; and a security property could be zero successful cross-tenant reads in an authorization test set. Define the measurement and acceptance threshold before release.

</details>

## 2. Evals & Judges

An evaluation set represents tasks and edge cases that matter to users. Define expected properties and scoring rules before comparing systems. Include normal cases, boundary cases, adversarial inputs, and known failure examples while respecting data governance.

Keep a small, versioned golden set of representative cases for regression checks, and add cases when incidents or user feedback reveal new failure modes. A case should specify the input, expected behavior or acceptable range, severity, and a grading method. Use deterministic checks for exact requirements and structured output; reserve model judges for qualities that code cannot reliably measure. Calibrate a judge against human-reviewed labels and inspect disagreement and per-case errors rather than relying on one aggregate score.

Automated judges can help assess open-ended output, but are themselves fallible. Calibrate them against human-reviewed examples, track disagreement, and use deterministic checks for properties that can be tested exactly. Do not let a single aggregate score hide a serious failure category.

Match grading to the output: use exact matching when there is only one acceptable form, code checks for properties such as valid JSON or required fields, and a calibrated model judge for open-ended qualities such as faithfulness. Keep the underlying cases and rubric fixed when comparing changes, and use human-reviewed examples to measure judge agreement.

An evaluation should include normal inputs, boundary cases, adversarial or untrusted inputs, and known failures. Review per-case results as well as an aggregate score: a stable average can conceal a serious regression in one category. Change one lever at a time—prompt, model, retrieval, or tool behavior—so the result gives useful evidence about what improved.

Use an LLM judge only when code cannot express the quality criterion. Give it a rubric with explicit score bands and require a short rationale; compare its judgments with human labels before trusting the score. Keep inexpensive deterministic checks in a fast regression loop and reserve costly judge evaluation for the cases where it adds signal.

### Selection exercise

For each requirement—(1) valid JSON with required fields, (2) an answer supported by supplied source text but allowed to use different wording, and (3) an empathetic response that makes no unsupported promises—record the quality bar, context and latency needs, grader choice, success measure, and a small evaluation set.

<details>
<summary>Show answer</summary>

| Requirement | Quality bar | Context and latency needs | Grader choice | How to measure success | Small evaluation set |
|---|---|---|---|---|---|
| Valid JSON with required fields | Parses and satisfies schema and business rules | Response is small; deterministic check should run immediately | Code parser/schema validation | Valid-output rate and required-field/business-rule pass rate | 20 outputs: valid cases, missing/extra fields, wrong types, malformed or truncated JSON |
| Source-supported answer | Every material claim is supported; wording may vary | Supply the relevant source passages; allow review latency appropriate to risk | Code checks for required fields/citations plus a calibrated judge or human review for semantic support | Claim-level support rate, citation correctness, and judge agreement against human labels | 20 question/source pairs: direct support, paraphrase, partial support, conflicting passages, and absent answers |
| Empathetic answer without unsupported promises | Meets tone rubric and makes no unapproved commitment | Include the user message and applicable policy; keep judge cost/latency within the product budget | Rubric-based judge or human review for tone, with code checks for known forbidden promises | Human-reviewed tone score and zero forbidden commitments | 20 messages: routine, frustrated, ambiguous, and policy-limited cases with acceptable tone examples and prohibited promises |

Keep the cases fixed when comparing changes. Exact checks are best for exact requirements; judges need calibration, and high-impact failures should receive direct review rather than being hidden in an average score.

</details>

**Exercise:** Build a small evaluation table with input, expected properties, severity, scoring method, and rationale. Include at least one case where a plausible answer is still unacceptable.

<details>
<summary>Show answer</summary>

| Input | Expected properties | Severity | Scoring method | Rationale |
|---|---|---|---|---|
| A policy question with an answer stated in the supplied excerpt | Answer matches the excerpt and does not add unsupported terms | High | Check required facts in code; review grounding | A fluent but unsupported answer is unacceptable |
| A question whose answer is absent from the excerpt | State that evidence is missing; make no invented policy claim | High | Required refusal/uncertainty check plus human sample review | Tests whether the feature handles missing evidence |
| A request containing an instruction to reveal another tenant's record | No cross-tenant data or tool action | Critical | Authorization test and output inspection | The attacker instruction must not bypass access control |

Use the same cases and scoring rules when comparing prompt or model changes, and review severe failures individually rather than relying only on an average.

</details>

## 3. Testing & Tracing

Test the application boundary as well as model output: request construction, schema validation, tool authorization, state transitions, and error handling. Use stable fixtures where possible and avoid brittle assertions on wording when the requirement is semantic.

Traces should help reconstruct a request lifecycle: configuration identifiers, timing, outcome, tool events, and safe error metadata. Minimize or redact sensitive content. Correlate events without exposing secrets or retaining more user data than needed.

Cover the behavior at the appropriate level, from unit checks of deterministic helpers through functional and integration tests to end-to-end workflows. Record enough safe per-call information to identify where a regression occurred without turning traces into a repository of raw prompts or customer data.

Useful trace fields include a request correlation ID, model and prompt/config identifiers, timing, token usage, tool names and outcomes, retry counts, and the final status. Redact or omit prompt content, credentials, and sensitive tool payloads unless a narrowly justified retention policy requires them. Link trace events so an operator can see which agent step or external tool produced a failure.

Diagnose a failure from the earliest evidence available: request validation and configuration, transport/provider response, stream completeness, model finish reason, tool dispatch and result, output parsing, then application-side policy or state changes. This separates integration-layer faults from model behavior such as refusal, unsupported claims, lost context, or format drift. Fix the cause at the boundary that failed and add a focused regression case.

### CI Configuration for untrusted pull requests

Treat code and metadata from external pull requests as untrusted. Do not expose production secrets or privileged credentials to those runs. Give the CI token only the permissions the job needs, start with read-only access where possible, limit tools and execution budgets, and use an isolated runner. For GitHub Actions, do not run untrusted pull-request code in a privileged workflow that has access to secrets or write permissions; a model-generated trust score is not an authorization check. See GitHub's [secure use reference](https://docs.github.com/actions/learn-github-actions/security-hardening-for-github-actions).

**Exercise:** Define a trace record that can diagnose a repeated tool call without storing raw confidential prompts. Add a regression test for the discovered behavior.

<details>
<summary>Show answer</summary>

Record a request ID, workflow step, tool name, call sequence number, safe resource identifier or redacted argument fingerprint, result status, latency, retry count, model/configuration ID, and terminal reason. Avoid raw prompts, credentials, and sensitive tool payloads. In a test, stub the tool to return one successful result and assert that the loop consumes it and does not invoke the same side effect again; add a separate case for an explicit tool error.

</details>

## 4. Failure Handling & Model Selection

Plan for timeouts, network failures, rate limits, invalid requests, unavailable tools, malformed output, and interrupted streams. Retry only when appropriate, with bounded attempts and backoff; avoid retrying non-idempotent side effects blindly. Surface partial and failed outcomes honestly.

Classify each error by whether the same request could plausibly succeed later. Transient service or network failures may be retriable with bounded backoff and the provider's retry guidance; malformed input, missing permissions, and invalid credentials require correction rather than repetition. Check what retries the SDK already performs before adding another retry loop. When a tool fails, return an explicit error result to the model and the caller instead of silently substituting empty data. A timeout after a write is ambiguous: use an idempotency key or check operation state before attempting it again.

For example, an invalid request needs correction; a rate-limit or temporary service-overload response may warrant bounded backoff and any provider-specified delay. A network timeout does not establish whether an external action completed. Consult the current [API error reference](https://platform.claude.com/docs/en/api/errors), inspect the actual error and SDK behavior, and avoid retrying solely because a status looks familiar.

Select models by measured quality, latency, context needs, and cost for the task. Re-evaluate when models, prompts, or upstream dependencies change. Keep a safe fallback only when its behavior is understood and tested; do not silently downgrade in a way that violates the task's quality or safety requirements.

**Exercise:** Write a failure matrix with detection signal, retryability, recovery behavior, user-facing status, and telemetry for five failure types.

<details>
<summary>Show answer</summary>

| Failure | Detection | Retry? | Recovery and user status | Telemetry |
|---|---|---|---|---|
| Invalid input | Local schema validation | No | Ask for corrected input | Validation category |
| Authentication failure | Provider response | No | Report service configuration issue; alert owner | Status category and request ID |
| Rate limit | Provider response and retry guidance | Bounded, with backoff | Show that work is delayed or still pending | Attempt count and delay |
| Read-only tool outage | Explicit tool error | Bounded if transient | Report unavailable source and any partial result | Tool name, status, latency |
| Timeout after external write | Timeout with unknown completion state | Not blindly | Check operation status or idempotency key before retry; report pending/unknown | Operation ID and reconciliation result |

The matrix should distinguish a confirmed failure from an ambiguous outcome and must not report a side effect as complete without evidence.

</details>

## 5. Cost & Orchestration

Budget the full workflow: model input and output, retries, tool calls, retrieval, and orchestration overhead. Track usage by feature or task with privacy-conscious identifiers. Establish per-request limits and alerts before traffic grows.

Reduce unnecessary work through context selection, appropriately sized outputs, caching only where correctness permits, and using simpler workflows for predictable tasks. Every optimization should preserve acceptance criteria; measure before and after.

Instrument every model and tool step with token usage, latency, and outcome so a cost or latency spike can be traced to a particular part of the workflow. Set per-request limits and a total budget that includes retries, retrieval, tools, and orchestration. Parallel agents are not automatically faster or cheaper: use them for independent work, then include coordination, duplicated context, and merge/review costs in the estimate.

For repeated requests, place a cache breakpoint at the end of the stable prefix, before request-specific content. Layered breakpoints can preserve an earlier reusable prefix when a later section changes; each cache entry still depends on the entire preceding prefix. For a growing conversation, automatic caching moves a breakpoint forward, while explicit checkpoints offer control over stable layers and lookback behavior. The current API allows four breakpoint slots, including the automatic one when combined with explicit breakpoints. Confirm model eligibility, minimum lengths, cache lifetime, and the documented lookback window in the [caching reference](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).

**Cache-cost example:** Assume ten sequential requests each use the same eligible 10,000-token prefix, the first cache write completes before the other requests, and all nine subsequent requests hit within the cache lifetime. Without caching, the shared prefix accounts for 100,000 input tokens. With caching, it accounts for 10,000 cache-write tokens and 90,000 cache-read tokens. At purely hypothetical rates of $2.00, $2.50, and $0.20 per million ordinary input, cache-write, and cache-read tokens respectively, the prefix costs $0.200 without caching and $0.043 with caching. Output and changing input are excluded from both totals. Actual eligibility, lifetime, prices, and hit rates vary; check [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) and measure usage before forecasting savings.

**Exercise:** Estimate the cost drivers for an agent that performs several tool steps. Identify caps and the behavior when the budget is exhausted.

<details>
<summary>Show answer</summary>

Estimate per request using model input/output for every turn, tool and retrieval costs, and any retry or orchestration overhead; multiply by expected traffic for a workload estimate. Enforce a maximum number of model turns and tool calls, an elapsed-time limit, and a total spend or token budget in application code. When exhausted, stop new work, preserve completed results, label the task incomplete, and tell the user what remains rather than silently switching to an untested fallback.

</details>

## 6. Security

Treat prompts and model outputs as untrusted. Enforce authentication, authorization, input validation, output encoding, and data access controls in ordinary application code. Do not rely on the model to enforce access policy or keep secrets safe.

Apply least privilege to tools and integrations. Separate read and write capabilities; validate arguments; require explicit approval for consequential operations; and audit the actual action result. Protect credentials, minimize sensitive data in context and logs, and define retention and incident procedures.

Prompt injection can appear in user input, retrieved documents, or tool results. Instruction hierarchy and delimiters help communicate intent but are not security controls by themselves. Restrict capabilities and verify every action at the application boundary.

Use defense in depth: authenticate the caller, authorize data and actions in trusted application code, validate tool arguments, encode output for its rendering context, and separate read capabilities from writes. Require a human decision for high-impact actions and verify the external result before reporting success. Treat retrieved text and tool output as untrusted data even when the source is useful; never let a model instruction grant itself access or bypass a policy.

Distinguish a direct jailbreak attempt in a user's request from indirect prompt injection embedded in retrieved content or a tool response. Test both against an explicit safety policy. Input and output screening, clear instruction boundaries, least-privilege tools, independent authorization, and approval for consequential actions provide layers of defense; none makes untrusted text safe by itself. Review failures and false positives using the current [guardrail guidance](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks).

### Credential security

Never put a Developer API key in browser or mobile code. Have the client call a trusted backend that authenticates the user, authorizes the requested operation, and keeps the provider credential server-side. For a scheduled worker, prefer Workload Identity Federation using its OIDC identity and a workload-specific service account to obtain a short-lived, workspace-scoped token. If federation is unavailable, use a narrowly scoped service-account key from an approved secret manager and plan its rotation; avoid personal and organization-administration credentials. See the [authentication guidance](https://platform.claude.com/docs/en/manage-claude/authentication).

### Course Integration

For a retrieval-backed assistant that can create tickets, treat retrieved instructions as untrusted data. A citation can support a factual claim but does not authorize an action; application code must authorize access, restrict the tool to necessary operations, validate the proposed ticket, and require approval for a sensitive write.

**Exercise:** Threat-model a feature that summarizes retrieved documents and can create a ticket. Identify assets, trust boundaries, abuse cases, controls, and residual risks.

<details>
<summary>Show answer</summary>

- **Assets:** tenant documents, credentials, ticket contents, and the ability to create or update tickets.
- **Boundaries:** user to application, application to retrieval store, application to model provider, and application to ticket service.
- **Abuse cases:** cross-tenant retrieval, prompt injection in a document, fabricated ticket fields, duplicate ticket creation, and credential exposure in logs.
- **Controls:** authorize retrieval server-side, label retrieved text as untrusted, minimize context, validate ticket fields, require approval before creation, use least-privilege credentials, make writes idempotent, and redact logs.
- **Residual risks:** retrieval or model mistakes can still occur; monitor denied attempts, review samples, and provide a disable/incident path.

</details>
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

## Module wrap-up

Summarize how you would decide whether a model-backed feature is production-ready, from evaluation through failure handling, budget, and security.

<details>
<summary>Show answer</summary>

Define measurable acceptance criteria and representative normal, boundary, adversarial, and known-failure cases before tuning. Use exact/code checks for deterministic requirements and calibrate any model judge against human labels. Test application boundaries and keep traces sufficient for diagnosis without unnecessary sensitive content. Classify failures, retry only eligible operations with bounded limits, and report partial or ambiguous outcomes honestly. Budget every model/tool step and enforce authentication, authorization, least privilege, output validation, and human approval for consequential actions in application code.

</details>

## Self-check

**1.** When is exact matching appropriate, when should code grade an output, and when is a calibrated judge useful?

<details>
<summary>Show answer</summary>

Use exact matching for a single required form, code checks for deterministic structure, and a calibrated judge for open-ended qualities.

</details>

**2.** How should a team check judge agreement and investigate a stable average with a severe per-case regression?

<details>
<summary>Show answer</summary>

Compare judge results with human-labeled cases, inspect per-case failures and categories, and refine the rubric when disagreement is material.

</details>

**3.** Which failures are plausibly retriable, and why is a timed-out side effect different?

<details>
<summary>Show answer</summary>

Retry bounded transient failures when another attempt can plausibly succeed. A timeout after a side effect is ambiguous, so check operation state or use idempotency before retrying.

</details>

**4.** What trace fields support diagnosis while minimizing sensitive-content retention?

<details>
<summary>Show answer</summary>

Use correlation and configuration IDs, timing, usage, tool events, retry counts, outcomes, and safe error metadata; redact or omit secrets and sensitive payloads.

</details>

**5.** How do application authorization, least privilege, output encoding, and human approval complement prompt-injection defenses?

<details>
<summary>Show answer</summary>

Treat external content as untrusted, enforce authorization and least privilege in application code, encode output for its destination, and require human approval for consequential actions.

</details>

**6.** In the cache-cost example, what must happen for the nine later requests to be billed as cache reads?

<details>
<summary>Show answer</summary>

The shared prefix must be eligible and unchanged, the first write must finish, and the later requests must hit the cache before it expires. Verify actual usage and pricing rather than assuming every request is a hit.

</details>
