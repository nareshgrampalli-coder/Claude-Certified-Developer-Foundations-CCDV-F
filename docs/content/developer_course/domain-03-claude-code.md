# Domain 3 — Claude Code (8%)

This domain tests how you operate Claude Code across its supported surfaces, control its configuration and project context, and choose extension mechanisms. Product defaults change by version and surface, so confirm the current behavior before you depend on it. Facts were checked against official Claude Code documentation on 2026-12-24.

| Exam skill | What you must be able to do |
| --- | --- |
| D3.1 Operate Claude Code | Choose surfaces, sessions, instructions, settings, permission modes, and CLI commands for a task |
| D3.2 Extend Claude Code | Select, author, validate, and package skills, hooks, subagents, and plugins |

## D3.1 Operate Claude Code

### Surfaces and configuration boundaries

Claude Code is available in the terminal, IDE extensions, desktop, and browser. A local terminal or IDE session can read files on that machine. A cloud session runs on a different machine and loads only the configuration supported for that environment. Do not assume that a personal setting, local file, credential, or installed tool follows the repository into CI or a cloud session.

Check the surface and the effective configuration before relying on a behavior. In an interactive session, `/status` shows the setting sources that loaded; `/context` shows context files and what is using the context window.

### Permission modes and rules

A mode sets the session's baseline. It is not a substitute for tool authorization, sandboxing, or a human approval gate.

| Mode | Practical behavior | Suitable starting point |
| --- | --- | --- |
| `default` (Manual) | Reads in working directories are available; most edits, shell commands, and network access require approval | Sensitive or unfamiliar work |
| `acceptEdits` | Approves file edits and common filesystem operations in the working directories | Routine edits that you will review |
| `plan` | Supports exploration and planning; reads are available and commands may be reviewed by the auto-mode classifier | Understand a codebase before editing |
| `auto` | A background classifier reviews actions instead of asking about every routine action | Longer work when the mode is available and appropriate |
| `dontAsk` | Denies actions that would otherwise prompt; pre-approved tools can still run | Locked-down scripts and CI |
| `bypassPermissions` | Skips most permission prompts, subject to special cases and deny rules | Isolated, disposable containers only |

In Claude Code v2.1.283 and later, `auto` is the built-in starting mode for interactive terminal and VS Code sessions. Defaults vary by version, surface, and configuration; set a mode explicitly when automation depends on it.

Permission rules are enforced by Claude Code, not by a prompt. The first matching rule wins in this order:

1. **Deny** prevents the action, including in `bypassPermissions`.
2. **Ask** requires a decision, even if an allow rule also matches.
3. **Allow** pre-approves the matching action.

A `PreToolUse` hook can inspect a proposed tool call and return a deterministic deny decision before the action runs. A post-tool hook can observe or react to an action, but it cannot undo an action that has already happened.

### Settings and their scope

Put each setting where its audience and owner belong. A personal override should not silently become team policy; a shared project file should not contain a secret.

| Source | Typical location | Who it affects |
| --- | --- | --- |
| User | `~/.claude/settings.json` | One user across projects on that machine |
| Shared project | `.claude/settings.json` | Team members whose sessions load the repository settings |
| Project local | `.claude/settings.local.json` | One user's overrides in one project; normally kept out of version control |
| Command line | `claude --settings <file-or-json>` | One launched session |
| Managed | Organization-managed policy | Users and environments where the organization deploys it |

For an ordinary setting supplied at several levels, precedence is **managed → `--settings` → project local → shared project → user**. Lists may merge, and environment variables are resolved separately rather than occupying another level in this order. Some security-sensitive keys have exceptions; inspect the current settings reference and verify the effective source with `/status`.

### Project instructions and memory

`CLAUDE.md` files provide context, not technical enforcement. Use them for durable project facts and instructions; use permissions, managed policy, hooks, and isolation to control actions.

| Mechanism | Scope and loading |
| --- | --- |
| Managed `CLAUDE.md` | Organization guidance loaded before user and project instructions |
| `~/.claude/CLAUDE.md` | Personal guidance across projects |
| Project `CLAUDE.md` or `.claude/CLAUDE.md` | Shared project guidance; parent files load at launch |
| `CLAUDE.local.md` | Personal project guidance, appended after `CLAUDE.md` at that directory |
| `.claude/rules/*.md` | Modular project guidance; a `paths` frontmatter field scopes a rule to matching files |
| Auto memory | Learnings Claude records for a repository; the first 200 lines or 25 KB of `MEMORY.md` load |

Files in subdirectories load when Claude works in those directories. Relative `@path` imports resolve from the importing file and can nest up to four hops. Keep always-loaded `CLAUDE.md` guidance concise; Anthropic recommends a target under 200 lines.

By default, Claude Code reads `AGENTS.md` as project instructions only when there is no project `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` in the working directory or a parent directory. To load both instruction formats, select `claude-md-and-agents-md` in the Project instructions setting. Verify what actually loaded rather than assuming that a filename is active.

