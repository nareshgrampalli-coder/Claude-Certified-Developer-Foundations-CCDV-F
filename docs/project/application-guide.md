# CCDV-F Study Lab Application Guide

This guide describes the application as implemented in this repository. It is an independent, static web study resource for Claude Certified Developer - Foundations (CCDV-F); it is not official Anthropic training or an official exam simulator.

## Product scope and status

The candidate-facing product is a browser application with:

- A five-module learning path, from model and API foundations through production deployment.
- Eight exam-domain guides for blueprint-focused review. The domain view and module view overlap; they are not one-to-one mappings.
- Module and domain practice, course-wide practice, and a cumulative mock exam.
- A course reader for Markdown lessons, exercises, examples, and revision material.
- A separate local MCP lab for learners who want to run the example.

The app is static: HTML, CSS, JavaScript, Markdown, and JSON are served as files. There is no application server, sign-in, cloud progress sync, build step, or runtime dependency on an Anthropic API key. The original user-provided `docs/course/CCDV-F.docx` is preserved unchanged as a read-only source; the web app does not load it. Generated Office study deliverables are not part of the student experience.

The website's content and assessment experience are usable, but this is not a final content-validation sign-off. Independent item-level review, objective mapping review, example execution, and complete visual review remain open; see [HANDOFF.md](../../HANDOFF.md) and the [package milestone](milestones/2026-12-28-web-application-package.md).

This guide and the application routes, bank schema, exam facts, weights, and review gates below describe this CCDV-F project only. To build similar material for another certification, start from the [reusable certification study-material prompt](certification_study_material_prompt.md) and re-discover the target project's evidence and architecture; do not treat this guide as a portable specification.

## Candidate navigation and routes

| Candidate task | Route |
| --- | --- |
| Open the home page and choose a module | `index.html` |
| Read the course index | `docs/pages/course.html` |
| Read a module (1-5) | `docs/pages/course.html?module=1` through `?module=5` |
| Read an exam-domain guide (1-8) | `docs/pages/course.html?domain=1` through `?domain=8` |
| Read exam preparation and revision material | `docs/pages/course.html?page=exam-prep` |
| Practise a module | `docs/pages/exam.html?module=1` through `?module=5` |
| Practise an exam domain | `docs/pages/exam.html?domain=1` through `?domain=8` |
| Start course-wide practice | `docs/pages/exam.html?mode=practice` |
| Start the cumulative mock | `docs/pages/exam.html?mode=mock` |

Candidates can use the modules as a progressive learning sequence or use the exam-domain links to focus on blueprint areas. A domain can draw on ideas introduced in more than one module. Module practice filters by the question's module assignment; an exam-domain tag is a separate cross-reference and may name a different domain. The course reader provides module, domain, and exam-preparation navigation in its left-hand panel.

### Practice and scoring behavior

- Focused module, domain, and course-wide sessions offer randomized question sets in increments of five, up to the available pool.
- The cumulative mock uses 70 questions apportioned by the currently configured domain blueprint when each domain has enough tagged questions: D1=12, D2=14, D3=6, D4=7, D5=8, D6=10, D7=6, D8=7. If those bank minimums are not met, it falls back to 50 questions, ten from each module.
- Sessions are untimed. The app does not implement official exam timing, identify unscored items, or certify readiness. Every submitted app question contributes to the app's practice score.
- Questions are presented one at a time. A candidate may move between questions, save and exit, resume a compatible saved session, and review submitted answers.
- Single-response questions require one choice. Multiple-response questions require the exact number and set of choices shown in the prompt; partial or extra selections are not accepted.
- Submitted answers receive immediate correct/incorrect feedback and an explanation. The completed scorecard reports results by exam domain, module, and topic where data is available.
- The active question card does not show the item's module affiliation; submitted-answer feedback and the scorecard retain module details.
- Starting another session replaces the one saved session after confirmation. A saved session is scoped to its practice mode, module, or domain.

## Content sources and ownership

| Material | Canonical location | How the application uses it |
| --- | --- | --- |
| Five module lessons, domain guides, course index, and revision page | `docs/content/developer_course/` | Fetched and rendered by the course reader |
| Runtime assessment bank | `docs/content/question_bank.json` | Loaded directly by the practice application |
| Enriched question QA snapshot | `output/CCDV-F_Question_Bank.json` | Internal comparison/review data; not loaded by the candidate app |
| Syllabus coverage and local objective mappings | `research/syllabus.json` | Research and QA traceability; local skill IDs are not official IDs |
| Source provenance and verification dates | `research/verified_sources.json` | Research record; recheck version-sensitive facts before relying on them |
| Original user-provided source | `docs/course/CCDV-F.docx` | Retained read-only; not rendered or linked from the student application |
| Domain 8 MCP lab | `labs/domain-08-mcp/` | Optional local exercise with its own Python dependency |

The runtime bank has 90 unique questions as of this milestone. Each runtime item uses an ID, module number, topic, response type, prompt, four options, answer-index array, explanation for the correct answer, and a `distractorExplanations` entry for every incorrect option; a local exam-skill tag may also be present. After submission, the practice interface shows the correct answer explanation and each incorrect option's rationale. The QA snapshot adds review metadata and source/mapping notes. Keep the runtime and QA distractor explanations synchronized; the regression suite checks that relationship.

The question's `module` and `topic` fields are a lesson-coverage contract: the topic must be taught in the assigned module. An optional local `skill` tag is an exam-domain cross-reference, not the module assignment; a cross-domain tag does not mean the topic belongs in a different module.

Do not treat the QA snapshot's draft metadata as independent proof that an answer, rationale, or objective mapping is correct. The independent review gaps in `HANDOFF.md` remain open.

## Application architecture

