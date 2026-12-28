# CCDV-F preparation agents

The CCDV-F workflow is split into three sequential role specifications:

1. [Research Agent](research-agent.md) verifies the latest official syllabus and examination requirements and hands off sourced coverage gaps.
2. [Content Agent](content-agent.md) updates the course and creates the question bank, mock examinations, and revision guide from the research handoff.
3. [Quality Assurance Agent](quality-assurance-agent.md) independently checks accuracy, syllabus coverage, answer correctness, and consistency before release.

The [main prompt](../developer_course_project_prompt.md) orchestrates the handoffs and defines required deliverables. Run Research -> Content -> QA in order. If separate agent execution is unavailable, keep the same responsibilities as distinct sequential phases; do not claim separate agents were run unless they were. Scope every role to CCDV-F and require citations for syllabus or exam-content claims.
