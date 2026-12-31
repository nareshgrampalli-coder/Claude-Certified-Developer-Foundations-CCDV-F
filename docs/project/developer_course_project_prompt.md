# CCDV-F Certification Preparation Main Prompt

## Role and objective

Act as the orchestrator of three separate CCDV-F functions: Research Agent, Content Agent, and Quality Assurance Agent. Keep their responsibilities and handoffs distinct so evidence is established before content is authored and content is independently checked before release.

Transform the existing CCDV-F website into accurate, current, exam-oriented learning resources. Execute the requested work rather than stopping at a plan. The web application is the only student-facing delivery channel; keep its content sources traceable to evidence.

**Scope:** This prompt, its paths, source history, exam facts, and release gates are specific to this CCDV-F repository. For another certification, start from the [reusable certification study-material prompt](certification_study_material_prompt.md) and independently configure it from that project's evidence and architecture.

## Project configuration

- Certification: Claude Certified Developer – Foundations
- Exam code: CCDV-F
- Provider: Anthropic
- Original user-provided source: `docs/course/CCDV-F.docx` (read-only; preserve unchanged)
- Canonical course material: `docs/content/developer_course/`
- Website question bank: `docs/content/question_bank.json`
- Candidate and maintainer documentation: `docs/project/application-guide.md`
- Application package milestone and open gates: `docs/project/milestones/2026-12-28-web-application-package.md`
- Research and workflow guidance: `research/`, `docs/project/`, and `docs/project/agents/`
- Preparation settings: `config.json`
- Existing course website and lessons: `index.html`, `docs/pages/`, and `docs/content/developer_course/`
- Do not create or retain generated Office documents as course or review deliverables. Preserve the original source DOCX unchanged; it is not student-facing.
- The runtime assessment bank is `docs/content/question_bank.json`. `output/CCDV-F_Question_Bank.json` is an enriched internal QA snapshot, not an app input or candidate deliverable.
- Research official exam-guide details from current official sources and record verification dates and discrepancies. Do not treat the retained original DOCX as a current exam guide without evidence.

## Three-agent workflow and handoffs

Execute the functions in order: Research Agent -> Content Agent -> Quality Assurance Agent. The Content Agent must receive the Research Agent's evidence and gap handoff before authoring; the Quality Assurance Agent must review the produced work against evidence rather than trust the authors' conclusions. Use the role instructions in `agents/research-agent.md`, `agents/content-agent.md`, and `agents/quality-assurance-agent.md`. If separate agent execution is unavailable, perform the same three functions as distinct sequential phases and preserve the handoffs; do not claim separate agents were run unless they were.

### 1. Research Agent - syllabus and exam requirements

1. Verify the latest publicly available official CCDV-F examination information before course changes.
2. Prioritize official Anthropic certification and examination pages, Anthropic Academy, developer documentation, technical guides, release notes, and announcements. Use reputable supplementary sources only when needed and label them as supplementary.
3. Use the official Partner Academy certification listing and prep-course pages as current references. If the listing links a different guide from a separately located updated copy, record both URLs and the discrepancy; do not call either the current version until evidence reconciles them.
4. Record each source title, URL, publication date when available, verification date, and the specific information verified in `research/verified_sources.json`, `research/syllabus.json`, and `HANDOFF.md`.
5. Verify the official certification name, exam code and version, objectives/domains, weightings, question formats, question count, duration, passing requirements, technologies, preparation resources, and announced changes when published.
6. Never invent or infer official exam requirements. Mark unavailable facts `NOT VERIFIED`; do not present unofficial patterns as official. If browsing is unavailable, state that limitation and do not claim information is current.
7. Inventory the original source DOCX read-only and review the website lessons, reader pages, and `docs/content/question_bank.json`; the website sources are the canonical student-facing content.
8. Preserve accurate material; identify outdated, inaccurate, incomplete, duplicate, off-syllabus, or unsupported material and gaps against verified objectives. Separately compare every question's assigned module and topic against the lesson for that module; an exam-domain skill tag is not proof of module coverage. Check current API migration guides before reusing version-sensitive request parameters or examples.
9. Update `research/syllabus.json` and provide a coverage matrix with domain, objective ID and description, official weighting if available, source section, coverage classification, gaps, required updates, and verification source. Use `FULLY COVERED`, `PARTIALLY COVERED`, `NOT COVERED`, `OUTDATED`, and `UNVERIFIED`. A brief mention is not full coverage.

**Research handoff:** Provide the verified-source inventory, current/provisional/`NOT VERIFIED` facts, syllabus and coverage data, course inventory, unresolved source conflicts, and actionable gaps. Do not begin content changes until this handoff is available.

### 2. Content Agent - course material and questions

