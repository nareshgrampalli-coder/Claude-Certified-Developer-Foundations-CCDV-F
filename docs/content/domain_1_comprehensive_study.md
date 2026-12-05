# Domain 1: Agents and Workflows

**Version 1.1 blueprint weight: 17%.**

## Topics

- Workflow orchestration and state management
- Choosing between workflows, agents, and deterministic code
- Subagent and supervisor coordination
- Reliability limits, tool permissions, and stop conditions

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

## Decision walkthrough

For a refund request, keep identity checks, order eligibility, refund limits, and payment execution in deterministic application code. Use a model only to classify an ambiguous request or summarize the applicable policy. Pass validated facts between stages, require approval when policy calls for it, and make the payment operation idempotent so retries cannot issue a second refund.

Before adding another agent step, ask whether it changes the decision. If it only reformats known data, use ordinary code. If evidence can change the next action, bound the agent with permitted tools, a completion condition, and a safe escalation path.

## Practice prompt

For a task, write down which steps are invariant, where judgment is needed, what tools are permitted, how success is measured, and what happens when the agent cannot safely finish.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — agent, tool-use, and API guidance.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — domain objectives and version updates.
