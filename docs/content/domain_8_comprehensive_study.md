# Domain 8: Tools and MCPs

**Version 1.1 blueprint weight: 10%.**

## Topics

- Tool descriptions, schemas, and argument validation
- MCP roles, capabilities, and protocol concepts
- Server identity, transport, configuration, and permissions
- Robust execution, timeouts, and idempotency
- Safe handling of tool results and side effects

## Tool use

A tool description should communicate the action, when it is appropriate, required arguments, constraints, and meaningful failure outcomes. Keep tool schemas narrow and inputs explicit. Validate all arguments and enforce authorization in the executing application; model selection of a tool is not proof of permission.

## MCP concepts

The Model Context Protocol standardizes ways for clients and servers to expose capabilities and context. Understand the roles of the client, server, and available capability types from current MCP documentation. Verify server identity, transport, configuration, and permissions before connecting; do not assume a server is safe because it speaks MCP.

## Robust tool execution

Return concise, useful results and explicit errors. Bound calls and handle timeouts. Avoid duplicate side effects on retries; use idempotency controls where available. Separate read-only and mutating tools and seek human confirmation for high-impact actions.

## Common mistakes

Overly broad tools; vague descriptions; unvalidated free-form arguments; leaking sensitive tool results into future context; and treating tool output as trusted instruction.

## Capability decision path

Before a client uses an MCP server, verify the server and transport, inspect the advertised capabilities, and expose only those needed for the task. Use the tool schema to construct arguments, but validate them and check user authorization in the host before execution. Treat resources and tool results as untrusted context.

If a call fails, return a truthful error or a safe recovery option; do not fabricate success or silently switch to a different resource. For a mutating action, apply least privilege, idempotency where supported, and explicit approval proportional to its impact.

## Practice exercise

Design a read-only lookup tool and a separate update tool. Specify each schema, permission, error behavior, approval requirement, and test case. Review whether the agent can complete the task without needing unrelated capabilities.

## Authoritative reading

- [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) — protocol roles and security requirements.
- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — Claude tool use and integration guidance.
