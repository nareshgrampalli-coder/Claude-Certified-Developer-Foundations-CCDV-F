# Session handoff (saved 2026-12-25)

To resume in another VS Code instance or device: clone or pull the repository, open it, and tell the assistant:

> Read HANDOFF.md. Domain 8 is released; ask me to review and confirm before starting any further domain work.

## Goal

Improve the CCDV-F study course so a student can prepare for the exam without following external links, and keep all documentation up to date.

## Agreed way of working

One domain per cycle:

1. Complete every step for that domain.
2. Commit and push all changes.
3. Stop for user review; do not start the next domain until the user explicitly agrees.

The current review gate is **Domain 8**. Do not start further domain work until the user reviews the pushed changes and explicitly confirms.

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

Lesson files are in `docs/content/developer_course/`.

## Checklist for releasing a domain

1. Guide `domain-0N-<name>.md`, with a skill table, examples, exam traps and self-check answers. Verify cross-links resolve to existing lessons or official sources.
2. Questions in `docs/content/question_bank.json` with a `skill` such as `D2.1`. Tag suitable existing items too. Do not let the correct option be the longest one, and vary its position.
3. Add the domain to `domainGuides` in `docs/assets/js/course_app.js`, and to `releasedDomains` in `tests/question_bank.test.js`.
4. Update `exam-preparation.md` (weights table and revision notes) and `index.md` in the lessons folder.
5. Update `README.md`, `index.html` if needed, `research/syllabus.json`, `research/verified_sources.json`, `output/README.md`.
6. Append to the Office files and `output/CCDV-F_Question_Bank.json`.
7. Run tests, check the pages, commit, push, then ask for review.

## Open items

- A read-only independent pass reviewed all eight guides and the 90-question JSON bank. It identified a D2 stateless-API wording omission and ambiguity in `d1q05`'s audit-trail option; both were corrected. No other high-confidence answer, rationale, or mapping defects were reported. Examples remain unexecuted, and the pass is not complete item-level sign-off.
- The earlier D6 partial-coverage note was stale: the bank includes three directly mapped D6.4 grounding/citation questions, and the D6.3 fallback parser is tested. The research summary now records D6 as fully covered by provisional content; answer, distractor, mapping, and example review remains open.
- The D6 fallback parser was run and its regression tests pass; the remaining guide examples have not been independently executed.
- D7 security scenarios and D8 tool-use/MCP guidance received the same read-only content pass; this does not validate every technical claim or replace execution of examples and complete answer/distractor/mapping review. Recheck version-sensitive platform behavior before implementation. The Messages API MCP connector is beta and documents multiple beta-header versions; verify the accepted header and supported platform/model.
- The Domain 2 through Domain 8 course-reader and practice routes were checked in the integrated browser; other pages have not been visually reviewed.
- The mock-examinations document includes Domain 1 through Domain 8 practice sets. All five DOCX and both XLSX packages were content-checked for Domain 8. Targeted Excel visual QA previously confirmed the D8.1-D8.3 skill-map rows wrap and link to d8q01/d8q02; it found Source status!B2 clipping, so wrapping and row height were corrected, and the Change Log view zoom was lowered to fit its five columns.
- On 2026-12-28, the final Office visual pass could not be completed: the LibreOffice file-open action was interrupted, and Excel did not reach a workbook. No new visual result is claimed. Explicitly unverified: Question Bank D8 pagination around d8q01/d8q02; Revision Guide status table; compiled-course D8 layout; Syllabus Coverage `Source status!B2` wrap/row-height fix; and Change Log rows 44-45 after the zoom/height adjustments. The earlier D8.1-D8.3 skill-map row visual check remains verified.
- The rendered CCDV-F certification detail page currently links version 1.1; the separate all-certifications listing's static HTML still links the older version 1.0 PDF. Office source notes now identify the detail-page link as current and retain the listing discrepancy.
- Modules 1–4 have not been rechecked against the facts below.
- The mock exam switches to domain weighting by itself once every domain has enough tagged questions: D1 12, D2 14, D3 6, D4 7, D5 8, D6 10, D7 6, D8 7.

Domain 3 has 7 provisional local skill tags: D3.1 has 4 items and D3.2 has 3. Domain 4 has 7 provisional local skill tags: D4.1 has 4 items and D4.2 has 3. Domain 5 has 8 questions across D5.1=4, D5.2=2, and D5.3=2. Domain 6 has 10 questions across D6.1=2, D6.2=3, D6.3=2, and D6.4=3. Domain 7 has 7 questions across D7.1=2, D7.2=3, and D7.3=2. Domain 8 has 7 questions across D8.1=3, D8.2=3, and D8.3=1. The detailed JSON and Word question banks contain 90 unique items. The `m5v2q09` entry in the question bank and Domain 7 practice/mock materials is an intentional cross-list, not a duplicate unique item. Domain 4 through Domain 8 material is synchronized across the reader, mock examinations, revision guide, research report, syllabus coverage workbook, change log, and compiled course; answer keys, distractors, mappings, and examples still need independent review.

## Validation environment (Windows)

- `node --test` is available; all 27 tests passed on 2026-12-25.
- The Domain 8 course-reader page has no horizontal overflow at the tested mobile/tablet widths. The local preview on port 8765 should be stopped after the remaining visual QA.
- Office updates were made with a temporary local Python environment; no helper scripts were added to the repository.

## Restart snapshot (2026-12-25)

- The baseline Domain 8 QA was committed and pushed on `main` as `b4fa345` (`Complete CCDV-F Domain 8 QA updates`); this restart snapshot was committed and pushed as `523ac9bc48acde0b6d3d0c2324a61c17dcc5b798`. On 2026-12-28, before this follow-up, branch `main` was clean and local `HEAD` matched `origin/main` at that snapshot.
- The final checks passed: 27 Node tests, 92 local Markdown links, and ZIP CRC/XML parsing for all five DOCX and both XLSX packages. The question bank has 91 heading occurrences and 90 unique IDs; `m5v2q09` is the intentional cross-list.
- The preview server on port 8765 was stopped, the QA-opened LibreOffice Question Bank window was closed, and no Office lock file remained.
- Resume the remaining Domain 8 visual QA only if the Office UI becomes available; keep each unconfirmed item explicitly marked unverified.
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
