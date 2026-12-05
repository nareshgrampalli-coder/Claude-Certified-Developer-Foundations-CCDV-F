# Domain 2: Applications and Integration

**Version 1.1 blueprint weight: 20%.**

This domain is about building a dependable application around a model API. The application owns credentials, input and output validation, business rules, tool execution, error handling, and user-facing behavior.

## Topics

- API and SDK request-response lifecycle
- Authentication, input validation, and trust boundaries
- Streaming and tool-use handoffs
- Error handling, timeouts, retries, and idempotency
- Integration testing and production observability

## 1. API and SDK request-response lifecycle

An application receives a user request, validates it, constructs a provider request, sends it using a supported SDK or API, interprets the response, and safely presents a result. Keep provider-specific request construction at a clear boundary so business logic can be tested independently.

Do not treat transport success as task success. A successful HTTP response can contain a refusal, a tool-use request, incomplete output, or content in multiple blocks. Inspect the response's stop reason and content types using the current API contract. Handle text, tool calls, and other supported blocks deliberately; never assume the response is one plain-text string.

Define request limits, supported input types, output budgets, and behavior for empty or malformed input. Validate generated structured data by parsing it and checking it against an application schema before using it.

## 2. Authentication, validation, and trust boundaries

Keep provider credentials in a trusted server-side environment or secret manager. A browser client should call your backend rather than contain a long-lived provider key. Protect secrets from source control, logs, prompts, and error messages.

Validate user input before building a request and enforce product rules in trusted code. Treat user input, retrieved content, and model output as untrusted. Escape content before rendering it in HTML, and validate any values used for database queries, URLs, or external actions. The model can suggest an action; your application decides whether the user is authorized and whether the action is allowed.

Minimize the data sent to the model and retained in logs. Record operational metadata needed for diagnosis without copying sensitive prompts or responses by default.

## 3. Streaming and tool-use handoffs

### Streaming

Streaming sends response events incrementally. It can improve perceived responsiveness, but intermediate chunks are not necessarily complete sentences or valid final output. Update the interface as partial content, handle disconnects, and mark the response complete only after the expected terminal event. If the stream ends early, report an incomplete response rather than silently presenting it as final.

### Tool-use handoff

A tool-use response is a control-flow transition, not an instruction to blindly execute. A typical loop is:

1. Send the validated user request to the model.
2. Inspect the response and identify whether it requests a tool.
3. Validate the tool name, arguments, user authorization, and applicable policy in the host application.
4. Execute only an allowed operation and capture its real result.
5. Return the tool result in the API's expected format and continue when appropriate.
6. Stop on a final response, an error, a limit, or a required approval.

Do not fabricate tool results. Enforce tool-call, time, and iteration limits and make tool failures visible to the next step and to the user when relevant.

## 4. Errors, timeouts, retries, and idempotency

Classify errors before deciding what to do. Invalid requests and authentication failures usually require correction, not retrying unchanged. Rate limits and transient service failures may be retryable; honor server guidance and use bounded backoff. Set timeouts and retry limits so one request cannot consume unbounded resources.

A timeout does not prove that a write operation failed: the provider or downstream service may have completed it before the connection was lost. For consequential writes, use an idempotency key or check authoritative operation status before retrying. Reuse the same key for retries of the same logical operation.

Return useful errors without exposing credentials or sensitive internals. Do not silently convert failures into plausible success-shaped responses.

## 5. Integration tests and production observability

Use unit tests with mocked network calls to verify request construction, response parsing, tool validation, and error handling deterministically. Add focused integration tests for provider behavior that mocks cannot establish. Avoid making a test suite depend on uncontrolled live model output.

Test ordinary and boundary inputs, malformed structured output, refusal or incomplete responses, tool errors, rate limits, timeouts, stream interruption, and retry behavior. Observe latency, token usage, error categories, and task outcomes. Use those measurements to identify operational problems without retaining unnecessary private content.

## Request-to-response walkthrough

For a checkout assistant, the browser sends a user's request to your backend. The backend validates the user and request, constructs the API call using a server-side credential, and interprets the returned blocks. If the model requests a lookup tool, the backend validates its arguments and checks the user's authorization before querying the order system. It returns the actual tool result using the documented continuation format. Before any purchase or other consequential operation, apply business rules and required approval. The interface renders untrusted content safely and reports completion only when the operation's result is confirmed.

## Exam and practice decision cues

- If credentials appear in browser code or a repository, move them to a protected server-side location.
- If a response contains more than text, branch on its documented content and stop semantics.
- If a model requests a tool, validate and authorize it in the host before execution.
- If a stream is still producing events, treat its content as partial until a normal terminal event.
- If an error is permanent or input-related, do not retry unchanged; bound retries for transient errors.
- If a timed-out action might have succeeded, check status or use idempotency before retrying.
- If generated JSON will drive behavior, parse it and validate its schema and allowed values.
- If reporting reliability, measure application outcomes as well as transport status.

### Common traps

- Equating HTTP 200 with a correct, complete answer.
- Assuming each stream chunk is a complete sentence or final result.
- Treating a tool call as permission to execute.
- Retrying all errors using the same policy.
- Trusting model-generated JSON without parsing and validation.
- Logging full prompts or returning internal error details to users.

## Self-check

For an API-backed feature, describe the request lifecycle, credential boundary, input and output validation, response types, stream or tool transitions, failure and retry policy, test cases, and operational metrics. Identify which component has authority to execute any consequential action.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current Messages API and SDK references.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — verify current application and integration objectives.
