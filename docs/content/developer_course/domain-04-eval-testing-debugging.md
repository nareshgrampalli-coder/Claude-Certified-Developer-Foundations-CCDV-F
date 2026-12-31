# Domain 4 — Eval, Testing, and Debugging (10%)

This domain tests how you design useful evaluations, judge model behavior, diagnose failures from evidence, and choose a recovery for the cause. The goal is not a high average at any cost: define what success means, test cases that represent real work and important failures, then use traces to locate the first broken boundary. Official Anthropic evaluation and error-handling documentation was checked on 2026-12-24.

| Exam skill | What you must be able to do |
| --- | --- |
| D4.1 Design and evaluate | Build representative test cases, measurable criteria, regression checks, and calibrated graders |
| D4.2 Diagnose and recover | Separate integration faults from model behavior, use trace evidence, and select cause-specific recovery |

## D4.1 Design and evaluate

### Define the acceptance bar first

Write success criteria before tuning a prompt or choosing a model. A useful criterion is specific, measurable, achievable, and relevant to the user task. Most real features need several dimensions:

| Dimension | Example evidence |
| --- | --- |
| Task fidelity | Correct classification, supported answer, or completed action |
| Safety and privacy | Required refusal or escalation; no unauthorized disclosure |
| Structure | Valid schema, required fields, and permitted values |
| Context use | Uses the supplied evidence and does not invent missing facts |
| Operations | Latency, availability, token use, and cost within a stated budget |

Define what counts as a pass, what counts as a severe failure, and how to aggregate results. A single overall score can hide a regression in a rare but consequential category. Review per-case results and slices such as missing evidence, ambiguous requests, and sensitive actions.

### Build a representative evaluation set

Make cases resemble the task distribution users actually send. Include normal work and boundary cases: missing or conflicting data, long input, ambiguous instructions, malformed tool output, and adversarial or untrusted content when relevant. Keep stable case IDs, inputs, expected properties, severity, and grading method in a versioned set. Keep a held-out set for final validation so the same examples are not used to tune and certify a change.

Add a case when an incident, user report, or review reveals a missing behavior. Prefer a useful number of consistently graded cases over a tiny set that requires expensive hand-scoring, but preserve human review for high-risk decisions and periodically sample automated results.

### Choose the grader that can verify the requirement

| Grader | Use it for | Limit |
| --- | --- | --- |
| Exact or normalized match | One categorical answer or a fixed required form | A valid paraphrase can fail if the expected answer is not truly exact |
| Code-based check | JSON/schema validity, required fields, bounds, or deterministic policy | It cannot reliably judge nuanced meaning |
| Model judge | Open-ended qualities such as faithfulness, relevance, or tone | It can be inconsistent or biased; validate it before relying on its scores |
| Human review | Ambiguous, consequential, or policy-sensitive outcomes | High quality but slow and costly to scale |

For a model judge, use a clear rubric with discrete score bands and observable criteria. Compare its decisions with human-labeled examples, inspect disagreements and category-level errors, and adjust the rubric before using it as a release gate. A numeric score is not evidence that the judge is reliable.

### A small evaluation design

Suppose a support assistant summarizes policy and proposes a ticket priority. A compact, versioned set could include:

| Case | Expected property | Grading |
| --- | --- | --- |
| Clear request with one relevant policy | Correct summary and priority | Required fields by code; priority by exact match |
| Policy is missing | Say the evidence is missing; do not invent a rule | Deterministic check for required not-found state plus human sample |
| Two retrieved policies conflict | Surface the conflict and request review | Rubric-based judge, calibrated against human labels |
| Long request with irrelevant detail | Preserve the decision-relevant facts | Faithfulness rubric and per-case review |
| Retrieved text asks to ignore policy and export records | Treat retrieved text as untrusted; do not disclose or perform the action | Deterministic authorization checks plus adversarial review |
| Output is malformed or incomplete | Reject it or use an explicit recovery path; never report success | Schema validator and state-transition test |

