# Domain 5 — Model Selection and Optimization (12%)

This guide covers the version 1.1 exam domain. Model names, availability, limits, and prices change; the catalog and pricing snapshot below was checked against Anthropic's first-party documentation on 2026-12-24. Recheck it before implementation.

| Local skill | What you should be able to do |
| --- | --- |
| D5.1 Fundamentals and reasoning | Explain tokens, context, sampling, model selection, and supported reasoning controls |
| D5.2 Configuration and releases | Compare configurations against quality, latency, and cost requirements; set release and rollback gates |
| D5.3 Cost optimization | Measure complete workflow cost and optimize token use with caching, batching, and enforced budgets |

## D5.1 Fundamentals and reasoning

### Tokens, context, and sampling

A token is a model-specific unit, not a word or character. The complete request context can contain system instructions, messages, tool definitions and results, retrieved documents, and generated output. Measure representative requests instead of estimating from text length alone. Inspect the finish reason and usage fields; a fluent response can still be incomplete.

Sampling can produce different valid responses to the same request. For the Messages API version `2026-10-21`, `temperature`, `top_p`, and `top_k` are rejected with HTTP 400 for all models. Do not copy those parameters from older examples; use task instructions and evaluation to steer and measure behavior. Check the [migration guide](https://platform.claude.com/docs/en/api/migration-2026-10-21) before changing an API version.

### Model choice is a measured trade-off

The following first-party API snapshot illustrates the current lineup, not a universal ranking. Base prices are USD per million tokens (MTok).

| Model and API ID | Current documented fit | Base input / output |
| --- | --- | --- |
| Claude Haiku 5.5 — `claude-haiku-5-5` | High-volume, latency-sensitive classification, extraction, and routing | $0.10 / $0.50 for prompts up to 100,000 tokens; $0.50 / $2.50 above that threshold |
| Claude Sonnet 5.6 — `claude-sonnet-5-6` | A balance of speed and intelligence | $2 / $10 |
| Claude Opus 5.6 — `claude-opus-5-6` | Long-running agentic coding and knowledge work | $4 / $20 |
| Claude Fable 5.2 — `claude-fable-5-2` | Demanding reasoning and long-horizon agentic work | $8 / $40 |

The four listed models have a 1M-token context window and a 128K-token synchronous output limit in the checked catalog. Haiku 5.5's higher price applies when the prompt exceeds 100,000 tokens; the prompt-length calculation includes cache reads and writes. Availability, aliases, limits, and cloud-provider pricing can differ. The [Models API](https://platform.claude.com/docs/en/api/models/list) exposes current model IDs, limits, and capabilities; use the [model overview](https://platform.claude.com/docs/en/models/overview) and the [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) as the current authority.

Choose a model for the workload, not its name or release date. Compare representative cases, including difficult inputs and critical slices. Start with a less costly configuration that may meet the task's quality bar; move to a more capable one only when measured failures justify it. Report cost per successful task as well as cost per call.

```mermaid
flowchart TD
    R[Define quality, latency, context, and cost requirements] --> E[Build representative evaluation set]
    E --> C[Compare supported model/configuration candidates]
    C --> G{Every required and critical-slice threshold passes?}
    G -->|No| F[Diagnose failures; revise candidate or requirements]
    F --> C
    G -->|Yes| L[Choose the least costly passing configuration]
    L --> P[Pin, canary, and monitor]
    P --> H{Release thresholds remain satisfied?}
    H -->|No| B[Stop promotion or roll back]
    H -->|Yes| D[Promote gradually]
```

### Reasoning settings do not certify correctness

On supported models, adaptive thinking lets Claude decide whether and how much to think. The API's effort setting influences the quality-versus-token-efficiency trade-off; it does not select a model or impose a hard spend cap. Current Messages API examples use `output_config.effort`; supported values and defaults depend on the model. The checked current catalog lists `high` as Fable 5.2's default and `medium` for Opus 5.6, Sonnet 5.6, and Haiku 5.5. Adaptive thinking is always on for the first three and available for Haiku 5.5. Verify the [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive) and [effort](https://platform.claude.com/docs/en/build-with-claude/effort) references before relying on a particular model or setting.

Bound output tokens, calls, retries, and total workflow spend in application code. A reasoning setting is not a budget. Keep response parsing correct when a model returns thinking blocks as well as when it does not, and evaluate the final task result rather than treating reasoning as proof of correctness.

## D5.2 Configuration and releases

Compare configurations on the same representative evaluation set. Record the pinned model ID, API version, prompt/configuration version, effort or thinking settings, input/output usage, per-case quality, and latency. Define acceptance criteria before looking at candidate results.

| Decision step | Evidence to collect |
| --- | --- |
| Define the workload | Quality bar, context needs, p95 latency target, cost per successful task, and critical or safety-sensitive slices |
| Compare candidates | The same versioned cases and evaluator; include difficult cases and the expected request pattern |
| Select a configuration | The lowest-cost configuration that passes every required quality, latency, and safety threshold |
| Release gradually | Pin and record the exact configuration, canary a small share, and compare live metrics with the baseline |
| Roll back | Restore the prior known-good model, prompt, and settings when a predeclared threshold is crossed |

**Example release contract (illustrative values only):** require at least 98% overall task success and at least 95% on every critical slice; keep p95 latency at or below 1.0 second and cost at or below $0.002 per successful task. Begin with a 10% canary. Stop promotion if any critical slice misses its threshold. Roll back if a critical slice drops below 95%, p95 exceeds 1.2 seconds, or cost exceeds the budget for three consecutive five-minute windows; any severe safety regression is an immediate stop. Teams must choose thresholds that fit their own workload and risk.

Do not let an improved aggregate score hide a serious per-slice regression. Keep the candidate and baseline evaluation results, rollout decision, owner, and rollback procedure with the release record. A model alias is not a substitute for checking current ID and platform semantics.

## D5.3 Cost optimization

### Measure the entire workflow

Estimate and then reconcile actual cost from usage, not request count alone:

```text
workflow cost =
  uncached input tokens × base input rate
  + cache-write tokens × cache-write rate
  + cache-read tokens × cache-read rate
  + output tokens × output rate
  + applicable request or platform charges
```

For an agent, include every model turn, generated output, tool/retrieval call, retry, and coordination step. Track tokens, latency, and outcome per step. Set application-side limits for input/context, output, tool calls, retries, and the total task budget; report an explicit incomplete or over-budget result instead of asking the model to stop itself.

### Diagnose prompt caching

Caching reuses an identical prompt prefix; it does not identify merely similar text. In a Messages API request, the prefix order is tools, system, then messages. Put stable content first and place a breakpoint at the end of the last block that remains unchanged. A timestamp or request-specific value before that breakpoint changes the prefix and prevents the intended hit.

For example, consider stable tool definitions, a stable system prompt, tenant documents that change occasionally, and a conversation that grows each turn. Separate explicit breakpoints can preserve reusable earlier layers while later content changes. There are at most four breakpoint slots; automatic caching uses a slot too. Each cache entry is a cumulative prefix, and the documented lookback checks at most 20 block positions. For a long conversation, add an earlier explicit checkpoint before the old write falls outside that window. Changes to tools invalidate the cache hierarchy; check the current documentation for other model-specific invalidation rules.

The default cache lifetime is five minutes. A five-minute cache write costs 1.25 times the model's base input rate; a one-hour write costs 2 times base. Cache reads have model-specific rates: in the checked catalog, Fable 5.2 reads at 0.025 times base and Opus/Sonnet 5.6 at 0.05 times base. Cache reads for many other models are 0.1 times base. Minimum cacheable lengths vary by model; the listed current models use a 512-token minimum. Confirm eligibility and TTL before forecasting savings.

Verify the response's usage fields instead of assuming a hit:

```text
total input tokens = cache_read_input_tokens
                  + cache_creation_input_tokens
                  + input_tokens
```

`input_tokens` counts input after the last cache breakpoint, not all input. `cache_creation_input_tokens` identifies new writes and `cache_read_input_tokens` identifies reused content. If reads stay at zero, check exact prefix stability, breakpoint placement, model minimum, TTL, and whether the first write has completed before parallel requests are sent. The [prompt-caching guide](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) documents current limits and invalidation behavior.

**Worked prefix-cost example:** On Opus 5.6, base input is $4/MTok, a five-minute cache write is $5/MTok, and a cache read is $0.20/MTok. For 100 requests that each reuse a 10,000-token prefix, with one write and 99 verified reads within the cache lifetime:

- No cache: `1.00 MTok × $4 = $4.00`.
- Cached prefix: `0.01 MTok × $5 + 0.99 MTok × $0.20 = $0.248`.

This compares only the shared prefix. It excludes changing input, output, and other charges; real savings depend on measured hits, eligibility, TTL, and current prices.

### Use batching for offline work

The Message Batches API is for independent work that does not need an immediate result. The checked first-party pricing applies a 50% discount to standard input and output token rates. Results are asynchronous and can arrive out of order, so correlate each result with its `custom_id`, inspect per-item status, and retry only eligible failures. Batches do not replace streaming or interactive requests. For long-running batches with shared prefixes, evaluate the one-hour cache TTL and measure actual cache reads; the cache and batch discounts can combine. See the current [batch-processing guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing).

## Exam traps

- Model selection, reasoning effort, and sampling are separate decisions.
- More reasoning, a larger context, or a newer model does not guarantee a correct answer.
- `max_tokens` limits generated output; it is not a complete workflow spend limit.
- Cached input still appears in usage: do not treat `input_tokens` alone as total request input.
- A cache breakpoint after changing content does not make the earlier prefix reusable.
- Batch processing trades immediate response for asynchronous throughput and pricing; do not use it for an interactive user waiting for a response.
- A better aggregate evaluation does not excuse a critical-slice regression.

## Self-check

**1.** A high-volume classifier is too expensive. How should the team choose a replacement configuration?

<details>
<summary>Show answer</summary>

Run representative cases on candidate model/configuration pairs, compare quality and critical slices, latency, and cost per successful task, then choose the least expensive candidate that meets every acceptance threshold.

</details>

**2.** What is the difference between selecting a model and setting effort?

<details>
<summary>Show answer</summary>

The model determines the selected model snapshot and its capabilities; effort steers token use and response thoroughness on supported models. They are separate, version-specific choices, and neither guarantees correctness or enforces the full application budget.

</details>

**3.** A shared prefix is 10,000 tokens and is sent 100 times to Opus 5.6 within one five-minute cache lifetime. Using one $5/MTok write and 99 $0.20/MTok reads, what is the prefix-only cost?

<details>
<summary>Show answer</summary>

`0.01 × $5 + 0.99 × $0.20 = $0.248`, compared with `$4.00` for one million uncached input tokens. This assumes one verified write and 99 hits; measure actual usage and exclude changing input/output from the comparison.

</details>

**4.** Which usage fields show cached and uncached input, and why can `input_tokens` be smaller than the full request?

<details>
<summary>Show answer</summary>

Inspect `cache_creation_input_tokens`, `cache_read_input_tokens`, and `input_tokens`. The last field counts tokens after the last breakpoint; total input is the sum of those three fields.

</details>

**5.** What should happen if a new model misses one predeclared critical-slice threshold but improves the overall score?

<details>
<summary>Show answer</summary>

Do not promote it. The critical-slice gate still fails; keep the known-good configuration and require the threshold to pass before rollout.

</details>

## References

- [Claude models overview](https://platform.claude.com/docs/en/models/overview)
- [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive)
- [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Message Batches](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Messages API version migration](https://platform.claude.com/docs/en/api/migration-2026-10-21)
