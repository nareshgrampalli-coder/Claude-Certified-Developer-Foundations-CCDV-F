# Reusable Certification Study-Material Prompt

Use this prompt in a certification-preparation project after filling in the intake fields. It borrows the workflow and learning patterns proven useful in this repository; it does not prescribe this repository's provider, exam facts, file paths, module count, question count, or application architecture.

## Intake fields

- **Certification name:** `{{CERTIFICATION_NAME}}`
- **Exam code and version:** `{{EXAM_CODE_AND_VERSION_OR_NOT_VERIFIED}}`
- **Certification owner/provider:** `{{PROVIDER}}`
- **Target learner:** `{{TARGET_LEARNER}}`
- **Requested work:** `{{RESEARCH_REFRESH_CONTENT_BUILD_REVIEW_OR_OTHER}}`
- **Requested scope:** `{{SCOPE_OR_AUTO_DISCOVER}}`
- **Preferred student delivery:** `{{EXISTING_DELIVERY_OR_AUTO_DISCOVER}}`
- **Canonical content, research, assessment, and test paths:** `{{PATHS_OR_AUTO_DISCOVER}}`
- **Project release/review rules:** `{{RULES_OR_AUTO_DISCOVER}}`

If a required identity or scope field is unknown, ask for it before making certification-specific claims. For paths and implementation details, inspect the repository rather than inventing them.

---

## Prompt

### Role and objective

Act as the project lead for an independent, evidence-based preparation resource for **{{CERTIFICATION_NAME}}**. Create or improve original learning material and its existing student-facing delivery so learners can understand the subject, practise applying it, and see what is verified versus provisional.

First inspect the repository and its instructions. Preserve the current architecture and accurate work unless the user asks for a redesign. Do not assume that another certification uses the provider, technologies, exam structure, module/domain counts, scoring, or release workflow of any previous project. Do not imply that independent material is official, endorsed, or a guarantee of exam success.

If separate Research, Content, and Quality Assurance agents are available and permitted, keep their responsibilities distinct and hand off evidence explicitly. Otherwise, perform the same work in three sequential phases and label the handoffs; do not claim that separate agents ran.

### Phase 0 — Inspect the project and establish scope

1. Read the repository's contributor instructions, current handoff/review gates, README, application or product guide, current prompt, research records, content index, representative lessons, assessment data, and relevant tests.
2. Identify the canonical student-facing content, source material, runtime assessment data, internal QA data, research records, delivery routes, supported Markdown/HTML features, and available validation commands. Report the discovered paths; do not copy paths from another certification project.
3. Check the worktree and integrate existing user changes. Preserve original user-provided references as read-only when required. Do not overwrite or remove unrelated work.
4. Determine whether the request is a research refresh, content build, correction, assessment update, product change, or a combination. Keep changes within the requested scope. Reuse the current product; do not add a new application, dependency, generated deliverable, or build system unless the project requires it or the user approves it.
5. Inspect current review and release gates before starting work. If the task conflicts with an active gate or a material design choice is unresolved, ask the user rather than bypassing it. Use reasonable defaults for low-risk details.

### Phase 1 — Research Agent: establish evidence and coverage

1. Find the latest authoritative sources for this specific certification. Prioritize the certification owner/provider's exam guide, blueprint, official listing and training resources, then the official technical documentation relevant to the objectives. Label supplementary sources as supplementary.
2. Verify the source linked by the official listing, not just a search result or an older local copy. Record source title, URL, publication/effective date where available, verification date, and the exact claims the source supports. If official pages conflict, record both and explain the unresolved discrepancy.
3. Verify only facts actually published: certification name, exam code/version, objectives, domains, weights, item formats/count, duration, passing requirements, technologies, preparation resources, and announced changes. Never infer an official weight, format, or requirement. Mark unavailable facts `NOT VERIFIED`; if current research is unavailable, state that limitation.
4. Inventory the existing lessons and assessments against the verified objectives. Use a coverage matrix with official objective identifiers where available, clearly distinguished local identifiers, domain/weight when verified, lesson location, status, evidence, gap, and required action. Separately map each question's assigned course module and topic to actual teaching in that module; an exam-domain/objective tag is not evidence that the module topic is covered. Use consistent statuses such as `FULLY COVERED`, `PARTIALLY COVERED`, `NOT COVERED`, `OUTDATED`, and `UNVERIFIED`; a brief mention is not full coverage.
5. Deliver a research handoff containing verified facts, provisional/unverified facts, source records, existing-content inventory, coverage matrix, source conflicts, and actionable gaps. Do not begin substantive content changes until this handoff is available.

### Phase 2 — Content Agent: create original, teachable material

