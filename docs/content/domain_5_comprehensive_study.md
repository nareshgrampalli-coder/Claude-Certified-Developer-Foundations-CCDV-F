# Domain 5: Model Selection and Optimization

**Version 1.1 blueprint weight: 12%.**

## Topics

- Model selection against workload requirements
- Token and context budgeting
- Reasoning and sampling controls
- Quality, latency, and cost measurement
- Model routing and optimization

## Select against requirements

Choose a model using representative workload measurements—not reputation alone. Compare output quality, latency, context needs, availability, and cost for the task. Re-evaluate when prompts, model options, or traffic patterns change. Consult current official model documentation for model identifiers and supported capabilities.

## Token and context budgeting

Input and generated output consume tokens and can affect latency and cost. Estimate typical and worst-case input sizes; reserve enough output capacity for the task. Reduce irrelevant context rather than blindly expanding every limit. Use caching, batching, or other platform features only when their semantics fit the use case and are supported by the current API.

## Reasoning and sampling controls

Sampling settings affect variability. Thinking or effort controls can alter reasoning depth, cost, and latency when supported. Select settings through task-specific experiments and avoid claiming deterministic behavior from a probabilistic model.

## Common mistakes

Using one model for every task; optimizing cost without a quality floor; comparing models on unrepresentative prompts; assuming identical behavior across versions; and leaving token limits or retry loops unbounded.

## Selection walkthrough

For a support classifier, compare candidate models on the same held-out requests and labels. Set a minimum quality threshold first, then compare latency percentiles and cost for candidates that meet it. Slice out rare but costly misclassifications instead of letting routine cases hide them.

If routine requests dominate traffic, test a routing policy that sends only validated hard or uncertain cases to a stronger model. Measure routing accuracy and end-to-end cost; do not rely on a model's uncalibrated confidence alone.

## Measurement plan

Record a baseline over representative examples: task success, error modes, latency percentiles, input/output token distribution, and cost estimate. Change one factor at a time and compare against the baseline. Use a stronger model or additional reasoning only where evidence shows it improves required outcomes.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current model, token, and API feature references.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm current model-selection objectives and weight.
