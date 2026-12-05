# Domain 4: Eval, Testing, and Debugging

**Version 1.1 blueprint weight: 10%.**

Evaluation makes quality observable: it turns requirements into repeatable cases and evidence. Testing checks defined behavior; debugging locates why behavior differs from expectation. Use both throughout development, not only after a release.

## Topics

- Representative evaluation datasets and measurable outcomes
- Automated checks, human review, and failure-mode coverage
- Systematic debugging across application boundaries
- Regression testing and controlled iteration
- Quality, latency, token use, and error-rate metrics

## 1. Build representative evaluations

Start with the product requirement. Define what a successful result means before choosing a prompt, model, or metric. Create examples covering routine cases, boundary conditions, ambiguity, missing information, and high-impact failure modes. Include expected outcomes or a rubric that reviewers can apply consistently.

Separate development examples from held-out examples used to check whether a change generalizes. Reusing the same examples to tune and declare success can hide overfitting. Keep a stable regression set for known defects and add cases when new failure modes are discovered.

## 2. Combine automated checks and human review

Automate objective properties such as schema validity, required fields, allowed values, tool arguments, refusal conditions, or exact task outcomes. Use human review for qualities that resist reliable automation, such as whether an explanation is useful or a nuanced answer is supported. A model-based judge can help scale review, but it is another fallible measurement and should be calibrated against human judgments.

Use multiple slices, not only one average score. A high overall score can conceal a rare but severe false approval or a specific failure affecting one user group or input type. Track the metric that matters to the product and inspect serious errors separately.

## 3. Debug systematically

Trace the path from input to visible outcome: preprocessing, request construction, model response, tool call, output parsing, business logic, and UI rendering. Determine the earliest boundary where observed behavior diverges from expected behavior.

Reproduce the issue with the smallest safe case. Inspect relevant metadata and traces while minimizing sensitive payload exposure. Change one likely cause at a time, then rerun the same reproduction and evaluation set. This makes cause and effect easier to interpret than changing prompt, model, and application logic simultaneously.

## 4. Regression tests and controlled iteration

Turn a reproducible defect into a regression case. Preserve the trigger and expected behavior, apply a targeted fix, and rerun both the new case and the broader relevant set. Compare results with a baseline when changing a prompt, model, tool, or system configuration.

Use staged changes and record what changed. If quality improves but latency or cost becomes unacceptable, the result is not an unqualified improvement. Avoid promoting a change based only on one compelling demonstration.

## 5. Operational measures

Measure task success and relevant failure categories alongside latency, token consumption, and error rates. Use percentiles or slices when averages hide slow or poor-performing cases. Separate provider or infrastructure failures from product-quality failures where possible. Record enough metadata to diagnose changes, but do not log full sensitive prompts by default.

## Evaluation walkthrough

For a claims classifier, define expected labels and policy boundaries before evaluation. Include routine claims, missing fields, ambiguous language, and high-impact false approvals. Hold out representative examples from prompt development. Report aggregate performance plus the severe error slices. If production performance drops, locate the failing boundary, reproduce a minimal case, add a regression example, make one targeted change, and rerun the same evaluation.

## Exam and practice decision cues

- If success is subjective or unclear, define requirements and a rubric before comparing systems.
- If an average score looks good, inspect edge cases and high-impact error slices.
- If prompts and model settings change together, isolate variables before attributing the result.
- If the request succeeded over HTTP, still verify task-level correctness and complete processing.
- If a defect is reproducible, preserve it as a regression case.
- If debugging, identify the earliest failing boundary before changing unrelated components.
- If a metric improves, check trade-offs in latency, token use, and error rate.
- If traces contain private content, prefer minimal safe metadata and controlled access.

### Common traps

- Trusting one demo or aggregate score as proof of quality.
- Using the same examples to tune and independently validate a system.
- Changing several factors at once and losing causal evidence.
- Treating valid formatting as proof that an answer is correct.
- Ignoring severe outliers because average performance is high.
- Capturing excessive sensitive data in logs to make debugging easier.

## Self-check

For a model-powered feature, describe its success criteria, representative and held-out examples, automated and human checks, failure slices, regression strategy, debugging path, and operational metrics. Explain how you will avoid exposing unnecessary sensitive data while investigating a failure.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current product and API behavior relevant to evaluation and debugging.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm the version-specific evaluation objectives.
