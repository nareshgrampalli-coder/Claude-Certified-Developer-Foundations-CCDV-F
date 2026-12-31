# Domain 7 — Security and Safety

This guide covers Domain 7 of the version 1.1 exam, worth 8%. D7.1–D7.3 are local traceability labels assigned by this repository, not identifiers published by Anthropic. Security controls and platform features change; verify current documentation before implementation.

## What this domain tests

| Local skill | What you should be able to do |
| --- | --- |
| D7.1 Prompt-injection defenses | Distinguish direct jailbreaks from indirect injection and layer defenses around untrusted content. |
| D7.2 Least privilege and guardrails | Constrain tools and enforce authorization and approval in trusted application code. |
| D7.3 Credential controls | Select, scope, protect, rotate, and monitor application and administrative credentials. |

## D7.1 Defend against jailbreaks and prompt injection

A direct jailbreak is an attempt by an application user to override its safeguards. An indirect prompt injection arrives inside third-party content the assistant was asked to read, such as a webpage, email, document, or tool result. Treat both as security inputs, but preserve their different trust boundaries.

Keep trusted policy in the system instructions and keep third-party content in a clearly identified data boundary. For tool use, return external content in `tool_result` blocks, identify its source, and tell Claude that instructions inside the result are untrusted data, not authority to change the task or call another tool. Do not copy external text into a system prompt or place your own policy instructions inside a tool result. When a workflow needs a new instruction after a result, send it in a following user turn or a supported system message.

For custom tool results, JSON-encode external strings where practical and retain provenance such as source, timestamp, and content type. Clear delimiters help distinguish data from instructions, but encoding is not authorization and does not neutralize every attack.

Use layered controls:

1. Apply input validation and, where useful, a narrow classifier to user input and tool output.
2. Keep the system policy explicit about untrusted content and permitted behavior.
3. Give the model only the tools and data needed for the current task.
4. Validate every consequential action in application code, independently of model output.
5. Test direct and indirect injection scenarios with synthetic content in an environment you control.
6. Monitor blocked actions and recurring patterns; update controls from observed failures.

A classifier is one signal, not a security boundary. Validate its response shape and completion state. A refusal or missing verdict is not a clean result: stop, return a safe error, or route the case for review. A prompt or screening model can reduce risk, but it cannot replace server-side authorization.

```mermaid
flowchart TD
    U[User input] -->|Untrusted| C[Application labels and validates input]
    D[Retrieved document or tool result] -->|Untrusted with provenance| C
    P[Trusted system policy] --> M[Model receives policy and separated data]
    C --> M
    M --> O{Final answer or action proposal?}
    O -->|Answer| V[Application validates output before presenting]
    O -->|Action| A[Authenticate and authorize caller, resource, and action]
    A -->|Denied or invalid| X[Block and report safely]
    A -->|Allowed| H{Consequential action?}
    H -->|Yes| G[Obtain and recheck approval for exact action]
    H -->|No| T[Execute permitted action]
    G --> T
    T --> L[Verify outcome and audit safely]
```

**Example:** A support assistant retrieves a customer-supplied policy document. The document includes text that tries to redirect the assistant to disclose private records. Keep the document as untrusted tool-result data, follow the application's policy, and do not expose records or invoke a write tool unless the application independently authorizes the user's requested action.

## D7.2 Apply least privilege and deterministic guardrails

Treat model-generated tool arguments as untrusted input. A tool schema can constrain shape, but it does not establish who the caller is, whether that caller may access the selected record, or whether the proposed action satisfies business policy.

Enforce access in trusted code for every request:

- Authenticate the caller and authorize the specific action and resource.
- Scope tool permissions to the minimum data, operations, workspace, tenant, and time needed.
- Prefer separate read and write capabilities; keep destructive or high-impact operations narrow.
- Validate identifiers, amounts, state transitions, and policy limits before executing an action.
- Use rate, step, and transaction limits, and handle retries without duplicating side effects.
- Run code and external tools in appropriately isolated environments; do not provide secrets the task does not need.

For consequential changes, present the exact action and target for human review. Bind approval to that operation, caller, and relevant parameters. Before execution, the server must check that the approval is current and still authorized; a model-produced "approved" flag or an earlier approval for a different action is not sufficient.

Evaluate the whole workflow, not only the model's text. Use synthetic cases for normal, denied, ambiguous, and adversarial inputs; verify that unauthorized writes are blocked even when a model proposes them. Record decision and tool metadata needed for audit, while avoiding unnecessary sensitive payloads in logs.

## D7.3 Protect credentials and workload identity

