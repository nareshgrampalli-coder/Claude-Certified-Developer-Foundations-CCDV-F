# Claude Developer Course Study Lab

An independent five-module study course for developers building production applications with Claude. The course progresses from model foundations through production prompting and agents, Claude Code and MCP integration, production engineering, and reusable deployment practices. The site is static and designed for GitHub Pages with no build step. Course diagrams render with a version-pinned Mermaid CDN script; their source remains available in the lesson if the CDN cannot load.

## Start studying

- [Open the live course home page](https://nareshgrampalli-coder.github.io/Claude-Certified-Developer-Foundations-CCDV-F/)
- [Open the local home page](index.html)
- Start at the [course index](docs/pages/course.html) and work through Modules 1–5 in order.
- Open a [module practice quiz](docs/pages/exam.html?module=1) or take the [cumulative mock exam](docs/pages/exam.html?mode=mock).
- When each domain bank meets its blueprint minimum, the site mock draws 70 questions in proportion to the eight exam-domain weights. It is untimed independent-study practice, not an official assessment.
- Read the [exam guide and revision page](docs/pages/course.html?page=exam-prep), the [Domain 1 guide](docs/pages/course.html?domain=1), the [Domain 2 guide](docs/pages/course.html?domain=2), the [Domain 3 guide](docs/pages/course.html?domain=3), the [Domain 4 guide](docs/pages/course.html?domain=4), the [Domain 5 guide](docs/pages/course.html?domain=5), the [Domain 6 guide](docs/pages/course.html?domain=6), the [Domain 7 guide](docs/pages/course.html?domain=7), and the [Domain 8 guide](docs/pages/course.html?domain=8); then practise a released domain.
- Anthropic's [Partner Academy CCDV-F prep course](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations) is a separate, free official resource; this repository remains independent.
- Use the [CCDV-F preparation main prompt](docs/project/developer_course_project_prompt.md) to coordinate the [Research Agent](docs/project/agents/research-agent.md), [Content Agent](docs/project/agents/content-agent.md), and [Quality Assurance Agent](docs/project/agents/quality-assurance-agent.md). For another certification, start from the [reusable certification study-material prompt](docs/project/certification_study_material_prompt.md) and configure it for the target project instead of carrying over CCDV-F-specific facts or architecture.
- See the [application guide](docs/project/application-guide.md) for user workflows, architecture, privacy, local setup, tests, and deployment.
- See the [Web-Only Application Package milestone](docs/project/milestones/2026-12-28-web-application-package.md) for the documented scope, validation evidence, and remaining review gates.

## Course structure

```text
index.html                         Course-focused home page
app.js                             Home-page module navigation
styles.css
docs/
  project/
    developer_course_project_prompt.md CCDV-F certification-preparation main prompt
    certification_study_material_prompt.md Reusable prompt for other certifications
    application-guide.md               Candidate and maintainer application guide
    milestones/
      2026-12-28-web-application-package.md Web-only application documentation milestone
    agents/
      README.md
      research-agent.md
      content-agent.md
      quality-assurance-agent.md
  content/
    developer_course/
      index.md                     Five-module course index
      exam-preparation.md          Exam preparation and revision page
      domain-01-agents-workflows.md
      domain-02-applications-integration.md
      domain-03-claude-code.md
      domain-04-eval-testing-debugging.md
      domain-05-model-selection-optimization.md
      domain-06-prompt-context-engineering.md
      domain-07-security-safety.md
      domain-08-tools-mcp.md
      domain-06-fallback.js           Runnable structured-response fallback example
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
    course_markdown.js             Supported Markdown renderer
    exam_core.js                   Practice-session and scoring helpers
    exam_app.js                    Course assessment interface
    title_layout.js                Responsive title layout helper
tests/
  exam_core.test.js
  question_bank.test.js
  course_markdown.test.js
  domain_06_fallback.test.js
labs/
  domain-08-mcp/                      Runnable local MCP server/client exercise
```

## Run locally

Serve the repository root over HTTP so the course reader and assessment page can fetch their content:

```shell
python -m http.server 8000
```

Open `http://localhost:8000/`. Opening the HTML files directly with `file://` prevents content and question-bank fetches.

## Practice and mock exam

The question bank has at least ten questions for each of the five modules, plus exam-domain tags on released domains (90 questions in total). Domains 1–8 have 18, 15, 7, 7, 8, 10, 7, and 7 tagged questions. Module and domain practice support focused sessions; course-wide practice samples all modules; the cumulative mock now follows the 70-question exam-domain blueprint because every domain meets its minimum. Sessions are untimed. Multiple-response answers are correct only when the exact answer set is selected. Scores are for independent study and do not represent an official exam result.

Each question's `module` and `topic` map it to teaching in that module. Its optional exam-domain `skill` is a separate cross-reference and may point to a different domain.

The Domain 8 MCP lab is separate from the static site and requires Python 3.11+ plus the `mcp` SDK. See [the lab instructions](labs/domain-08-mcp/README.md).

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

The tests cover question-bank structure and distribution, answer validation, shuffling, session persistence and scoring, Markdown rendering, the Domain 6 fallback parser, provisional skill-to-lesson references, and module lesson coverage for the course-integration questions and audited topic headings. See the [application guide](docs/project/application-guide.md) for the current test scope and release checks.

## GitHub Pages

The site uses plain HTML, CSS, JavaScript, and JSON and requires no compilation. To publish from a branch:

1. In the repository, open **Settings → Pages**.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
3. Wait for GitHub Pages to publish, then open the live course home page linked above.

The `.nojekyll` file disables Jekyll processing so Markdown content remains available to the course reader. Subsequent pushes to `main` deploy updates automatically.

## CCDV-F certification preparation

The CCDV-F content folders remain at the repository root; workflow guidance is grouped under `docs/project/`:

```text
input/                              Optional non-Office reference inputs
research/
  syllabus.json                    Guide facts and provisional 24-skill traceability
  verified_sources.json            Verified references and provenance
output/                             Internal machine-readable QA data
config.json                         CCDV-F preparation settings
docs/
  project/                          Application guide, milestone, and preparation workflow
  course/CCDV-F.docx                Original user-provided source; retained read-only
  pages/                            Student-facing web application pages
  content/developer_course/         Published course lessons
  content/question_bank.json        Web application assessment source
```

The website lessons and `docs/content/question_bank.json` are the canonical student-facing course sources. The original user-provided `docs/course/CCDV-F.docx` is retained unchanged as a read-only source, not a student deliverable. Generated Office documents and spreadsheets have been removed. The JSON file under `output/` is an internal QA snapshot, not a separate student reading deliverable.

Research records and the internal question-bank QA snapshot are maintained separately from the student-facing web application.

On 2026-12-25, the rendered CCDV-F certification detail page linked exam guide [version 1.1](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf), effective December 7, 2026. The separate all-certifications listing's static HTML still links the older version 1.0 PDF. The previous version 1.1 candidate is superseded as the current link; see [the input/source note](input/README.md) and [verified-source record](research/verified_sources.json) for the comparison.

| Item | Version 1.1 |
| --- | --- |
| Questions | 70, including 60 scored and 10 unscored |
| Duration | 120 minutes |
| Passing score | 720 on a 100–1,000 scale |

Course lessons, practice, and mock exams are delivered through the web application. Generated Office study deliverables are not included; the original DOCX source is retained read-only as described above.

### Three-agent workflow and completed work

The [CCDV-F main prompt](docs/project/developer_course_project_prompt.md) defines the sequence [Research](docs/project/agents/research-agent.md) -> [Content](docs/project/agents/content-agent.md) -> [Quality Assurance](docs/project/agents/quality-assurance-agent.md). The [reusable study-material prompt](docs/project/certification_study_material_prompt.md) is a starting point for other certifications, not a source of portable exam facts, paths, or release rules. The work below is reported by role; it does not imply that three separate agent instances were run.

| Role | Work completed | Remaining status |
| --- | --- | --- |
| Research Agent | Reviewed the original [user-provided course source](docs/course/CCDV-F.docx), website lesson sources, and official certification/technical references; recorded exam-syllabus mapping, source provenance, and coverage gaps in the [syllabus matrix](research/syllabus.json) and [verified-source record](research/verified_sources.json). | The rendered certification detail page's v1.1 link is confirmed; the separate static listing still links v1.0 and should be rechecked if the page changes. |
| Content Agent | Updated the five-module course and published [Domain 1–8 guides](docs/content/developer_course/); maintained the [90-question bank](docs/content/question_bank.json), [practice/mock-exam routes](docs/pages/exam.html?mode=mock), research records, and [Domain 8 MCP lab](labs/domain-08-mcp/README.md). | Local skill tags and mappings remain provisional. The D2 Messages API wording and `d1q05` audit-trail ambiguity identified by review have been corrected; examples have not all been independently executed. |
| Quality Assurance Agent | Automated and smoke checks include the [Node.js regression suite](tests/), the [Domain 8 MCP lab](labs/domain-08-mcp/README.md), browser checks for Domain 2–8 reader/practice routes, and local Markdown links. A read-only review covered all eight guides and the 90-question JSON bank. | Review identified the D2 statefulness caveat and `d1q05` audit-trail ambiguity; both fixes are applied. No other high-confidence answer, rationale, or mapping defects were reported, but this is not full item-level sign-off and examples remain unexecuted. |

These are role-workstream results, not a claim that every answer, distractor, mapping, or example has been fully validated. See [HANDOFF.md](HANDOFF.md) for the Domain 8 review gate and remaining work.

The `m5v2q09` entry appears in the question bank and Domain 7 practice/mock materials by design; it remains one unique question-bank ID, not an extra question.

### Exam domain progress

All eight exam-domain guides have been published and received a read-only content review. The identified D2 and `d1q05` wording issues have been corrected; complete validation of answer keys, distractors, mappings, and examples remains open. See [HANDOFF.md](HANDOFF.md) for the current review gate.

| Domain | Status |
| --- | --- |
| D1 Agents and Workflows | [Guide](docs/content/developer_course/domain-01-agents-workflows.md) released with 18 practice questions; full item-level sign-off pending |
| D2 Applications and Integration | [Guide](docs/content/developer_course/domain-02-applications-integration.md) released with 15 practice questions; full item-level sign-off pending |
| D3 Claude Code | [Guide](docs/content/developer_course/domain-03-claude-code.md) released with 7 practice questions; full item-level sign-off pending |
| D4 Eval, Testing, and Debugging | [Guide](docs/content/developer_course/domain-04-eval-testing-debugging.md) released with 7 practice questions; full item-level sign-off pending |
| D5 Model Selection and Optimization | [Guide](docs/content/developer_course/domain-05-model-selection-optimization.md) released with 8 practice questions; full item-level sign-off pending |
| D6 Prompt and Context Engineering | [Guide](docs/content/developer_course/domain-06-prompt-context-engineering.md) released with 10 practice questions; full item-level sign-off pending |
| D7 Security and Safety | [Guide](docs/content/developer_course/domain-07-security-safety.md) released with 7 practice questions; full item-level sign-off pending |
| D8 Tools and MCP | [Guide](docs/content/developer_course/domain-08-tools-mcp.md) released with 7 practice questions and a local MCP lab; full item-level sign-off pending |

See the [24-skill traceability matrix](research/syllabus.json) and [source notes](research/verified_sources.json). Skill IDs such as D1.1 are local labels, not official Anthropic IDs.
