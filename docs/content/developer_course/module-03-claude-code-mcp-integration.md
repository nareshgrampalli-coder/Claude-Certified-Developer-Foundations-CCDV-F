# Developer · Module 3 — Claude Code, MCP & Integration

This module moves from API-based building blocks to operating Claude in a development environment and integrating external capabilities through MCP. The focus is configuration, permissions, reusable workflows, and secure deployment.

## Learning outcomes

By the end, you should be able to:

- Use an explore-plan-code workflow and select Claude Code permissions based on scope, reversibility, and risk.
- Review generated code and place human gates before changes with a high cost of error.
- Separate always-on project guidance, path-scoped rules, deterministic hooks, and isolated subagent work.
- Package portable skills and plugins without hidden path, environment, or credential dependencies.
- Choose MCP capabilities, transport, configuration scope, and per-tool permissions for the integration.
- Connect enterprise services with appropriate user or service identity, secret handling, audit, and revocation plans.

## 1. Module Introduction

Claude Code works within a local project and terminal environment, so its actions can affect files, commands, and connected services. Treat configuration and permissions as part of the application boundary. Verify current product behavior and settings in official documentation before deployment.

Use an explore-plan-code workflow: inspect the relevant project first, review a proposed plan before changes on unfamiliar or high-stakes work, and then verify the edits and commands. Permission modes differ in what they approve and deny; choose based on task scope and reversibility rather than treating a mode as a guarantee of safety. Review generated code and place a human gate before high-impact or irreversible actions.

```mermaid
flowchart TD
    E[Explore repository and scope] --> P[Plan changes and identify risks]
    P --> G{Within scope and permitted?}
    G -->|No| S[Stop, clarify, or revise plan]
    G -->|Yes| W[Make approved local changes]
    W --> V[Run checks and review the diff]
    V --> X{External or high-impact action?}
    X -->|No| F[Report verified result]
    X -->|Yes| H[Present exact action for human review]
    H -->|Approved| R[Execute and verify external outcome]
    H -->|Rejected| S
    R --> F
```

For an unfamiliar repository, a read-only exploration and planning mode can establish what will change before edits begin. More permissive modes reduce confirmation friction but increase the impact of a broad command or mistaken scope; a bypass mode belongs only in an isolated, disposable environment. Deny rules and a human review of sensitive changes provide additional controls. Product modes and rule precedence can change, so confirm the current behavior before relying on a setting.

### Working vocabulary

- **Permission mode:** a setting that changes how actions are allowed, denied, or surfaced for approval. **Example:** a read-oriented task can inspect files while requiring confirmation before edits. **How it contributes:** it controls interaction friction, but does not replace server-side authorization or careful review of the actual action.
- **Project context:** durable instructions and conventions supplied for work in a repository. **Example:** a short `CLAUDE.md` records test commands and architecture boundaries. **How it contributes:** it helps keep repeated work consistent, but is guidance rather than a security boundary.
- **Hook:** a deterministic program attached to a lifecycle event. **Example:** a pre-tool check rejects edits to a protected path. **How it contributes:** it can enforce repeatable checks that natural-language instructions can only request.
- **Skill or plugin:** a skill packages an on-demand procedure; a plugin can distribute a reusable bundle of skills and related configuration. **Example:** a portable release checklist skill is shipped with its required scripts. **How it contributes:** packaging makes a workflow discoverable and reusable, provided its dependencies and permissions are clear.
- **MCP server:** a service that exposes protocol capabilities such as tools, resources, or prompts to a client. **Example:** a server offers a read-only issue lookup. **How it contributes:** it provides an integration boundary that needs separate provenance, identity, permission, and data-handling review.

**Checkpoint:** Identify which actions in a coding workflow are read-only, locally modifying, or externally consequential.

<details>
<summary>Show answer</summary>

- **Read-only:** inspect files, search the repository, and run tests that do not alter project or external state.
- **Locally modifying:** edit source files, generate artifacts, or change local configuration.
- **Externally consequential:** push a branch, publish a package, change a remote service, or deploy. Confirm scope and obtain the required human approval before these actions.

Classify a command by its actual effects, not by its name; a script can modify or transmit data even if it is described as a test.

</details>

## 2. Permission Modes & Human Gates

