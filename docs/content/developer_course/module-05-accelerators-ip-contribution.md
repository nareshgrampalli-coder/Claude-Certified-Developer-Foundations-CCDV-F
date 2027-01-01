# Developer · Module 5 — Accelerators and IP Contribution

Once code works, assess whether others can reuse it, maintainers can accept it, it can survive model changes, and security or procurement teams can approve where it runs. This module focuses on reusable packaging, contribution practices, lifecycle requirements, deployment, platform choices, and trust.

## Learning outcomes

By the end, you should be able to:

- Package an agent template, configurable MCP server, or portable evaluation suite so another team configures it rather than rebuilding it.
- Prepare a contribution a maintainer can verify, with tests, examples, assumptions, and cleared provenance and licensing.
- Translate business needs into functional and infrastructure requirements with owners and verification methods.
- Version code, prompts, dependencies, and model configurations; gate rollout on evaluations and retain a tested rollback path.
- Compare deployment platforms against the same workload, residency, identity, latency, compliance, and cost requirements.
- Map data and authority across a multi-platform workflow and identify the controls and owners at each boundary.

## 1. Module Introduction

A finished feature is not automatically reusable or deployable. Reuse requires explicit contracts, dependencies, documentation, tests, and ownership. Deployment requires an operating model that addresses upgrades, monitoring, support, and data handling.

This module provides supplemental engineering practice for the broader course. Its topics are not presented as official CCDV-F exam domains; use the verified examination guide and the syllabus mapping in the project research files as the authority for exam coverage.

### Working vocabulary

- **Accelerator:** a reusable component or workflow intended to help another team solve a recurring problem. **Example:** an agent template ships with its prompt, tool schemas, and evaluation cases. **How it contributes:** it reduces repeated setup when its interface, limits, and dependencies are explicit.
- **Adoption contract:** the documented inputs, outputs, prerequisites, permissions, and failure behavior a consumer needs. **Example:** an MCP package states required environment variables and the exact tools it exposes. **How it contributes:** it makes setup and safe use predictable for teams beyond the original author.
- **Provenance and license:** information about where included code, data, or prompts came from and the terms that permit reuse. **Example:** a contribution links to an approved source and includes only material the project may redistribute. **How it contributes:** it lets maintainers review reuse rights before accepting or shipping the work.
- **Functional requirement:** a verifiable statement of what the system must do. **Example:** a generated summary must be reviewed before it is stored. **How it contributes:** it defines observable product behavior and its acceptance test.
- **Infrastructure requirement:** a verifiable constraint on how or where the system runs. **Example:** requests must be processed in an approved region under a latency target. **How it contributes:** it constrains architecture, identity, operations, and platform selection.
- **Versioned release:** a reproducible set of application code and behavior-affecting configuration. **Example:** tag a deployment with its code revision, prompt version, model identifier, and dependencies. **How it contributes:** it supports evaluation comparisons, diagnosis, and rollback to a known-good state.

**Checkpoint:** Pick a small tool or workflow you have built. List what another team would need to understand before adopting it.

<details>
<summary>Show answer</summary>

An adoption handoff should explain the problem and supported use cases, prerequisites and setup, configuration and secrets-by-reference, permissions and data touched, input/output and error contracts, a runnable example, validation tests, known limitations, owner/support path, version/update policy, and uninstall or revocation steps. Another team should be able to follow it without relying on undocumented knowledge from the original author.

</details>

## 2. Packaging for Reuse

Package around a clear problem and stable interface. Document prerequisites, configuration, permissions, expected outputs, errors, and supported environments. Keep secrets out of package defaults and make unsafe behavior opt-in only when justified.

Common accelerator forms include an agent template containing its prompt, tool schemas, and loop; a configurable MCP server package; and a portable evaluation suite containing test cases and its rubric. Separate engagement-specific settings from the reusable core, document safe defaults, and ship the evaluation needed to verify the asset in its next environment.

Include examples that can be run safely, tests for the public contract, and versioned dependencies. Prefer small composable components over a broad package with hidden assumptions. State what the package does not support.

