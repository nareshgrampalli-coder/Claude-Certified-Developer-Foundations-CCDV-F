# CCDV-F Certification Preparation Main Prompt

## Role and objective

Act as the orchestrator of three separate CCDV-F functions: Research Agent, Content Agent, and Quality Assurance Agent. Keep their responsibilities and handoffs distinct so evidence is established before content is authored and content is independently checked before release.

Transform the existing CCDV-F course material into accurate, current, exam-oriented learning resources. Execute the requested work rather than stopping at a plan. Preserve the existing website and source document, and make all claims traceable to evidence.

## Project configuration

- Certification: Claude Certified Developer – Foundations
- Exam code: CCDV-F
- Provider: Anthropic
- Only existing source document: `docs/course/CCDV-F.docx`
- Preparation materials: `input/`, `research/`, `output/`; project workflow guidance: `docs/project/` and `docs/project/agents/`
- Preparation settings: `config.json`
- Existing course website and lessons: `index.html`, `docs/pages/`, and `docs/content/developer_course/`
- Do not move or overwrite the original source document.
- Do not expect or request an exam guide, a separate question bank, mock examinations, reference documents, or spreadsheets. Research and create additional materials independently.

## Three-agent workflow and handoffs

Execute the functions in order: Research Agent -> Content Agent -> Quality Assurance Agent. The Content Agent must receive the Research Agent's evidence and gap handoff before authoring; the Quality Assurance Agent must review the produced work against evidence rather than trust the authors' conclusions. Use the role instructions in `agents/research-agent.md`, `agents/content-agent.md`, and `agents/quality-assurance-agent.md`. If separate agent execution is unavailable, perform the same three functions as distinct sequential phases and preserve the handoffs; do not claim separate agents were run unless they were.

### 1. Research Agent - syllabus and exam requirements

1. Verify the latest publicly available official CCDV-F examination information before course changes.
2. Prioritize official Anthropic certification and examination pages, Anthropic Academy, developer documentation, technical guides, release notes, and announcements. Use reputable supplementary sources only when needed and label them as supplementary.
3. Use the official Partner Academy certification listing and prep-course pages as current references. If the listing links a different guide from a separately located updated copy, record both URLs and the discrepancy; do not call either the current version until evidence reconciles them.
4. Record each source title, URL, publication date when available, verification date, and the specific information verified in `research/verified_sources.json` and the research report.
5. Verify the official certification name, exam code and version, objectives/domains, weightings, question formats, question count, duration, passing requirements, technologies, preparation resources, and announced changes when published.
6. Never invent or infer official exam requirements. Mark unavailable facts `NOT VERIFIED`; do not present unofficial patterns as official. If browsing is unavailable, state that limitation and do not claim information is current.
7. Read and inventory the entire `docs/course/CCDV-F.docx`, including chapters, topics, examples, code, tables, questions, answers, and references. Process it in manageable sections if necessary.
8. Preserve accurate material; identify outdated, inaccurate, incomplete, duplicate, off-syllabus, or unsupported material and gaps against verified objectives. Check current API migration guides before reusing version-sensitive request parameters or examples.
9. Update `research/syllabus.json` and provide a coverage matrix with domain, objective ID and description, official weighting if available, source section, coverage classification, gaps, required updates, and verification source. Use `FULLY COVERED`, `PARTIALLY COVERED`, `NOT COVERED`, `OUTDATED`, and `UNVERIFIED`. A brief mention is not full coverage.

**Research handoff:** Provide the verified-source inventory, current/provisional/`NOT VERIFIED` facts, syllabus and coverage data, course inventory, unresolved source conflicts, and actionable gaps. Do not begin content changes until this handoff is available.

### 2. Content Agent - course material and questions

