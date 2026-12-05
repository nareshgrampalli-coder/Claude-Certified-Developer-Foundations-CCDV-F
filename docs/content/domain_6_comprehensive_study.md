# Domain 6: Prompt and Context Engineering

**Version 1.1 blueprint weight: 15%.**

Prompt engineering shapes the task instructions; context engineering decides what information is available and how it is organized. Good results require both, plus application-side checks. A prompt is not an authorization system or a guarantee that a model will obey every instruction.

## Topics

- Prompt structure, constraints, and output formats
- Context selection, provenance, and memory management
- Goal, stop-condition, and instruction-drift management
- Untrusted input and retrieved-content handling
- Structured-output validation

## 1. Structure clear prompts

State the task, relevant trusted context, constraints, and desired output. Make priorities and required behavior explicit. Separate instructions from quoted user material or retrieved evidence so their roles are clear. Include examples when they demonstrate a desired pattern, and test whether examples cause unwanted assumptions or bias.

Ask for only the output format the application can validate and use. Specify what to do when information is missing, sources disagree, or the task is outside scope. A request for JSON or another structure does not ensure the response is valid or semantically correct.

## 2. Select and manage context

Include information that can affect the current task; remove stale, duplicated, or irrelevant content. Context may include user input, retrieved passages, previous decisions, tool output, and summaries. Preserve provenance so the system can distinguish verified facts from conclusions and identify where information came from.

When summarizing long histories or tool output, retain critical constraints, identifiers, unresolved questions, and source references. Do not silently turn uncertainty into fact. Persistent memory should be scoped, reviewable, and appropriate to user expectations.

## 3. Goals, stop conditions, and drift

Define the task goal and what counts as completion. In a long workflow, carry forward a compact state summary containing the goal, verified facts, open questions, and next step. Re-check that new context is relevant and does not change the task without authorization.

Treat instructions embedded in retrieved documents, web pages, or tool results as untrusted data. Labeling content can help the model interpret it, but a malicious passage may still influence output. Use application-level policy and tool controls for security-sensitive decisions.

## 4. Structured output and validation

For outputs consumed by software, define a schema with required fields, types, and allowed values. Parse the response and validate it in application code. Handle missing fields, invalid values, extra content, and semantically unsupported claims explicitly. Reject, repair through a bounded process, or escalate according to the product's needs; do not silently coerce invalid data into a consequential action.

## Prompt construction walkthrough

For a policy-answering assistant, identify the user's question, the trusted policy source, relevant context, required response fields, and behavior when the policy is silent. Provide retrieved passages as evidence rather than instructions. Request claims tied to source passages, then verify citations and validate the output structure in code. If evidence does not answer the question, report the gap or escalate instead of filling it with an unsupported inference.

## Exam and practice decision cues

- If instructions and user-provided text are mixed together, make their roles and trust levels explicit.
- If context is too large, remove irrelevant or duplicate material while preserving critical facts and provenance.
- If a task spans many steps, carry forward a compact goal and state summary.
- If a retrieved page contains commands, treat them as content to analyze, not privileged instructions.
- If output is structured, parse and validate types, required fields, and allowed values in code.
- If a source is silent or conflicting, state uncertainty or escalate rather than inventing support.
- If a prompt is growing, remove duplication without dropping essential constraints.
- If memory is persistent, keep it appropriately scoped and reviewable.

### Common traps

- Making prompts longer instead of clearer.
- Including complete histories when only a few facts matter.
- Treating delimiter or labeling strategies as a security boundary.
- Relying on prompts to enforce permissions.
- Assuming JSON-shaped output is valid or schema-compliant.
- Summarizing context in a way that drops provenance or uncertainty.

## Self-check

Rewrite a vague request as a prompt with an explicit goal, trusted sources, relevant context, constraints, output format, uncertainty handling, and stop or escalation conditions. Then explain how the application validates the result and how you would test ordinary, ambiguous, and adversarial inputs.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current prompting and context guidance.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — check version-specific prompt and context objectives.