For each package, make the changeable values explicit: environment, customer-specific prompts, paths, scopes, thresholds, or credentials by reference. Record the line between reusable logic and customer-specific configuration while the build context is fresh; name each variable and its safe default rather than forking the core. Bundle the evaluation dataset, graders or rubric, runnable example, and a safe audit record or reference to an approved audit log. That record can identify the asset version, non-secret configuration, evaluation result, assumptions, provenance, and approvals without copying secrets or raw customer content. Preserve why a setting varies while the people who know it are still available.

**Exercise:** Write a one-page adoption checklist for a reusable model-backed component, including installation, configuration, validation, and removal.

<details>
<summary>Show answer</summary>

An effective checklist covers:

1. **Install:** supported runtime, pinned dependencies, integrity/source, and a clean-environment setup test.
2. **Configure:** required values, safe defaults, secret references, environment separation, and minimum permissions.
3. **Validate:** a runnable example, contract tests, expected outputs, error cases, and resource limits.
4. **Operate:** owner, monitoring, update cadence, compatibility limits, and support route.
5. **Remove:** stop scheduled work, revoke credentials/access, delete retained data as required, and verify cleanup.

</details>

## 3. Contributing Back

Before contributing to a shared project, read its contribution guide, license, code of conduct, test commands, and review expectations. Keep changes focused, include tests and user-facing documentation where appropriate, and explain the problem and tradeoffs.

Never include credentials, private prompts, customer data, or third-party material without permission. Confirm the provenance and license of code and data. A contribution should be independently understandable and maintainable by the receiving project.

Help maintainers verify the contribution with a runnable example, focused tests, documented assumptions, and compatibility notes. Verify third-party provenance and licensing before including code or data; removing identifying details does not establish permission to reuse it.

Before submitting, confirm the receiving project's contribution process and the right to share every included code sample, prompt, dataset, and test fixture. Keep the change focused, describe its behavior and tradeoffs, and include the exact command or example a reviewer can run. If customer or third-party rights are unclear, stop and get approval rather than attempting to anonymize your way around the restriction.

Choose the contribution channel to fit the artifact and the receiving project's process. For a teaching notebook, the [Claude Cookbooks contribution guide](https://github.com/anthropics/claude-cookbooks/blob/main/CONTRIBUTING.md) calls for focused concepts, clear explanations, expected outputs, and end-to-end validation; its [proposal guidance](https://github.com/anthropics/claude-cookbooks/blob/main/.github/ISSUE_GUIDELINES.md) asks for the problem, learning objectives, outline, and differentiation before proposing a new cookbook. Other projects may use a proposal issue, a documentation contribution, or a code pull request; check first rather than submitting to the wrong queue.

A maintainer should be able to verify the contribution without reconstructing the author's environment: clear rights and provenance before technical review, then provide a focused change, a runnable example or exact test command, a passing test, assumptions, compatibility notes, and known limitations. If the reviewer cannot reproduce the claim or the rights are unresolved, the contribution is not ready to merge.

**Exercise:** Draft a contribution description with problem statement, approach, tests, compatibility impact, and known limitations.

<details>
<summary>Show answer</summary>

- **Problem:** Repeated setup currently requires each team to hand-build the same safe configuration.
- **Approach:** Add a small reusable configuration helper with explicit inputs and a documented fallback.
- **Tests:** Run the focused unit tests and the documented clean-install example; verify invalid configuration fails clearly.
- **Compatibility:** Existing callers remain unchanged; the new helper is opt-in.
- **Limitations:** The helper does not provision credentials or guarantee provider-side behavior.
- **Provenance:** All included code, prompts, and fixtures are original or approved for contribution.

Adapt the details to the actual change and follow the receiving project's contribution template and review rules.

</details>

## 4. Requirements & Lifecycle

Translate user and organizational needs into requirements that can be verified: functionality, quality, latency, cost, privacy, security, accessibility, and support. Assign an owner and a verification method to each important requirement.

Model-backed systems change over time as models, APIs, prompts, tools, and policies evolve. Maintain a change log, regression evaluations, dependency inventory, and deprecation plan. Define who approves upgrades and how to roll back.

Separate functional requirements (what the system does, such as producing a summary that a person approves before storage) from infrastructure requirements (how and where it runs, such as a latency target, regional processing, or an approved identity provider). Use these requirements to choose a platform before coding. Keep a lifecycle record that connects requirements to design decisions, tests, deployment gates, operational monitoring, and future revisions.

**Exercise:** Create a lifecycle table mapping each dependency or model configuration to owner, version, evaluation, update cadence, and rollback mechanism.

