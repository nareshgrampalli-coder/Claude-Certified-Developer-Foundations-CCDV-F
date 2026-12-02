# Domain 7: Security and Safety

**Version 1.0 weight: 8.1%. Version 1.1 weight: 8%.**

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

## Threat-model prompt

For each feature, identify the asset, trust boundary, attacker-controlled input, possible tool side effect, authorization check, data exposure, and recovery path. Test realistic malicious and malformed inputs in a safe environment.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current API and application security guidance.
- [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) — trust, consent, authorization, and security considerations.
