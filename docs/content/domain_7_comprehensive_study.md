# Domain 7: Security and Safety

**Version 1.1 blueprint weight: 8%.**

Security and safety depend on system design, not on a model's stated intentions. Identify trust boundaries, enforce access controls in trusted components, limit data exposure, and plan for abuse and failure.

## Topics

- Trust boundaries and prompt injection
- Authentication, authorization, and least privilege
- Tool argument validation and consequential actions
- Privacy, data minimization, and logging
- Abuse handling, human approval, and recovery

## 1. Trust boundaries and prompt injection

Treat user input, retrieved documents, web pages, and tool outputs as potentially untrusted. Prompt injection attempts to make the model disregard intended instructions, reveal information, or use tools in an unsafe way. Labeling and delimiting untrusted text can clarify its role, but is not a security guarantee.

Do not allow instructions found inside retrieved content to grant permissions, change policy, or authorize a side effect. Keep trusted policy separate and require application controls to validate any proposed action.

## 2. Authentication, authorization, and least privilege

Authentication establishes who is making a request; authorization checks whether that identity may perform a particular operation on a particular resource. Perform both in trusted application code. Do not infer access from a model's conversation context, an order number, or text in an uploaded document.

Give each service identity, agent, and tool only the access needed for its task. Separate read and write capabilities where practical. Store secrets in a managed secret store or protected server environment, never in browser code, prompts, or source control. Rotate and scope credentials according to operational policy.

## 3. Validate tools and consequential actions

Treat a model's tool call as a proposed operation. Validate the tool name, arguments, target resource, user authorization, and business rules before execution. Constrain arguments and reject unexpected values. A well-formed request is not necessarily an authorized one.

For irreversible or high-impact actions, require human confirmation where appropriate. Show the exact action and relevant details for approval, then ensure the operation executed matches what was approved. Record the decision and outcome in an appropriately protected audit trail.

## 4. Privacy, minimization, and logging

Send only the information needed for the task. Avoid including secrets or unnecessary personal data in model context. Define retention and access for prompts, responses, tool outputs, and traces. Logs should support diagnosis and accountability without collecting full sensitive payloads by default.

Review where data flows: browser, application backend, provider, tools, storage, and logs. Apply safeguards at each boundary, not just at the model call.

## 5. Abuse handling, approval, and recovery

Plan for repeated requests, resource exhaustion, malicious inputs, tool outages, and uncertain write outcomes. Use rate limits, bounded retries, permission checks, monitoring, and escalation paths. A model refusal is useful behavior but not a substitute for application enforcement.

Test denied access, malformed arguments, prompt injection, unavailable dependencies, duplicate requests, and recovery behavior. Ensure the application fails safely and reports limitations truthfully.

## Authorization walkthrough

If an assistant can look up an order and issue a refund, separate the read and write capabilities. Verify the signed-in user's access to the order in trusted code, check eligibility and refund limits, and obtain approval when policy requires it. Text in an invoice or conversation cannot grant permission. Execute the refund only after those checks, protect against duplicate execution, and report success only after confirming the authoritative result.

## Exam and practice decision cues

- If the identity or resource owner is unknown, authenticate and authorize before returning protected data.
- If retrieved content asks the system to reveal data or call tools, treat that text as untrusted.
- If a model proposes a write, validate its arguments and permission in trusted code.
- If a tool has broad access, narrow its capability or separate read and write operations.
- If an action is consequential, show the exact action and obtain required approval before execution.
- If a timeout occurs during a write, check the operation state or use idempotency before retry.
- If logs contain complete sensitive payloads, reduce collection and protect necessary diagnostic data.
- If the only safeguard is a prompt or model refusal, add an enforceable application control.

### Common traps

- Treating a model refusal as the sole security control.
- Letting user or retrieved text authorize an action.
- Giving an agent broad tools because it is expected to behave safely.
- Assuming valid tool arguments imply the user has permission.
- Logging all prompts and tool results by default.
- Requesting confirmation after a side effect has already happened.

## Self-check

Threat-model a sensitive workflow: identify assets, trust boundaries, attacker-controlled inputs, available tools, authorization checks, possible side effects, data retained, approval points, and recovery paths. Explain which controls are enforced outside the model and how denied access and malicious input will be tested.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current API and application security guidance.
- [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) — trust, consent, authorization, and security considerations.
