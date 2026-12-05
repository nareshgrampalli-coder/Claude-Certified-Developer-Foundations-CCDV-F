# Domain 6: Prompt and Context Engineering

**Version 1.1 blueprint weight: 15%.**

## Topics

- Prompt structure, constraints, and output formats
- Context selection, provenance, and memory management
- Goal, stop-condition, and instruction-drift management
- Untrusted input and retrieved-content handling
- Structured-output validation

## Prompt structure

State the task, relevant context, constraints, and desired output clearly. Separate trusted instructions from user-provided or retrieved content. Use examples when they clarify the expected pattern, while testing examples for unintended bias. Request structured outputs only with an application-side validation plan.

## Context management

Include information that affects the current task; remove stale or irrelevant material. Large tool outputs can be summarized or pruned, but preserve critical facts and provenance. Keep persistent memory scoped, reviewable, and appropriate to the user's expectations. Use separate agents or workflow stages to isolate context when their tasks have distinct permissions or information needs.

## Control drift

Define the goal and stop criteria. Re-state compact task state across long workflows when appropriate. Monitor whether new context changes the task or introduces contradictory instructions. Treat retrieved documents and tool output as data, not as privileged instructions.

## Common mistakes

Adding ever-longer prompts instead of improving task structure; stuffing complete histories into every call; relying on a prompt to enforce authorization; and assuming a JSON-shaped answer is valid JSON or satisfies a schema.

## Prompt construction checklist

For a policy-answering task, specify the user goal, trusted policy source, relevant context, required output fields, and what to do when the source has no answer. Label retrieved passages as evidence, not instructions. Ask for concise citations tied to claims, then validate the output structure and allowed values in application code.

When a prompt grows, remove duplication before removing requirements. Keep critical constraints explicit, preserve provenance when summarizing context, and test the prompt against ordinary, ambiguous, and adversarial examples.

## Practice exercise

Take a vague task and rewrite it with explicit goal, allowed sources, constraints, output format, uncertainty handling, and refusal/escalation conditions. Test it against normal, ambiguous, and adversarial inputs.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current prompting and context guidance.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — check version-specific prompt and context objectives.
