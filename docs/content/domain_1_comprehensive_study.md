# Domain 1: Agents and Workflows

**Version 1.1 blueprint weight: 17%.**

This guide explains the main design choices in this domain: how to orchestrate work, choose the right level of autonomy, coordinate agents, and control reliability and side effects. Focus on the reason behind each design choice, not just terminology.

## Topics

- Workflow orchestration and state management
- Choosing between workflows, agents, and deterministic code
- Subagent and supervisor coordination
- Reliability limits, tool permissions, and stop conditions

## 1. Workflow orchestration and state management

### What orchestration does

Orchestration coordinates the steps needed to complete a task. It determines which step runs next, what information that step receives, how results are checked, and what happens when a step fails. A model can participate in one or more steps, but application code should own the control flow and enforce required rules.

A useful workflow makes its transitions explicit:

1. Receive and validate the request.
2. Gather or retrieve the required evidence.
3. Perform any fixed checks in code.
4. Ask a model to interpret information where judgment is useful.
5. Validate the model's result and any proposed action.
6. Complete the task, request approval, or escalate.

The order and number of steps depend on the task. Avoid adding model calls that do not affect a decision or improve a measurable outcome.

### Common orchestration patterns

| Pattern | Use it when | Watch for |
|---|---|---|
| Sequential | A later step depends on a previous result, such as classify then draft | Pass the first step's validated result forward; do not make the next step guess it again |
| Parallel | Tasks are independent and their results can be gathered separately | Define whether all results are required, how partial failures are reported, and when synthesis begins |
| Conditional | The next step depends on a validated result or rule | Keep business-critical conditions in trusted code |
| Iterative | A result may need bounded refinement or more evidence | Set a maximum number of rounds and a clear completion condition |
| Durable background job | Work must continue beyond a browser or client connection | Persist progress and support status checks, retries, and recovery |

Parallel work is useful only when tasks are genuinely independent. If a recommendation requires evidence from every source, wait for every required result before presenting it as complete. If a defined sufficiency rule says remaining results cannot change the decision, stop the unnecessary work. The rule should be explicit rather than improvised by an agent.

### State and handoffs

State is the information a workflow needs to continue correctly. Carry it explicitly between stages rather than relying on an entire conversation history or asking a later stage to infer earlier decisions. A handoff may include:

- A stable request, case, or job identifier.
- Validated facts, their sources, and any relevant timestamps.
- Decisions already made and the evidence supporting them.
- Unresolved questions, failed dependencies, or incomplete results.
- The next permitted action and any approval status.

Keep the handoff concise and structured. Separate verified facts from model-generated suggestions and user-provided claims. Preserve identifiers consistently so logs, tool results, retries, and final outcomes can be joined reliably.

For long-running work, store state in a durable location rather than only in a page or process's memory. Checkpoint meaningful progress so the system can resume or report status after a disconnect. Do not mark a job complete merely because it was accepted or queued.

## 2. Choosing between workflows, agents, and deterministic code

### The distinction

| Approach | How the next step is chosen | Best fit |
|---|---|---|
| Deterministic code | A fixed rule or explicit condition | Validation, authorization, calculations, formatting, and required business rules |
| Workflow | A predefined sequence or graph of steps | Repeated processes with known stages, including stages that use models |
| Agent | A model chooses among permitted actions based on the current state | Tasks where new evidence or user intent can change what action should happen next |

These approaches can be combined. A workflow can call an agent for a bounded decision, then use deterministic code to validate the decision and carry out an authorized action. “Agent” does not mean that every part of the task should be left to the model.

### A practical selection method

1. Identify what must always happen and what is allowed to vary.
2. Put invariant rules and consequential checks in deterministic application code.
3. Use a workflow if the sequence is known, even if a model supplies judgment at one stage.
4. Use an agent only where the next action genuinely depends on changing evidence or intent.
5. Restrict the agent to the tools and actions required for that decision.
6. Define how success, uncertainty, failure, and escalation are represented.

For example, a support workflow can verify identity, check refund eligibility, enforce a refund limit, and execute payment using application logic. A model may classify an ambiguous request or summarize policy evidence. It must not be the authority that grants access, overrides a limit, or decides that a failed payment succeeded.

### Bounded autonomy

An agent needs a goal, current state, permitted actions, and a way to stop. Bound its autonomy with:

- A narrow task and an explicit success condition.
- An allowlist of tools and constrained arguments.
- Limits on iterations, time, and tool calls.
- Checks before actions that change data or affect people.
- A truthful fallback when evidence is missing or a tool fails.

If the task cannot be completed within those limits, the agent should report the limitation or escalate rather than silently inventing evidence or continuing indefinitely.

## 3. Subagent and supervisor coordination

### When delegation helps

Use subagents when work can be divided into bounded, reasonably independent tasks and each task has a clear deliverable. Examples include gathering evidence from separate sources or reviewing different components against the same criteria. Delegation can improve throughput or isolate context, but adds coordination, latency, and opportunities for inconsistent results.

Before delegating, specify:

- The subtask and the question it must answer.
- Its allowed sources, tools, and permissions.
- The expected output structure and evidence requirements.
- What it must do when evidence is missing or ambiguous.
- Whether its result is advisory or can trigger a next step.