Example of a path-scoped rule:

```markdown
---
paths:
  - "src/api/**/*.ts"
---

# API rules

- Validate every request at the boundary.
- Add the focused test for each behavior change.
```

### Sessions, CLI, and built-in commands

| Goal | Command or control |
| --- | --- |
| Start an interactive session | `claude` |
| Continue the most recent conversation in this directory | `claude -c` |
| Resume a named or identified conversation | `claude -r "<session>"` |
| Run a non-interactive task | `claude -p "Check for type errors"` |
| Continue the latest conversation without an interactive UI | `claude -c -p "Check for type errors"` |
| Return machine-readable output | Add `--output-format json` |

Use explicit limits and permissions for automation, such as `--max-turns`, `--max-budget-usd`, and `--allowedTools`. `--allowedTools` pre-approves matching tools; it is not an operating-system sandbox or a guarantee that every other capability is unavailable.

`--bare` changes what a headless run discovers: it skips hooks, skills, custom commands, subagents, MCP servers, auto memory, and `CLAUDE.md`, while still reading settings and permission rules. Without `--bare`, `claude -p` can run project hooks and connect project MCP servers even in a folder that has not been trusted, without showing the interactive trust or server-approval prompts. Choose deliberately; do not add `--bare` merely as a speed flag if the task depends on project context or extensions.

Useful built-in commands include:

| Command | Use |
| --- | --- |
| `/status` | Check account, version, and active settings sources |
| `/permissions` | Review and manage permission rules |
| `/memory` | Inspect or edit project instructions |
| `/context` | Inspect loaded context and context-window usage |
| `/compact` | Summarize older conversation context to continue the task |
| `/clear` | Start a new task without carrying the current conversation forward |

## D3.2 Extend Claude Code

Choose the extension mechanism by the job it must do. These mechanisms can be used together, but they are not interchangeable security controls.

| Mechanism | Use it for | Typical location |
| --- | --- | --- |
| `CLAUDE.md` | Small, durable guidance that should load broadly | `CLAUDE.md` |
| Path-scoped rule | Guidance for a subset of files | `.claude/rules/*.md` |
| Skill | An on-demand procedure with explicit inputs and outputs | `.claude/skills/<name>/SKILL.md` |
| Hook | Deterministic work or a guard at a lifecycle event | Hook configuration in settings |
| Subagent | A bounded task with isolated context and limited tools | `.claude/agents/<name>.md` |
| Plugin | A versionable bundle of skills, agents, hooks, or MCP configuration | A plugin directory |

```mermaid
flowchart TD
    N[What does the task need?] -->|Durable shared guidance| C[CLAUDE.md]
    N -->|Guidance for selected paths| R[Path-scoped rule]
    N -->|Deterministic lifecycle check| H[Hook]
    N -->|Reusable on-demand procedure| S[Skill]
    N -->|Bounded work in separate context| A[Subagent]
    N -->|Installable extension bundle| P[Plugin]
    C --> G[Keep authorization in permissions, policy, and execution boundaries]
    R --> G
    H --> G
    S --> G
    A --> G
    P --> G
```

### Skills and subagents

A skill is a `SKILL.md` file with YAML frontmatter and instructions. Its description helps Claude decide when to load it; a user can also invoke it by name.

```markdown
---
description: Summarizes a reviewed code change. Use when asked for a concise change summary.
disable-model-invocation: true
---

Read the supplied diff and summarize its purpose, evidence, and unresolved risks.
Do not edit files or run commands.
```

- `disable-model-invocation: true` prevents Claude from invoking the skill on its own; the user can still invoke it.
- `user-invocable: false` hides the skill from the user's command menu but leaves it available for Claude to invoke.
- Do not set both flags unless the skill is intentionally inaccessible.
- `allowed-tools` can grant tools while the skill is active; permission settings still determine the baseline policy.

Use a subagent when work needs a separate context or a deliberately smaller tool set. A custom subagent is a Markdown file with required `name` and `description` frontmatter; add only the tools it needs. Project subagents live in `.claude/agents/` and user subagents in `~/.claude/agents/`. A subagent does not automatically receive the parent's full conversation, so include its objective, files, constraints, tools, and expected result.

### Hooks and deterministic controls

Hooks run at defined lifecycle events. Use `PreToolUse` when a decision must happen before a tool action; return an explicit `deny` with a reason to block it. A prompt or a skill can describe a policy, but neither makes the policy deterministic. Test both a blocked case and an allowed case, and review the hook code because a hook is executable code.

### Plugins: package and distribute extensions

Use a plugin when a reusable setup needs to be installed or versioned as one unit. A plugin manifest is `.claude-plugin/plugin.json`; component directories are at the plugin root, not inside `.claude-plugin/`.

