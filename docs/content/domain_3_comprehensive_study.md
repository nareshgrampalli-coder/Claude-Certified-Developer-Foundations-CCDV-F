# Domain 3: Claude Code

**Version 1.1 blueprint weight: 8%.**

Claude Code is an agentic coding tool that can inspect a repository, edit files, and run commands according to the task and configured permissions. Use it as a coding assistant whose work still needs engineering judgment, review, and verification.

## Topics

- Claude Code capabilities and configuration
- Project guidance, settings, commands, skills, and agents
- Repository inspection and scoped implementation workflows
- Permissions, command approval, and safe operation
- Testing, change review, and reporting validation

## 1. Capabilities and configuration

Claude Code can work with code and tools in the context of a development task. Understand the purpose of the current product's project instructions, settings, commands, skills, agents, and session workflows. These mechanisms shape context and workflow; they do not prove that generated changes are correct or replace tests and access controls.

Configuration can apply at different scopes and may have precedence rules. Check the current official documentation for exact behavior rather than assuming a setting or instruction is global. Keep project guidance concise, current, and limited to stable repository facts such as setup steps, tested commands, and conventions.

## 2. Project instructions and reusable workflows

Use project instructions such as `CLAUDE.md` to provide relevant repository context and expectations. A useful instruction explains where things live, how to validate a change, and what conventions matter. Avoid placing credentials, private user data, or stale temporary task details in project guidance.

Commands, skills, and agents can package repeatable workflows or focused expertise. Use each only when it fits the work: a specialized workflow should have a bounded purpose and should not receive broader permissions than necessary. Verify configuration and feature behavior against current product documentation because product capabilities can evolve.

## 3. Repository inspection and scoped implementation

A reliable coding task begins with understanding the request and repository state:

1. Clarify the requested behavior and acceptance criteria.
2. Inspect relevant files, tests, instructions, and existing conventions.
3. Check for unrelated user changes and preserve them.
4. Make the smallest change that addresses the requirement.
5. Run the narrowest relevant tests or checks.
6. Inspect the resulting changes and report what was actually verified.

Give commands concrete goals. For larger tasks, state the expected files or behavior and ask for evidence of completion. Avoid vague requests that encourage broad rewrites without acceptance criteria.

## 4. Permissions and safe operation

Grant only the filesystem, network, and command access needed for the task. Before approving a command, understand what it will execute, which paths it will affect, and whether it has destructive or external side effects. Approval of a command is not a substitute for checking its scope.

Keep secrets out of prompts and repository files. Preserve unrelated work. For risky operations, use a preview or a narrow target and verify the resolved destination. Do not treat generated code or a confident summary as proof that a command succeeded.

## 5. Testing, review, and reporting

Choose tests that exercise the requested behavior. Read failures and distinguish a code regression from a pre-existing or environment issue. After edits, inspect the diff for scope, unintended changes, and consistency with repository conventions. Report the exact checks that ran and their outcome; state limitations instead of implying unperformed validation.

## Example workflow

For a small bug fix, first inspect the failing path and its tests. Identify the expected behavior and add or locate a focused regression case. Make a scoped fix, run that test, then inspect the diff for unrelated edits. If a command fails because a dependency is missing, report that rather than claiming the change passed. This workflow treats Claude Code as a useful collaborator while keeping correctness evidence in the repository and test results.

## Exam and practice decision cues

- If asked to modify a repository, inspect its instructions and relevant files before editing.
- If instructions conflict with observed project behavior, verify scope and precedence rather than guessing.
- If a proposed change is broader than acceptance criteria, narrow it and preserve unrelated work.
- If an operation is destructive or external, understand the exact target and side effect before approval.
- If code was generated, run relevant checks and inspect the change; generation alone is not validation.
- If tests fail, report the observed failure and investigate instead of claiming success.
- If a project instruction contains secrets or temporary personal data, remove that material and keep guidance stable and project-specific.

### Common traps

- Granting broad command or filesystem access by default.
- Treating `CLAUDE.md` as an access control or test substitute.
- Assuming configuration scope or precedence without checking current documentation.
- Asking for large vague changes without acceptance criteria.
- Ignoring existing user changes or failing to inspect the final diff.
- Reporting a check as passed when it was not run.

## Self-check

Given a repository task, identify the relevant instructions, files, conventions, and user changes; define the smallest acceptable change; choose a focused validation command; determine what permissions are required; and state what evidence supports the final report.

## Authoritative reading

- [Claude Code documentation](https://docs.anthropic.com/en/docs/claude-code/overview) — product, configuration, and workflow references.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm the current Claude Code objectives.
