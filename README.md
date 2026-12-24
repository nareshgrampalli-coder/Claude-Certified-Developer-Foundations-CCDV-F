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

The tests cover question-bank size and module distribution, answer schema, shuffling, count validation, single-/multiple-response scoring, saved-order restoration, session completion, and per-module and per-topic scoring.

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
  syllabus.json                    Provisional domain-level syllabus and coverage
  verified_sources.json            Verified references and provenance
output/                             Generated preparation deliverables and review status
config.json                         CCDV-F preparation settings
agents/                             CCDV-F-scoped agent instructions
docs/
  course/CCDV-F.docx                Existing course source document
  content/developer_course/         Published course lessons
```

The existing source document remains at `docs/course/CCDV-F.docx`; it has not been moved or copied. Add future source files to `input/`, cited research to `research/`, and generated or revised study deliverables to `output/`.

No source question-bank DOCX is present in `input/`; the generated question-bank documents are in `output/`. The Partner Academy page's static table links the older exam-guide PDF, while its page-script data also embeds a December 7 updated-file candidate. The page does not identify which file is authoritative. The syllabus therefore remains provisional: domain-level information is recorded, but the current guide edition, detailed objectives, and passing score still need direct reconciliation. See `research/verified_sources.json` and `output/README.md` for the source caveat. Keep this structure focused on CCDV-F rather than adding generic multi-certification orchestration.

### Three-agent workflow and current execution

Run the roles sequentially: Research -> Content -> Quality Assurance. The [Research Agent](agents/research-agent.md) verifies official requirements and hands off sources and gaps; the [Content Agent](agents/content-agent.md) updates lessons and creates questions and learner materials from that handoff; the [Quality Assurance Agent](agents/quality-assurance-agent.md) independently checks accuracy, coverage, answer keys, references, and release criteria. The [main prompt](developer_course_project_prompt.md) coordinates the handoffs. If separate agent execution is unavailable, keep the phases distinct and do not claim separate agents were run.

**Latest execution (2026-12-24):**

- **Research:** The Partner Academy page exposes two different CCDV-F guide URLs; neither is identified as authoritative. The listing shows a $125 USD exam price. Detailed objectives, the passing score, and the current guide edition remain unverified.
- **Content:** No course or question edits were warranted because the research handoff established no new verified learning objectives. Existing candidate-based material remains provisional.
- **Quality assurance:** Structural and distribution checks passed, and 10 Module 1 answer keys were checked against the lesson. The other 40 keys, distractors, and mappings remain review-required. Node.js tests could not run because Node.js is unavailable. A follow-up UTF-8 check confirmed the two flagged explanations match the source in both the generated JSON and Word bank.

### Provisional coverage gaps

Modules 1–4 now address the topics found in the first coverage pass. All eight domains remain **PARTIALLY COVERED** because the current guide edition and complete official objectives have not been reconciled. The remaining work is primarily objective-level traceability and independent item review, not a claim that the listed topics are absent from the course:

- **D1 — Agents and Workflows:** Confirm exact Agent SDK/custom-harness, runtime selection, deterministic hooks, and failure-diagnosis objectives; validate question mappings.
- **D2 — Applications and Integration:** Verify objective coverage and item mappings for Messages API structure, streaming, batch, vision/files, caching, structured output, stop reasons, and integration diagnosis.
- **D3 — Claude Code:** Check current surfaces, configuration, non-interactive/streaming operation, and extension-selection details against current documentation and the reconciled guide.
- **D4 — Eval, Testing, and Debugging:** Trace golden cases, judge calibration, and trace-based failure diagnosis to official objectives; independently review answers and distractors.
- **D5 — Model Selection and Optimization:** Verify model/reasoning and model-specific optimization expectations against current documentation; retain version-specific sampling guidance.
- **D6 — Prompt and Context Engineering:** Confirm detailed objectives for output validation, grounding/provenance, context curation, compaction, and memory; review item-level sources.
- **D7 — Security and Safety:** Confirm guide-level treatment of jailbreak defenses and map identity, credential, environment, monitoring, and approval controls to exact objectives.
- **D8 — Tools and MCP:** Verify official tool/server construction and diagnosis objectives, plus answer and source mappings.

The eight candidate-domain weights total 100%, but remain provisional until the guide discrepancy is resolved. The passing score is unverified. See [the syllabus coverage data](research/syllabus.json) and [verified source notes](research/verified_sources.json) for details; keyed answers, distractor rationales, and item-level mappings still require independent review.
