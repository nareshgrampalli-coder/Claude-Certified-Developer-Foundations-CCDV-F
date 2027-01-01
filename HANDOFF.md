# Session handoff (updated 2027-01-01)

To resume in another VS Code instance or device: clone or pull the repository, open it, and tell the assistant:

> Read HANDOFF.md. Domain 8 is released and its review gate was explicitly cleared on 2027-01-01. Work course modules one at a time and ask me for confirmation before starting each.

## Goal

Improve the CCDV-F study course so a student can prepare for the exam without following external links, and keep all documentation up to date.

## Prompt scope

The [CCDV-F main prompt](docs/project/developer_course_project_prompt.md) and [agent instructions](docs/project/agents/README.md) apply to this repository. For other certifications, start from the [reusable certification study-material prompt](docs/project/certification_study_material_prompt.md) and verify that certification's own sources, objectives, delivery architecture, and release gates.

## Web application package milestone

The [application guide](docs/project/application-guide.md) documents the candidate workflows, routes, static architecture, content sources, assessment behavior, privacy boundaries, local setup, tests, and GitHub Pages deployment. The [Web-Only Application Package milestone](docs/project/milestones/2026-12-28-web-application-package.md) records its scope and evidence. This documentation milestone does not close the independent question, objective-mapping, example, or visual-review gaps below.

## Agreed way of working

For course modules, ask for explicit user confirmation before starting each module, work on one module at a time, and stop for user review before moving to the next.

One domain per cycle:

1. Complete every step for that domain.
2. Commit and push all changes.
3. Stop for user review; do not start the next domain until the user explicitly agrees.

The Domain 8 review gate was explicitly cleared by the user on 2027-01-01. Module work follows the confirmation workflow above.

## Current state

| Domain | Weight | State |
| --- | --- | --- |
| D1 Agents and Workflows | 17% | Released (`6af2784`): guide, 18 tagged questions, domain quiz, revision notes, records, Office files |
| D2 Applications and Integration | 20% | Released (`437011e`): guide, 15 tagged questions, reader and practice routes, research records, and Office files; all tests pass and routes checked in the integrated browser |
| D3 Claude Code | 8% | Released (`bc480e3`): dedicated guide, 7 tagged questions, course-reader route, revision/research updates, and Office deliverables; read-only review complete, full item-level sign-off pending |
| D4 Eval, Testing, and Debugging | 10% | Released (`7db1daf`): dedicated guide, 7 tagged questions, course-reader route, revision/research updates, and Office deliverables; read-only review complete, full item-level sign-off pending |
| D5 Model Selection and Optimization | 12% | Released (`d45d430`): dedicated guide, 8 tagged questions, course-reader and practice routes, research records, and Office deliverables; all 21 tests pass and routes checked in the integrated browser |
| D6 Prompt and Context Engineering | 15% | Released (`3b298e4`): dedicated guide, 10 tagged questions, reader and practice routes, defensive fallback example/tests, research records, and Office files; all 24 tests pass and routes checked |
| D7 Security and Safety | 8% | Released (`b196693`): dedicated guide, 7 tagged questions, reader and practice routes, revision and research updates, and Office deliverables; all 25 tests pass and both routes checked in the integrated browser |
| D8 Tools and MCP | 10% | Released: dedicated guide, 7 tagged questions (D8.1=3, D8.2=3, D8.3=1), reader and practice routes, local Python SDK v2 MCP lab, research and Office updates; 27 tests pass, lab and browser routes checked; read-only review complete, full item-level sign-off pending |

Generated Office files mentioned in these historical release entries were removed on 2026-12-28 at the user's request. The original user-provided `docs/course/CCDV-F.docx` remains preserved read-only; the web application is the only student-facing delivery.

Lesson files are in `docs/content/developer_course/`.

## Checklist for releasing a domain

1. Guide `domain-0N-<name>.md`, with a skill table, examples, exam traps and self-check answers. Verify cross-links resolve to existing lessons or official sources.
2. Questions in `docs/content/question_bank.json` with a `skill` such as `D2.1`. Tag suitable existing items too. Do not let the correct option be the longest one, and vary its position.
3. Add the domain to `domainGuides` in `docs/assets/js/course_app.js`, and to `releasedDomains` in `tests/question_bank.test.js`.
4. Update `exam-preparation.md` (weights table and revision notes) and `index.md` in the lessons folder.
5. Update `README.md`, `index.html` if needed, `research/syllabus.json`, `research/verified_sources.json`, `output/README.md`.
6. Update the website content sources and assessment JSON; do not generate Office documents.
7. Run tests, check the pages, commit, push, then ask for review.

