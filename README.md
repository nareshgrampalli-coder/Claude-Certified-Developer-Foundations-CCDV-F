# Claude Certified Developer – Foundations (CCDV-F)

An independent study and practice project for developers preparing for Anthropic's Claude Certified Developer – Foundations certification. It is a static site designed for GitHub Pages; no build step or external runtime dependency is required.

## Start studying

- Explore the five-module [Claude Developer course](docs/content/developer_course/index.md), from model foundations through production deployment and reuse.
- [Open the live home page](https://nareshgrampalli-coder.github.io/Claude-Certified-Developer-Foundations-CCDV-F/)
- [Open the local home page](index.html)
- Start with the [five-module Claude Developer course](docs/content/developer_course/index.md).
- Visit any domain card for randomized domain practice.
- Launch a full-bank session at [Practice exam](docs/pages/exam.html).
- Use the [exam strategy and study tracker](docs/pages/domain.html?guide=exam_strategy_and_study_tracker) to plan review.

## Blueprint and version note

This project focuses exclusively on Version 1.1; superseded blueprint material is intentionally omitted. The guide is stated to take effect on December 7, 2026 and lists a 120-minute time limit. The question bank follows its domain weights: 17%, 20%, 8%, 10%, 12%, 15%, 8%, and 10%. Item count, question formats, and passing requirements are not asserted here when they are not verified; consult the official guide for applicable exam details.

The official domain order is used throughout. Practice allocation for 100 questions is exact: 17 / 20 / 8 / 10 / 12 / 15 / 8 / 10. This is 100 times each whole-number weight; no rounding is needed.

## Project layout

```text
certification_project_prompt.md   Reusable prompt for certification study projects
index.html
app.js
styles.css
docs/
  content/
    developer_course/
      index.md                 Five-module course index
      module-01-*.md           MSO Foundations
      module-02-*.md           Production prompting, agents, and tool-use
      module-03-*.md           Claude Code, MCP, and integration
      module-04-*.md           Production engineering, evals, and security
      module-05-*.md           Accelerators and IP contribution
  assets/js/
    exam_core.js           Pure shuffle, validation, session, and scoring helpers
    exam_app.js            Browser practice-exam interface
    domain_app.js          Safe Markdown rendering for domain and study guides
  content/
    exam_strategy_and_study_tracker.md
    developer_course/
      index.md              Five-module Developer course index
      module-01-*.md        MSO Foundations
      ... module-02 through module-05 ...
    question_bank.json     100 original single- and multiple-response questions
  pages/
    domain.html            Rendered study guides and domain practice links
    exam.html              Full-bank and domain-practice page
tests/
  exam_core.test.js
  question_bank.test.js
```

No separate foundational framework is prescribed in the CCDV-F exam guide. Framework practice is therefore not invented or mixed into the main question bank.

## Run locally

Serve the repository root over HTTP so the practice page can fetch its JSON bank:

```shell
python -m http.server 8000
```

Open `http://localhost:8000/`. Opening the HTML file directly with `file://` will prevent the practice page from loading the question bank.

## Practice behavior and storage

Choose a question count in multiples of five, bounded by the available questions. Full-bank sessions use all eight domains; domain sessions contain only the selected domain's questions. New sessions are randomized, and saved sessions preserve their order and submitted answers when resumed. Answers are submitted one question at a time; correct selections and their explanation are highlighted in green. After the final answer, its feedback remains visible until you open the scorecard. Submitted responses can also be reviewed afterward without changing them. The scorecard reports overall results, correct/total counts and percentages by topic, and per-domain results for full-bank sessions or only the selected domain's results for domain practice.

Multiple-response practice is scored correct only when the exact answer set is selected. This is a study aid and does not claim to reproduce official scoring. The exam page is untimed; practice results neither predict an official result nor map to a scaled score.

Saved session order, draft selections, and submitted answers are stored in this browser's local storage under `ccdv-f-exam-session-v1`; they are not sent to a server. Pause and resume work on the same browser/device. Resetting progress requires confirmation. Clearing browser site data also deletes the saved session. Question navigation and answer submission are grouped separately, with controls stacking on narrow screens.

## Sources and accuracy

- [Anthropic partner certification page](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Official Version 1.1 exam guide, stated effective December 7, 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)
- [Anthropic developer documentation](https://docs.anthropic.com/en/docs)
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28)

Sources were checked December 2, 2026. Exam details may change; verify the guide effective on your exam date. Practice questions and explanations are original study material, not copied exam items, and this project is not affiliated with or endorsed by Anthropic.

## Tests

With Node.js installed, run the dependency-free regression tests:

```shell
node --test
```

The tests cover question-bank size and distribution, answer schema, shuffling, count validation, single-/multiple-response scoring, saved-order restoration, session completion, and per-domain and per-topic scoring. The Developer course and remaining study resources are independent learning material, not official exam content or a guarantee of coverage.

## GitHub Pages

The site uses plain HTML, CSS, JavaScript, and JSON and requires no compilation. To publish from a branch:

1. In the repository, open **Settings → Pages**.
2. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
3. Wait for GitHub Pages to publish, then open `https://nareshgrampalli-coder.github.io/Claude-Certified-Developer-Foundations-CCDV-F/`.

The `.nojekyll` file disables Jekyll processing so the domain-guide Markdown remains available as raw text to the site's reader. Subsequent pushes to `main` deploy updates automatically.
