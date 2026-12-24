# Reusable Claude Developer course project prompt

Copy the prompt below into your AI coding assistant. Fill in the project-specific fields; use the five-module curriculum unless a different index is supplied.

```text
Build or update an independent learning site for developers building
production applications with Claude. Follow the supplied module index as
the source of truth for the site, lessons, practice quizzes, and mock exam.
Inspect the existing repository first and preserve unrelated working
functionality. Do not retain obsolete certification-domain content or
assessment flows when replacing them with this course.

## Required three-stage workflow

Execute the work in this order; do not skip or combine stages:

1. **Research and analysis:** Verify the official syllabus using authoritative sources, record source links and access dates, map the syllabus to the current course, and identify coverage gaps. Clearly label any syllabus detail that cannot be verified; do not present assumptions as official requirements.
2. **Content generation:** Update the course material to address verified gaps and create or update an original, course-aligned question bank. Keep explanations grounded in the course lessons and distinguish official syllabus coverage from supplemental learning content.
3. **Validation and publishing:** Validate every question, answer key, and explanation; check syllabus coverage and question allocation; generate balanced mock examinations and the requested final documents; then publish or prepare the final artifacts according to the project constraints.

Keep stage outputs traceable: research informs the content, and validated content is the only basis for mock examinations and final deliverables.

Course/project name: [name]
Audience and assumed experience: [audience]
Learning goals: [goals]
Course module index: [paste the five module names and topic lists]
Deployment target and technology constraints: [e.g., GitHub Pages, plain HTML/JS]
Question-bank size: [default: 50, balanced across modules]
Other requirements: [optional]

## Required course organization

Use the module index to drive navigation and site content. For this course,
the five modules are:

1. MSO Foundations
   - Orientation
   - How LLMs Behave
   - Models & Reasoning
   - Prompting Modes
   - Technical Substrate
   - Module Wrap-up
2. Production-Grade Prompting, Agents & Tool-use
   - Orientation
   - Prompting Craft
   - Extended Thinking
   - Tool-use and Schema Design
   - Streaming Responses
   - Context Engineering
   - Agent Construction
   - Agent Memory
   - Cumulative Debug Task
   - Multimodal and Batch Ingestion
   - Module Wrap-up
3. Claude Code, MCP & Integration
   - Module Introduction
   - Permission Modes & Human Gates
   - Durable Project Context
   - Packaging Workflows
   - MCP Servers
   - Enterprise Integration
   - Cumulative Integration Task
   - Key Takeaways
   - Module Complete
4. Production Engineering, Evals, and Security
   - Module Introduction
   - Evals & Judges
   - Testing & Tracing
   - Failure Handling & Model Selection
   - Cost & Orchestration
   - Security
   - Cumulative Task
   - Key Takeaways
5. Accelerators and IP Contribution
   - Module Introduction
   - Packaging for Reuse
   - Contributing Back
   - Requirements & Lifecycle
   - Deployment & Versioning
   - Comparing Platforms
   - Trust Boundaries
   - Cumulative Task
   - Key Takeaways

Create a course index and a clearly organized lesson file for each module.
Write substantive, independently authored teaching material for every
indexed topic; do not reduce the lessons to a list of headings or brief
summaries. Each module should include learning outcomes, explanations,
relevant examples or scenarios, practical work, a wrap-up, and self-check
questions. Keep module and topic names consistent across the home page,
course index, lesson pages, and assessment results.

## Site and navigation

1. Make the home page course-first: introduce the learning path and show all
   five modules in order with direct lesson and module-practice links.
2. Provide a rendered course index and readable module pages. Do not send
   students to raw Markdown when a rendered page is available.
3. Keep the cumulative mock exam prominent and clearly distinguish it from
   module practice. Remove obsolete certification-domain pages, trackers,
   links, and claims when they no longer apply. Preserve unrelated project
   functionality.
4. Make navigation responsive and accessible. Include loading and error
   states, keyboard-accessible controls, and visible focus indicators.

## Course-aligned practice and mock exam

1. Create an original question bank based on the lessons and learning goals.
   The default is 50 questions: ten questions for each of the five modules.
   If a different size is requested, distribute questions evenly or state a
   clear allocation method. Assign every item to one module and a relevant
   topic.
2. Use four distinct answer choices. Support single-answer questions and
   clearly marked select-two questions where useful. Each item must have an
   unambiguous keyed answer and an explanation grounded in the lesson.
   Review distractors for competing defensible answers, answer/key
   mismatches, and predictable correct-answer positions.
3. Module practice must filter to the selected module before choosing a
   session. Offer valid session sizes only, bounded by that module's bank.
   Course-wide practice may sample across the full bank.
4. The cumulative mock exam must include the complete bank with equal
   representation from all five modules. Clearly state the number of
   questions, module coverage, and whether it is timed. Do not imply that
   practice results reproduce or predict any official assessment.
5. Show one question at a time. Include Previous, Next, and Submit controls.
   After submission, show correctness and the explanation; keep final-answer
   feedback visible until the student explicitly opens the scorecard. Allow
   review of submitted answers without changing them.
6. Report overall results and correct/total breakdowns by module and topic.
   Keep module-only practice results scoped to the selected module and its
   topics.
7. Randomize new sessions, preserve order when resuming, support pause and
   resume in local browser storage, and confirm before clearing saved
   progress. Document the storage key, behavior, and limitations.

## Accuracy and sourcing

1. Use current authoritative documentation for technical claims. Verify
   version-sensitive API, model, Claude Code, and MCP details against current
   official references.
2. Link sources and note access dates when research is performed. Mark
   uncertain or changing behavior clearly; do not invent product behavior.
3. Keep the learning resource independent. Do not copy protected exam
   questions or claim official affiliation, guaranteed coverage, or score
   prediction.

## Implementation and verification

1. Follow existing repository conventions and make focused changes. Use safe
   rendering for lesson content; do not treat model output or user content as
   trusted HTML.
2. Document the course structure, local serving, assessments, tests,
   deployment, data storage, and limitations.
3. Test that every module has the expected question allocation; verify
   question schema, answer validation, scoring, module filtering, balanced
   mock selection, shuffling, saved-session restoration, completion behavior,
   and per-module/per-topic summaries.
4. Check local links and paths, run the relevant tests, and verify the home
   page, lesson reader, module practice, and cumulative mock exam in a
   browser when available.
5. Implement and verify the requested project rather than only producing a
   plan. Report changes, validation results, sources, and unresolved
   limitations. Do not commit or deploy unless requested.
```