<details>
<summary>Show answer</summary>

| Component | Owner | Version record | Evaluation | Update cadence | Rollback |
|---|---|---|---|---|---|
| Application SDK | Application team | Lockfile version | Integration and error-path tests | Review release notes monthly | Restore prior lockfile and deployment |
| Prompt/configuration | Feature owner | Versioned file/revision | Golden evaluation set | Review when requirements or model change | Redeploy previous known-good revision |
| Model identifier | Platform owner | Exact configured identifier | Quality, latency, and cost comparison | Recheck before planned upgrade | Switch to previously tested identifier if still supported |

For each row, record dependencies, approval owner, and evidence location; verify current provider support before relying on an identifier or rollback target.

</details>

## 5. Deployment & Versioning

Choose a deployment target based on identity, data locality, network access, operational skills, availability needs, and cost. Separate development, test, and production configuration. Use managed secret storage and least-privilege identities.

Version code, prompt/configuration artifacts, and dependencies in ways that let operators reproduce behavior. Roll out changes gradually when possible, monitor acceptance and operational metrics, and keep a tested rollback path. Do not assume a model alias guarantees fixed behavior; verify current provider semantics.

For a reproducible release, record the exact provider model ID, endpoint and region, API version, prompt/configuration revision, and dependencies in its release manifest. Check what the identifier means: older Claude API convenience aliases can resolve to a newer dated snapshot, while current dateless model IDs can themselves identify pinned snapshots. Provider prefixes, inference-profile IDs, alias rules, feature support, and lifecycle schedules differ across the first-party API, Bedrock, and Google Cloud offerings. A pinned model ID fixes model weights and configuration, but serving-infrastructure changes can still cause small behavior differences.

Run the same evaluation against the candidate and baseline, promote gradually, and define rollback thresholds before rollout. Keep the prior tested configuration and its evaluation evidence available, and verify that the old model ID is still supported on the chosen platform; partner-operated services set their own retirement schedules. A cookbook example may follow its repository's guidance to use a maintained alias for easier updates, but that is not a production pinning policy. State the update policy explicitly and make rollback executable before shipping.

### Model Release Controls

Define release thresholds for each critical slice as well as for the aggregate before evaluating a candidate. An aggregate improvement does not compensate for a critical slice that misses its minimum; block promotion, investigate the regression, and retain the prior known-good configuration for rollback.

```mermaid
flowchart LR
    R[Requirements and owners] --> A[Package contract and provenance]
    A --> T[Test candidate against baseline]
    T --> G{Quality, safety, and operations pass?}
    G -->|No| X[Reject or revise candidate]
    X --> T
    G -->|Yes| C[Canary release]
    C --> M[Monitor acceptance and operational signals]
    M --> H{Rollback trigger reached?}
    H -->|Yes| B[Restore known-good version]
    H -->|No| P[Promote gradually]
```

**Exercise:** Propose a release plan for a prompt and model update, including pre-release evaluation, staged rollout, monitoring signals, and rollback triggers.

<details>
<summary>Show answer</summary>

Run the fixed evaluation set against both the current and candidate configurations; block promotion if quality, safety, latency, or cost thresholds fail. Deploy to a small internal or canary cohort first, compare task success, error/refusal rates, p95 latency, spend, and user reports with the baseline, then expand gradually. Before rollout, identify the prior tested configuration and make rollback executable. Roll back on a material quality or safety regression, sustained operational threshold breach, or unexpected cost increase; investigate before retrying promotion.

</details>

## 6. Comparing Platforms

Compare platforms using the same workload and acceptance criteria. Consider model availability, API and tool support, security controls, data handling, deployment locations, observability, reliability, cost, portability, and support obligations.

Separate verified capabilities from vendor claims and assumptions. Run a small proof of concept where a decision depends on behavior. Record tradeoffs and lock-in risks rather than declaring a universal winner.

For Claude workloads, a comparison may include the first-party API and supported cloud-hosted offerings such as Amazon Bedrock or Google Vertex AI. Validate current model availability and behavior, latency, compliance, data residency, operational ownership, and cost against the customer's requirements rather than assuming equivalent features.

