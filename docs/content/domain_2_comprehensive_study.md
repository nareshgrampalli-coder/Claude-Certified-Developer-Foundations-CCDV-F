# Domain 2: Applications and Integration

**Version 1.0 weight: 33.1%. Version 1.1 weight: 20%.** This is the largest Version 1.0 domain; Version 1.1 changes its relative priority.

## Integration lifecycle

Build requests through the documented SDK or API. Validate caller input and enforce product rules before sending. Keep API credentials in a trusted server-side environment, never in browser code or source control. Parse response content according to its block type; do not assume every response is plain text or that transport success means application success.

## Production concerns

- Handle authentication, request validation, rate limits, timeouts, and transient failures explicitly.
- Use streaming when incremental output materially improves the user experience; account for partial events and disconnects.
- Use tool-use handoffs as a control-flow transition: validate proposed arguments, execute only permitted operations, then return tool results in the expected structure.
- Track latency, token consumption, error classes, and task outcomes while minimizing logged private content.
- Set output and context budgets based on measured needs. Bound retries and avoid retrying non-idempotent actions blindly.
- Keep user-facing rendering safe: escape untrusted content and validate structured output against an application schema.

## Integration testing

Test normal requests, empty or invalid input, truncation, API errors, malformed model output, tool errors, timeouts, and retry behavior. Stub network calls for deterministic unit tests; use a small controlled set of integration tests against the live service when appropriate.

## Common mistakes

Embedding credentials in a frontend; swallowing API errors; assuming streaming chunks are complete sentences; retrying all errors identically; trusting generated JSON without parsing and validation; and coupling core business logic to incidental response wording.

## Decision exercise

Given a feature requirement, sketch the trust boundary, request flow, response handling, failure behavior, and metrics before writing a prompt. Application correctness is a system property, not just a prompt property.

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — current Messages API and SDK references.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — verify current application and integration objectives.