## Pending activities (updated 2026-12-28)

### Continue web application review

- [ ] Complete independent item-level review of all 90 unique questions: keyed answers, exact multi-select sets, explanations, each distractor, local skill/domain mapping, source alignment, and ambiguity. The earlier read-only pass corrected the D2 stateless-API wording and `d1q05` audit-trail ambiguity but did not provide full sign-off.
- The 2026-12-31 practice update displays each incorrect option's rationale alongside the correct-answer explanation. Automated checks require per-option coverage and QA-snapshot synchronization, and a Module 1 browser smoke test confirmed the display; this does not independently validate the rationale content, which remains in scope for the review above.
- [ ] Complete the 24 skill-specific reviews recorded in `research/syllabus.json` under `objective_traceability.skills[].remaining_work`. Local IDs and illustrative question mappings are provisional, not independent evidence of coverage.
- [ ] Review and execute remaining non-Office examples and labs. The D6 fallback parser/tests and D8 MCP stdio lab were checked previously; most guide examples remain unexecuted. The D3 plugin-packaging lab was not run because the Claude Code CLI is unavailable in this environment; no installation was attempted.
- [ ] Recheck Modules 1–4 against the current fact notes for volatile claims; the 2026-12-31 module-topic audit checked lesson coverage, not technical fact freshness.
- [ ] Map the detailed version 1.0 objectives; they remain unmapped.
- [ ] Recheck the official certification detail page before relying on guide-specific facts. It was last recorded as linking v1.1 on 2026-12-25, while the separate certification listing's static HTML still links v1.0.
- [ ] Recheck volatile technical facts before implementation, especially model availability/pricing/cache rules, Claude Code defaults, product-specific D7 controls, and D8 platform/model compatibility.
- [ ] Visually review remaining non-Office website pages. The D2-D8 reader/practice routes were checked previously, and the home page/course navigation was checked on 2026-12-28; this is not a full site-wide visual review.

### Office deliverables retired on 2026-12-28

- The user requested no generated Office deliverables; all generated DOCX/XLSX files have been removed. Preserve the original user-provided `docs/course/CCDV-F.docx` unchanged as a read-only source. The prior Office visual-QA items for generated deliverables are retired, not pending or unverified.
- Students use the web application. Keep the Markdown/HTML lessons and source JSON in sync; do not generate or require Office output copies.

### Non-Office review progress recorded on 2026-12-28

- A question-authoring pass reviewed all 90 items, revised weak distractors in 71 source/published JSON entries, and added rationale coverage for every incorrect option. Answer keys were preserved; independent answer and distractor review remains open. Generated Office copies were removed at the user's request; the original DOCX source remains read-only, and the website source and JSON snapshot are maintained.

- The seven D8-tagged question keys and rationales were checked against first-party tool-use, MCP resources/transport/authorization, and Skills documentation; the keyed answers appear supported, but this remains a limited pass. The 2026-12-28 authoring pass revised weak choices in `m3v2q07` and `m3v2q08` in the maintained JSON banks; source/mapping sign-off remains open.
- A direct retrieval of the official MCP connector page clarified its version table: `mcp-client-2026-11-21` supports pinned tool lists and images; `mcp-client-2026-09-15` supports pinned tool lists; `mcp-client-2025-11-20` supports neither. Send only one MCP connector beta header per request. The page metadata lists platform/model availability as beta, so select a version supported by the actual target platform/model and recheck before implementation; basic examples still use the older `2025-11-20` header.
- The D5.3 worked prefix-cost arithmetic was independently recalculated: the stated shared-prefix cost is `$0.248`. The model price snapshot remains time-sensitive and still needs a current-source check.

### Module-topic coverage audit (2026-12-31)

