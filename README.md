# Claude Certified Developer – Foundations (CCDV-F)

An independent study and practice project for developers preparing for Anthropic's Claude Certified Developer – Foundations certification. It is a static site designed for GitHub Pages; no build step or external runtime dependency is required.

## Start studying

- [Open the home page](index.html)
- Start with the [quick-start guide](docs/content/quick_start.md), then the [full study guide](docs/content/ccdv_f_study_guide.md).
- Visit any domain card for its study guide and randomized domain practice.
- Launch a full-bank session at [Practice exam](docs/pages/exam.html).
- Use the [exam strategy and study tracker](docs/content/exam_strategy_and_study_tracker.md) to plan review.

## Blueprint and version note

The official Version 1.0 guide lists 53 items in 120 minutes, with multiple-choice and multiple-response items; the guide says the number of responses to select is stated. The Version 1.1 guide also lists a 120-minute time limit. Passing score is not recorded here because it was not verified from the accessible official material. Version 1.0 domain weights are 14.7%, 33.1%, 3.1%, 2.6%, 16.8%, 11.0%, 8.1%, and 10.6%, respectively.

Anthropic has published a Version 1.1 guide stated to take effect on December 7, 2026. Its revised weights are 17%, 20%, 8%, 10%, 12%, 15%, 8%, and 10%. The practice bank follows those announced Version 1.1 weights, assuming a study target on or after the effective date. If taking the exam before December 7, use the Version 1.0 blueprint. Version 1.1's item count, question formats, and passing requirements are not asserted here; consult that full guide for any updates.

The official domain order is used throughout. Practice allocation for 100 questions is exact under Version 1.1: 17 / 20 / 8 / 10 / 12 / 15 / 8 / 10. This is simply 100 times each whole-number weight; no rounding is needed.

## Project layout

```text
index.html
app.js
styles.css
docs/
  assets/js/
    exam_core.js           Pure shuffle, validation, session, and scoring helpers
    exam_app.js            Browser practice-exam interface
    domain_app.js          Safe Markdown rendering for domain guides
  content/
    ccdv_f_study_guide.md
    quick_start.md
    exam_strategy_and_study_tracker.md
    domain_1_comprehensive_study.md
    ... domain_2 through domain_8 ...
    question_bank.json     100 original single- and multiple-response questions
  pages/
    domain.html            Domain guide and practice links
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

Choose a question count in multiples of five, bounded by the current bank size. New full-bank and domain sessions are randomized. A saved session preserves its order and submitted answers when resumed. Answers are submitted one question at a time; submitted responses can be reviewed without changing them. The final card is available only after every selected question is submitted and reports overall and all-domain correct/total counts.

Multiple-response practice is scored correct only when the exact answer set is selected. This is a study aid and does not claim to reproduce official scoring. The exam page is untimed; practice results neither predict an official result nor map to a scaled score.

Saved session order, draft selections, and submitted answers are stored in this browser's local storage under `ccdv-f-exam-session-v1`; they are not sent to a server. Pause and resume work on the same browser/device. Resetting progress requires confirmation. Clearing browser site data also deletes the saved session.

## Sources and accuracy

- [Anthropic partner certification page](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Official Version 1.0 exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf)
- [Official Version 1.1 exam guide, effective December 7, 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)
- [Anthropic developer documentation](https://docs.anthropic.com/en/docs)
- [Model Context Protocol specification](https://modelcontextprotocol.io/specification/2026-07-28)

Sources were checked December 2, 2026. Exam details may change; verify the guide effective on your exam date. Practice questions and explanations are original study material, not copied exam items, and this project is not affiliated with or endorsed by Anthropic.

## Tests

With Node.js installed, run the dependency-free regression tests:

```shell
node --test
```

The tests cover question-bank size and distribution, answer schema, shuffling, count validation, single-/multiple-response scoring, saved-order restoration, session completion, and per-domain scoring.

## GitHub Pages

The site uses plain HTML, CSS, JavaScript, and JSON and requires no compilation. The deployment workflow attempts to enable GitHub Pages and configure its source as GitHub Actions on first run. If that is blocked by repository permissions:

1. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**.
2. Push to `main`, or run **Deploy static site to GitHub Pages** from the **Actions** tab.
3. Wait for the workflow to finish, then open the Pages URL shown in the workflow's `github-pages` deployment environment. For this repository, the expected URL is `https://nareshgrampalli-coder.github.io/Claude-Certified-Developer-Foundations-CCDV-F/`.

The workflow publishes the repository root as-is; it does not run a site generator or require a build step. Subsequent pushes to `main` deploy updates automatically.
