# Claude Certified Developer – Foundations study guide

## What this certification covers

The CCDV-F exam guide describes the foundational skills needed to build, integrate, and ship applications, agents, and workflows using Claude. The work spans API integration, software design, model and token choices, prompt and context engineering, tools and MCP, Claude Code, evaluation, debugging, and security.

## Blueprint reference

The Version 1.1 guide lists these eight domains and their weights:

| Domain | Version 1.1 |
|---|---:|
| Agents and Workflows | 17% |
| Applications and Integration | 20% |
| Claude Code | 8% |
| Eval, Testing, and Debugging | 10% |
| Model Selection and Optimization | 12% |
| Prompt and Context Engineering | 15% |
| Security and Safety | 8% |
| Tools and MCPs | 10% |

The guide states an effective date of December 7, 2026 and a 120-minute time limit. Its item count, question formats, and passing requirement are not asserted here because they were not independently verified from the accessible official material. Verify current logistics directly with the provider.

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

Each domain guide is organized around its listed topics and expands them with explanations, decision criteria, practical scenarios, common traps, exam-oriented cues, and a self-check. Use the practice questions to test whether you can apply the ideas to new situations, not to memorize answer patterns. The guides and questions are original study material, not official exam questions or a guarantee of coverage.

Read [Agents and Workflows](domain_1_comprehensive_study.md), [Applications and Integration](domain_2_comprehensive_study.md), [Claude Code](domain_3_comprehensive_study.md), [Eval, Testing, and Debugging](domain_4_comprehensive_study.md), [Model Selection and Optimization](domain_5_comprehensive_study.md), [Prompt and Context Engineering](domain_6_comprehensive_study.md), [Security and Safety](domain_7_comprehensive_study.md), and [Tools and MCPs](domain_8_comprehensive_study.md).

## Authoritative references

- [Official certification page and exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Claude API documentation](https://docs.anthropic.com/en/docs)
- [Claude Code documentation](https://docs.anthropic.com/en/docs/claude-code/overview)
- [Model Context Protocol documentation](https://modelcontextprotocol.io/)

All practice material in this repository is independently written. It is not official exam content, an answer dump, or a guarantee of exam coverage.