- Cross-checked all 90 unique runtime question-bank items by `module` and `topic` against the lesson assigned to each module. Treated the optional `skill` value as a separate exam-domain cross-reference, not proof of module coverage.
- Module 1's Course Integration section was already present. Added explicit lesson coverage for the previously missing topics and Course Integration practice in Modules 2–5, and added regression checks for all five integration items and audited topic headings.
- `node --test` passed 31/31; `git diff --check` passed. The lesson/test audit was committed and pushed on `main` as `b884cd6` (`Cross-check course module question coverage`).
- This verifies topic-to-lesson coverage only. Independent review of answer keys, distractors, source alignment, provisional skill mappings, and volatile facts remains open; the Domain 8 review gate is unchanged.

### Module 5 takeaways and source update (2027-01-01)

- Added the user's five Accelerators & IP Contribution takeaways after the learning material and self-check, followed by the S1–S5 sources table.
- Expanded the learning sections to cover reusable cores and customer parameters, portable evals and safe audit records, contribution channels and maintainer-verifiable submissions, provider-specific model IDs and rollback, region-based latency/compliance/cost measurement, and least-privilege trust boundaries.
- Rechecked current Platform documentation for Bedrock and Google Cloud offerings, data residency, model identifiers and retirement, plus the Anthropic Claude Cookbooks contribution and proposal guides; updated `research/verified_sources.json` and `research/syllabus.json`.
- `node --test tests/course_markdown.test.js` passed 5/5. JSON parsing, five-takeaway/source placement/learning-coverage/source-registry checks, and `git diff --check` passed.
- Refreshed the 11 Module 5 question-bank items against the updated lesson, strengthened distractors, avoided longest-correct-option cues, and synchronized the QA snapshot; `node --test tests\question_bank.test.js` passed 17/17 and `git diff --check` passed.
- Module 5 is complete. Stop for explicit user review before starting any next module.

### Module 4 takeaways and source update (2027-01-01)

- Added the user's five Production Engineering, Evals & Security takeaways after the learning material and self-check, followed by the S1–S5 sources table.
- Expanded the learning sections with eval-first criteria and grader calibration, test boundaries and trace diagnosis, retrieval strategy, SDK-aware retry budgets and named fallbacks, per-call usage and cache measurement, qualified multi-agent costs, and explicit `PreToolUse` deny behavior for untrusted content.
- Rechecked the current Platform and Claude Code documentation and Anthropic research on evals, context engineering, and multi-agent systems; updated `research/verified_sources.json` and `research/syllabus.json` with the verified facts and compatibility notes.
- `node --test tests/course_markdown.test.js` passed 5/5. JSON parsing, five-takeaway/source placement/learning-coverage checks, and `git diff --check` passed.
- Module 4 was complete before Module 5 began; the user has since supplied Module 5's takeaways and sources and explicitly authorized this update.

### Module 3 takeaways and source update (2027-01-01)

- Added the user's seven takeaways at the end of `module-03-claude-code-mcp-integration.md` and expanded the learning sections to explain permission risk, AI review triage, cross-runtime Skills and subagents, durable context, portable plugins, MCP scope/transport, and enterprise identity/audit/configuration.
- Rechecked relevant official documentation. The lesson distinguishes stable Messages API Skills loading from feature-specific beta requirements, explicit subagent skill preloading from inherited context, project-scoped stdio configuration from a shared hosted server, and successful `PostToolUse` from failed `PostToolUseFailure` events.
- Updated `research/verified_sources.json` and `research/syllabus.json` with the current source records and technical compatibility notes.
- `node --test tests/course_markdown.test.js` passed 5/5. JSON parsing, seven-item/end-section checks, learning-topic checks, source-note checks, and `git diff --check` passed.
- Module 3 is complete and pushed on `main` as `a66b9c3`. Module 4 began only after the user supplied its takeaways and sources and explicitly authorized the update.

### Module 2 takeaways and source update (2027-01-01)

- Added the user's eight takeaways and explanatory learning coverage to `module-02-production-prompting-agents-tool-use.md`, including structured outputs and strict tool use, reasoning depth, stream completion, tool descriptions and MCP loading, context budgets, workflow/agent selection, memory versus Skills, and image/batch costs.
- Rechecked the current Platform documentation for structured outputs, strict tool use, thinking and effort, streaming, tool search, vision, Files API, and Message Batches. Production-size and migration-time figures are labeled as illustrative scenarios rather than universal guarantees.
- `node --test tests/course_markdown.test.js` passed 5/5; the source registry and syllabus JSON parse; the module has eight takeaways with Sources last; `git diff --check` passed.
- Module 2 is complete. Module 3 proceeded only after the user supplied its takeaways and sources and explicitly confirmed execution.