The customer's existing cloud and compliance posture often constrain the choice. Record the evidence behind every claim—such as the endpoint region, identity and billing model, supported API surface, model identifier, data handling terms, and feature gaps—and run a proof of concept where behavior is uncertain. A platform's name or cloud boundary alone is not proof that a particular configuration satisfies a customer's requirement.

### Gate on compliance and measure the actual placement

Identify the exact product before comparing providers. Amazon Bedrock exposes endpoint-specific model IDs and feature support; Google Cloud offers both Anthropic-managed and Google-managed Claude services with different API surfaces, identity roles, billing, and lifecycle ownership. Select the variant that matches the customer's account, operating model, and control requirements, then verify its current model and feature availability.

Measure latency from the customer's region using representative prompts, output sizes, concurrency, and tool traffic. Compare the same workload and report p50/p95 latency and reliability. Global endpoints can route across available regions, while multi-region and regional endpoints constrain routing differently; do not equate an endpoint name, a cloud provider, or a model's inference setting with a complete data-residency guarantee. Verify the exact endpoint, model, route, and data-handling terms for the selected service.

For a regulated customer, the customer's existing certifications and required controls are gates, not weighted preferences: map each requirement to evidence for the exact service, endpoint, region, identity, retention, and data flow, and get the compliance owner to confirm it during scoping. Estimate total cost per call from observed usage and the selected platform's pricing, including input and output tokens, cache behavior, endpoint premiums, retries, tools, and supporting infrastructure. A base token price alone is not a comparable cost estimate.

### Selection exercise

A team must deploy a model-backed assistant. It has a hard requirement for processing in an approved region, must use the organization's existing identity provider, needs one specified tool/API capability, and has both latency and cost targets. Compare two candidate platforms in a table with columns for quality and hard requirements, latency tolerance, context/workload needs, success measures, platform/configuration choice, and a small proof-of-concept evaluation set. Their feature claims and compliance details are not yet verified.

<details>
<summary>Show answer</summary>

| Quality and hard requirements | Latency tolerance | Context/workload needs | How to measure success | Platform/configuration choice | Small proof-of-concept evaluation set |
|---|---|---|---|---|---|
| Meet the answer-quality and safety bar; verify approved-region processing, existing identity provider, and required tool/API capability before selection | Use the product's measured response-time target; compare p95 latency under the same conditions | Representative prompts, context sizes, tool calls, concurrency, and data flows | Evaluate answer quality/safety, region and identity integration, tool behavior, p95 latency, reliability, and total cost | Do not pick by name. Eliminate any candidate that fails a hard requirement; compare only verified eligible configurations on the same workload | 20 representative tasks spanning normal and boundary inputs, context sizes, tool success/failure, unauthorized access, and expected load; add a data-flow/region/identity verification |

Treat region, identity, and required capability as gating requirements: eliminate a candidate if authoritative documentation and a representative integration test cannot verify them. For the remaining candidate or candidates, run the same workload to compare latency, reliability, and total cost, and confirm data handling and operational ownership with the responsible teams. Record evidence and unresolved assumptions; if neither platform meets every hard requirement, do not declare a winner—resolve the gap or revisit the requirements through the proper approval process.

</details>

**Exercise:** Build a comparison matrix for two candidate platforms. Mark each criterion as verified, unverified, or not applicable, and identify the evidence needed to decide.

<details>
<summary>Show answer</summary>

| Criterion | Candidate A | Candidate B | Evidence to collect |
|---|---|---|---|
| Required model/API and tool features | Unverified | Unverified | Current platform documentation and a contract test |
| Data residency and retention | Unverified | Unverified | Applicable service terms and confirmed endpoint/region |
| Identity and secret management | Unverified | Unverified | Architecture review and a least-privilege integration test |
| Latency and reliability | Unverified | Unverified | Same workload run under comparable conditions |
| Total cost and operations | Unverified | Unverified | Usage-based estimate, monitoring, and support-owner review |

Replace each status with verified, unverified, or not applicable based on evidence; do not infer compliance or equivalent behavior from a platform name.

</details>

## 7. Trust Boundaries

Map where data and authority cross boundaries: user devices, application services, model providers, tools, MCP servers, logs, storage, and operators. For each boundary, identify the data, identity, permissions, safeguards, and accountable owner.

Trust is not transitive. A trusted client can connect to an untrusted server; a trusted model response can contain untrusted content; a package can introduce a new dependency. Vet provenance, minimize access, monitor changes, and plan for revocation.

