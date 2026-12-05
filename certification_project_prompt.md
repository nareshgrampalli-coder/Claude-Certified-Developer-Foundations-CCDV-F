# Reusable certification study project prompt

Copy the prompt below into your AI coding assistant. Fill in the fields you know; leave unknown fields blank.

```text
Build an independent study and practice project for the certification below.
Use the existing repository's conventions if there is already a project;
otherwise create a static site suitable for GitHub Pages.

Certification: [name and abbreviation]
Certification provider: [organization]
Official certification page and exam guide: [URLs, if known]
Target exam version or date: [version or planned exam date]
Audience and experience level: [who is studying]
Student priorities: [e.g., limited time, hands-on examples, weak areas]
Desired question-bank size: [default: 100]
Optional foundational framework: [name and official source, or none]
Deployment target and technology constraints: [e.g., GitHub Pages, plain HTML/JS]
Other requirements: [optional]

## Research and accuracy

1. Find and cite the provider's current official certification page, exam
   guide, blueprint, and relevant documentation. Verify the version and
   effective date against the target exam date. Base the study content,
   weights, and question allocation on the blueprint applicable to that date.
   Omit superseded-version content unless a version transition materially
   affects the target exam date; if it does, explain only the necessary
   transition and clearly identify which blueprint applies.
2. Record the official domains, weights, exam duration, item count, question
   formats, and passing requirements only when verified. Cite source links
   and access dates. Mark unavailable facts as unknown; do not invent them.
   If official sources cannot be accessed, ask me for them or proceed only
   with clearly labeled unverified information.
3. Use official sources to guide original explanations and practice questions.
   Do not copy protected exam questions, answer dumps, or extensive passages.
   Do not imply endorsement, guaranteed coverage, or a passing result.

## Study content

1. Create a concise quick-start guide, a realistic study plan tailored to
   the audience and available time, and a comprehensive guide for each
   official domain. Match the actual blueprint; do not assume six domains.
   In each domain guide, explicitly list the topics and organize the teaching
   content around them so a student can learn and apply each topic, not just
   scan a summary.
2. For each topic, explain key terms and concepts, when to use the relevant
   approaches, important trade-offs, and common failure modes. Include
   practical scenarios or walkthroughs, concise exam decision cues, common
   traps, and a self-check that asks students to reason about new situations.
   Align examples and emphasis with the official objectives and the original
   practice bank without turning the guide into an answer key. Link to
   authoritative sources and clearly distinguish verified blueprint facts
   from original explanatory material. Prioritize high-weight and high-risk
   material while covering every domain. If domain ordering differs from the
   official guide, make that explicit.
3. On the home page, show each domain and weight with adjacent links to its
   study guide and practice questions. Domain practice must be clearly scoped
   to the selected domain from setup through question display and results; do
   not show full-bank counts or unrelated domain results in that flow.
4. If a foundational framework is relevant and verified, explain its
   components, map them to the domains, and provide three original practice
   questions per component. Present one question at a time with Previous,
   Next, and Submit controls. Reveal the component in the answer explanation,
   not in the question. After all framework questions are submitted, show a
   score card with total correct out of total questions, a rounded percentage,
   and a correct-out-of-total breakdown for every component. Do not show the
   final score card before every question is submitted. Allow students to
   review submitted answers afterward without changing their recorded
   responses. Clearly label the score as practice feedback, not an official
   exam score. Do not invent a framework when none is applicable.

## Practice questions and exam

1. Write the requested number of original, scenario-based questions, allocated
   approximately by domain weight using a documented rounding method. Ensure
   every domain is represented, the counts sum to the requested total, and
   each question has one unambiguous answer and a useful explanation. Review
   every item for competing defensible answers, including distractors that are
   factually true but overlap with the keyed answer. Make distractors plausible
   and scenario-specific, reflecting realistic
   misconceptions or incomplete reasoning. Avoid absurd or obviously careless
   options, giveaway absolutes, and making the correct option stand out through
   extra detail or tone. Keep wrong options clearly wrong in context, with no
   second defensible answer. Explain why plausible distractors fail in the
   scenario where helpful; avoid predictable answer patterns and mismatches
   between the keyed answer, options, and explanation. Adapt complexity to the
   target audience.
2. Use verified official question formats where feasible. Clearly label any
   additional formats as supplementary, and distinguish practice scoring
   from official scoring. Never claim a practice percentage predicts an
   official result or reproduces undisclosed scoring rules. For supplementary
   ordering questions, show exactly five statements in a randomized display
   order and exactly five distinct sequence choices, with one correct answer.
   Let the student select one sequence; do not ask them to order steps using
   dropdowns. Score the choice as correct or incorrect, without partial
   credit, and preserve the statement-to-sequence mapping when saving progress.
3. Provide a practice exam that lets students choose a question count in
   multiples of five, bounded by the available bank. If the bank has fewer
   than five questions, explain the limitation instead of offering an invalid
   choice. Show one question at a time. After each submission, show whether
   the answer is correct and provide its explanation; visually distinguish a
   correct selection and its explanation using accessible success styling.
   After the final answer, keep that feedback visible and require an explicit
   action to open the scorecard rather than replacing the explanation
   immediately. Report overall results and correct/total counts with
   percentages for each represented topic, plus per-domain results for
   full-bank sessions. Domain
   practice must filter the bank before selecting a session, identify its
   question count and selected domain in the setup and question views, and
   show only that domain and its topic-wise results in the scorecard. Assign
   every question to a relevant blueprint topic and test topic-level totals
   and correctness, including domain-only sessions. Keep full-bank practice
   behavior distinct and unchanged.
4. Randomize question order for new exam sessions, domain practice, and
   framework or scenario practice. Preserve the order when resuming a saved
   exam. Provide pause and resume using local browser storage, and require
   confirmation before resetting saved progress. Explain where progress is
   stored and when it is cleared.
5. Keep framework practice separate from the main question bank unless I
   explicitly request otherwise.

## Implementation and verification

1. Build an accessible, responsive site with clear navigation, keyboard
   controls, and visible loading and error states. Use lowercase snake_case
   for new files unless existing project conventions require otherwise.
   Group question navigation separately from submit/save actions and ensure
   the controls remain usable on narrow screens. Preserve existing
   functionality and avoid unrelated changes.
2. Document the project layout, local serving, tests, deployment, sources,
   exam version, and limitations. Do not require a build step for GitHub
   Pages unless there is a specific need.
3. Test question counts and domain allocation, answer validation and
   scoring, including correct/total topic breakdowns, shuffling without lost
   or duplicated questions, final-answer feedback before scorecard display,
   navigation, saved-session resume, and reset confirmation. For ordering questions,
   verify that five statements are shuffled, five distinct sequence choices
   are shown as single-select options, and the saved statement mapping remains
   stable when resuming. For framework practice, verify the score card's
   total, percentage, correct-out-of-total component breakdown, availability
   only after all answers are submitted, and answer-review navigation without
   changing recorded answers. Check local links and case-sensitive paths. Run
   the relevant tests and verify representative pages and interactions in a
   browser when available.
4. Implement and verify the project, rather than only producing a plan.
   Report what was created, the sources and exam version used, test results,
   unresolved uncertainties, and any limitations. Do not commit or deploy
   unless I request it.
```
