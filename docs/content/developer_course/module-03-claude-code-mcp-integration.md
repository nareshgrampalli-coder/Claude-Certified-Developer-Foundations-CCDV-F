# Developer · Module 3 — Claude Code, MCP & Integration

This module moves from API-based building blocks to operating Claude in a development environment and integrating external capabilities through MCP. The focus is configuration, permissions, reusable workflows, and secure deployment.

## Learning outcomes

Operate Claude Code through an explore-plan-code workflow with permissions matched to risk; review generated changes with calibrated trust and human gates; maintain durable project context with CLAUDE.md, rules, hooks, and subagents; package reusable skills, commands, and plugins; design MCP tools, resources, prompts, transports, and configuration scopes; and connect enterprise systems with scoped authentication, credential protection, and auditable controls.

## 1. Module Introduction

Claude Code works within a local project and terminal environment, so its actions can affect files, commands, and connected services. Treat configuration and permissions as part of the application boundary. Verify current product behavior and settings in official documentation before deployment.

Use an explore-plan-code workflow: inspect the relevant project first, review a proposed plan before changes on unfamiliar or high-stakes work, and then verify the edits and commands. Permission modes differ in what they approve and deny; choose based on task scope and reversibility rather than treating a mode as a guarantee of safety. Review generated code and place a human gate before high-impact or irreversible actions.

**Checkpoint:** Identify which actions in a coding workflow are read-only, locally modifying, or externally consequential.

## 2. Permission Modes & Human Gates

Permission modes determine what actions can proceed and when the user must authorize them. Choose the most restrictive mode that still supports the task. Review command and file access in context; do not interpret a broad approval as evidence that every future action is safe.

Use human gates for operations with meaningful external impact, irreversible changes, sensitive data access, or ambiguous scope. The gate should present the proposed action and relevant consequences clearly.

**Exercise:** For a repository maintenance task, define which actions may run without approval, which require confirmation, and which must be prohibited.

## 3. Durable Project Context

Project-level instructions help keep repeated work consistent. Keep them concise, actionable, and limited to durable conventions, architecture facts, and verification commands. Avoid copying transient task state or secrets into shared context.

Review instructions like code: identify ownership, scope, update triggers, and potential conflicts. A durable note should aid future contributors without pretending to override runtime permissions or actual repository behavior.

**Exercise:** Draft a brief project context file containing build/test commands, architectural constraints, and coding conventions. Exclude credentials and temporary task details.

## 4. Packaging Workflows

Package a repeatable workflow with a clear purpose, required inputs, expected outputs, and safe defaults. Make dependencies explicit and provide a verification step. Keep reusable instructions focused; avoid embedding project-specific assumptions in a general workflow.

Test a workflow on a small, low-risk example before sharing it. Document limitations and ensure any scripts or commands have understandable effects.

Claude Code skills, custom commands, and plugins are ways to package repeatable workflows. Keep instructions focused, use portable paths, make required inputs and dependencies explicit, and test the workflow in a clean environment. Hooks can enforce or automate repeatable checks at defined points, while subagents can isolate bounded tasks; neither should be treated as a substitute for permission controls.

**Exercise:** Turn a common maintenance activity into a reusable checklist or workflow. Include preconditions, execution steps, validation, and recovery guidance.

## 5. MCP Servers

The Model Context Protocol standardizes communication between clients and servers that expose capabilities such as tools or resources. An MCP integration adds a trust boundary: the client, server, transport, credentials, and data exchanged all need review.

Before connecting a server, establish its provenance, purpose, permissions, data access, and operational owner. Configure only necessary capabilities; protect credentials; validate returned data; and monitor failures. Do not treat protocol compatibility as a security review or an endorsement of a server.

An MCP server can expose tools, resources, and prompts. Select a transport and configuration scope that fit how the client and server communicate and who should load the integration. Treat every server as a separate trust boundary, validate its results, and provide a clear process to update, disable, and revoke its access.

**Exercise:** Create an MCP integration checklist covering identity, transport, authentication, least privilege, data handling, logging, updates, and revocation.

## 6. Enterprise Integration

Enterprise deployment must align with organizational identity, access policy, data governance, network controls, auditing, and support ownership. Map each integration to the responsible team and approved environment. Define how access is granted, reviewed, rotated, and removed.

Use organization-approved authentication and narrowly scoped identities for enterprise connections; do not put credentials in shared project instructions or committed configuration. Separate staging and production setup, record safe audit metadata, and document who owns credential rotation, incident response, and emergency disablement.

Test in a controlled environment before broad rollout. Capture enough operational evidence to investigate failures while minimizing sensitive content in logs. Provide a clear incident and rollback path.

**Exercise:** Sketch an architecture for a team integration. Mark identity boundaries, data flows, secret locations, approval points, audit events, and emergency disablement.

## 7. Cumulative Integration Task

Design a team coding assistant that uses durable project guidance, has access to a narrowly scoped MCP service, and can propose code changes.

Deliver a threat-aware integration plan: configuration ownership, permission mode, MCP server vetting, allowed operations, user approval points, logging policy, rollout stages, and a test plan. Demonstrate how access is revoked and how a failing integration is disabled.

## 8. Key Takeaways

- Tool availability does not imply authorization for every use.
- Shared project instructions should be durable, reviewed, and free of secrets.
- MCP integrations introduce an external trust and data boundary.
- Human gates should be positioned around meaningful risk, not used as a substitute for clear permissions.
- Deployment requires owners, monitoring, revocation, and recovery procedures.

## 9. Module Complete

You are ready to move on when you can explain how the local execution environment, project configuration, and external MCP capabilities are governed independently. Revisit the cumulative task if you cannot show a clear least-privilege and rollback design.

## Self-check

1. Why is a permission setting not a substitute for reviewing an action's impact?
2. What information belongs in durable project context?
3. Which trust boundaries are introduced by an MCP server?
4. What must an enterprise team be able to do when an integration is compromised?