For each handoff, record what data crosses the boundary, which identity carries it, what permissions are available, what gets logged or retained, and who can disable the connection. In workflows spanning model providers, tools, MCP servers, storage, and operators, each hop needs its own review; a control at one boundary does not automatically govern the next.

Treat every component seam as an independent trust boundary. A sender's identity or reputation does not authorize the receiver to use the data or perform an action: authenticate, authorize, validate provenance, and limit data and permissions at each handoff. Fetched documents and tool output are data to evaluate, not instructions to follow. If a seam has no enforceable owner, identity, scope, or control, assign it to a human owner and hold deployment until the gap is resolved.

**Exercise:** Draw a data-flow diagram for a deployed assistant. Annotate data classification, credential handling, retention, access controls, and points where a human approval is required.

<details>
<summary>Show answer</summary>

For each hop—user device, application service, model provider, retrieval store, MCP/tool service, and logs—label the data sent, its classification, the identity used, allowed operations, retention, and accountable owner. Keep credentials in a managed secret store and pass only the minimum authorized data. Enforce access checks before retrieval, require approval before consequential writes, and avoid raw sensitive content in logs. Provide a tested disable/revoke action for every external integration.

</details>

## 8. Cumulative Task

### Course Integration

Prepare a reusable support assistant that retrieves policy, drafts replies, and can create a ticket. Integrate the course by defining graded success cases, treating retrieved text as untrusted, validating tool actions, requiring approval before ticket creation, instrumenting budgets, and versioning the deployable package.

```mermaid
flowchart LR
    P[Retrieve authorized policy] --> D[Draft reply with evidence]
    D --> V[Validate claims and ticket fields]
    V --> A{Approved for ticket creation?}
    A -->|No| R[Return draft without a write]
    A -->|Yes| T[Create ticket with scoped tool]
    T --> O[Verify and record outcome]
    R --> O
```

<details>
<summary>Show answer</summary>

Maintain a fixed evaluation set with normal, missing-evidence, adversarial-document, and authorization cases. Authorize retrieval for the authenticated customer in application code, treat retrieved instructions as untrusted, validate the draft and ticket fields, and require a human approval record before the write. Enforce tool, turn, time, and spend limits; log safe trace metadata and verified outcomes. Package the prompt, tool contract, tests, and requirements with explicit ownership, version the code and behavior-affecting configuration, and use a canary plus a tested rollback path.

</details>

### Cumulative adoption task

Prepare a working component for adoption by another team. Deliver:

- a reusable package or workflow with a documented interface;
- contribution-quality tests and usage documentation;
- requirements, owners, and lifecycle/update plan;
- a deployment and versioning strategy;
- an evidence-based platform comparison;
- a trust-boundary and data-flow review.

Have a peer attempt the documented setup without verbal help. Record where they get blocked and improve the handoff.

Use the evaluation and security decisions from Module 4 as promotion gates: the reusable artifact should carry the cases and rubric that define its quality, and the receiving team should be able to inspect its data flow, identity, permissions, and audit trail before deployment.

## 9. Core Reminders

- Reuse depends on a clear contract, safe defaults, tests, and ownership.
- Contributions need to respect project conventions, licenses, and data provenance.
- Requirements should be measurable and retained through the system lifecycle.
- Deployment and versioning must support reproducibility, monitoring, and rollback.
- Platform decisions should be workload-based and evidence-driven.
- Trust boundaries and accountable owners should be explicit.

## Module wrap-up

Summarize what another team needs to adopt and operate a reusable model-backed component safely, and how you would decide whether and where to deploy it.

<details>
<summary>Show answer</summary>

Provide a clear interface, prerequisites, safe configuration, permissions, examples, tests, limitations, ownership, and removal/revocation steps. Verify provenance and reuse rights for included material. Carry requirements into evaluations and lifecycle records; version code and behavior-affecting configuration, stage releases, monitor them, and keep a tested rollback. Select a platform by checking hard requirements such as region, identity, and required capabilities first, then compare the remaining options using the same workload and evidence for latency, cost, data handling, and operations. Review each data and authority boundary independently.

</details>

## Self-check

**1.** What should be parameterized and bundled in an agent template, MCP server package, or portable evaluation suite?

<details>
<summary>Show answer</summary>

