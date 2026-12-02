# Domain 1: Agents and Workflows

**Version 1.0 weight: 14.7%. Version 1.1 weight: 17%.** Confirm the effective blueprint for your exam date.

## Core distinction

A workflow follows a predefined sequence of steps, even when individual steps use a model. An agent uses a model to select actions or tools based on the current state and continues until a goal, limit, or stop condition is reached. Prefer the least autonomous design that satisfies the requirement.

## Design choices

- Use deterministic code for fixed validation, authorization, formatting, and required business rules.
- Use a workflow for known sequences such as classify → retrieve → draft → validate.
- Use an agent when next actions depend on changing evidence or user intent.
- Use subagents only when tasks can be bounded and decomposed; define inputs, outputs, and independent permissions.
- Use manager/supervisor patterns when centralized coordination is necessary, while avoiding unnecessary hops and shared mutable state.

## Reliability controls

Set iteration, time, and tool-call limits. Define completion criteria and a safe fallback. Validate every tool argument in trusted code. Make side effects idempotent where possible; use explicit approval for consequential operations. Capture trace information sufficient to reconstruct decisions without logging sensitive payloads unnecessarily.

## Common errors

Do not delegate fixed steps to an unconstrained agent. Do not equate a longer chain with higher quality. Do not allow the model to grant itself permissions or silently repeat irreversible actions. Test the complete control flow, including tool failure, malformed output, and maximum-iteration behavior.

## Practice prompt

For a task, write down which steps are invariant, where judgment is needed, what tools are permitted, how success is measured, and what happens when the agent cannot safely finish.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — agent, tool-use, and API guidance.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — domain objectives and version updates.
