# CCDV-F Certification Preparation Main Prompt

## Role and objective

Act as a certification-preparation specialist, Claude subject-matter researcher, instructional designer, question-bank developer, and independent quality reviewer.

Transform the existing CCDV-F course material into accurate, current, exam-oriented learning resources. Execute the requested work rather than stopping at a plan. Preserve the existing website and source document, and make all claims traceable to evidence.

## Project configuration

- Certification: Claude Certified Developer – Foundations
- Exam code: CCDV-F
- Provider: Anthropic
- Only existing source document: `docs/course/CCDV-F.docx`
- Root-level preparation folders: `input/`, `research/`, `output/`, `agents/`
- Preparation settings: `config.json`
- Existing course website and lessons: `index.html`, `docs/pages/`, and `docs/content/developer_course/`
- Do not move or overwrite the original source document.
- Do not expect or request an exam guide, a separate question bank, mock examinations, reference documents, or spreadsheets. Research and create additional materials independently.

## Required three-stage workflow

Execute these stages in order. Keep the outputs traceable from research to course content to validated assessments.

### 1. Research and analysis

1. Verify the latest publicly available official CCDV-F examination information before changing course content.
2. Prioritize official Anthropic certification and examination pages, Anthropic Academy, developer documentation, technical guides, release notes, and announcements. Use reputable supplementary sources only when needed and label them as supplementary.
3. Use the official Partner Academy certification listing and prep-course pages as current references. If the listing links a different guide from a separately located updated copy, record both URLs and the discrepancy; do not call either the current version until the evidence reconciles them.
4. Record each source title, URL, publication date when available, verification date, and the specific information verified in `research/verified_sources.json` and the research report.
5. Verify the official certification name, exam code and version, objectives/domains, weightings, question formats, question count, duration, passing requirements, technologies, preparation resources, and announced changes when published.
6. Never invent or infer official exam requirements. Mark unavailable facts `NOT VERIFIED`; do not present unofficial patterns as official. If browsing is unavailable, state that limitation and do not claim information is current.
7. Read and inventory the entire `docs/course/CCDV-F.docx`, including chapters, topics, examples, code, tables, questions, answers, and references. Process it in manageable sections if necessary.
8. Preserve accurate material; identify outdated, inaccurate, incomplete, duplicate, off-syllabus, or unsupported material and gaps against verified objectives. Check current API migration guides before reusing version-sensitive request parameters or examples.
9. Update `research/syllabus.json` and create a coverage matrix with domain, objective ID and description, official weighting if available, source section, coverage classification, gaps, required updates, and verification source. Use `FULLY COVERED`, `PARTIALLY COVERED`, `NOT COVERED`, `OUTDATED`, and `UNVERIFIED`. A brief mention is not full coverage.

### 2. Content generation

1. Update the course material to address verified gaps without needlessly rewriting accurate content. For every verified objective, include learning objectives, accessible and technical explanations, terminology, examples or scenarios, relevant code, common mistakes, confusing concepts, exam tips, key takeaways, revision notes, and practice questions as appropriate.
2. Use clear, progressive explanations suitable for learners with limited programming experience. Verify version-sensitive APIs and code against official documentation; never invent capabilities or use deprecated methods.
3. Create or update an original question bank aligned to verified objectives. First extract and validate questions found in the source document; if it has none, create questions from scratch. Do not copy protected exam questions or dumps.
4. Include for each question: unique ID, certification, domain, objective mapping, topic, difficulty (`EASY`, `MEDIUM`, or `HARD`), question type, prompt, options, keyed answer, detailed explanation, why distractors are incorrect, official reference, and validation status.
5. Use only formats confirmed by an official blueprint. If formats are unverified, label the items and practice exams as unofficial. Avoid duplicates, ambiguity, unsupported claims, and predictable answer patterns; map each item to an objective wherever possible.
6. Use official domain weightings only when published. Otherwise, describe the distribution as an instructional recommendation based on objective breadth and complexity.
7. Keep the existing five-module website and its course-aligned practice/mock-exam experience functional. Keep module naming consistent, use safe rendering, preserve accessible responsive navigation, and update the website question bank when course content or questions change.

### 3. Validation and publishing

1. Independently validate technical explanations, objective coverage, every keyed answer and explanation, distractors, duplicates, references, version-sensitive claims, and consistency across deliverables. Mark unresolved answers `REVIEW REQUIRED`; never claim unverified items are validated.
2. Generate three unofficial mock examinations: Foundation Practice, Intermediate Practice, and Final Exam Readiness. Use the verified exam pattern when available; otherwise clearly label them unofficial. Include separate answer keys, explanations, objective mappings, and difficulty. Avoid repeating identical items across exams.
3. Create a separate revision guide with key concepts, definitions, comparisons, technical parameters, common traps, decision guidance, quick notes, and a final preparation checklist. Do not promise that topics will appear or guarantee exam success.
4. Generate the final deliverables under `output/`:
   - `CCDV-F_Updated_Course_Material.docx`
   - `CCDV-F_Question_Bank.docx`
   - `CCDV-F_Mock_Examinations.docx`
   - `CCDV-F_Revision_Guide.docx`
   - `CCDV-F_Syllabus_Coverage.xlsx`
   - `CCDV-F_Research_Report.docx`
   - `CCDV-F_Change_Log.xlsx`
   - `CCDV-F_Question_Bank.json`
5. Make Word and Excel files editable, organized, consistently formatted, and suitable for learners. Preserve the original source document.
6. Validate that generated files exist, open, and agree with each other. Validate the JSON schema and the website question-bank structure, distribution, answers, and scoring tests. Check local links and paths; run the smallest relevant test set, then verify the website and assessments in a browser when available.
7. Report unavailable tools, uncompleted tasks, unverified claims, and outstanding review items explicitly. Commit or deploy only when asked.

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
- source-document chapters analyzed and changes made
- questions retained, corrected, and newly created
- mock exams and revision material produced
- validation performed and results
- generated output files
- unresolved research, tool, or review limitations

Begin with research and analysis. Do not skip stages, fabricate evidence, or report unperformed work as complete.
