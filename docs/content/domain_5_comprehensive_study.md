# Domain 5: Model Selection and Optimization

**Version 1.1 blueprint weight: 12%.**

Model selection is a workload-specific trade-off. Choose a model and settings that meet required quality, latency, context, availability, and cost targets on representative tasks. Re-measure when workload or model behavior changes.

## Topics

- Model selection against workload requirements
- Token and context budgeting
- Reasoning and sampling controls
- Quality, latency, and cost measurement
- Model routing and optimization

## 1. Select models against requirements

Translate the feature requirement into measurable constraints before comparing models. Consider task quality, response time, context size, output needs, availability, and cost. Consult current provider documentation for supported capabilities and identifiers; model names and features can change.

Use the same representative inputs and evaluation criteria for each candidate. Define a minimum quality floor first. A cheaper model that misses required behavior is not a valid optimization; a more capable model may be unnecessary for a simple task.

## 2. Token and context budgeting

Both input and generated output use tokens and can affect latency and cost. Estimate typical and worst-case prompt sizes, retrieved context, conversation history, and output. Leave enough output capacity for the task; truncation can make a technically successful request unusable.

When a request is too large, first remove irrelevant or duplicated context and preserve the facts needed for the decision. Summaries should retain critical constraints and provenance. Increase limits only when the task needs the additional context and the platform supports it.

Caching, batching, and other optimizations are useful only when their semantics fit the workload. Check that caching does not serve stale or user-inappropriate content and that batching does not break latency or isolation requirements.

## 3. Reasoning and sampling controls

Sampling controls can affect response variability. Reasoning or effort controls, where supported, may change quality, token usage, latency, or cost. They do not make probabilistic behavior guaranteed or deterministic.

Change settings using a controlled evaluation: hold the input set and other relevant factors constant, compare outcomes, then decide whether the improvement is worth the operational trade-off. Use a stronger reasoning configuration only where evidence shows it helps.

## 4. Measure quality, latency, and cost

Build a baseline using representative tasks. Track task success and error modes, latency percentiles, input and output token distributions, and cost estimates. Include edge cases and costly failures rather than optimizing only the typical request. Keep measurement conditions comparable across candidates.

Separate model quality from system effects such as tool latency, retries, or context retrieval. An end-to-end feature must meet its product requirements; a model-only benchmark cannot establish the performance of the complete system.

## 5. Routing and optimization

Routing can send routine requests to a lower-cost option while reserving a stronger model for cases that need it. Define a safe routing rule and evaluate both the routing decision and end-to-end outcome. Do not rely solely on uncalibrated model confidence to determine that a request is easy.

Measure the quality floor, rate of escalation, latency, and total cost of the routing policy. Ensure difficult, ambiguous, or high-impact requests are not incorrectly sent down a path that cannot handle them. Optimize one factor at a time and preserve a rollback path if quality regresses.

## Selection walkthrough

For a support classifier, compare candidate models on the same held-out requests and labels. Set a minimum quality threshold first; then compare latency percentiles and cost for candidates that meet it. Inspect rare but costly misclassifications separately. If routine requests dominate traffic, test a routing policy that escalates uncertain or hard cases and evaluate routing accuracy and end-to-end cost.

## Exam and practice decision cues

- If one model is chosen by reputation alone, compare it against workload-specific requirements.
- If cost falls but required quality fails, the option is not an acceptable optimization.
- If outputs are truncated, inspect input and output budgets before attributing the issue to model quality.
- If context is excessive, remove irrelevant material before increasing limits.
- If comparing settings, keep the evaluation workload and other variables constant.
- If adding routing, measure misroutes and total system cost, not just model-call price.
- If performance differs, inspect quality slices, latency percentiles, tokens, and errors together.
- If platform features change, verify current availability and semantics in documentation.

### Common traps

- Using one model for every task without testing alternatives.
- Optimizing for average cost while ignoring a quality floor or severe errors.
- Comparing models on different or unrepresentative prompts.
- Assuming settings guarantee deterministic behavior.
- Enlarging context without removing irrelevant content.
- Treating a model benchmark as a complete end-to-end system measurement.

## Self-check

For a workload, define its quality floor, representative test set, context and output needs, latency target, and cost constraints. Explain how you will compare candidates, test a routing policy, watch for severe failures, and repeat measurements after relevant changes.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current model, token, and API feature references.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm current model-selection objectives and weight.