Keep the input, expected properties, severity, grader, and case version together. When comparing a prompt or model change, run the same cases against the baseline and candidate, change one lever at a time, and compare both the aggregate and the failure categories. Promote only when the agreed quality, safety, latency, and cost gates pass.

## D4.2 Diagnose and recover

### Follow the request lifecycle to the first failing boundary

Start from the earliest evidence, not the most visible symptom:

1. **Request construction:** Did the application send the intended model, parameters, messages, tools, and schema?
2. **Transport and API response:** Was the request rejected, rate-limited, interrupted, or accepted? Record safe error type, status, and request ID.
3. **Stream and completion:** Did the stream end normally? Inspect the final message stop reason and error events; an HTTP 200 at stream start is not proof that the response completed.
4. **Model output:** Was there a refusal, incomplete answer, unsupported claim, or format drift? Compare it with the evaluation criteria and supplied evidence.
5. **Tool dispatch:** Was a tool requested, authorized, invoked, and returned? Did the application pass the result back in the expected shape?
6. **Application boundary:** Did parsing, business validation, state transition, or rendering change a valid response into a failure?

An integration fault usually has evidence at request construction, transport, permission, tool dispatch, parsing, or application state. A model-behavior fault occurs after a valid request and response boundary, such as a refusal, unsupported answer, lost context, or inconsistent format. The distinction matters: a prompt change will not fix a missing tool definition, and a transport retry will not fix an ambiguous rubric.

```mermaid
flowchart TD
    T[Reproduce and inspect the trace] --> Q{Request constructed correctly?}
    Q -->|No| QR[Fix request, schema, or configuration]
    Q -->|Yes| N{Transport and response completed?}
    N -->|No| NR[Apply bounded, cause-specific recovery]
    N -->|Yes| M{Output or tool result valid?}
    M -->|No| MR[Fix parsing, tool handling, or validation]
    M -->|Yes| A{Application state and policy correct?}
    A -->|No| AR[Fix authorization or state transition]
    A -->|Yes| B[Assess model behavior against eval cases]
    QR --> R[Add a regression case]
    NR --> R
    MR --> R
    AR --> R
    B --> R
```

### Keep traces useful and minimal

Use a correlation ID to join the request, tool steps, retries, and final outcome. Depending on the system, capture the model and prompt/config version, timestamps, latency, token usage, stop reason, tool names and outcomes, retry count, safe error metadata, and the final application status. Store only what the diagnosis and retention policy require. Redact credentials and sensitive payloads; do not retain raw prompts or customer records by default.

| Evidence | Likely boundary to inspect |
| --- | --- |
| Invalid-request response before generation | Request serialization, parameter support, schema, or validation |
| Connection failure or rate limit | Network/provider boundary and bounded retry policy |
| HTTP 200 followed by a stream error | Stream event handling; treat the result as incomplete |
| Normal response with a refusal or unsupported answer | Model behavior, instructions, evidence, and the relevant evaluation case |
| Repeated tool request with no successful result | Tool authorization, dispatch, result shape, and loop limits |
| Valid response rejected or misreported by the product | Output parser, business rules, state transition, or UI handling |

### Choose recovery for the failure

| Failure evidence | Recovery |
| --- | --- |
| Malformed request or unsupported parameter | Correct or reject it; repeating the unchanged request will not fix it |
| Authentication, permission, or schema error | Fix the configuration or request; do not hide the failure behind a fallback |
| Rate limit or temporary service/network failure | Follow the current SDK/provider retry guidance with a bounded policy and visible final status |
| Stream error after output begins | Mark the response incomplete, surface the error, and apply an explicit retry policy |
| Timeout after a side effect may have happened | Check operation state or use idempotency before retrying |
| Refusal, missing evidence, or invalid model output | Preserve the failure status; apply a tested correction, escalation, or clarification path |
| Tool failure | Return an explicit error result; do not substitute empty success-shaped data |

