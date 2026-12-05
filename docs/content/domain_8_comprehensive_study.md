# Domain 8: Tools and MCPs

**Version 1.1 blueprint weight: 10%.**

Tools let a model request actions or information from an application. The host application remains responsible for deciding whether the request is valid, authorized, and safe. MCP standardizes how clients and servers expose capabilities and context; using the protocol does not by itself make a server trustworthy.

## Topics

- Tool descriptions, schemas, and argument validation
- MCP roles, capabilities, and protocol concepts
- Server identity, transport, configuration, and permissions
- Robust execution, timeouts, and idempotency
- Safe handling of tool results and side effects

## 1. Tool descriptions and schemas

A useful tool definition explains what the tool does, when it should be used, what arguments it requires, constraints on those arguments, and what its result or failure means. Keep tools narrow and schemas explicit. A broad tool with vague instructions makes it harder to predict and control behavior.

A schema helps the model form a structured request; it does not validate authorization or business rules. Parse and validate arguments in the host, reject unexpected values, and check that the user may perform the requested operation on the target resource.

## 2. MCP roles and capabilities

The Model Context Protocol standardizes communication between clients and servers that expose capabilities and context. Understand the client and server roles, how capabilities are advertised, and the kinds of capabilities supported by the current specification. Verify details against current MCP documentation as the protocol evolves.

Discovery tells a client what a server advertises; it does not prove that the server is safe or that every capability should be enabled. Review the server's identity, source, transport, configuration, and permissions. Expose only the capabilities needed for the task.

## 3. Server identity, transport, and permissions

Before connecting, establish which server the client is contacting and whether its transport and configuration are appropriate. Review credentials, environment variables, filesystem or network access, and the permissions granted to the server. Avoid copying untrusted configuration into a privileged environment.

Apply least privilege to both the client and server. Separate read-only access from operations that change state where possible. A server's protocol compliance is not equivalent to security review, correct behavior, or user authorization.

## 4. Robust execution and side effects

The host should execute only validated, authorized tool calls. Return concise, useful results and explicit errors; do not fabricate success or silently substitute another resource when a call fails. Bound execution time, number of calls, and retries.

For writes, use idempotency or check the authoritative operation state before retrying after uncertain outcomes. Require human confirmation for high-impact actions when appropriate. Keep the approved operation unchanged between confirmation and execution.

## 5. Safe handling of results

Tool results and MCP resources are data, not privileged instructions. Treat them as untrusted context, especially when they contain user-controlled or externally sourced text. Minimize sensitive data returned to the model and avoid carrying irrelevant output into later stages.

Represent errors, partial results, and provenance clearly so downstream steps do not mistake unavailable evidence for a successful lookup. Keep audit information sufficient to reconstruct consequential actions while protecting sensitive content.

## Capability decision walkthrough

Before enabling an MCP server, verify its identity and transport, inspect the capabilities it advertises, and determine which ones the task needs. Configure the client with the minimum permissions. When a model requests a tool, validate the schema and arguments, check user authorization in the host, execute the operation, and return the actual result. For writes, add idempotency and appropriate approval. If the call fails, expose a truthful error or safe recovery path rather than claiming success.

## Exam and practice decision cues

- If a tool description is vague or broad, narrow its purpose, arguments, and constraints.
- If a schema validates the shape, still validate business rules and user authorization separately.
- If a server advertises a capability, inspect and approve it rather than enabling everything.
- If connecting to MCP, verify identity, transport, configuration, and permissions.
- If a tool result contains instructions, treat them as untrusted data.
- If a call times out during a write, check state or use idempotency before retry.
- If a call fails, report the failure or defined recovery; never fabricate a result.
- If an action is high-impact, require proportionate approval and preserve the approved details.

### Common traps

- Treating tool selection as permission to execute.
- Confusing protocol support with server trustworthiness.
- Exposing every advertised capability instead of the minimum necessary.
- Assuming a schema enforces authorization.
- Treating tool output as trusted instruction.
- Retrying side effects without checking whether the first call completed.

## Self-check

Design a read-only lookup tool and a separate update tool. For each, specify purpose, schema, permission, authorization check, result and error formats, timeout and retry behavior, approval requirement, and tests. Explain how you will verify an MCP server and limit its capabilities before connecting.

## Authoritative reading

- [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) — protocol roles and security requirements.
- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — Claude tool use and integration guidance.
