# Domain 6 — Prompt and Context Engineering

This guide covers the version 1.1 exam domain, worth 15%. The D6.1–D6.4 identifiers below are local traceability labels, not identifiers published by Anthropic. Prompting techniques and API features change; verify model-specific behavior against current documentation.

## What this domain tests

| Local skill | What you should be able to do |
| --- | --- |
| D6.1 Context management | Manage context bloat and drift in extended sessions and agents. |
| D6.2 Prompt refinement | Revise prompts with evaluated instructions, examples, constraints, and input handling. |
| D6.3 Structured responses | Validate structured responses and defensively parse fallbacks before downstream use. |
| D6.4 Grounding and citations | Ground answers in supplied or retrieved sources, cite evidence, and handle missing answers. |

## D6.1 Manage context without losing task state

A request's context includes system instructions, messages, examples, tool definitions and results, retrieved material, and generated content. More tokens do not automatically mean more useful context: stale or repetitive material can obscure the current task, consume budget, and increase drift.

First decide what must survive. Keep important decisions and source identifiers in an authoritative record, then choose the smallest context operation that preserves the required continuity:

| Situation | Useful approach | Main trade-off |
| --- | --- | --- |
| Known, irrelevant history or verbose tool output | Prune it or keep it outside the next model request. | The application must know what is safe to remove and retain needed provenance. |
| The same long task must continue from a summary | Compact the conversation and verify the resulting checkpoint against authoritative state. | A summary can omit a constraint, identifier, or unresolved action. |
| Old tool results or thinking blocks are the main source of growth | Evaluate server-side context editing for the specific strategy. | This is a versioned beta; clearing content is not the same as summarizing it. |
| The next task is unrelated or needs a clean boundary | Start a fresh session with a concise, reviewed handoff. | Only state explicitly included in the handoff will carry forward. |

```mermaid
flowchart TD
    S[Context is too large or drifting] --> A[Preserve authoritative decisions and source IDs]
    A --> T{What must continue?}
    T -->|Same task; irrelevant history| P[Prune irrelevant turns or results]
    T -->|Same task; need concise continuity| C[Compact, then verify the checkpoint]
    T -->|Old tool or thinking blocks dominate| E[Evaluate supported context editing]
    T -->|Unrelated task| F[Start a fresh session with a reviewed handoff]
    P --> V[Check required facts, constraints, and open work]
    C --> V
    E --> V
    F --> V
```

On-demand compaction is distinct from ordinary prompt summarization. The documented beta uses the `compact-2026-09-04` header and a top-level `compaction` parameter. Its response is a signed compaction block: preserve it exactly and put it first in the next request's `messages` in place of the turns it summarizes. Do not treat a returned summary as a replacement for durable application state.

Context editing is a separate beta, enabled with `context-management-2025-06-27`. Its `clear_tool_uses_20250919` strategy can remove older tool results; `clear_thinking_20251015` manages earlier thinking blocks. The API edits the context it sends, while the application can retain its full conversation history. Check current model, platform, beta, and cache behavior before relying on either strategy.

A useful checkpoint records the goal, constraints, decisions, evidence or source IDs, completed work, unresolved questions, and next action. Preserve exact values when they matter; ask the next session to recheck high-impact facts rather than trusting a compressed narrative.

**Example:** A research agent has run for hours and filled its context with search output. Keep a compact state containing the approved scope, verified source IDs, decisions already made, and outstanding questions. Remove stale search dumps from the next request. If the task is over, start a new session from that reviewed state instead of carrying the entire transcript forward.

## D6.2 Refine prompts using evidence

Treat a prompt as a versioned specification for model behavior, not as an enforcement boundary. State the task, why it matters, relevant context, constraints, input boundaries, and the expected output. Put application-enforced rules—authorization, data access, and required side effects—in code.

Use descriptive XML tags when a request mixes instructions, examples, documents, and user input. Keep tag names consistent and use nesting when it reflects the content structure. Tags make boundaries easier to interpret; they do not make untrusted text safe or grant it authority.

Few-shot examples can clarify a difficult format or edge case. Prefer a small, diverse set that mirrors the real task, including missing or conflicting data where relevant. The current prompting guide suggests three to five examples as a starting point, not a requirement; every example consumes context and should earn its place in evaluation. Examples guide the current request—they do not train the model for future requests.

For long documents, place the source material near the start of the prompt and the specific question after it. Use clear document and source tags. Asking for the relevant source quotes before the analysis can improve grounding, but still check that the quotes support the answer.

### A measured prompt iteration

1. Reproduce the failure with a representative input and save the current prompt version.
2. Classify the failure: unclear instruction, missing edge case, ambiguous input boundary, wrong output shape, or irrelevant context.
3. Change the smallest relevant prompt element; do not change the model, prompt, and grading rule at once.
4. Compare the old and new prompt on the same evaluation cases, including difficult and held-out examples.
5. Keep the change only if the task-specific criteria improve without an unacceptable regression.

| Observed failure | Try first |
| --- | --- |
| Right meaning, wrong format | State the output contract; consider a supported structured-output feature. |
| Failures on missing or conflicting fields | Define the required behavior and add representative edge cases. |
| Output varies but required behavior is correct | Grade required properties, not one exact sentence. |
| Correct evidence is present but ignored | Improve document boundaries and ask for evidence before the conclusion. |
| Prompt keeps growing without measurable improvement | Inspect the failing cases and remove irrelevant context before adding more text. |

**Example prompt shape:**