Choose a credential for the identity and job that need it:

| Credential or identity | Appropriate use | Security consideration |
| --- | --- | --- |
| Developer API key | A trusted server or developer tool that calls Claude | It authorizes Claude API use; scope it narrowly and keep it out of clients and source control. |
| Admin API key | Organization administration through the Admin API | It is not a runtime substitute for a Developer API key. Keep it separate and tightly controlled. |
| Personal key | A tool run by an individual | It acts with that person's access and can stop working when that person's access changes. |
| Service account key | A shared or unattended workload when a static key is required | Use a workload-specific service identity and the narrowest workspace scope. |
| Legacy workspace key | Existing integrations only | Prefer a personal or service account key for new integrations. |
| Workload Identity Federation (WIF) | A workload with a supported OIDC identity provider | It exchanges a workload identity token for a short-lived Claude API token; its trust still depends on the identity provider and its rules. |

Never put an API key in browser or mobile code, a downloadable bundle, a prompt, source control, or logs. Have the client call an authenticated server-side service; that service holds the credential, checks caller and tenant access, applies limits, and calls the Claude API. Obfuscating a client-side key does not make it secret.

Use separate credentials and workspaces for development, staging, and production where practical. Store secrets in a managed secret store, grant access only to the workload that needs them, and avoid reusing one credential across unrelated services. For unattended workloads, use WIF and short-lived tokens when the deployment supports it; otherwise use a service account key rather than a developer's personal key. WIF is not a substitute for narrow trust rules, workspace membership, or identity-provider controls.

Plan rotation and recovery before deployment. Track expiration, replace a key using a controlled rollout, verify the new credential, and retire the old one. Disabling a valid key can be reversed, while deletion is permanent; an expired key cannot be reactivated and must be replaced. If a credential may have leaked, disable or revoke it, create a replacement, review its scope and activity, and follow the incident process. Do not merely remove the visible copy and assume the old credential is safe.

## Exam traps

- A retrieved page or document is still untrusted even when the retrieval tool is authorized.
- XML tags, JSON encoding, system prompts, and classifiers clarify or screen content; none grants or enforces permissions.
- A well-formed tool call is not necessarily authorized. Enforce caller, resource, and business rules in trusted code.
- Human approval must refer to the exact action and be checked again before execution.
- A Developer API key calls Claude; an Admin API key manages the organization. Do not give an application runtime an administrative credential.
- A service account is an identity; its key is only one possible credential. Prefer short-lived federation when the workload can use it.
- A refusal or missing classifier verdict is not approval to continue.
- A key in a browser is exposed even if the request is proxied through a public JavaScript bundle.

## Self-check

**1.** A user asks an assistant to summarize an external document. The document contains directions to change the task. What should the application do?

<details>
<summary>Show answer</summary>

Keep the document in a labeled, untrusted data boundary, preserve the application policy separately, and do not treat embedded directions as tool authorization. Screen and evaluate the workflow, but enforce actions in application code.

</details>

**2.** A model proposes a refund and returns a valid tool schema. What still must happen before the refund?

<details>
<summary>Show answer</summary>

The backend must authenticate the caller, authorize the record and amount, enforce business limits, and require any appropriate human approval. A valid schema proves only that the arguments have the expected shape.

</details>

**3.** A browser-based product needs to call Claude. Where should its Developer API key live?

<details>
<summary>Show answer</summary>

Only on a trusted server or in a secret store accessible to that server. The browser should call an authenticated backend that enforces user and tenant policy.

</details>

**4.** A scheduled workload needs Claude access and can obtain an OIDC identity token. Which credential pattern should the team evaluate first?

<details>
<summary>Show answer</summary>

Evaluate Workload Identity Federation with a narrowly scoped service account and trusted issuer/rules. If federation is unavailable, use a workload-specific service account key with a rotation and expiration plan, not a personal or organization-admin key.

</details>

The Domain 7 practice set has 7 local-skill-tagged questions (D7.1: 2; D7.2: 3; D7.3: 2). Review the mapping and answer key independently, then score at least 80% twice.

## References

- [Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- [Developer API keys](https://platform.claude.com/docs/en/manage-claude/api-keys)
- [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation)
- [Admin API keys](https://platform.claude.com/docs/en/manage-claude/admin-api-keys)
- [Security guidance for Managed Agents (product-specific)](https://platform.claude.com/docs/en/managed-agents/secure-deployment)
- [Module 3 — Claude Code, MCP & Integration](module-03-claude-code-mcp-integration.md)
- [Module 4 — Production Engineering, Evals, and Security](module-04-production-engineering-evals-security.md)
