# Domain 1 — Agents and Workflows (17%)

This domain tests whether you can choose an architecture, build it so that required actions happen every time, and repair a misbehaving agent from its trace. Facts were checked against official documentation on 2026-12-24.

| Exam skill | What you must be able to do |
| --- | --- |
| D1.1 Architecture and runtime | Choose workflow or agent, the orchestrator and subagent split, and where the agent runs |
| D1.2 SDK construction and hooks | Build Agent SDK agents, custom loops, and hooks that enforce actions deterministically |
| D1.3 Pattern diagnosis | Read a trace, name the missing pattern, and choose the fix |

## D1.1 Choose a workflow or an agent

A **workflow** follows code paths you wrote in advance. Model calls fill in individual steps. An **agent** lets the model decide the next step from what it has seen so far, inside limits you set.

| Question about the requirement | Points to a workflow | Points to an agent |
| --- | --- | --- |
| Can you list the steps before you start? | Yes | No, the path depends on intermediate results |
| How costly is an unexpected action? | High | Contained, reversible, or gated |
| Must an auditor reproduce the decision path? | Yes | A logged trace is enough |
| Must cost and latency be predictable? | Yes | Some variation is acceptable |

Start with the simplest design that meets the requirement: one well-written call, then a workflow, then an agent. The options combine well. A deterministic workflow can contain one narrowly scoped agent step.

```mermaid
flowchart TD
    S[Start with the task requirements] --> K{Are steps and branches known?}
    K -->|Yes| W[Use a deterministic workflow]
    K -->|No| U{Can uncertain steps be safely bounded?}
    U -->|No| R[Clarify scope or redesign the task]
    U -->|Yes| A[Use a bounded agent]
    W --> C[Enforce permissions, checks, and audit in code]
    A --> C
    C --> E[Evaluate outcomes and failure cases]
```

### Common patterns

| Pattern | How it works | Use it when |
| --- | --- | --- |
| Prompt chaining | Fixed sequence of calls with code checks between them | Each step has a clear output you can verify |
| Routing | Classify the input, then dispatch to a specialised prompt, model, or tool set | Inputs fall into distinct categories |
| Parallelization | Run independent parts or several votes at once, then combine in code | Subtasks do not depend on each other |
| Orchestrator and workers | A lead agent decomposes the task at run time and delegates | You cannot predict the subtasks |
| Evaluator and optimizer | One call generates, another critiques, and the loop repeats until a criterion passes | You have clear criteria and revision helps |

### Orchestrator and subagent decomposition

A subagent has its own context window. It does **not** receive the parent's conversation history or system prompt (a fork is the exception). Everything it needs must be in the delegation prompt:

1. The objective and what "done" means.
2. The inputs, such as file paths, record IDs, and decisions already made.
3. The tools it may use and the actions it must not take.
4. The output format, including the evidence it must return.

Use subagents for independent work that would otherwise flood the main context. Do not use them for tightly dependent sequential steps or small lookups, because each one adds tokens and coordination.

### Worked example: an audit-constrained claims process

**Requirements:** every decision is traceable, payments need human approval, and amounts must come from the submitted documents.

| Step | Implementation | Why it satisfies the constraint |
| --- | --- | --- |
| Extract fields | Model call with a strict JSON schema | Output shape is checked in code |
| Validate amounts | Code compares values with the source documents | Deterministic and reproducible |
| Route | Code rule: standard, missing data, or suspicious | Auditable branch |
| Investigate suspicious claims | Subagent with read-only tools that returns findings and source IDs | Open-ended work without write access |
| Approve and pay | Human approves; a hook blocks the payment tool otherwise | The control cannot be skipped by the model |
| Record | Orchestrator code writes each input, output, model ID, and decision | Audit trail does not depend on model behaviour |

A fully autonomous agent with a payment tool would fail the audit requirement even if its prompt said to ask first.

## D1.1 Choose the execution environment

| Option | Who runs the loop | Where tools execute | Choose it when |
| --- | --- | --- | --- |
| Messages API with your own harness | Your code | Your code | You need full control of orchestration, data, and execution boundaries |
| Client SDK tool runner (beta) | The SDK helper | Your functions | A simple loop without writing the plumbing |
| Claude Agent SDK | The SDK, in your process | Your machine or container | You want Claude Code's built-in tools, permissions, hooks, sessions, and subagents |
| Claude Managed Agents, cloud sandbox | Anthropic | Anthropic-managed sandbox | Long-running or asynchronous work with minimal infrastructure |
| Managed Agents, self-hosted sandbox | Anthropic | Infrastructure you control | Files, network egress, and tool execution must stay in your environment |
| Self-hosted Managed Agents | Your infrastructure | Your infrastructure | The whole service must run on your infrastructure |

Managed Agents facts to know:

- The four concepts are **Agent** (model, system prompt, tools, MCP servers, skills), **Environment**, **Session**, and **Events**.
- It is in beta and uses the `managed-agents-2026-04-01` beta header. It is not eligible for zero data retention in its standard form, and session transcripts persist until you delete them.
- Permission policies are `always_allow`, `always_ask`, and `auto` (the server decides). Built-in and custom tools default to `always_allow`; MCP toolsets default to `always_ask`.
- Billing is tokens plus session runtime while the session is running.

