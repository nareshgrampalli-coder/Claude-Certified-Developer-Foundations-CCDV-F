# Domain 7: Security and Safety

**Version 1.1 blueprint weight: 8%.**

## Topics

- Trust boundaries and prompt injection
- Authentication, authorization, and least privilege
- Tool argument validation and consequential actions
- Privacy, data minimization, and logging
- Abuse handling, human approval, and recovery

## Trust boundaries

Treat user input, retrieved documents, web pages, and tool outputs as potentially untrusted. Prompt injection can attempt to override instructions or trigger unsafe tool use. Delimiting or labeling untrusted content helps communicate its role, but is not a substitute for application-level controls.

## Enforce controls outside the model

- Store secrets in a managed secret store or protected server environment; never expose keys to clients.
- Authenticate users and authorize each operation in trusted code.
- Apply least privilege to tools, data sources, and service identities.
- Validate and constrain tool arguments; separate read and write operations where practical.
- Require human confirmation for consequential or irreversible actions.
- Minimize personal data collection, retention, and logging.

## Safe operation

Plan for abuse and failures: rate limits, bounded retries, audit trails, data access review, and escalation paths. Do not rely on a system prompt to guarantee confidentiality or prevent unauthorized actions. Review sensitive workflows with appropriate security and privacy stakeholders.

## Common mistakes

Treating a model refusal as the sole security control; granting broad tools because the model is trusted; including secrets in context; allowing retrieved text to authorize actions; and logging full prompts by default.

## Authorization walkthrough

If an assistant can look up an order and issue a refund, separate the read and write capabilities. Confirm the signed-in user's access to the order in trusted application code, check business eligibility, and request approval when required before invoking the refund operation. Text in a retrieved invoice or conversation cannot grant additional permission.

For each sensitive flow, identify what data enters model context, what the model can request, which component authorizes the operation, and what is retained afterward. Test denied access and malicious retrieved content as first-class cases.

## Threat-model prompt

For each feature, identify the asset, trust boundary, attacker-controlled input, possible tool side effect, authorization check, data exposure, and recovery path. Test realistic malicious and malformed inputs in a safe environment.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current API and application security guidance.
- [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) — trust, consent, authorization, and security considerations.