### Module 1 recap and sources (2027-01-01)

- Added the user's five MSO Foundations takeaways and supplied Skilljar source titles at the end of Module 1; each takeaway topic is explained in the learning sections.
- Verified token counting, context-window overflow behavior, and the `model_context_window_exceeded` stop reason against current Claude Platform documentation. Model-version behavior is recorded in `research/verified_sources.json` and `research/syllabus.json`.
- No other course module was changed.

### Review gate

- [x] Domain 8 review was explicitly confirmed on 2027-01-01. Continue course content work only with the module-by-module confirmation process above.

The mock exam switches to domain weighting by itself once every domain has enough tagged questions: D1 12, D2 14, D3 6, D4 7, D5 8, D6 10, D7 6, D8 7.

Domain 3 has 7 provisional local skill tags: D3.1 has 4 items and D3.2 has 3. Domain 4 has 7 provisional local skill tags: D4.1 has 4 items and D4.2 has 3. Domain 5 has 8 questions across D5.1=4, D5.2=2, and D5.3=2. Domain 6 has 10 questions across D6.1=2, D6.2=3, D6.3=2, and D6.4=3. Domain 7 has 7 questions across D7.1=2, D7.2=3, and D7.3=2. Domain 8 has 7 questions across D8.1=3, D8.2=3, and D8.3=1. The website question bank and QA JSON snapshot contain 90 unique items. The `m5v2q09` entry in the question bank and Domain 7 practice/mock materials is an intentional cross-list, not a duplicate unique item. Domain 4 through Domain 8 material is present in the web reader and practice routes; answer keys, distractors, mappings, and examples still need independent review.

## Validation environment (Windows)

- `node --test` is available; all 27 tests passed on 2026-12-25.
- The Domain 8 course-reader page has no horizontal overflow at the tested mobile/tablet widths. The local preview on port 8765 should be stopped after the remaining visual QA.
- Office updates were made with a temporary local Python environment; no helper scripts were added to the repository.

## Restart snapshot (2026-12-25)

- The baseline Domain 8 QA was committed and pushed on `main` as `b4fa345` (`Complete CCDV-F Domain 8 QA updates`); this restart snapshot was committed and pushed as `523ac9bc48acde0b6d3d0c2324a61c17dcc5b798`. On 2026-12-28, before this follow-up, branch `main` was clean and local `HEAD` matched `origin/main` at that snapshot.
- The final checks passed: 27 Node tests, 92 local Markdown links, and ZIP CRC/XML parsing for all five DOCX and both XLSX packages. The question bank has 91 heading occurrences and 90 unique IDs; `m5v2q09` is the intentional cross-list.
- The preview server on port 8765 was stopped, the QA-opened LibreOffice Question Bank window was closed, and no Office lock file remained.
- Office visual QA items are retired, not pending, because the files were removed at user request; student-facing delivery is web-only.
- Full item-level answer, distractor, mapping/source-alignment, and example validation remains open; version 1.0 objectives are unmapped, and D7 security scenarios need full review.
- Stop at the Domain 8 review gate. Do not start further domain work until the user explicitly confirms.

## Exam facts (guide version 1.1, effective 2026-12-07)