> **Exam tip:** a managed or sandboxed runtime isolates execution. It does not decide what the agent is allowed to do. You still define permissions, validate results, set budgets, and require approval for consequential actions.

## D1.2 Build an agent with the Agent SDK

The packages are `claude-agent-sdk` for Python (import `claude_agent_sdk`) and `@anthropic-ai/claude-agent-sdk` for TypeScript. Use `query()` for a one-off run and `ClaudeSDKClient` (Python) for a multi-turn session.

| Option (Python name) | Effect |
| --- | --- |
| `allowed_tools` | Pre-approves these tools. It does **not** remove other tools |
| `disallowed_tools` | A bare name removes the tool; a scoped rule such as `Bash(rm *)` denies matching calls in every mode |
| `permission_mode` | `default`, `acceptEdits`, `plan`, `auto`, `dontAsk`, or `bypassPermissions` |
| `max_turns`, `max_budget_usd` | Hard stops. There is no limit unless you set one |
| `system_prompt` | Omitted means a minimal prompt. Use the `claude_code` preset to get Claude Code's prompt |
| `setting_sources` | Omitted loads user, project, and local settings, `CLAUDE.md`, and skills. Pass `[]` to skip them |
| `hooks`, `agents`, `mcp_servers` | Lifecycle callbacks, subagent definitions, and MCP or in-process tool servers |

### Permission evaluation order

For each tool call the SDK checks, in order: **hooks → deny rules → ask rules → permission mode → allow rules → `canUseTool` callback**.

- A deny rule wins even in `bypassPermissions` mode and even if a hook returned `allow`.
- `allowed_tools` does not restrict `bypassPermissions`; unlisted tools are still approved there.
- In `dontAsk` mode, anything that would prompt is denied without calling `canUseTool`.

### Runnable example: custom tool plus a deterministic guard

```python
import asyncio
import re

from claude_agent_sdk import (
    ClaudeAgentOptions, ClaudeSDKClient, HookMatcher, ResultMessage,
    create_sdk_mcp_server, tool,
)

ORDERS = {"A-1001": "shipped"}


@tool("get_order_status",
      "Get one order's status by order ID, formatted like A-1001. "
      "Do not pass a customer name.",
      {"order_id": str})
async def get_order_status(args):
    status = ORDERS.get(args["order_id"])
    if status is None:
        message = "Unknown order_id. Ask for an ID formatted like A-1001."
        return {"content": [{"type": "text", "text": message}], "is_error": True}
    return {"content": [{"type": "text", "text": status}]}


async def block_destructive(input_data, tool_use_id, context):
    command = input_data["tool_input"].get("command", "")
    if re.search(r"\brm\b|drop\s+table|--force", command, re.IGNORECASE):
        return {"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": "Destructive commands are not allowed.",
        }}
    return {}  # no decision: the normal permission flow applies


options = ClaudeAgentOptions(
    mcp_servers={"orders": create_sdk_mcp_server(name="orders", tools=[get_order_status])},
    allowed_tools=["mcp__orders__get_order_status"],
    hooks={"PreToolUse": [HookMatcher(matcher="Bash", hooks=[block_destructive])]},
    setting_sources=[],
    max_turns=8,
    max_budget_usd=0.50,
)


async def main():
    async with ClaudeSDKClient(options=options) as client:
        await client.query("What is the status of order A-1001?")
        async for message in client.receive_response():
            if isinstance(message, ResultMessage):
                print(message.subtype, message.result)


asyncio.run(main())
```

Custom tools are exposed as `mcp__<server>__<tool>`. Check the `ResultMessage`: subtypes include `success`, `error_max_turns`, `error_max_budget_usd`, and `error_during_execution`. A `success` result can still carry `is_error`, so check both.

### Subagents in the SDK

Define them with `agents={"reviewer": AgentDefinition(description=..., prompt=..., tools=[...], model=...)}` and allow the `Agent` tool. The `description` tells the lead when to delegate, and restricting `tools` enforces least privilege. The parent receives only the final report.

## D1.2 Write a custom loop safely

A client-side tool loop is a `while` loop keyed on `stop_reason`.

```python
import anthropic

client = anthropic.Anthropic()
MAX_STEPS = 8


def run_tool(call):
    try:
        output = HANDLERS[call.name](**call.input)  # authorize and validate inside
        return {"type": "tool_result", "tool_use_id": call.id, "content": output}
    except Exception as error:
        return {"type": "tool_result", "tool_use_id": call.id,
                "content": f"{type(error).__name__}: {error}", "is_error": True}


def run_agent(user_text):
    messages = [{"role": "user", "content": user_text}]
    for _ in range(MAX_STEPS):
        response = client.messages.create(
            model="claude-sonnet-5-6", max_tokens=8000, tools=TOOLS, messages=messages)
        messages.append({"role": "assistant", "content": response.content})
        if response.stop_reason == "tool_use":
            results = [run_tool(b) for b in response.content if b.type == "tool_use"]
            messages.append({"role": "user", "content": results})
        elif response.stop_reason == "pause_turn":
            continue  # a server-tool loop paused; send the history back unchanged
        elif response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        else:
            raise RuntimeError(f"Stopped early: {response.stop_reason}")
    raise RuntimeError("Step limit reached without a final answer")
```

