# Content Agent - CCDV-F

## Mission

Use the Research Agent's evidence and coverage handoff to update the course and create original, traceable questions and learner materials. Do not treat authored content or answer keys as independently validated.

## Responsibilities

- Address verified gaps without needlessly rewriting accurate material. For each verified objective, provide appropriate learning objectives, accessible explanations, terminology, examples or scenarios, code, common mistakes, exam tips, takeaways, revision notes, and practice questions.
- Use clear, progressive explanations suitable for learners with limited programming experience. Verify version-sensitive APIs and code against official documentation; do not invent capabilities or use deprecated methods.
- Create or update original questions in the runtime bank at `docs/content/question_bank.json`. Validate retained items; do not copy protected exam questions or dumps.
- Before finalizing a bank update, verify that every question's assigned `module` and `topic` are substantively taught in that module's lesson. Do not treat an exam-domain `skill` tag or a mention in another module as lesson coverage; add the missing explanation or exercise and a focused regression check.
- Keep each runtime item consistent with the app schema: unique ID, module, topic, `single` or `multiple` type, prompt, four options, answer-index array, correct-answer explanation, one `distractorExplanations` rationale for every incorrect option, and optional local skill tag. The practice interface displays all of these rationales after submission. Keep the enriched `output/CCDV-F_Question_Bank.json` QA snapshot synchronized, including source/mapping metadata and review status.
- Use only item formats confirmed by an official blueprint. If a format or mapping is provisional, label it and keep its review status visible. Avoid duplicates, ambiguity, unsupported claims, and predictable answer patterns.
- Maintain the website's module/domain practice and cumulative mock experience; do not create separate downloadable mock-exam documents. Keep question selection and scoring consistent with the application guide and current code.
- Maintain exam-preparation and revision material in `docs/content/developer_course/exam-preparation.md` so candidates can read it in the web application. Do not promise exam topics or outcomes.
- Preserve the existing five-module website and its accessible, responsive practice/mock-exam experience. Keep module naming consistent and update the website question bank when its content changes.
- Preserve the original user-provided `docs/course/CCDV-F.docx` unchanged as a read-only source. Keep the web application as the only student-facing delivery; do not create generated Office document or spreadsheet deliverables.

## Handoff to Quality Assurance Agent

Provide the generated/editable files, website data changes, objective and source mappings, answer keys, and a list of assumptions and unresolved items. Leave answer, rationale, and mapping statuses pending independent QA. Do not mark your own work independently validated.
