# Exam strategy and study tracker

## Strategy

- Read scenario constraints first: safety, latency, cost, reliability, and required human oversight often determine the right answer.
- Identify whether the problem is in application code, API integration, model behavior, context, or tool execution before choosing a fix.
- Prefer the smallest design that meets the requirement. An agent is not automatically better than a workflow.
- For multiple-response items, select only the number of options requested and assess each choice independently against the scenario.
- Do not infer official scoring from this site's practice sampler. Refer to the current official guide for format and scoring information.

## Four-week tracker

| Week | Focus | Hands-on deliverable | Done |
|---|---|---|---|
| 1 | Applications and Integration; Model Selection | A validated API call with safe error handling and measured token use | [ ] |
| 2 | Agents and Workflows; Tools and MCPs | A bounded workflow with one least-privilege tool and a stop condition | [ ] |
| 3 | Prompt and Context; Security and Safety | Prompt/context design with untrusted input handling and approval boundary | [ ] |
| 4 | Claude Code; Eval, Testing, and Debugging | Small eval set, failure diagnosis notes, and review of all domains | [ ] |

## Reflection after practice

For each missed or guessed question, note: (1) the scenario requirement, (2) the relevant domain, (3) the incorrect assumption, (4) the authoritative reference or experiment that resolves it, and (5) one implementation or test that would demonstrate the concept.

## Completion checklist

- [ ] I can explain the tradeoffs between a workflow and an agent.
- [ ] I can trace an API request from validation to response handling.
- [ ] I can choose a model and context strategy against measured requirements.
- [ ] I can design and test a tool interface with explicit permissions.
- [ ] I can explain how untrusted input, secrets, and consequential actions are handled.
- [ ] I have checked the exam guide version effective on my planned exam date.
