# Exam Guide and Revision

This page covers the exam itself and the last-look notes for each domain guide released so far. The facts come from exam guide **version 1.1** (effective 2026-12-07), checked on 2026-12-24. The certification page links this version when opened in a browser. Anthropic can change the guide, so confirm the details when you register.

## Exam at a glance

| Item | Detail |
| --- | --- |
| Exam code | CCDV-F |
| Questions | 70: 60 scored and 10 unscored, not identified |
| Format | Scenario-based; each item states how many responses to select |
| Time | 120 minutes, about 100 seconds per question |
| Passing score | Scaled 720 on a scale of 100 to 1,000 |
| Fee | 125 USD per attempt |
| Delivery | Proctored, online or at a test center, through Pearson |
| Validity | 12 months |
| Retake waits | 14 days after the first failure, 30 after the second, 90 after the third; up to four attempts in 12 months |

You receive pass or fail, a scaled score, and the percentage correct in each domain. Bring a valid government photo ID whose name matches your registration.

## Domain weights

| Domain | Weight | Study guide |
| --- | --- | --- |
| D1 Agents and Workflows | 17% | [Domain 1 guide](domain-01-agents-workflows.md) |
| D2 Applications and Integration | 20% | Being prepared |
| D3 Claude Code | 8% | Being prepared |
| D4 Eval, Testing, and Debugging | 10% | Being prepared |
| D5 Model Selection and Optimization | 12% | Being prepared |
| D6 Prompt and Context Engineering | 15% | Being prepared |
| D7 Security and Safety | 8% | Being prepared |
| D8 Tools and MCP | 10% | Being prepared |

Until a domain guide is released, study that domain through the five course modules.

## How to answer scenario questions

1. Find the constraint that decides the answer: audit, cost, latency, safety, or data location.
2. Prefer the option that fixes the cause over one that hides the symptom.
3. Where the scenario says "must" or "never", choose enforcement in code over a prompt instruction.
4. Reject options that hide errors, grant broad permissions, or retry a request that cannot succeed.
5. Select exactly the number of responses asked for, and answer every question.

## Domain 1 revision: Agents and Workflows

| If the question says | Think |
| --- | --- |
| Steps are known and must be auditable | Deterministic workflow with code-written records |
| Path depends on intermediate results | Agent with limits and gates |
| Distinct input categories | Routing |
| Subtasks cannot be predicted | Orchestrator and workers |
| Anthropic runs the loop, execution stays with us | Managed Agents with a self-hosted sandbox |
| Must block an action | Deny rule or `PreToolUse` hook (`exit 2` or `deny`) |
| Restrict an SDK agent's tools | `disallowed_tools` or a stricter mode, not `allowed_tools` |
| Subagent missed a constraint | It was not in the delegation prompt |
| Same call repeats | A failure is hidden as success; add `is_error` and a step limit |
| Forgotten next day | External memory |

Order of permission checks in the SDK: hooks, deny, ask, mode, allow, `canUseTool`.

## Final checklist

- [ ] I can justify workflow or agent from the requirements.
- [ ] I can write a tool loop that handles every stop reason.
- [ ] I know which hook decisions and exit codes block.
- [ ] I can name the missing pattern from a trace.
- [ ] I scored at least 80% on the Domain 1 practice set twice.
