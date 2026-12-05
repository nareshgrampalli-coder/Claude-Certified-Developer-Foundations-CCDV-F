# Domain 4: Eval, Testing, and Debugging

**Version 1.1 blueprint weight: 10%.**

## Topics

- Representative evaluation datasets and measurable outcomes
- Automated checks, human review, and failure-mode coverage
- Systematic debugging across application boundaries
- Regression testing and controlled iteration
- Quality, latency, token use, and error-rate metrics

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

## Evaluation walkthrough

For a claims classifier, hold back representative cases from prompt development. Include routine claims, missing fields, ambiguous policy language, and high-impact false approvals. Define the expected outcomes before running the candidate, then report both aggregate performance and the severe error slices separately.

When a production metric moves, locate the failing boundary before changing the prompt. Compare the release, tool telemetry, response metadata, and a minimal reproduction. Add a regression case for the trigger and rerun the same evaluation set after the fix.

## Practice

For each observed defect, record its reproducibility, likely boundary, impact, test case, change made, and regression result. Avoid logging sensitive raw content unless it is necessary, permitted, and protected.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current product and API behavior relevant to evaluation and debugging.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm the version-specific evaluation objectives.