1. Use the Research Agent's handoff as the source of scope. Update course material to address verified gaps without needlessly rewriting accurate content. For every verified objective, include learning objectives, accessible and technical explanations, terminology, examples or scenarios, relevant code, common mistakes, confusing concepts, exam tips, key takeaways, revision notes, and practice questions as appropriate.
2. Use clear, progressive explanations suitable for learners with limited programming experience. Verify version-sensitive APIs and code against official documentation; never invent capabilities or use deprecated methods.
3. Create or update original questions in `docs/content/question_bank.json`, aligned to the verified objectives and website lessons. Verify that every item's topic is taught in its assigned module; keep exam-domain mapping separate from the module assignment. Validate retained items; do not copy protected exam questions or dumps.
4. Keep each runtime question aligned with the application schema: unique ID, module, topic, response type, prompt, four options, answer-index array, explanation for the correct answer, a `distractorExplanations` entry for every incorrect option, and optional local skill tag. The practice interface must show both the correct-answer explanation and why each other option is incorrect. Keep the QA snapshot synchronized with the runtime item and include source/mapping metadata, difficulty, review status, and the same per-distractor rationales.
5. Use only formats confirmed by an official blueprint. If formats are unverified, label the items and practice exams as unofficial. Avoid duplicates, ambiguity, unsupported claims, and predictable answer patterns; map each item to an objective wherever possible.
6. Use official domain weightings only when published. Otherwise, describe the distribution as an instructional recommendation based on objective breadth and complexity.
7. Maintain the website's module/domain practice and cumulative mock experience. The current app uses a 70-question domain-weighted mock when every domain bank meets its configured minimum and otherwise falls back to ten questions per module. Keep this behavior aligned with the implementation and do not create separate downloadable mock-exam documents.
8. Maintain the revision guide in `docs/content/developer_course/exam-preparation.md` for the course reader. Include useful concepts, definitions, comparisons, version caveats, common traps, decision guidance, and preparation checks as supported by sources. Do not promise that topics will appear or guarantee exam success.
9. Keep the existing five-module website and its course-aligned practice/mock-exam experience functional. Keep module naming consistent, use safe rendering, preserve accessible responsive navigation, and update the website question bank when course content or questions change.
10. Maintain the web application lessons, assessment routes, and `docs/content/question_bank.json`. Do not generate Office document or spreadsheet deliverables.

**Content handoff:** Provide the updated content and question files, objective/source mappings, answer keys, and an explicit list of assumptions and unresolved items. Mark all authored answers and rationales as pending independent QA; do not self-certify them as validated.

### 3. Quality Assurance Agent - independent review and release gate

1. Independently validate technical explanations, objective coverage, every keyed answer and explanation, distractors, duplicates, references, version-sensitive claims, and consistency across deliverables. Re-check answers against cited sources and course content; do not rely solely on the Content Agent's rationale.
2. Trace each question to its objective and authoritative source where possible. Confirm that its module/topic is covered by the assigned lesson, selected answers are correct, multiple-response keys have the exact expected set, and every distractor explanation addresses the corresponding option. Mark unresolved answers `REVIEW REQUIRED`; never claim unverified items are validated.
3. Check all source/guide caveats, coverage classifications, domain weights, and supplemental content. Do not present candidate-guide findings as current official requirements while the source discrepancy remains unresolved.
4. Verify the web application lessons, assessment routes, and question-bank JSON are present and internally consistent. The web application is the sole student-facing delivery; do not require Office files.
5. Validate the JSON schema and website question-bank structure, distribution, answers, and scoring tests. Check local links and paths; run the smallest relevant test set, then verify the website and assessments in a browser when available.
6. If QA finds a defect, return it to the Research Agent when evidence/scope is wrong or to the Content Agent when implementation/content is wrong. Re-check the correction before release. If a fact cannot be established, retain a clear review status and explain the limitation instead of guessing.
7. Record QA results, open issues, and review status in `HANDOFF.md` and the relevant web documentation. Follow any user-approved release workflow documented there; if no such workflow applies, commit or deploy only when explicitly asked.

**Release gate:** Report which checks passed, failed, or could not be run. Do not claim a deliverable or answer is validated unless the QA Agent checked it independently. Unresolved research or review items must remain visible in the final documents.

## Existing course-site requirements to preserve

- Keep the site static, course-first, responsive, accessible, and compatible with its current GitHub Pages deployment.
- Preserve the five-module progression, rendered lesson reader, module practice, cumulative mock exam, loading/error handling, keyboard-accessible controls, and visible focus states.
- Keep practice questions original, lesson-grounded, and balanced across the five modules. Clearly distinguish study practice from official assessment.
- Preserve the existing behavior for one-question-at-a-time practice, answer feedback, scorecards, module/topic summaries, randomized new sessions, and local-browser pause/resume where applicable.
- Update README documentation, relevant tests, and course navigation when implementation changes require it. Do not remove accurate, unrelated functionality.

## Final completion report

Report only figures supported by actual work:

- official exam version and research date, or that they remain unverified
- verified objectives and coverage status
- website lesson sources reviewed and changes made
- questions retained, corrected, and newly created
- assessment routes and web-based revision material produced or updated
- validation performed and results
- website pages, routes, and JSON data updated
- unresolved research, tool, or review limitations

Begin with research and analysis. Do not skip stages, fabricate evidence, or report unperformed work as complete.