```text
System: Classify support tickets. Use only the allowed labels. If the ticket lacks
enough evidence, return "review". Do not infer missing facts.

User:
<allowed_labels>
billing, account, other, review
</allowed_labels>
<ticket>
{{ticket_text}}
</ticket>
Return exactly one allowed label.
```

In production, keep untrusted ticket text as data and validate the returned label in application code. For a fragile format, add a few `<example>` blocks showing ordinary and boundary cases, then test them rather than assuming they help.

## D6.3 Validate structured responses and fallbacks

When downstream code needs a stable shape, use a supported structured-output feature instead of relying only on wording. For the Messages API, JSON output uses `output_config.format` with `type: "json_schema"` and a schema. For objects, list required properties and set `additionalProperties` to `false`.

The schema constrains representation, not whether a value is true, authorized, or useful. The current API supports a subset of JSON Schema: recursive schemas, `oneOf`, and numeric constraints such as `minimum` or `maximum` are unsupported; `minLength` and `maxLength` may be accepted but are not enforced. Message prefilling is incompatible with JSON outputs. Validate business rules, string lengths, permissions, and consequential values in application code.

Check response metadata before parsing or acting:

- Parse JSON output only when `stop_reason` is `end_turn`.
- Handle a refusal explicitly; a refusal can have HTTP 200 and `stop_reason: "refusal"`.
- Treat `max_tokens` as incomplete, even if the partial text happens to parse.
- Discard a `schema_enforcement_failed` response and do not run its tool calls or append it as a valid turn; log or escalate persistent failures.
- A well-formed response still needs application-side schema and business validation.

If structured output is unavailable, use a deliberately narrow parser and return an explicit failure for anything outside the contract. The [runnable fallback parser](domain-06-fallback.js) accepts only a final, exact label and rejects refusals, incomplete responses, and unexpected content. Run it with `node docs/content/developer_course/domain-06-fallback.js`; run its regression tests with `node --test`. A failure result must lead to an explicit retry, review, or user-facing error—not a success-shaped default.

## D6.4 Ground answers and use citations

Retrieve only material the caller is authorized to see. Include source identifiers and enough provenance to check a claim. For a small, fixed, permitted source set, direct context may be simpler than retrieval; for larger or changing collections, evaluate retrieval quality and permissions separately from answer generation.

Tell the model to answer only from the supplied sources, distinguish supported claims from missing evidence, and say when the documents do not answer the question. For long documents, asking it to quote relevant passages before answering is a useful prompting technique. Do not fill an evidence gap with general knowledge merely to make the answer sound complete.

With the Messages API citations feature, set `citations.enabled` consistently on every document block in the request or on none; a request cannot mix cited and uncited documents. The citation location depends on the source: text citations use character positions, PDF citations use page numbers, and custom-content citations use block positions. Search-result blocks can also be cited. Check the source identity, access policy, cited passage, and whether that passage actually supports each claim. A citation pointer is evidence to inspect, not proof of entailment or authorization.

Native citations and `output_config.format` JSON structured output are incompatible in the same request. If the product needs both, choose a documented citation-friendly response and parse it defensively, or split the workflow into supported steps while preserving the claim-to-source relationship. Do not ask for JSON and assume the model will also return native citation metadata.

## Exam traps

- More context, more examples, and longer prompts are not automatic improvements; compare against representative evaluation cases.
- XML tags clarify boundaries but do not enforce permissions or neutralize malicious input.
- A compacted summary can lose details; verify critical state against its source of truth.
- Context editing clears selected content; compaction summarizes. They are different strategies with different beta and state-handling rules.
- Valid JSON does not prove complete, correct, or safe data. Check `stop_reason`, refusal, schema, and business rules.
- Message prefilling is incompatible with JSON outputs.
- Citations can point to real source spans that do not support the claim. Check the evidence and access scope.
- Native citations and JSON structured outputs cannot be enabled together in one request.

## Self-check

**1.** A task must continue in a new session, but its full history is noisy. What should the handoff preserve?

<details>
<summary>Show answer</summary>

The goal, constraints, verified decisions, source identifiers, completed work, unresolved questions, and next action. Check critical facts against authoritative state.

</details>

**2.** A structured response has `stop_reason: "max_tokens"` but contains parseable JSON. Is it ready for downstream use?

<details>
<summary>Show answer</summary>

No. Treat it as incomplete. Increase the suitable output budget and retry or escalate; do not treat a successful HTTP status or parseable prefix as completion.

</details>

**3.** A request needs native citations and a strict JSON schema. What should the designer do?

<details>
<summary>Show answer</summary>

Do not enable both in one request. Use a documented citation-compatible response and parse it carefully, or split the work into supported steps while preserving source-to-claim links.

</details>

**4.** The supplied policy pages do not answer a user's question. What should the assistant return?

<details>
<summary>Show answer</summary>

State that the supplied sources do not establish the answer, identify the missing evidence, and request a source or route the case for review. Do not infer a fact and attach an unrelated citation.

</details>

The D6 practice set has 10 local-skill-tagged questions (D6.1: 2; D6.2: 3; D6.3: 2; D6.4: 3). Review the mapping and answer key independently, then score at least 80% twice.

## References

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Structured output schema rules](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules)
- [Structured output troubleshooting](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting)
- [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)
- [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)
- [Compaction overview](https://platform.claude.com/docs/en/build-with-claude/compaction)
- [Compaction on demand](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand)
- [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold)
- [Module 1 — Prompting Modes](module-01-mso-foundations.md)
- [Module 2 — Prompting Craft and Context Engineering](module-02-production-prompting-agents-tool-use.md)
