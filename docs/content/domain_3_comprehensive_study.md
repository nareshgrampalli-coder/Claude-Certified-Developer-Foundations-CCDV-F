# Domain 3: Claude Code

**Version 1.0 weight: 3.1%. Version 1.1 weight: 8%.**

## What to know

Claude Code is an agentic coding tool that can inspect a repository, edit files, and run commands according to the user's task and configured permissions. Understand the purpose of project guidance such as `CLAUDE.md`, settings, commands, skills, agents, and session-related workflows from the current product documentation.

## Safe, useful workflow

1. Start with a clear task and repository context.
2. Inspect relevant files and existing conventions before editing.
3. Make scoped changes, preserve unrelated work, and explain deviations.
4. Run targeted tests and inspect failures rather than claiming success prematurely.
5. Review the resulting changes and avoid exposing secrets to prompts or logs.

Project instructions should be concise, current, and repository-specific. Do not use them as a substitute for tests or access controls. Verify the exact configuration scope and precedence in current Claude Code documentation because product behavior can evolve.

## Common mistakes

Granting broad command or filesystem access without need; assuming model-generated code is correct; putting credentials in repository guidance; asking for large, vague changes without acceptance criteria; and ignoring existing user changes.

## Hands-on exercise

Use Claude Code on a small, non-sensitive repository task. Ask it to trace a bug, propose a minimal fix, edit the relevant file, run a focused test, and report limitations. Inspect whether it followed repository conventions and whether its validation actually covers the requested behavior.

## Authoritative reading

- [Claude Code documentation](https://docs.anthropic.com/en/docs/claude-code/overview) — product, configuration, and workflow references.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — confirm the current Claude Code objectives.