Key points: append the assistant content unchanged (including thinking blocks), answer **every** tool call in one user message, surface failures with `is_error`, handle each stop reason, and keep a step limit.

## D1.2 Make required actions deterministic

A prompt **asks** for behaviour. Code **guarantees** it. If an action must happen every time, or must never happen, implement it outside the model.

| Requirement | Mechanism |
| --- | --- |
| Block a dangerous call | `PreToolUse` hook returning `deny`, or a deny rule |
| Run a formatter or linter after edits | `PostToolUse` hook |
| Require tests before finishing | `Stop` hook that blocks completion until they pass |
| Write an audit record for every tool call | `PostToolUse` and `PostToolUseFailure` hooks, or harness code |
| Ask a person before a write | Ask rule, `canUseTool`, or an application approval step |

Hook rules that are commonly tested:

- `PreToolUse` decisions are `allow`, `deny`, `ask`, and `defer`. When several hooks disagree, precedence is `deny` over `defer` over `ask` over `allow`.
- A command hook blocks with **exit code 2**, and its stderr becomes the reason. Exit code 1 is a non-blocking error, so the action still runs.
- Deny and ask rules are evaluated even when a hook returns `allow`.
- A `Stop` hook should check `stop_hook_active` to avoid an endless loop.
- Hooks from settings and plugins also fire inside subagents.

## D1.3 Diagnose an agent from its trace

| Symptom in the trace | Missing or misapplied pattern | Fix |
| --- | --- | --- |
| Same tool and arguments repeated | Failure hidden as an empty success; no loop limit | Return `is_error` with an actionable message; keep a step limit; detect repeats |
| "Done" with no supporting tool result | No outcome verification | Require evidence; check the external state in code |
| Subagent ignores a constraint the user stated | Context not passed to an isolated subagent | Put the constraint, paths, and decisions in the delegation prompt |
| Main context fills with logs and the goal drifts | No isolation or pruning | Move noisy work to a subagent; clear old tool results |
| Rule from early in the chat is lost after compaction | Durable rule kept only in conversation | Put it in the system prompt or `CLAUDE.md` |
| Facts are forgotten in the next session | No external memory | Store state in files or a memory tool and load it at start |
| Turn ends with `max_tokens` inside a tool call | Output limit too small | Raise `max_tokens`; never execute the truncated call |
| State corrupted after several writes | Dependent calls run in parallel | Run dependent or stateful calls sequentially |

### Worked trace: termination failure

```text
turn 3   tool_use    search_orders {"customer": "R. Patel"}
turn 3   tool_result is_error=false  content=""      <- upstream returned 503
turn 4   tool_use    search_orders {"customer": "R. Patel"}
turn 5   ... the same call 12 more times
turn 17  result      error_max_turns
```

**Root cause:** the handler turned an outage into an empty success, so the model saw no reason to stop. The turn limit worked as a backstop but did not fix anything. **Fix:** return an error result such as "Order service unavailable (503); do not retry; tell the user", and add a regression test.

### Worked trace: isolation failure

```text
lead     user says: "Only change files under billing/"
lead     Agent(prompt="Fix the rounding bug")
worker   Edit billing/total.py
worker   Edit shared/money.py                    <- outside the allowed scope
```

**Root cause:** the constraint never reached the worker. **Fix:** include it in the delegation prompt **and** enforce it with a deny rule or hook, because a prompt alone is not enforcement.

## Exam traps

- Choosing an agent for a fixed, auditable process.
- Believing `allowed_tools` restricts what exists. It only pre-approves.
- Using a prompt instruction where the requirement says "must" or "never".
- Treating `max_turns` as the fix for a loop instead of a safety net.
- Assuming a subagent can see the parent's conversation.
- Assuming a sandbox removes the need for permissions or approvals.

## Self-check

**1.** A process has five known steps and an auditor must reproduce every decision. What do you build?

<details>
<summary>Show answer</summary>

A deterministic workflow in code, with model calls inside individual steps, validation between them, and an audit record written by the orchestrator. An agent adds variation the requirement does not allow.

</details>

**2.** A hook script exits with code 1 to stop a command, yet the command runs. Why?

<details>
<summary>Show answer</summary>

Exit code 1 is a non-blocking error. Use exit code 2, or print a `PreToolUse` decision of `deny`.

</details>

**3.** You set `allowed_tools=["Read"]` with `permission_mode="bypassPermissions"`. Can the agent run `Bash`?

<details>
<summary>Show answer</summary>

Yes. `allowed_tools` pre-approves but does not restrict. Add `disallowed_tools` or choose a stricter mode such as `dontAsk`.

</details>

**4.** Where must tool execution happen if files and network traffic cannot leave your infrastructure, but you want Anthropic to run the agent loop?

<details>
<summary>Show answer</summary>

Claude Managed Agents with a self-hosted sandbox.

</details>