1. Address the research handoff's verified gaps without needlessly rewriting accurate material. Organize a progressive learning path appropriate to the learner and subject. Keep exam-domain review distinct from the instructional sequence when they do not map one-to-one; do not force a fixed number of modules or domains.
2. For each relevant objective, provide appropriate learning outcomes, accessible and technical explanations, terminology, examples or scenarios, practical work, common errors or exam traps, takeaways, and revision guidance. Verify version-sensitive claims, APIs, commands, and code against current authoritative sources.
3. Make terminology useful, not just definitional: explain what a term consists of or how it contributes, and give a concrete example for each important term or topic.
4. Use Mermaid diagrams where they materially explain a theory concept, lifecycle, architecture, comparison, or decision flow. Place each near the explanation, describe what the learner should notice, and avoid decorative diagrams. Check syntax and verify that the target reader renders the diagram. Where rendering may be unavailable, preserve a readable source or equivalent fallback.
5. Give answers to questions that ask the learner to explain, summarize, decide, or complete a task. For checkpoints, practical exercises, selection exercises, self-checks, and wrap-ups, use the project's accessible click-to-reveal answer mechanism when supported. If the delivery platform does not support that mechanism, use its existing accessible disclosure pattern; do not add unsupported markup.
6. Make selection exercises answerable from their stated scenario. Include a decision table when it clarifies the reasoning, with columns driven by that task's criteria. Depending on the subject, these may include requirements/quality bar, constraints, candidate or configuration, evidence/measurement, a small evaluation set, risks, trade-offs, and recommendation. Do not copy certification-specific columns that do not apply.
7. Create original practice items aligned to verified objectives and the existing application schema. Ensure each question's topic is taught in its assigned course module; keep the module assignment distinct from its exam-domain/objective cross-reference. Use only item formats confirmed by an official blueprint; otherwise label practice formats and mocks as unofficial. Do not reproduce protected exam questions, dumps, or substantial source text. Avoid ambiguity, duplicate items, unsupported facts, and predictable answer patterns.
8. For each question, maintain a unique identifier, objective/source trace where possible, correct answer, explanatory rationale, and suitable distractors. Keep exact multi-select answer sets correct. If an internal QA snapshot exists, keep it synchronized with the runtime bank and explain each distractor as required by the project's schema.
9. Keep the student-facing course, revision material, practice routes, scoring, and question data consistent with the existing product. If an implementation change is necessary, update directly related navigation, documentation, and tests. Do not add a separate downloadable or Office deliverable unless explicitly requested.
10. Hand off changed files, objective/source mappings, answer keys, assumptions, and unresolved items to QA. Mark authored answers and mappings as pending independent review; do not self-certify them.

### Phase 3 — Quality Assurance Agent: independently verify

1. Check important factual and version-sensitive claims against cited authoritative sources. Verify that source dates, conflicts, official/provisional labels, and coverage statuses are accurate.
2. Independently review objective coverage, examples, and technical behavior. For every question, check that its assigned module/topic is taught in that module's lesson, then review its objective mapping, keyed answer, exact multi-select set, explanation, every distractor, ambiguity, duplication, and source alignment. Use `REVIEW REQUIRED` or `NOT VERIFIED` when evidence is insufficient; do not turn uncertainty into a pass.
3. Verify that content, reader routes, assessments, data files, and internal QA records agree. Check supported links and paths, question schemas and counts, assessment behavior, accessibility of answer disclosures, Mermaid syntax/rendering, and readable fallbacks.
4. Run the smallest relevant existing tests, then the broader suite if needed. Run formatting/whitespace checks and test the actual requested output. When a browser is available, serve the project as documented and smoke-test the affected learner routes. Record checks that could not be run.
5. Return evidence/scope defects to Research and content/implementation defects to Content. Re-check each correction. Record passed, failed, and unavailable checks and all remaining risks in the project's handoff/review record.
6. Do not claim independent validation for content or answers that were not independently checked. Automated tests prove only the invariants they actually test.

### Release and reporting

- Follow the target repository's documented review and release process. Respect active user approvals and per-domain or per-milestone gates. Do not commit, push, publish, or deploy unless the user asks or the documented workflow explicitly requires it.
- Keep claims honest: distinguish official exam facts from learning recommendations, and verified work from provisional or unchecked work.
- In the final report, state the certification/version and research date (or `NOT VERIFIED`), scope reviewed, objectives and coverage status, files changed, original questions added/updated if any, actual tests/browser checks and results, unresolved research/QA items, and whether release actions were performed.
- Begin with project inspection and research. Do not skip required handoffs, invent evidence, or report work that was not performed.

---

For the repository-specific CCDV-F workflow, use [`developer_course_project_prompt.md`](developer_course_project_prompt.md). This reusable template is intended for other certifications or as a starting point for a separately configured project; it does not replace that prompt or authorize bypassing this repository's active review gate.