Permission modes determine what actions can proceed and when the user must authorize them. Choose the most restrictive mode that still supports the task. Review command and file access in context; do not interpret a broad approval as evidence that every future action is safe.

Use human gates for operations with meaningful external impact, irreversible changes, sensitive data access, or ambiguous scope. The gate should present the proposed action and relevant consequences clearly.

Permission modes are authorization choices, not speed presets. Current Claude Code modes range from interactive approval to skipping most prompts:

| Mode | Safety-relevant behavior |
| --- | --- |
| `default` | Uses the normal permission rules and asks when an action is not already allowed. |
| `plan` | Supports exploration and planning without direct file edits. |
| `acceptEdits` | Accepts file edits without a separate prompt; other tools remain governed by their rules. |
| `auto` | Uses a classifier to decide which actions can proceed automatically. |
| `dontAsk` | Denies actions that would otherwise require an interactive prompt. |
| `bypassPermissions` | Skips most permission prompts; reserve it for isolated containers or VMs. |

Do not treat bypass mode as a guarantee that every action is allowed: deny rules are evaluated ahead of the mode and still apply in `bypassPermissions`. Put a deny rule on paths that must not be changed at the project or managed-policy level, and verify the effective rule. Managed settings can also disable bypass mode. Mode names and behavior can change between releases, so confirm the current permission reference before deployment.

Separate the session-wide default from the action-specific rule. User settings can hold personal defaults, project settings can carry team conventions, local project settings can hold unshared overrides, and administrator-managed settings can apply organization-wide controls. A deny rule for a sensitive path or command should be placed at the level that matches the required governance. Never assume a convenient mode protects paths or commands unless that behavior has been verified.