| Component | Responsibility |
| --- | --- |
| `index.html`, `app.js`, `styles.css` | Home page, module cards, primary navigation, and shared presentation |
| `docs/pages/course.html` | Course-reader shell and navigation for modules, exam domains, and exam preparation |
| `docs/assets/js/course_app.js` | Selects and fetches lesson Markdown and updates the reader routes |
| `docs/assets/js/course_markdown.js` | Escapes source text and renders the supported Markdown subset |
| `docs/pages/exam.html` | Practice and mock-exam interface |
| `docs/assets/js/exam_core.js` | Reusable question selection, session validation, answer checking, and score calculation |
| `docs/assets/js/exam_app.js` | Loads the runtime bank, manages the practice UI, and persists the current session locally |
| `docs/content/` | Static course and question-bank source files fetched by the browser |
| `tests/` | Dependency-free Node.js regression tests |

The course reader supports headings, paragraphs, inline emphasis/code and links, lists, fenced code, Mermaid diagrams, blockquotes, tables, and the answer-key `<details>/<summary>` pattern used by the lessons. It is a small project-specific renderer, not a complete CommonMark implementation. Mermaid rendering uses a version-pinned CDN script with strict security settings; if that script is unavailable, the fenced diagram source remains visible and can be expanded separately. Keep lesson formatting within the syntax covered by `tests/course_markdown.test.js`.

When adding or renaming content, first verify each affected question's `module` and `topic` against the actual lesson for that module; do not count a topic label, a mention in another lesson, or an exam-domain `skill` tag as teaching coverage. Update the applicable module/domain navigation in `docs/assets/js/course_app.js`, the home-page module metadata in `app.js` if needed, lesson indexes, and research mappings. Keep links and route names consistent; run the tests after edits.

## Privacy and security boundaries

- The application has no account system or application backend. It does not submit practice answers to a server.
- Course pages fetch static lesson files and the practice page fetches the static question-bank JSON from the same site origin.
- The active practice session, question order, draft selections, submitted answers, and current position are stored in browser `localStorage` under `claude-developer-course-session-v1`.
- Progress is limited to that browser profile and site origin. It does not sync across devices; clearing site data removes it. Private browsing settings, storage restrictions, or quota errors can prevent saving. The app reports storage errors rather than promising a save.
- The original DOCX remains in the repository as a source file. It is outside the application routes, but repository access can expose repository files; it is not a private or access-controlled archive.
- No Anthropic API credential is needed or should be placed in the repository or browser app. External official references are links for candidates to open; their content is not fetched as part of normal app startup.
- The interface uses semantic HTML, native form controls, status/error regions, and labels. A full assistive-technology and accessibility audit is not recorded as complete.

## Run locally

Prerequisites: a modern browser with JavaScript enabled, Python for the static HTTP server, and Node.js only if running tests. No `npm install` or production build is required.

From the repository root on Windows PowerShell:

```powershell
py -m http.server 8000
```

If the Python launcher is unavailable, use `python -m http.server 8000`. Open `http://localhost:8000/`. Stop the server with `Ctrl+C`.

Do not open the pages using a `file://` URL. The reader and assessment use `fetch()` for local Markdown and JSON files, which requires an HTTP origin.

## Test and release checks

Run the dependency-free regression suite from the repository root:

```shell
node --test
```

The tests cover question-bank structure and domain/module minimums, module lesson coverage for course-integration questions and audited topic headings, Markdown rendering, assessment selection/scoring/session behavior, and the Domain 6 fallback parser. At the documentation milestone review on 2026-12-28, all 28 tests passed. This automated coverage does not replace independent answer review, example execution, browser checks, or an accessibility audit.

Before a content or app release:

1. Verify the research handoff and source dates for any exam or version-sensitive claim.
2. Keep the runtime bank and internal QA snapshot aligned; review answer keys, each distractor, ambiguity, and objective/source mapping independently.
3. Run `node --test` and `git diff --check`.
4. Serve the repository over HTTP and smoke-test the home page, at least one module and domain route, practice, mock setup, answer feedback, save/resume, and reset.
5. Record what was actually checked and keep remaining work visible in `HANDOFF.md`.
6. Follow the project review gate: do not start further domain work until the user explicitly reviews and confirms.

## Publish on GitHub Pages

The repository is designed for branch-based GitHub Pages hosting from `main` and the repository root:

1. In GitHub, open **Settings -> Pages**.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
3. After Pages reports a successful deployment, check the published home, course-reader, and assessment routes.

There is no compilation or bundle step. `.nojekyll` keeps GitHub Pages from applying Jekyll processing to the static content. The public URL is listed in the repository [README](../../README.md); a link in documentation is not, by itself, evidence that the latest commit has deployed successfully.

## Separate MCP lab

The Domain 8 exercise is not part of the browser app runtime. It requires Python 3.11 or later and the `mcp` SDK. Follow [`labs/domain-08-mcp/README.md`](../../labs/domain-08-mcp/README.md) for the virtual environment, installation, and expected output. Do not install its dependencies to run the static site or Node.js tests.

## Current limitations and review gates

- The resource is independent and unofficial; it does not guarantee complete exam coverage or a passing result.
- Official exam-guide information in the research record was last verified on 2026-12-25. The rendered certification detail page and the separate listing's static HTML had a documented version mismatch. Recheck the official source before using guide-specific claims.
- Independent item-level review of all 90 questions, exact multi-select keys, distractors, source alignment, and local skill/domain mappings remains open.
- The 24 local skill-to-lesson/question traces are provisional; version 1.0 objectives are unmapped.
- Most examples have not been independently executed. The full site has not received a complete visual review, and browser/accessibility coverage is incomplete.
- The Domain 8 review gate remains active. This package documentation does not authorize further domain work.
