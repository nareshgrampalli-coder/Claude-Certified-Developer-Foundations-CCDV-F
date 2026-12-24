# Claude Developer Course Study Lab

An independent five-module study course for developers building production applications with Claude. The course progresses from model foundations through production prompting and agents, Claude Code and MCP integration, production engineering, and reusable deployment practices. The site is static and designed for GitHub Pages; no build step or external runtime dependency is required.

## Start studying

- [Open the live course home page](https://nareshgrampalli-coder.github.io/Claude-Certified-Developer-Foundations-CCDV-F/)
- [Open the local home page](index.html)
- Start at the [course index](docs/pages/course.html) and work through Modules 1–5 in order.
- Open a [module practice quiz](docs/pages/exam.html?module=1) or take the [cumulative mock exam](docs/pages/exam.html?mode=mock).
- The mock exam includes 50 original questions, with ten questions from each module.
- Anthropic's [Partner Academy CCDV-F prep course](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations) is a separate, free official resource; this repository remains independent.
- Use the [CCDV-F preparation main prompt](developer_course_project_prompt.md) to coordinate the [Research Agent](agents/research-agent.md), [Content Agent](agents/content-agent.md), and [Quality Assurance Agent](agents/quality-assurance-agent.md).

## Course structure

```text
index.html                         Course-focused home page
app.js                             Home-page module navigation
styles.css
developer_course_project_prompt.md CCDV-F certification-preparation main prompt
docs/
  content/
    developer_course/
      index.md                     Five-module course index
      module-01-mso-foundations.md
      module-02-production-prompting-agents-tool-use.md
      module-03-claude-code-mcp-integration.md
      module-04-production-engineering-evals-security.md
      module-05-accelerators-ip-contribution.md
    question_bank.json             Course-aligned practice and mock exam bank
  pages/
    course.html                    Rendered course and module reader
    exam.html                      Module quizzes and cumulative mock exam
  assets/js/
    course_app.js                  Course Markdown reader
    exam_core.js                   Practice-session and scoring helpers
    exam_app.js                    Course assessment interface
tests/
  exam_core.test.js
  question_bank.test.js
```

## Run locally

Serve the repository root over HTTP so the course reader and assessment page can fetch their content:

```shell
python -m http.server 8000
```

Open `http://localhost:8000/`. Opening the HTML files directly with `file://` prevents content and question-bank fetches.

## Practice and mock exam

The question bank contains ten questions for each of the five course modules. Module practice supports focused sessions; course-wide practice can sample across all modules; the cumulative mock exam uses the complete balanced bank. Sessions are untimed. Multiple-response answers are correct only when the exact answer set is selected. Scores are for independent study and do not represent an official exam result.

Saved question order, draft selections, and submitted answers are stored in this browser's local storage under `claude-developer-course-session-v1`; they are not sent to a server. Pause and resume work on the same browser/device. Clearing browser site data also deletes saved progress.

## Sources and scope

This course is independent and is not affiliated with or endorsed by Anthropic. It is not official training or a guarantee of exam coverage. API features, model capabilities, and product behavior change; consult current references when implementing:

- [Claude Platform documentation](https://platform.claude.com/docs/en/home)
- [Messages API migration guide for version 2026-10-21](https://platform.claude.com/docs/en/api/migration-2026-10-21)
- [Claude Code documentation](https://code.claude.com/docs/en/overview)
- [Anthropic Partner Academy certification listing](https://anthropic-partners.skilljar.com/page/partner-certifications) — check its current exam-guide link and edition.
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28)

The course question bank is original study material. Links to the latest reviewed official sources and the current exam-guide verification status are maintained in [research/verified_sources.json](research/verified_sources.json).

## Tests

With Node.js installed, run the dependency-free regression tests:

```shell
node --test
```

The tests cover question-bank size and module distribution, answer schema, shuffling, count validation, single-/multiple-response scoring, saved-order restoration, session completion, per-module and per-topic scoring, and provisional skill-to-lesson and question references.

## GitHub Pages

The site uses plain HTML, CSS, JavaScript, and JSON and requires no compilation. To publish from a branch:

1. In the repository, open **Settings → Pages**.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
3. Wait for GitHub Pages to publish, then open the live course home page linked above.

The `.nojekyll` file disables Jekyll processing so Markdown content remains available to the course reader. Subsequent pushes to `main` deploy updates automatically.

## CCDV-F certification preparation

The CCDV-F preparation folders live at the repository root alongside the course site:

```text
input/                              Source documents (when provided)
research/
  syllabus.json                    Guide facts and provisional 24-skill traceability
  verified_sources.json            Verified references and provenance
output/                             Generated preparation deliverables and review status
config.json                         CCDV-F preparation settings
agents/                             CCDV-F-scoped agent instructions
docs/
  course/CCDV-F.docx                Existing course source document
  content/developer_course/         Published course lessons
```

The existing source document remains at `docs/course/CCDV-F.docx`; it has not been moved or copied. Add future source files to `input/`, cited research to `research/`, and generated or revised study deliverables to `output/`.

No source question-bank DOCX is present in `input/`; the generated question-bank documents are in `output/`. The Partner Academy page's static table links guide version 1.0, while its page-script data also references version 1.1. Both PDFs have been read directly, but the page does not resolve which edition governs the current exam. See [verified sources](research/verified_sources.json) and the [output notes](output/README.md) for the caveat.

| Guide edition | Effective date | Items | Duration |
| --- | --- | --- | --- |
| Version 1.0, linked by the static table | July 2026 | 53 | 120 minutes |
| Version 1.1, referenced in page-script data | December 7, 2026 | 70, including 60 scored and 10 unscored | 120 minutes |

Both guides state a scaled passing score of **720 on a 100–1,000 scale**. Their domain weights differ; confirm the governing edition with Anthropic before relying on an exam pattern or weighting.

### Three-agent workflow and current execution

Run the roles sequentially: Research -> Content -> Quality Assurance. The [Research Agent](agents/research-agent.md) verifies official requirements and hands off sources and gaps; the [Content Agent](agents/content-agent.md) updates lessons and creates questions and learner materials from that handoff; the [Quality Assurance Agent](agents/quality-assurance-agent.md) independently checks accuracy, coverage, answer keys, references, and release criteria. The [main prompt](developer_course_project_prompt.md) coordinates the handoffs. If separate agent execution is unavailable, keep the phases distinct and do not claim separate agents were run.

**Prior three-role execution (2026-12-24):**

- Research identified the two guide links and the $125 USD listed exam price; content changes were deferred until the guide text could be read.
- Quality assurance checked structure, distribution, and 10 Module 1 keys against the lesson; the remaining keys, distractors, and mappings were not independently reviewed. A follow-up UTF-8 check confirmed two flagged explanations matched the source. A standalone Node.js executable was unavailable during that execution.

**Coverage update (2026-12-24):** Direct PDF extraction established the versions, exam details, and 24 detailed version 1.1 skills. The [syllabus](research/syllabus.json) now maps each skill to lesson sections and, where identified, illustrative practice items. The IDs are local traceability labels, not official objective IDs. Modules 1–4 now include focused additions on reasoning, grounding and citations, configuration precedence, MCP development, caching, credentials, and layered defenses. This update was performed in phases, not by separately executed agents; its mappings and question answers still need independent QA.

Validation for this update: all 12 JavaScript regression tests passed using VS Code's embedded Node runtime; the lesson mappings, Office package XML, and course-reader self-check were also checked. These checks do not validate the answer keys or replace independent QA.

### Provisional coverage gaps

All eight domains remain **PARTIALLY COVERED**. The 24 version 1.1 skills are mapped to lesson sections, but those mappings do not establish complete coverage. The version 1.0 objectives have not been mapped, and the governing guide edition is unresolved.

The skill IDs below are **local traceability labels**, not official Anthropic objective IDs.

| Domain | Local skills | Remaining work |
| --- | --- | --- |
| D1 — Agents and Workflows | D1.1–D1.3 | Add an audit-constrained orchestrator/subagent example, a runnable SDK/hook exercise, and isolation/termination failure traces. |
| D2 — Applications and Integration | D2.1–D2.4 | Exercise Messages and Files API contracts and failures; compare application surfaces and sessions; add an environment-specific CI example. |
| D3 — Claude Code | D3.1–D3.2 | Add a version-specific CLI/headless and built-in-command lab, plus a runnable extension-packaging exercise. |
| D4 — Eval, Testing, and Debugging | D4.1–D4.2 | Calibrate a judge against reviewed labels and add traces for under-acting, refusal, and context loss. |
| D5 — Model Selection and Optimization | D5.1–D5.3 | Exercise model and effort settings, compare releases and rollback thresholds, and diagnose layered/rolling cache usage and cost. |
| D6 — Prompt and Context Engineering | D6.1–D6.4 | Compare context-management traces, document prompt regression, test defensive parsing, and add a citation/not-found bank question. |
| D7 — Security and Safety | D7.1–D7.3 | Test synthetic adversarial cases and allowed/denied hooks; add a scenario covering service, admin, and client-exposed credentials. |
| D8 — Tools and MCP | D8.1–D8.3 | Exercise tool response shaping, build and test an MCP server/client lab, and add a capability-selection bank question. |

**Cross-cutting review:** Reconcile the guide editions and map the version 1.0 objectives. Of the 50 bank items, 47 have provisional domain tags and three are supplemental; all keyed answers, distractor rationales, and mappings still require independent review. No direct illustrative bank item was identified for D6.4 or D8.3 in the current mapping pass.

See the [24-skill traceability matrix](research/syllabus.json), [coverage workbook](output/CCDV-F_Syllabus_Coverage.xlsx), and [source notes](research/verified_sources.json). Illustrative question mappings are not exhaustive or answer validation.