```text
review-kit/
  .claude-plugin/
    plugin.json
  skills/
    summarize-change/
      SKILL.md
  agents/
    reviewer.md
  hooks/
    hooks.json
  .mcp.json
```

The manifest names the plugin and can include its description and version:

```json
{
  "name": "review-kit",
  "description": "Read-only change review workflows",
  "version": "1.0.0"
}
```

Validate a local package, then load it for a one-session smoke test:

```sh
claude plugin validate --strict ./review-kit
claude --plugin-dir ./review-kit
```

An installed plugin skill is invoked with a namespaced command such as `/review-kit:summarize-change`. The validation command checks plugin structure; it does not certify the behavior or safety of its scripts, hooks, MCP servers, or instructions. Inspect them before loading. Keep credentials outside the package and inject them at runtime.

For a team marketplace, put `.claude-plugin/marketplace.json` in the marketplace repository. It includes a marketplace `name`, `owner`, and `plugins` list; each plugin entry points to a source. Pin and test the version and installation path you intend to distribute. A marketplace is a catalog, not the plugin itself.

Custom command files under `.claude/commands/` remain supported, but skills are the preferred format for new reusable procedures because a skill can include supporting files.

### Extension-packaging lab

1. Create `review-kit/.claude-plugin/plugin.json` using the manifest above.
2. Add `review-kit/skills/summarize-change/SKILL.md` with a clear description and read-only instructions. Set `disable-model-invocation: true` if the user must choose when it runs.
3. Run `claude plugin validate --strict ./review-kit`. Fix every reported error before loading it.
4. Start `claude --plugin-dir ./review-kit`, invoke `/review-kit:summarize-change`, and confirm it follows the procedure without editing files or exposing secrets.
5. To share it, add a marketplace entry in a test marketplace, then validate installation in a clean project. Review every bundled command, hook, and server before distributing.

**Completion check:** the manifest validates, the skill appears under the expected namespaced command, required assets resolve from the package, and the workflow behaves as documented in a clean session.

## Exam traps

- Assuming a chat-app or local IDE setting applies to a direct CLI, cloud, or CI session.
- Treating `CLAUDE.md` as an access-control mechanism.
- Assuming `AGENTS.md` loads alongside project `CLAUDE.md` by default.
- Treating `plan` as "no commands" or `auto` as "no controls"; check the current mode behavior.
- Treating `--allowedTools` as a sandbox or assuming `claude -p` shows an interactive trust prompt.
- Using `--bare` without realizing that it skips project context and extensions.
- Reversing `disable-model-invocation` and `user-invocable`.
- Putting plugin components inside `.claude-plugin/` or treating plugin validation as a security review.

## Self-check

**1.** A repository has both `AGENTS.md` and project `CLAUDE.md`. What does the default Project instructions mode load?

<details>
<summary>Show answer</summary>

It loads the `CLAUDE.md` files and not `AGENTS.md` by default. Select `claude-md-and-agents-md` if the project intentionally needs both.

</details>

**2.** A script must continue the latest conversation in the current directory, send one more prompt, and exit. What CLI pattern fits?

<details>
<summary>Show answer</summary>

Use `claude -c -p "..."`: `-c` continues the latest conversation and `-p` runs non-interactively.

</details>

**3.** A tool call must be blocked before it can modify a protected file. Is a rule in `CLAUDE.md` enough?

<details>
<summary>Show answer</summary>

No. Use a matching deny rule or a `PreToolUse` hook that returns a deny decision, and test the enforcement boundary.

</details>

**4.** A skill should be available when a user explicitly invokes it but not triggered automatically. Which frontmatter field applies?

<details>
<summary>Show answer</summary>

Set `disable-model-invocation: true`. `user-invocable: false` has the opposite effect on who can invoke it.

</details>

**5.** What is the correct next step after writing a local plugin manifest and skill?

<details>
<summary>Show answer</summary>

Run `claude plugin validate --strict ./<plugin-dir>`, then load it for a local session with `claude --plugin-dir ./<plugin-dir>` and test the namespaced skill.

</details>

## Official references

- [Claude Code overview](https://code.claude.com/docs/en/overview), [settings](https://code.claude.com/docs/en/settings), and [permission modes](https://code.claude.com/docs/en/permission-modes)
- [Memory and instruction files](https://code.claude.com/docs/en/memory) and [commands](https://code.claude.com/docs/en/commands)
- [CLI reference](https://code.claude.com/docs/en/cli-reference) and [headless runs](https://code.claude.com/docs/en/headless)
- [Hooks](https://code.claude.com/docs/en/hooks), [skills](https://code.claude.com/docs/en/skills), and [subagents](https://code.claude.com/docs/en/sub-agents)
- [Create plugins](https://code.claude.com/docs/en/plugins/create) and [marketplace reference](https://code.claude.com/docs/en/plugins/marketplace-reference)
