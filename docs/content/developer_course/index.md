# Claude Developer Course

This independent course is organized as five progressive modules for developers taking a Claude prototype toward a system that is reliable, affordable, controlled, and supportable in production. It moves from model and API fundamentals through application and agent construction, Claude Code and MCP integration, production engineering, and reusable deployment practices.

## Course-wide outcomes

By the end of the course, you should be able to:

- Choose model, prompting, and request patterns against a task's measured quality, context, latency, and cost needs.
- Build an application-controlled tool or agent workflow with validated inputs and outputs, bounded execution, and clear human approval points.
- Integrate local and remote capabilities without confusing model instructions with authorization or exposing credentials.
- Define success before shipping, test normal and failure paths, and observe cost, latency, errors, and tool outcomes.
- Package and deploy a versioned solution that another team can configure, evaluate, audit, and roll back.

## Modules

1. [Module 1 — MSO Foundations](module-01-mso-foundations.md)
2. [Module 2 — Production-Grade Prompting, Agents & Tool-use](module-02-production-prompting-agents-tool-use.md)
3. [Module 3 — Claude Code, MCP & Integration](module-03-claude-code-mcp-integration.md)
4. [Module 4 — Production Engineering, Evals, and Security](module-04-production-engineering-evals-security.md)
5. [Module 5 — Accelerators and IP Contribution](module-05-accelerators-ip-contribution.md)

Each module includes a Course Integration exercise. Module practice follows each question's module assignment and taught topic; an exam-domain skill tag is a separate cross-reference and does not imply the topic is missing from that module.

## Exam preparation

- [Exam guide and revision](exam-preparation.md)
- [Domain 1 guide — Agents and Workflows](domain-01-agents-workflows.md)
- [Domain 2 guide — Applications and Integration](domain-02-applications-integration.md)
- [Domain 3 guide — Claude Code](domain-03-claude-code.md)
- [Domain 4 guide — Eval, Testing, and Debugging](domain-04-eval-testing-debugging.md)
- [Domain 5 guide — Model Selection and Optimization](domain-05-model-selection-optimization.md)
- [Domain 6 guide — Prompt and Context Engineering](domain-06-prompt-context-engineering.md)
- [Domain 7 guide — Security and Safety](domain-07-security-safety.md)
- [Domain 8 guide — Tools and MCP](domain-08-tools-mcp.md)

## Suggested progression

Work through the modules in order. For each topic, write down the decision being made, the constraints that matter, and how you would verify the result. Complete the practical exercise before moving on; later modules assume you can explain and apply the earlier foundations.

## Course-wide capstone

Design a support assistant that retrieves policy material, drafts a response, and can create a ticket only after the appropriate review. Carry one design through the full course:

1. Define the expected behavior, context limits, model/request pattern, and how output quality will be checked.
2. Specify the prompt, retrieval boundaries, tool schemas, agent/workflow choice, step and cost limits, and error states.
3. Configure the coding workflow and external integrations with least privilege, scoped identity, secret handling, and human gates.
4. Create representative and adversarial evaluation cases, tests, privacy-conscious traces, a retry matrix, and measurable budgets.
5. Package the reusable parts, document the customer-specific settings, compare deployment options against requirements, and define release and rollback gates.

The cumulative mock exam draws 70 questions from the bank in proportion to the eight exam-domain weights once every domain has enough tagged questions. It is untimed, independent-study practice, not an official assessment. Use it after the capstone to check both individual concepts and their connections across design, implementation, production readiness, and reuse.

This material is an independent learning resource, not official Anthropic training or a guarantee of exam coverage. API features, model capabilities, and product behavior change; use current official documentation when implementing.

## Official preparation and technical references

Anthropic's [Partner Academy CCDV-F prep course](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations) is a separate official resource. Its current page describes five lessons corresponding to these broad topics and lists recommended prerequisite courses. This repository is independently authored and does not replace that course or the official exam guide. The current guide links and any unresolved version mismatch are tracked in the repository's [verified source record](https://github.com/nareshgrampalli-coder/Claude-Certified-Developer-Foundations-CCDV-F/blob/main/research/verified_sources.json).

For implementation, use the [Claude Platform documentation](https://platform.claude.com/docs/en/home), the [Claude Code documentation](https://code.claude.com/docs/en/overview), and the [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28). Check migration notes for version-specific API behavior.
