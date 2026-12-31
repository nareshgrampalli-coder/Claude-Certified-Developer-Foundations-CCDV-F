# CCDV-F preparation agents

The CCDV-F workflow is split into three sequential role specifications:

1. [Research Agent](research-agent.md) verifies the latest official syllabus and examination requirements and hands off sourced coverage gaps.
2. [Content Agent](content-agent.md) updates the website course, runtime question bank, in-app practice/mock experience, and web-based revision material from the research handoff.
3. [Quality Assurance Agent](quality-assurance-agent.md) independently checks accuracy, syllabus coverage, answer correctness, and consistency before release.

The [main prompt](../developer_course_project_prompt.md) orchestrates the handoffs and defines required deliverables. The [application guide](../application-guide.md) describes the existing web product; the [package milestone](../milestones/2026-12-28-web-application-package.md) records its status and open gates. Run Research -> Content -> QA in order. If separate agent execution is unavailable, keep the same responsibilities as distinct sequential phases; do not claim separate agents were run unless they were. Scope every role to CCDV-F and require citations for syllabus or exam-content claims. Check each question's module/topic against the assigned lesson independently of its exam-domain skill tag. Do not generate separate Office deliverables.

These role instructions and their paths are CCDV-F-specific. For a different certification, use the [reusable certification study-material prompt](../certification_study_material_prompt.md) as the starting point, then verify the target project's sources, content, app, assessment schema, and release process rather than carrying these facts or paths over.
