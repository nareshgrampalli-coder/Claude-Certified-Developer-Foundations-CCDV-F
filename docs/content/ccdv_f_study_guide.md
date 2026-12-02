# Claude Certified Developer – Foundations study guide

## What this certification covers

The CCDV-F exam guide describes the foundational skills needed to build, integrate, and ship applications, agents, and workflows using Claude. The work spans API integration, software design, model and token choices, prompt and context engineering, tools and MCP, Claude Code, evaluation, debugging, and security.

## Blueprint reference

The Version 1.0 guide lists eight domains and 53 exam items over 120 minutes. Its weights are:

| Domain | Version 1.0 |
|---|---:|
| Agents and Workflows | 14.7% |
| Applications and Integration | 33.1% |
| Claude Code | 3.1% |
| Eval, Testing, and Debugging | 2.6% |
| Model Selection and Optimization | 16.8% |
| Prompt and Context Engineering | 11.0% |
| Security and Safety | 8.1% |
| Tools and MCPs | 10.6% |

Version 1.1, published with a December 7, 2026 effective date, updates the domain weights to 17%, 20%, 8%, 10%, 12%, 15%, 8%, and 10% respectively. Because this project was assembled on December 2, 2026, the older weights are the active reference at preparation time. For an exam on or after the change date, study the revised guide's domain descriptions and use its weights.

Version 1.0 lists 53 items in 120 minutes and describes multiple-choice and multiple-response items, with the required response count stated. The Version 1.1 guide also lists a 120-minute time limit. Its item count, question formats, and passing requirement are not asserted here because they were not independently verified from the accessible official material. Verify current logistics and the effective guide directly with the provider. This site avoids guessing details that are not verified.

## How to prepare

### Integrate before memorizing

Build a minimal API call and understand request structure, messages, tool-use handoffs, response blocks, streaming, errors, and token budgeting. Validate inputs and outputs at application boundaries. Treat model output as untrusted data until the application validates it.

### Choose the simplest sufficient architecture

Use ordinary application code for fixed steps and deterministic controls. Use workflows when model calls are composed in a known sequence. Use an agent when the model must make bounded decisions about what action to take next. Limit tool access and provide stop conditions.

### Evaluate behavior empirically

Create representative examples, expected outcomes, and failure cases. Measure task success and operational properties. Inspect traces and raw request/response boundaries when a failure occurs. Change one likely cause at a time and rerun the same evaluation set.

### Operate safely

Keep secrets server-side, minimize sensitive data, enforce access control in trusted application code, and treat retrieved documents and user-provided tool results as untrusted. Require human approval for consequential actions and log enough for diagnosis without recording unnecessary private content.

## Domain guides

Read [Agents and Workflows](domain_1_comprehensive_study.md), [Applications and Integration](domain_2_comprehensive_study.md), [Claude Code](domain_3_comprehensive_study.md), [Eval, Testing, and Debugging](domain_4_comprehensive_study.md), [Model Selection and Optimization](domain_5_comprehensive_study.md), [Prompt and Context Engineering](domain_6_comprehensive_study.md), [Security and Safety](domain_7_comprehensive_study.md), and [Tools and MCPs](domain_8_comprehensive_study.md).

## Authoritative references

- [Official certification page and exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Claude API documentation](https://docs.anthropic.com/en/docs)
- [Claude Code documentation](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Model Context Protocol documentation](https://modelcontextprotocol.io/)

All practice material in this repository is independently written. It is not official exam content, an answer dump, or a guarantee of exam coverage.