Parameterize engagement-specific settings. An agent template packages prompts, schemas, and loop; an MCP package exposes configured capabilities; an eval suite bundles cases and its rubric.

</details>

**2.** What rights, tests, runnable example, and assumptions should be cleared before a contribution?

<details>
<summary>Show answer</summary>

Confirm contribution rights, provenance, and license; provide a focused test, runnable example, assumptions, and compatibility information.

</details>

**3.** How do functional requirements differ from infrastructure requirements, and when do they constrain platform choice?

<details>
<summary>Show answer</summary>

Functional requirements describe behavior; infrastructure requirements constrain how and where it runs, including latency, scale, identity, and residency. Capture them before choosing a platform.

</details>

**4.** What should be versioned and evaluated before a rollout, and what does a tested rollback need to restore?

<details>
<summary>Show answer</summary>

Version code, prompts/configuration, and model or dependency identifiers; evaluate the candidate against a baseline and retain the prior known-good version and its configuration for rollback.

</details>

**5.** Which data, identity, permission, and audit questions must be answered at every platform or server boundary?

<details>
<summary>Show answer</summary>

Identify what data crosses, which identity and permissions apply, what is logged or retained, and who owns and can disable the connection. Review every boundary independently.

</details>

## Key Takeaways

1. **Package while the build is fresh.** Keep reusable logic in the core and expose customer-specific values as named, documented parameters. Ship the evaluation dataset and graders with the asset, plus a safe audit record or secured-log reference for its version, assumptions, tests, and approvals. Capture why each value varies while the people who know the context are still available.

2. **A maintainer accepts what they can verify.** Choose the contribution channel that fits the artifact and follow its conventions. Clear provenance and licensing rights before technical review; then make the change focused and supply a runnable example, test, assumptions, compatibility notes, and known limitations. A reviewer should be able to reproduce the claim without relying on private knowledge.

3. **Pin what ships.** Choose the platform and endpoint against the customer's cloud and compliance requirements, then record the exact provider model ID and configuration that passed evaluation. Alias semantics differ: some older aliases move to a newer snapshot, while newer dateless model IDs can be pinned snapshots. Keep the prior tested configuration for rollback and verify that its model remains supported on that platform.

4. **Measure the dimension that decides placement.** Measure latency from the customer's region on a representative workload, treat their existing certifications and required controls as pass-or-fail gates, and estimate full cost per call rather than comparing token prices alone. Check the exact service, endpoint, region, identity, data handling, and cost model during scoping so a late compliance review does not invalidate the build.

5. **Mark every seam as a boundary.** Give each component only the access its role needs and independently authorize every data and action handoff. Treat fetched content as data, not instructions; trust from one component does not transfer to the next. If a seam cannot be secured and assigned an accountable owner, stop and escalate rather than ship it.

## Sources

| ID | Source | Type | Used for |
| --- | --- | --- | --- |
| S1 | [Claude in Amazon Bedrock (bedrock-mantle)](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock), [Bedrock runtime](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock-legacy), [Claude Models on Google Cloud](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview), and [data residency](https://platform.claude.com/docs/en/manage-claude/data-residency) | Product documentation | Deployment variants, identity and billing models, data handling, model availability, and global, multi-region, or regional routing. Verify current service and endpoint terms before deployment. |
| S2 | [Model IDs and versioning](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions), [model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), and [models overview](https://platform.claude.com/docs/en/models/overview) | Product documentation | Pinned IDs versus aliases, provider-specific identifiers, model availability, and lifecycle schedules. Recheck at release time. |
| S3 | [Anthropic Claude Cookbooks](https://github.com/anthropics/claude-cookbooks), [contribution guide](https://github.com/anthropics/claude-cookbooks/blob/main/CONTRIBUTING.md), and [proposal guidance](https://github.com/anthropics/claude-cookbooks/blob/main/.github/ISSUE_GUIDELINES.md) | Product and repository | Contribution channels, focused runnable examples, repository review/testing conventions, and proposal expectations. |
| S4 | Building with the Claude API (Skilljar) | Course source | Evaluation datasets, graders, and the evaluation pipeline as a deployment gate. |
| S5 | Claude Code 101 In Action (Skilljar) | Course source | Claude Code agentic tasks and MCP server roles in a multi-component workflow. |
