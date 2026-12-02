# Claude Certified Developer – Foundations (CCDV-F)

Independent study materials and practice for the Claude Certified Developer – Foundations certification. This static site can be opened locally or published through GitHub Pages without a build step.

## Start studying

- [Open the study site](index.html)
- Start with [quick start](docs/content/quick_start.md) and the [study guide](docs/content/ccdv_f_study_guide.md).
- Select one of the eight linked domain guides from the home page.
- Use the included practice check. It is an initial sampler, not a full mock exam.

## Project layout

```text
index.html
app.js
styles.css
docs/
  content/
    ccdv_f_study_guide.md
    quick_start.md
    exam_strategy_and_study_tracker.md
    domain_1_comprehensive_study.md
    ...
    domain_8_comprehensive_study.md
```

## Exam reference and versioning

The accessible Version 1.0 guide lists 53 items, 120 minutes, and eight domains weighted 14.7%, 33.1%, 3.1%, 2.6%, 16.8%, 11.0%, 8.1%, and 10.6%. A Version 1.1 guide is published with an effective date of December 7, 2026 and revises domain weights to 17%, 20%, 8%, 10%, 12%, 15%, 8%, and 10%. As of this project's preparation date (December 2, 2026), Version 1.0 remains effective; study materials distinguish the two versions where relevant. Check the [official exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf) and [Anthropic certification page](https://anthropic-partners.skilljar.com/page/partner-certifications) before booking.

## Run and deploy

Serve the repository root over HTTP for reliable local links:

```shell
python -m http.server 8000
```

Open `http://localhost:8000/`. For GitHub Pages, publish the repository root; no dependencies or build step are needed.

## Practice data and limitations

Practice answers are original and illustrative, not official exam items. Browser progress is stored locally and does not leave the device. Practice results do not predict official scaled scores. This independent project is not affiliated with or endorsed by Anthropic. The initial interactive question set is a small per-domain sampler; it is not the 100-question bank or the full mock exam described by the reusable project prompt.

## Verification

Run `node --check app.js`. In a browser, verify domain links, answer selection/submission, feedback review, navigation, and confirmed progress reset.