Do not delegate fixed validation or authorization to a model when ordinary code can enforce it. Do not let a subagent grant itself new permissions or authorize another agent's side effects.

### Supervisor and synthesis patterns

A supervisor can assign work, collect results, resolve gaps, and synthesize a final response. Use one when centralized coordination is necessary, not simply because several agents are available. For parallel research, give workers the same comparison criteria and have one synthesis step reconcile their findings. Independent agents using different criteria do not automatically provide independent confirmation.

The coordinating component should check that each required result arrived, distinguish evidence from conclusions, handle disagreement explicitly, and avoid presenting partial work as complete. Keep the final decision and permission checks in the trusted application layer where appropriate.

### Minimize coordination cost

Every additional agent or handoff adds overhead and another boundary where context can be lost. Prefer a single workflow when its steps are clear and manageable. Add delegation only when parallelism, specialization, or context separation provides a concrete benefit that outweighs the coordination cost.

## 4. Reliability limits, tool permissions, and stop conditions

### Completion and failure states

Define distinct outcomes such as completed, needs approval, incomplete, failed, and escalated. A tool call that times out or returns an error is not evidence that the operation failed to happen, nor is it evidence that it succeeded. The workflow should check authoritative state where possible and report uncertainty honestly.

Do not claim a task is complete unless its required dependencies completed successfully. If a source is unavailable, either follow a defined fallback or disclose that the result is partial. If policy or evidence does not support an answer, state the gap and use the escalation path instead of guessing.

### Retry and idempotency

Retries can recover from temporary failures, but they can also duplicate side effects. Use bounded retries, honor service-provided retry guidance, and use backoff for transient throttling or errors where appropriate. Do not retry every failure identically.

For a write operation, use an idempotency mechanism or check the operation's authoritative status before retrying. Reuse the same idempotency identity for the same logical operation. A new identifier on each attempt can make a duplicate action look like a new request.

### Permissions and approval

Give each component only the tools and access needed for its task. Validate tool arguments and authorize each operation in trusted code; a model's choice of tool is a proposal, not permission. User-provided or retrieved content cannot expand that permission.

For consequential or irreversible actions, require approval at the appropriate point. Show the user the exact action and relevant details to approve, then ensure the action executed is the same one they approved. Do not treat approval of a draft as approval of a later, modified action.

### Observability

Record enough information to understand the workflow: stable identifiers, stage transitions, tool outcomes, retry decisions, and completion status. Avoid logging sensitive payloads unnecessarily. Useful traces make it possible to locate a failure without treating generated prose as a reliable audit record.

## Decision walkthrough: refund request

1. Validate the request and verify the signed-in user's identity using trusted systems.
2. Retrieve the order and check ownership, eligibility, and refund limits in application code.
3. Use a model only if language understanding is needed, such as classifying an ambiguous request or summarizing relevant policy.
4. Carry verified facts, open questions, and a stable case identifier into the next stage.
5. If required information is missing, ask the user or escalate; do not infer authorization.
6. Obtain approval if required, then execute the payment action with an idempotency control.
7. Confirm the authoritative result and report success only when it is verified.

This design combines deterministic checks, model judgment, explicit state, and bounded side effects. It does not give the model authority over identity, policy limits, or payment execution.

## Exam and practice decision cues

- If the step is fixed, repeatable, and rule-based, prefer deterministic code.
- If the steps are known but some stages use a model, it is still a workflow.
- If the next action must adapt to new evidence, a bounded agent may fit.
- If tasks are independent, parallelize them only when the completion rule permits it.
- If later stages repeat work or lose decisions, improve the structured handoff and state.
- If work must survive a disconnected client, persist job state and checkpoints.
- If a retry might repeat a side effect, check status or use idempotency before retrying.
- If an action is consequential, check authorization and approval outside the model.
- If a dependency fails or evidence is incomplete, report the limitation instead of claiming success.
- If a proposed extra agent does not change the decision or improve a measured outcome, remove it.

### Common traps

- Treating a model-generated plan as authorization to execute it.
- Repeating an earlier classification instead of passing its validated value forward.
- Waiting for every parallel result when a defined sufficiency rule permits an earlier stop, or stopping early when all results are required.
- Returning partial results as though all dependencies succeeded.
- Retrying a write after a timeout without checking whether the first attempt completed.
- Assuming conversation history is durable state or a sufficient audit trail.
- Adding agents without clear inputs, outputs, permissions, or a synthesis plan.

## Self-check

For a proposed agentic application, explain:

1. Which steps are fixed and belong in deterministic code?
2. Which steps need model judgment, and what evidence informs them?
3. Is the sequence known, adaptive, or a combination?
4. What state and identifiers must survive each handoff?
5. Which work can run in parallel, and what results are required before completion?
6. What are the tool, iteration, time, and retry limits?
7. How are authorization, approval, duplicate actions, and tool failures handled?
8. What will the system say or do when it cannot safely complete the task?

## Authoritative reading

- [Anthropic developer documentation](https://docs.anthropic.com/en/docs) — agent, tool-use, and API guidance.
- [Official CCDV-F exam guide](https://anthropic-partners.skilljar.com/page/partner-certifications) — domain objectives and version updates.