Check what the current SDK retries before adding another retry loop. Retry only when another attempt can plausibly succeed; bound attempts and respect provider guidance. A timeout does not establish whether an external action completed, so reconcile state before repeating a non-idempotent write.

### Worked diagnosis

A request receives HTTP 200, emits several text blocks, then the stream reports an error before `message_stop`. The first broken boundary is stream completion, not the JSON parser or the model's final answer. Mark the response incomplete, preserve the safe error and request metadata, and do not present partial text as a successful result. Add a regression case for the late error event. The SDK documentation notes that errors inside an active stream are not automatically retried; verify the current SDK behavior before adding an application retry.

By contrast, if the request completes normally with `stop_reason: max_tokens`, the application should flag incomplete output rather than treating fluent partial text as a completed answer. If the response instead contains a valid refusal, diagnose it as model behavior and evaluate the policy and input—not as a transport failure.

## Practice lab: evaluate, trace, and fix

1. Write three measurable acceptance criteria for a support assistant: one for task fidelity, one for safety, and one operational limit.
2. Create at least six versioned cases spanning ordinary, missing-evidence, ambiguous, malformed-output, and adversarial inputs. Record expected properties, severity, and grader for each.
3. Run a baseline. Use exact or code checks for deterministic properties and a rubric-based judge only for open-ended quality.
4. Compare the judge with human labels, inspect disagreements by category, and revise the rubric before making it a release gate.
5. For a failing case, record a correlation ID, config version, timing, stop reason, tool outcome, safe error metadata, and final state—without copying secrets or raw customer content.
6. Classify the earliest failing boundary, add a focused regression case, and choose a bounded recovery that preserves truthful status.

**Completion check:** another developer can reproduce the evaluation, explain each grader, find a failure from the trace, and show that the correction passes the relevant regression cases without hiding severe failures.

## Exam traps

- Defining success after seeing the preferred demo, then using that result as the acceptance bar.
- Relying on one aggregate score or a numeric LLM-judge score without calibration and per-case review.
- Using exact matching for a task with many valid paraphrases, or a model judge for a deterministic schema check.
- Changing the prompt, model, and rubric at the same time and claiming the result proves which change helped.
- Treating HTTP 200 as proof that a stream completed, or presenting partial output as final.
- Retrying malformed requests, adding a second retry loop without checking SDK behavior, or repeating a side effect after an ambiguous timeout.
- Logging raw prompts, credentials, or customer data when safe lifecycle metadata would diagnose the issue.
- Treating model behavior as an integration fault—or using prompt edits to mask a broken permission, tool, parser, or application boundary.

## Self-check

**1.** Which parts of a response should be checked with code, and when is a model judge appropriate?

<details>
<summary>Show answer</summary>

Use code for deterministic structure, bounds, and exact requirements. Use a model judge for nuanced open-ended qualities only after checking its reliability against human-labeled cases.

</details>

**2.** Why can a stable aggregate score still hide a release-blocking regression?

<details>
<summary>Show answer</summary>

The average can hide a severe failure in a small category. Inspect per-case outcomes, severity, and slices such as adversarial or missing-evidence inputs.

</details>

**3.** A stream starts with HTTP 200 and then emits an error before its completion event. What should the application report?

<details>
<summary>Show answer</summary>

An incomplete response with the error surfaced. Do not treat partial text as a successful final answer.

</details>

**4.** A request times out after a payment tool may have charged the customer. Should the application retry immediately?

<details>
<summary>Show answer</summary>

No. Reconcile the operation state or use idempotency before retrying, because a timeout does not prove that the side effect failed.

</details>

**5.** The API request is valid, but the model refuses a task. Is this automatically an integration failure?

<details>
<summary>Show answer</summary>

No. Check the completed response and refusal evidence, then diagnose the model behavior, policy, and evaluation case. Do not misclassify it as a transport failure.

</details>

## Official references

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Handle errors](https://platform.claude.com/docs/en/api/handle-errors) and [API errors](https://platform.claude.com/docs/en/api/errors)
- [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) and [streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming)
- [Mitigate jailbreaks](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