On 2026-12-25, the rendered CCDV-F certification detail page (<https://anthropic-partners.skilljar.com/claude-certified-developer-foundations-certification>) linked version 1.1 (effective 2026-12-07) at <https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf>. The separate all-certifications listing (<https://anthropic-partners.skilljar.com/page/partner-certifications>) still exposes a version 1.0 PDF in its static HTML; use the detail-page link as current and recheck it before exam use. The prior version 1.1 candidate's extracted text matches the current PDF except for the Pearson accommodations URL. Version 1.1 states 70 items (60 scored), 120 minutes, a passing score of 720 on 100–1,000, a 125 USD fee and 12-month validity. Skill descriptions are summarised in `research/syllabus.json`.

## Research notes for Domains 3–8

Domains 3–6 were checked against official documentation on 2026-12-24; D7 security and D8 tool-use/MCP sources were checked on 2026-12-25. Recheck anything version-sensitive before publishing. Sources: <https://platform.claude.com/docs/llms.txt>, <https://code.claude.com/docs/llms.txt>, <https://modelcontextprotocol.io/llms.txt> (the index address may also be `https://platform.claude.com/llms.txt`).

### D3 Claude Code

- Settings precedence: managed, `--settings`, local project, shared project, user. Lists merge. Environment variables are not a level in this order.
- `CLAUDE.md`: managed, user (`~/.claude/CLAUDE.md`), project, `CLAUDE.local.md`. Parent folders load at launch, subfolders on demand. `@path` imports go four levels deep. Target under 200 lines. Root file is re-read after `/compact`.
- `AGENTS.md` is read by default only when no project `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` exists in the working directory or a parent directory.
- `.claude/rules/*.md` with `paths` frontmatter load when matching files are used. Auto memory loads the first 200 lines or 25KB of `MEMORY.md`.
- Modes: `default` (manual), `acceptEdits`, `plan`, `auto`, `dontAsk`, `bypassPermissions`. Recent interactive sessions start in `auto`; `claude -p` and SDK runs start in `default`.
- Rules are evaluated deny, ask, allow. Deny blocks in every mode.
- Hook types: command, http, mcp_tool, prompt, agent. Exit 2 blocks; exit 1 does not.
- Skills: `.claude/skills/<name>/SKILL.md`; `disable-model-invocation`, `user-invocable`, `allowed-tools`, `context: fork`. Personal skill overrides project skill.
- Subagents: `.claude/agents/*.md`, `name` and `description` required. Project overrides user.
- Plugins: `.claude-plugin/plugin.json` (only the manifest goes in that folder), `skills/`, `agents/`, `hooks/hooks.json`, `.mcp.json`; `claude plugin validate`, `--plugin-dir`. Marketplace file: `.claude-plugin/marketplace.json` with `name`, `owner`, `plugins`.
- MCP scopes: local (default, `~/.claude.json`), project (`.mcp.json`), user. `${VAR}` and `${VAR:-default}` expand.
- Headless: `-p`, `--output-format text|json|stream-json`, `--json-schema`, `--allowedTools`, `--max-turns`, `--max-budget-usd`, `--bare`. Without `--bare`, `-p` runs project hooks and MCP servers without a trust prompt.
- Sessions: `--continue`, `--resume`, `--fork-session`, `/clear`, `/compact`, `/rewind`, `/context`, `/memory`, `/permissions`.

### D4 Evaluation and debugging

- Success criteria: specific, measurable, achievable, relevant. Prefer more cases with automated grading.
- Grading order: code-based, then LLM-based with a detailed rubric and discrete scores (test its reliability first), then human.
- Failure modes in the guide: hallucination, refusal, under-acting, context loss, format drift, inconsistent output. Separate integration faults from model output.

### D5 Models and optimization

| Model | ID | Input / output per MTok | Default effort | Thinking |
| --- | --- | --- | --- | --- |
| Fable 5.2 | `claude-fable-5-2` | $8 / $40 | high | adaptive, always on |
| Opus 5.6 | `claude-opus-5-6` | $4 / $20 | medium | adaptive, always on |
| Sonnet 5.6 | `claude-sonnet-5-6` | $2 / $10 | medium | adaptive, always on |
| Haiku 5.5 | `claude-haiku-5-5` | $0.10 / $0.50 up to 100k prompt tokens, else $0.50 / $2.50 | medium | adaptive |

- All four: 1M context, 128k max output.
- Effort: `output_config.effort` = `low|medium|high|xhigh|max`.
- `budget_tokens` extended thinking is deprecated or rejected on current models. Thinking is billed as output. `display` is `omitted` by default; `summarized` shows a summary. Return thinking blocks unchanged.
- Forced `tool_choice` (`any`/`tool`) returns 400 on Fable 5.x, Opus 5.5/5.6 and Sonnet 5.5/5.6.
- Cache: order is tools, system, messages; up to 4 breakpoints; 20-block lookback; TTL 5 minutes (write 1.25x) or `1h` (2x); reads 0.1x (0.05x Opus 5.5/5.6 and Sonnet 5.5/5.6; 0.025x Fable 5.1/5.2). Minimum 512 tokens on these current models. Longer TTL entries must come first.
- Top-level `cache_control` gives automatic caching. Usage fields: `cache_creation_input_tokens`, `cache_read_input_tokens`, `input_tokens` (after the last breakpoint). `max_tokens: 0` pre-warms.
- Changing tools invalidates all; system invalidates system and messages; `tool_choice`, images and thinking settings invalidate messages.
- Batch is 50% off. Fast mode costs more and is not available in batches.

### D6 Prompt and context

- Be clear, explain why, give 3–5 diverse examples in tags, use XML tags, set a role in `system`, put long documents above the question, ask for quotes first.
- Structured output: `output_config.format` with `json_schema`; `additionalProperties: false`; no recursion, numeric limits or `oneOf`; `minLength` not enforced. Check `refusal` and `max_tokens`. Incompatible with citations and prefill.
- Citations: `citations.enabled` on all documents or none; locations are character (plain text), page (PDF) or block (custom content). `search_result` blocks can be cited.
- Allow "I don't know"; restrict answers to supplied documents.
- Context tools: compaction (`compact-2026-09-04` on demand), context editing (beta `context-management-2025-06-27`: `clear_tool_uses_20250919`, `clear_thinking_20251015`), memory tool `memory_20250818`, subagents, fresh session.

### D7 Security

- Direct jailbreaks and indirect injection have distinct threat models. Keep third-party text in `tool_result`, label its source, state the untrusted-content policy in `system`, JSON-encode strings where practical, and do not put application instructions inside a tool result.
- Screen user inputs and tool outputs; a classifier refusal or missing verdict is not a clean result. Use least privilege, server-side authorization, and human approval for consequential actions; test with synthetic cases and monitor blocked attempts.
- Developer API keys call Claude; Admin API keys or `org:admin` tokens manage organizations. Personal, service-account, and legacy workspace keys differ by identity and scope. Use service accounts or Workload Identity Federation for unattended workloads.
- Workload Identity Federation exchanges an OIDC identity token for a short-lived access token acting as a service account. Tokens are workspace-scoped; the identity provider and federation rules remain part of the trust boundary.
- Never expose keys in browser/mobile code, source control, prompts, or logs. Use a trusted backend, scoped credentials, environment separation, and planned rotation. Disabling a valid key can be reversed; deletion is permanent; expired keys cannot be reactivated.
- Managed Agents security guidance is product-specific and beta; check its current network, credential, tool, approval, budget, and monitoring settings before relying on them.

### D8 Tools and MCP

- Tool fields: `name` (`^[a-zA-Z0-9_-]{1,128}$`), `description` (3–4 sentences or more), `input_schema`, `input_examples`; `strict: true`.
- All `tool_result` blocks go in the next user message, before any text; use `is_error`. `disable_parallel_tool_use` sits inside `tool_choice`.
- Client tools (yours, or `bash`, `text_editor`, `memory`) and server tools (`web_search`, `web_fetch`, `code_execution`, `tool_search`).
- Many tools: `tool_search_tool_regex_20251119` or `..._bm25_...` with `defer_loading`. Programmatic calling uses `allowed_callers`.
- MCP spec 2026-07-28: stateless (no `initialize` handshake or session ID), `server/discover`, multi round-trip requests; Roots, Sampling, Logging and HTTP+SSE deprecated.
- Primitives: tools (model-controlled), resources (application), prompts (user). Transports: stdio (logs to stderr only) and Streamable HTTP (validate `Origin`). OAuth 2.1 for HTTP; no token passthrough.
- Python SDK: `from mcp.server import MCPServer`, `@mcp.tool()`, `@mcp.resource(...)`, `@mcp.prompt()`, `mcp.run(transport="stdio")`. Test with `npx @modelcontextprotocol/inspector`.
- Messages API connector: `mcp_servers` plus an `mcp_toolset` in `tools`; beta `mcp-client-2026-11-21`; tools only; public HTTP servers only.
- Skills in the API need code execution and `container.skills`.