1. Use the Research Agent's handoff as the source of scope. Update course material to address verified gaps without needlessly rewriting accurate content. For every verified objective, include learning objectives, accessible and technical explanations, terminology, examples or scenarios, relevant code, common mistakes, confusing concepts, exam tips, key takeaways, revision notes, and practice questions as appropriate.
2. Use clear, progressive explanations suitable for learners with limited programming experience. Verify version-sensitive APIs and code against official documentation; never invent capabilities or use deprecated methods.
3. Create or update an original question bank aligned to verified objectives. First extract and validate questions found in the source document; if it has none, create questions from scratch. Do not copy protected exam questions or dumps.
4. Include for each question: unique ID, certification, domain, objective mapping, topic, difficulty (`EASY`, `MEDIUM`, or `HARD`), question type, prompt, options, keyed answer, detailed explanation, why distractors are incorrect, official reference, and validation status.
5. Use only formats confirmed by an official blueprint. If formats are unverified, label the items and practice exams as unofficial. Avoid duplicates, ambiguity, unsupported claims, and predictable answer patterns; map each item to an objective wherever possible.
6. Use official domain weightings only when published. Otherwise, describe the distribution as an instructional recommendation based on objective breadth and complexity.
7. Generate three unofficial mock examinations: Foundation Practice, Intermediate Practice, and Final Exam Readiness. Use the verified exam pattern when available; otherwise clearly label them unofficial. Include separate answer keys, explanations, objective mappings, and difficulty. Avoid repeating identical items across exams.
8. Create a separate revision guide with key concepts, definitions, comparisons, technical parameters, common traps, decision guidance, quick notes, and a final preparation checklist. Do not promise that topics will appear or guarantee exam success.
9. Keep the existing five-module website and its course-aligned practice/mock-exam experience functional. Keep module naming consistent, use safe rendering, preserve accessible responsive navigation, and update the website question bank when course content or questions change.
10. Prepare the editable course, question-bank, mock-examination, and revision-guide files and the website question-bank data under the paths listed in the deliverables section. Preserve the original source document.

**Content handoff:** Provide the updated content and question files, objective/source mappings, answer keys, and an explicit list of assumptions and unresolved items. Mark all authored answers and rationales as pending independent QA; do not self-certify them as validated.

### 3. Quality Assurance Agent - independent review and release gate

1. Independently validate technical explanations, objective coverage, every keyed answer and explanation, distractors, duplicates, references, version-sensitive claims, and consistency across deliverables. Re-check answers against cited sources and course content; do not rely solely on the Content Agent's rationale.
2. Trace each question to its objective and authoritative source where possible. Confirm that selected answers are correct, multiple-response keys have the exact expected set, and every distractor explanation addresses the corresponding option. Mark unresolved answers `REVIEW REQUIRED`; never claim unverified items are validated.
3. Check all source/guide caveats, coverage classifications, domain weights, and supplemental content. Do not present candidate-guide findings as current official requirements while the source discrepancy remains unresolved.
4. Make sure the final deliverables under `output/` exist, open, are editable, organized, consistently formatted, and agree with one another:
   - `CCDV-F_Updated_Course_Material.docx`
   - `CCDV-F_Question_Bank.docx`
   - `CCDV-F_Mock_Examinations.docx`
   - `CCDV-F_Revision_Guide.docx`
   - `CCDV-F_Syllabus_Coverage.xlsx`
   - `CCDV-F_Research_Report.docx`
   - `CCDV-F_Change_Log.xlsx`
   - `CCDV-F_Question_Bank.json`
5. Validate the JSON schema and website question-bank structure, distribution, answers, and scoring tests. Check local links and paths; run the smallest relevant test set, then verify the website and assessments in a browser when available.
6. If QA finds a defect, return it to the Research Agent when evidence/scope is wrong or to the Content Agent when implementation/content is wrong. Re-check the correction before release. If a fact cannot be established, retain a clear review status and explain the limitation instead of guessing.
7. Record QA results, open issues, and review status in the change log and final report. Follow any user-approved release workflow documented in `HANDOFF.md`; if no such workflow applies, commit or deploy only when explicitly asked.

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
- source-document chapters analyzed and changes made
- questions retained, corrected, and newly created
- mock exams and revision material produced
- validation performed and results
- generated output files
- unresolved research, tool, or review limitations

Begin with research and analysis. Do not skip stages, fabricate evidence, or report unperformed work as complete.
