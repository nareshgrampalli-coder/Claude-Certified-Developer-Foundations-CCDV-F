# Domain 4: Eval, Testing, and Debugging

**Version 1.0 weight: 2.6%. Version 1.1 weight: 10%.** The revised guide raises this domain's importance substantially.

## Evaluation fundamentals

An evaluation turns a product requirement into repeatable examples and measurable outcomes. Build a representative set that includes ordinary cases, edge cases, and known failure modes. Define expected behavior before changing prompts or models. Combine automated checks for objective properties with human review for qualities that resist simple metrics.

## Debug systematically

Locate the failure boundary: input preprocessing, request construction, model response, tool call, output parsing, or UI rendering. Inspect safe traces and request metadata. Reproduce the issue with a minimal case, change one likely cause, and rerun the same evaluation set.

## Useful checks

- Schema and type validation for structured output.
- Tool argument validation and authorization.
- Task success, refusal, and unsupported-claim checks.
- Latency, token use, and error-rate measurements.
- Regression tests for known examples after prompt, model, or tool changes.

## Common mistakes

Relying on one impressive demo; changing prompt and model together so cause is unclear; evaluating only average quality while ignoring severe outliers; and treating a successful HTTP response as proof of a correct answer.

## Practice

For each observed defect, record its reproducibility, likely boundary, impact, test case, change made, and regression result. Avoid logging sensitive raw content unless it is necessary, permitted, and protected.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current product and API behavior relevant to evaluation and debugging.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm the version-specific evaluation objectives.