For the same ordinary settings key, the documented order from highest to lowest is managed settings, command-line `--settings`, local project settings, shared project settings, and user settings. List settings can merge, environment variables are resolved separately, and some security-sensitive settings have exceptions. Diagnose the effective configuration using the current [settings precedence reference](https://code.claude.com/docs/en/settings#settings-precedence); do not apply this simple ordering to `CLAUDE.md` instructions or assume that a lower-level file can weaken managed policy.

**Exercise:** For a repository maintenance task, define which actions may run without approval, which require confirmation, and which must be prohibited.

<details>
<summary>Show answer</summary>

For example, allow reading files and running the focused test suite without confirmation. Require review before editing outside the requested paths, installing dependencies, or running commands with broad side effects. Prohibit exposing secrets, changing production systems, or pushing/deploying unless those actions are explicitly authorized and independently gated. Check each command's actual behavior and scope before approval.

</details>

### AI code review: findings to triage

Claude Code Code Review examines a change with surrounding code and attempts to verify candidate findings, but it can miss defects and its report is not a merge decision. Confirm each finding on the cited lines and against the actual diff; reproduce behavior with tests or the relevant runtime when the claim depends on execution or another system. Treat claims without that evidence as hypotheses, not facts to apply automatically.

Give the reviewer repository conventions in a maintained `REVIEW.md` or `CLAUDE.md` rather than expecting it to infer local standards. Keep a human approval gate before merging, deploying, or taking another action that is difficult to reverse.

## 3. Durable Project Context

Project-level instructions help keep repeated work consistent. Keep them concise, actionable, and limited to durable conventions, architecture facts, and verification commands. Avoid copying transient task state or secrets into shared context.

Review instructions like code: identify ownership, scope, update triggers, and potential conflicts. A durable note should aid future contributors without pretending to override runtime permissions or actual repository behavior.

Use each mechanism for its intended lifetime and scope:

- `CLAUDE.md` carries the small set of project-wide instructions needed in every session.
- Path-scoped rules hold guidance that applies only to a particular part of the repository.
- Hooks enforce deterministic checks at lifecycle events; a `PreToolUse` hook can block an action that natural-language guidance can only discourage.
- Subagents keep bounded exploration in a separate context; pass them the files, constraints, tools, and exit conditions they actually need.

`CLAUDE.md` is session-persistent project guidance, not an enforcement mechanism. It loads into each session's context, so long files consume that budget and can reduce adherence; target under 200 lines and move path-specific guidance or reusable procedures into rules or skills. Test hooks and rules against both allowed and denied cases.

`CLAUDE.md` files have their own instruction-loading hierarchy, separate from settings precedence: files in parent directories of the working directory load at session start, while relevant subdirectory files load on demand. Managed, user, and project instructions have different scopes. Consult the current [memory and instruction reference](https://code.claude.com/docs/en/memory) and test the effective instructions; prose guidance is not deterministic access control.

### Application boundaries: project context versus API requests

Claude Code can load repository instructions from `CLAUDE.md`; a server making direct Messages API requests does not automatically read repository files. Load only the approved project guidance in application code and include the needed instruction in the API request's `system` field. A workspace key authenticates a request; it does not attach project context. Keep authorization and action enforcement in the application rather than assuming either prompt source is a security boundary.

**Exercise:** Draft a brief project context file containing build/test commands, architectural constraints, and coding conventions. Exclude credentials and temporary task details.

<details>
<summary>Show answer</summary>

A concise project note could identify the application entry points, the command to run focused tests, the formatter or lint command, important module boundaries, and a few durable naming or error-handling conventions. Link to longer procedures instead of copying them into always-loaded context. Do not include API keys, personal data, one-off task status, or unverified assumptions; verify each command in the repository.

</details>

## 4. Packaging Workflows

Package a repeatable workflow with a clear purpose, required inputs, expected outputs, and safe defaults. Make dependencies explicit and provide a verification step. Keep reusable instructions focused; avoid embedding project-specific assumptions in a general workflow.

Test a workflow on a small, low-risk example before sharing it. Document limitations and ensure any scripts or commands have understandable effects.

Claude Code skills, custom commands, and plugins are ways to package repeatable workflows. Keep instructions focused, make required inputs and dependencies explicit, and test the workflow in a clean environment. Hooks can enforce or automate repeatable checks at defined points, while subagents can isolate bounded tasks; neither should be treated as a substitute for permission controls.

Skills are on-demand procedures with a description that helps determine when they apply. A plugin can bundle skills and other reusable configuration for distribution. Resolve bundled files with paths relative to the plugin or `${CLAUDE_PLUGIN_ROOT}`; do not rely on the author's home directory, an absolute checkout path, or an assumed working directory. Document required environment variables, validate them before use, and include scripts and assets that the workflow needs. Test installation and execution from a clean environment.

### Skills across execution environments

A `SKILL.md` can be reused across runtimes, but loading and execution are runtime-specific. Claude Code discovers skills from filesystem and plugin locations; the Messages API attaches Skills through `container.skills` and uses the code-execution container; the Agent SDK loads filesystem skills according to configured `settingSources`. The current Platform Skills guide marks the API integration stable. Check current feature documentation for the target model and endpoint rather than assuming an old beta header is still required.

A non-fork subagent starts with its own context and does not automatically receive the parent's full conversation or preloaded skill content. Claude Code subagent definitions and Agent SDK `AgentDefinition.skills` can explicitly preload named skills; an API application must provide the relevant skill to each separate worker request. A forked subagent is an exception because it inherits the parent conversation. Keep skills clear of local-environment assumptions, and verify what each runtime and subagent can actually load.

Before automating Claude Code in development or CI, verify the current CLI invocation, non-interactive behavior, output mode, permission settings, and extension-loading rules in the [official Claude Code documentation](https://code.claude.com/docs/en/overview). Keep project context and settings under version control only when they contain shareable instructions and safe defaults; inject credentials at runtime.

### Claude Code CLI

For a non-interactive run that supplies a new prompt and continues the most recent conversation in the current directory, use `claude -c -p "Check for type errors"`. `-c` selects the latest conversation for that directory and `-p` runs without the interactive UI. Resuming by ID requires an ID; `/resume` is an in-session command. See the [CLI reference](https://code.claude.com/docs/en/cli-reference).

### Plugin packaging and local validation

Keep the plugin manifest under `.claude-plugin/plugin.json` and use portable paths and declared dependencies. Validate a local directory with `claude plugin validate --strict ./my-plugin`, then smoke-test it for one session with `claude --plugin-dir ./my-plugin`; local validation does not require publishing to a marketplace. See the [plugin CLI reference](https://code.claude.com/docs/en/plugins/cli-reference).

Choose an extension mechanism by responsibility: use project instructions for durable guidance, rules for scoped guidance, skills for on-demand procedures, plugins for distributing a package, hooks for deterministic lifecycle actions, and subagents for bounded work with isolated context. These mechanisms do not replace tool authorization or OS-level isolation.

For capabilities, use a built-in tool when it already provides the necessary action within policy; write a custom tool when application-specific behavior is needed; use a skill to package a procedure; and use MCP to expose interoperable tools, resources, or prompts across a client/server boundary. A skill is guidance, not a replacement for the tool or permission that actually performs an action.

The same workflow can run in different environments, but its loading and available tools may differ. Verify how project settings and skills are loaded in Claude Code, the Messages API, and the Agent SDK; do not assume that a filesystem or local command exists in a hosted execution environment.

### Selection exercise

For each need—(1) durable repository-wide conventions, (2) an on-demand release checklist, (3) a deterministic check that blocks edits to a protected path, and (4) a read-only issue lookup available to multiple MCP-compatible clients—record the need, mechanism choice, why it fits, required permission boundary, and a small validation set.

<details>
<summary>Show answer</summary>

| Need | Mechanism choice | Why it fits | Permission boundary | Small validation set |
|---|---|---|---|---|
| Durable repository-wide conventions | Concise project instructions such as `CLAUDE.md` | Keeps shared guidance available for recurring work | Guidance does not enforce permissions; tool and OS access still govern actions | Check that instructions load in a clean session, then test a normal task and a conflicting or out-of-scope request |
| On-demand release checklist | Skill | Packages a procedure without loading it for every unrelated task | Authorize commands the skill invokes separately; declare required inputs and dependencies | Run with complete inputs, missing inputs, and a simulated failed validation |
| Block edits to a protected path | Hook or equivalent deterministic application control | Enforces a repeatable allow/deny check | Keep tool and OS permissions in force; do not rely on the hook as the only boundary | Verify an allowed path succeeds and a protected path is blocked, including path variants |
| Shared read-only issue lookup | MCP server with a narrow read-only tool schema | Exposes an interoperable capability to multiple clients | Authenticate and authorize callers; validate inputs/results and review transport and data access | Test authorized lookup, unauthorized issue, malformed identifier, backend failure, and both intended clients |

Choose mechanisms by responsibility, and do not treat instructions, skills, hooks, or protocol compatibility as substitutes for the authorization enforced at the execution boundary.

</details>

**Exercise:** Turn a common maintenance activity into a reusable checklist or workflow. Include preconditions, execution steps, validation, and recovery guidance.

<details>
<summary>Show answer</summary>

A reusable workflow should state its purpose, supported environment, required inputs, dependencies, and permissions before listing steps. It should include a safe example, validation commands with expected results, failure and recovery instructions, and cleanup guidance. Test it in a clean environment with missing inputs and an expected failure; replace author-specific paths and undeclared environment assumptions with documented configuration.

</details>

## 5. MCP Servers

The Model Context Protocol standardizes communication between clients and servers that expose capabilities such as tools or resources. An MCP integration adds a trust boundary: the client, server, transport, credentials, and data exchanged all need review.

Before connecting a server, establish its provenance, purpose, permissions, data access, and operational owner. Configure only necessary capabilities; protect credentials; validate returned data; and monitor failures. Do not treat protocol compatibility as a security review or an endorsement of a server.

An MCP server can expose tools, resources, and prompts. Choose transport based on where the server runs, and scope based on who should receive its configuration; these are independent decisions. Stdio launches a process on the client machine, while HTTP/Streamable HTTP is the recommended transport for a hosted remote server.

| Configuration | Who receives it | Where it is stored |
| --- | --- | --- |
| Local | One developer, for the current project | That project's entry in `~/.claude.json` |
| Project | Teammates who clone the project | `.mcp.json` in the project root |
| User | One developer, across their projects | The user-level `~/.claude.json` configuration |
| Managed | Users covered by organization policy | Administrator-managed settings |

A project `.mcp.json` can be shared through version control, but a `stdio` entry shares only the launch recipe: each developer starts a separate local process. For one centrally hosted server used by a team, choose remote HTTP and distribute the endpoint through project or administrator-managed configuration. Project servers may still require workspace trust and user approval. Treat every server as a separate trust boundary, validate its results, and provide a clear process to update, disable, and revoke its access.

Use an MCP tool for an action the client can invoke, a resource for data the client can fetch into context, and a prompt for a reusable instruction template. A local process commonly uses standard input/output transport; a server hosted remotely generally uses HTTP. Choose local, user, project, or administrator-managed configuration according to who needs the server and who owns its lifecycle. These configuration and transport details are product-specific and should be checked against current documentation.

The server list is also a capability and context decision: connect only what the task needs, and use per-tool allow/deny or exposure controls where available. A project configuration can be shared, but credentials must remain outside committed files—use an environment reference or a managed secret store. Review server provenance, scopes, returned data, updates, and revocation independently of protocol compatibility.

To build a small server, start with one narrowly scoped capability: define its input schema, validate requests, call an authorized backend, and return a compact result or explicit error. Register the capability using a maintained MCP SDK, then test valid input, invalid input, backend failure, and access denial with a client. For a local stdio server, keep protocol messages on stdout and send diagnostic logs to stderr; for remote HTTP, configure and test authentication and deployment controls. Follow the [MCP server-building guide](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server) and current client documentation rather than assuming transport or SDK behavior.

**Exercise:** Create an MCP integration checklist covering identity, transport, authentication, least privilege, data handling, logging, updates, and revocation.

<details>
<summary>Show answer</summary>

Check the server's owner and provenance; choose and secure the required transport; identify the user or service identity and authentication flow; expose only necessary tools and data; validate inputs and returned results; minimize sensitive data in logs; assign an update owner; and document how to disable the server and revoke credentials. Test both authorized requests and denied or failed requests before rollout.

</details>

## 6. Enterprise Integration

Enterprise deployment must align with organizational identity, access policy, data governance, network controls, auditing, and support ownership. Map each integration to the responsible team and approved environment. Define how access is granted, reviewed, rotated, and removed.

Use organization-approved authentication and narrowly scoped identities for enterprise connections; do not put credentials in shared project instructions or committed configuration. Separate staging and production setup, record safe audit metadata, and document who owns credential rotation, incident response, and emergency disablement.

Test in a controlled environment before broad rollout. Capture enough operational evidence to investigate failures while minimizing sensitive content in logs. Provide a clear incident and rollback path.

Match authentication to the identity model: user-delegated access commonly uses an approved OAuth flow, while a service identity may use a narrowly scoped credential injected at runtime. Keep configuration separate from secret values, rotate exposed credentials immediately, and validate environment-specific settings such as redirect registrations before production cutover. For regulated work, establish the allowed endpoint, region, logging path, and data-retention requirements with the responsible organization before implementation.

For protected remote HTTP MCP services, follow the applicable OAuth authorization flow when access must represent a user. A local stdio server should obtain service credentials from its environment or an approved secret mechanism; never commit the credential value in `.mcp.json`. Use short-lived or narrowly scoped service identities where available.

Claude Code's `PostToolUse` hook runs after a successful tool action; `PostToolUseFailure` covers failed tool actions. Pair them when the audit requirement includes both outcomes. Record only the metadata needed to investigate an action, such as actor, tool or server, time, and outcome; avoid copying secrets, personal data, or full tool payloads into logs. Use administrator-managed settings and managed MCP policy for organization-wide configuration controls, such as restricting available servers or disabling bypass mode, and test the effective policy before rollout.

For an unattended Claude API workload that requires a key, prefer an appropriately scoped service-account key rather than a personal key; legacy workspace keys and organization-administration keys have different purposes. Never embed a shared API key in browser or mobile client code: use a controlled server-side service that authenticates and authorizes callers. Use a secret manager or approved identity mechanism, separate environments, and review rotation and revocation procedures. See [Developer API keys](https://platform.claude.com/docs/en/manage-claude/api-keys).

### File ownership in multi-tenant applications

Files API IDs are workspace-scoped, not end-user-scoped. Keep the authenticated customer's file mapping on the server, authorize each requested file against that identity, and do not accept a client-supplied `file_id` as proof of ownership. If a reference returns 404, check the server-side mapping and workspace, then determine whether the file was deleted or expired before retrying. See the [Files API access guidance](https://platform.claude.com/docs/en/build-with-claude/files).

**Exercise:** Sketch an architecture for a team integration. Mark identity boundaries, data flows, secret locations, approval points, audit events, and emergency disablement.

<details>
<summary>Show answer</summary>

Place a controlled server-side service between authenticated users and the model/MCP integrations. Authorize each user before retrieving data or allowing a tool action; keep service credentials in an approved secret store and separate staging from production. Require approval for consequential writes, log request IDs and action outcomes without secrets or unnecessary content, and provide an owner-operated kill switch that disables the integration and revokes its credentials. Test access denial, secret rotation, rollback, and emergency disablement before launch.

</details>

## 7. Cumulative Integration Task

### Course Integration

Design a team coding assistant that uses durable project guidance, has access to a narrowly scoped MCP service, and can propose code changes.

Deliver a threat-aware integration plan: configuration ownership, permission mode, MCP server vetting, allowed operations, user approval points, logging policy, rollout stages, and a test plan. Demonstrate how access is revoked and how a failing integration is disabled.

**Exercise:** Before a high-risk modernization begins, specify the scope and safeguards for the local repository and remote MCP service.

<details>
<summary>Show answer</summary>

Define affected paths and blast radius before coding; start with read-only exploration and review the plan before execution. Scope MCP capabilities and credentials, put deterministic guardrails on protected files, and require approval for consequential actions. Log tool outcomes without secrets, and define how to disable the integration and revoke access. Treat the proposed diff as input to human review, not as proof that the change is safe.

</details>

## 8. Core Reminders

- Tool availability does not imply authorization for every use.
- Shared project instructions should be durable, reviewed, and free of secrets.
- MCP integrations introduce an external trust and data boundary.
- Human gates should be positioned around meaningful risk, not used as a substitute for clear permissions.
- Deployment requires owners, monitoring, revocation, and recovery procedures.

## 9. Module Complete

You are ready to move on when you can explain how the local execution environment, project configuration, and external MCP capabilities are governed independently. Revisit the cumulative task if you cannot show a clear least-privilege and rollback design.

<details>
<summary>Show answer</summary>

Use the most restrictive permission setup that supports the task, inspect and approve plans for unfamiliar or high-impact work, and review generated changes. Keep project guidance concise and separate it from deterministic hooks and actual authorization. Package repeatable procedures with explicit dependencies. Treat each MCP server as a separate trust boundary: verify provenance, transport, identity, scopes, data handling, ownership, and revocation. Keep credentials outside committed files and test disablement and rollback.

</details>

## Self-check

**1.** When should you inspect and approve a plan before allowing an agent to edit or execute commands?

<details>
<summary>Show answer</summary>

Inspect first and use a read-only planning step on unfamiliar or high-impact work; review the proposed scope before edits or commands run.

</details>

**2.** How do CLAUDE.md, path-scoped rules, hooks, and subagents differ in scope and enforcement?

<details>
<summary>Show answer</summary>

CLAUDE.md holds concise project-wide guidance, path-scoped rules apply narrowly, hooks enforce deterministic lifecycle checks, and subagents work with isolated context that must be supplied explicitly.

</details>

**3.** What makes a skill or plugin portable across teammates and execution environments?

<details>
<summary>Show answer</summary>

Use portable paths, include or document dependencies, validate required environment variables, and verify how each runtime loads the skill and what tools it provides.

</details>

**4.** When would you choose stdio or HTTP for an MCP server, and who should own its configuration?

<details>
<summary>Show answer</summary>

Use stdio for a local process and HTTP for a remote server; choose local, user, project, or administrator-managed configuration based on who needs the server and who owns it.

</details>

**5.** Where should MCP credentials live, and how should a compromised integration be contained and revoked?

<details>
<summary>Show answer</summary>

Keep secret values out of source-controlled configuration and inject them from an environment or secret store. On exposure, rotate the credential, disable or revoke access, and review audit records.

</details>

**6.** If the same ordinary Claude Code setting is specified at multiple levels, what is the precedence order?

<details>
<summary>Show answer</summary>

From highest to lowest: managed, command-line `--settings`, local project, shared project, and user. Check the documentation for merged lists, environment variables, and security-sensitive exceptions.

</details>

**7.** How do a custom tool, a skill, and an MCP server differ when extending an application?

<details>
<summary>Show answer</summary>

A custom tool implements an application capability, a skill packages a reusable procedure, and an MCP server exposes capabilities across a client/server boundary. Select based on ownership, discovery, execution, and permissions.

</details>

## Key Takeaways

1. **Permission mode is a risk decision, not a speed decision.** Claude Code offers modes from interactive approval to skipping most prompts. Choose according to the work's risk, reversibility, and environment rather than the number of confirmations. `bypassPermissions` is intended for isolated containers or VMs; on a developer workstation with a live codebase, it removes most interactive checkpoints. Deny rules still apply in bypass mode, so put a deny rule on protected paths at the project or managed-policy level and verify it.
2. **An AI code review gives you findings to triage, not a verdict to apply.** Confirm each finding against the cited diff and surrounding code. Claims about runtime behavior or another system are hypotheses until tested with the evidence that would prove them. Repository conventions in `REVIEW.md` or `CLAUDE.md` give the reviewer context it would otherwise have to guess, but findings still need human review before merge or another hard-to-reverse action.
3. **A skill is portable, but “runs everywhere” is something you design for.** A clear, environment-agnostic `SKILL.md` can serve Claude Code, the Messages API, and the Agent SDK, but each runtime loads it differently: filesystem discovery in Claude Code, `container.skills` with code execution in the API, and `settingSources` in the SDK. Non-fork subagents start with separate context and do not automatically inherit preloaded skill content; explicitly configure the skills they need. Forked subagents inherit the parent conversation.
4. **Durable context requires the right mechanism for each concern.** `CLAUDE.md` is session-persistent project guidance, but it consumes context and can lose effectiveness as it grows. Path-scoped rules provide focused guidance, hooks enforce deterministic guardrails, and subagents keep exploration work out of the main context. These mechanisms solve different problems; forcing all of them into one `CLAUDE.md` makes it harder to maintain and easier to ignore.
5. **A shareable setup requires portable components.** A plugin that depends on the author's home directory or an absolute path may work only on that machine. Use project-relative paths or `${CLAUDE_PLUGIN_ROOT}` for bundled assets, document and validate environment-variable requirements, and test installation and execution from a clean environment.
6. **Transport and scope are independent decisions with dependent consequences.** Stdio launches a local process; HTTP/Streamable HTTP connects to a remote service. Local scope is personal to one project, user scope is personal across projects, project scope shares configuration through `.mcp.json`, and managed configuration is controlled by administrators. A project-scoped stdio entry shares the launch recipe, not one server instance; use remote HTTP with project or managed configuration for a centrally hosted team service.
7. **Enterprise integration requires identifying security requirements before deployment.** Map user identity, service credentials, data residency, access logging, and configuration control before release. Use OAuth for user-delegated remote services and environment-injected credentials for local service processes. `PostToolUse` records successful tool actions; pair it with `PostToolUseFailure` when failures must also be audited. Use managed settings for organization-wide controls, and keep secrets and unnecessary tool payloads out of logs.

## Sources

- Skilljar materials supplied for this module: Claude 101; Claude Code 101 In Action; Building with the Claude API. See the [Anthropic course catalog](https://anthropic.skilljar.com/).
- Claude Code documentation: [Permissions](https://code.claude.com/docs/en/permissions), [Settings](https://code.claude.com/docs/en/settings), [Code Review](https://code.claude.com/docs/en/code-review), [Customizing Code Review](https://code.claude.com/docs/en/code-review-customize), [Memory and project instructions](https://code.claude.com/docs/en/memory), [Skills](https://code.claude.com/docs/en/skills), [Subagents](https://code.claude.com/docs/en/sub-agents), [Agent SDK skills](https://code.claude.com/docs/en/agent-sdk/skills), [Agent SDK subagents](https://code.claude.com/docs/en/agent-sdk/subagents), [Plugin components](https://code.claude.com/docs/en/plugins/components), [MCP](https://code.claude.com/docs/en/mcp), [Hooks](https://code.claude.com/docs/en/hooks), and [Managed settings](https://code.claude.com/docs/en/managed-settings).
- Claude Platform documentation: [docs.claude.com](https://docs.claude.com) redirects to the current [Platform documentation](https://platform.claude.com/docs/en/home), including the [Agent Skills guide](https://platform.claude.com/docs/en/build-with-claude/skills-guide) and [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview).
- Model Context Protocol: [Authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) and [Transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports).
