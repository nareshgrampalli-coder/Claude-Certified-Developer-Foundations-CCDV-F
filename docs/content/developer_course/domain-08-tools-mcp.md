# Domain 8 — Tools and MCP

This guide covers Domain 8 of the version 1.1 exam, worth 10%. D8.1–D8.3 are local traceability labels assigned by this repository, not identifiers published by Anthropic. Tool, model, connector, SDK, and protocol behavior changes; verify current documentation before implementation.

## What this domain tests

| Local skill | What you should be able to do |
| --- | --- |
| D8.1 Tool schemas and execution | Design tool inputs, keep execution and authorization in the application, and return results and errors correctly. |
| D8.2 MCP integration | Build and connect MCP servers with appropriate capabilities, transport, authentication, and testing. |
| D8.3 Capability selection | Choose among built-in tools, custom tools, Skills, and MCP based on the task and execution boundary. |

## D8.1 Design tool schemas and the execution loop

### Make the contract clear

A user-defined Messages API tool has a `name`, `description`, and `input_schema`. Names must match `^[a-zA-Z0-9_-]{1,128}$`. Describe what the tool does, when it applies, when it does not, and what each field means; Anthropic recommends detailed descriptions, often three or four sentences for a tool. Mark only genuinely required values as required so the model is not pushed to invent missing inputs.

Use the optional `input_examples` field for complex or format-sensitive inputs. Each example must satisfy the schema. `strict: true` asks Claude to produce inputs that match the supported JSON Schema subset, but it does not establish that the request is authorized, current, safe, or meaningful. Validate arguments and business rules again in trusted application code.

For large tool catalogs, defer definitions that do not need to be in the initial context and use a supported tool-search tool to discover the relevant ones. `allowed_callers` can guide or constrain which tool caller Claude uses in programmatic tool calling, but it is not a hard application authorization boundary. Be prepared to validate direct calls too.

### Execute and return each call

For a client-side tool, a `tool_use` block is a request, not proof that an operation ran. Check the caller, permission, resource, and business constraints before execution. Preserve the full assistant content array as the next assistant message; then return one `tool_result` for each `tool_use`, paired by `tool_use_id`, in the next user message. Put all result blocks before any text.

If execution fails or the input is invalid, still return the matching result and mark it `is_error: true`. Give a brief, useful error that does not expose secrets. Bound retries and distinguish a retryable failure from a denied or invalid operation; never replace failure with an empty success-shaped response.

Independent read-only calls may be run concurrently when safe. Sequence calls when a later argument depends on an earlier result or when actions share state. If parallel calls are unsafe, `disable_parallel_tool_use` belongs inside `tool_choice`, not as a top-level request field; check the current model support and the effect for the chosen `tool_choice` type.

Anthropic distinguishes **client tools**, whose execution is handled by the application, from **server tools**, which run on Anthropic's infrastructure. Both can appear in the Messages API request, but they do not have the same dispatch and result flow. Do not confuse Anthropic's server tools with an MCP server that your host connects to.

**Worked loop:** Claude returns assistant content containing explanatory text and a `tool_use` with ID `toolu_123`. The application authenticates the user, authorizes the requested lookup, validates the arguments, and executes it. The next user message begins with a `tool_result` whose `tool_use_id` is `toolu_123`; if the lookup failed, that block sets `is_error: true`. The application does not discard the assistant text or claim a result that it did not obtain.

```mermaid
flowchart TD
    M[Assistant response includes tool_use and ID] --> A[Host checks caller, resource, and policy]
    A -->|Denied or invalid| E[Create matching tool_result with is_error]
    A -->|Allowed client tool| C[Application executes tool]
    A -->|MCP capability| X[MCP client calls approved server]
    X --> S[Server validates and accesses authorized backend]
    S --> C
    C -->|Success or explicit error| R[Return matching tool_result ID]
    E --> R
    R --> N[Send full assistant content and results in next turn]
    N --> M
```

## D8.2 Build and integrate MCP servers

### Understand the boundary and primitives

MCP is a protocol between a host, its client connection, and a server. A server can expose:

| Primitive | Typical purpose |
| --- | --- |
| Tool | A callable operation that can affect an external system or return computed results. |
| Resource | Data the client can retrieve and provide as context. |
| Prompt | A reusable prompt template or workflow the user can select. |

Treat server identity, tool descriptions, returned content, and transport as trust boundaries. Check the server's provenance, owner, permissions, data access, update path, and revocation procedure. A compatible protocol or a trusted-looking tool description is not proof that the server or its output is safe.

### Choose the transport

- **stdio** is appropriate when a host launches a local server process. Standard input and output carry newline-delimited protocol messages; do not write ordinary logs to stdout. Send diagnostics to stderr.
- **Streamable HTTP** is appropriate for a remotely reachable server. Validate the `Origin` header; if a server is local, bind it only to localhost. Add authentication and request authorization where needed, and protect the endpoint and its returned data.
- **HTTP+SSE** is a deprecated transport. Use Streamable HTTP for new remote integrations and verify what the selected client and SDK actually support.

The MCP specification dated 2026-07-28 describes modern per-request protocol metadata and `server/discover`; older clients may still use the legacy initialize handshake. The specification also marks Roots, Sampling, and Logging as deprecated for new implementations. Check version compatibility rather than assuming every client and SDK uses the same protocol path.

When using MCP authorization for a protected HTTP server, follow the current OAuth 2.1 requirements. Request a token for the intended resource, validate the token and its audience at the server, and do not accept or forward a token issued for another service. Keep credentials out of committed configuration and logs; inject them through an approved runtime secret or identity mechanism. Not every public server requires OAuth, so choose authentication from the actual access model.

### Build, test, and operate

Start with one narrow capability. Derive a schema from an explicit contract, validate inputs, enforce caller and resource authorization, call only an approved backend, minimize returned data, and return an explicit error on failure. Test valid and invalid arguments, denied access, backend failure, and data leakage. Keep protocol output separate from diagnostics, monitor safe operational metadata, and document how to update, disable, and revoke the server.

The [Domain 8 local MCP lab](../../../labs/domain-08-mcp/README.md) uses the official Python SDK v2 and a read-only in-memory catalog. Its client launches the server over stdio, checks the generated schema, verifies a valid result, and confirms that an unknown service returns an error. It needs Python 3.11 or later and makes no network requests.

The Messages API MCP connector is a separate, versioned beta integration for remote HTTP servers. As currently documented, it exposes MCP tools rather than resources and prompts, and does not connect directly to local stdio servers. Check the live [connector documentation](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) for the accepted beta header, platform, authentication, and model support.

## D8.3 Select the capability mechanism

| Mechanism | Best fit | Boundary to remember |
| --- | --- | --- |
| Built-in tool | A supported capability already covers the task. | Availability and execution vary by product; a client tool still needs an application to run it. |
| Custom tool | The application owns a specific operation or integration and needs direct control of its schema and execution. | The application must authenticate, authorize, validate, and execute each call. |
| Skill | Reusable domain instructions, reference files, and a repeatable procedure are needed without creating a new external integration. | A Skill guides work; it does not grant authorization. In the Messages API, Skills use code execution and `container.skills`; other surfaces have their own setup. |
| MCP | Capabilities should be exposed through a standard server/client boundary for compatible hosts. | The server adds a separate identity, permission, data, and operational boundary. |

Choose the smallest mechanism that satisfies the requirement. Prefer a built-in capability when it already fits and is supported. Use a custom tool for application-owned behavior. Package knowledge and repeatable steps as a Skill. Use MCP when a separate server should expose interoperable capabilities to one or more compatible clients.

**Example:** A repeated coding workflow needs a reviewed internal checklist and reference files, but no external lookup or side effect. A Skill is a better fit than a custom action tool or an MCP server. If the task instead needs to query an existing authorized service from multiple compatible clients, an MCP server may be appropriate.

## Exam traps

- A valid schema constrains argument shape; it does not authorize the caller or action.
- A `tool_use` is not proof of execution. Execute only after application-side checks.
- Every client tool call needs a matching result ID, including failed calls; use `is_error` for errors.
- Keep the assistant's full content and place results before text in the next user message.
- Parallelize only independent work; sequence dependencies and side effects.
- `allowed_callers` and a Skill description are not permission controls.
- An MCP resource is fetched data, a prompt is a template, and a tool is an action.
- A remote MCP server still needs provenance, least privilege, authentication where applicable, monitoring, and revocation.
- MCP protocol, transport, SDK, connector, and model support are versioned; verify the active integration surface.

## Self-check

**1.** A custom tool call fails after Claude requests it. What should the application return?

<details>
<summary>Show answer</summary>

A `tool_result` with the matching `tool_use_id`, `is_error: true`, and a useful safe error. Apply bounded, cause-specific recovery rather than omitting the result or claiming success.

</details>

**2.** A team has a local read-only server and wants each desktop host to start it as a process. Which transport is appropriate, and where should diagnostic logs go?

<details>
<summary>Show answer</summary>

Use stdio. Keep stdout exclusively for MCP protocol messages and write diagnostics to stderr.

</details>

**3.** A workflow needs reusable domain instructions and reference files but no external action. Which capability is the best fit?

<details>
<summary>Show answer</summary>

Use a Skill. It packages reusable instructions and resources; it does not itself authorize external actions.

</details>

The Domain 8 practice set has 7 local-skill-tagged questions (D8.1: 3; D8.2: 3; D8.3: 1). Review the mapping and answer key independently, then score at least 80% twice.

## References

- [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)
- [Tool search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- [Programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling)
- [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [Agent Skills](https://platform.claude.com/docs/en/build-with-claude/skills-guide)
- [MCP specification, 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
- [MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [MCP Streamable HTTP transport](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)
- [MCP Python SDK](https://py.sdk.modelcontextprotocol.io/)
- [Module 2 — Production-Grade Prompting, Agents & Tool-use](module-02-production-prompting-agents-tool-use.md)
- [Module 3 — Claude Code, MCP & Integration](module-03-claude-code-mcp-integration.md)
