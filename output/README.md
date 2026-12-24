# CCDV-F outputs

Generated study deliverables are stored here. They are provisional study aids, not official Anthropic training or validated exam materials:

- `CCDV-F_Updated_Course_Material.docx` — compiled five-module course, including recent gap-driven additions.
- `CCDV-F_Question_Bank.docx` and `CCDV-F_Question_Bank.json` — the existing 50-item bank with provisional domain-level mappings; answer and distractor reviews remain open.
- `CCDV-F_Mock_Examinations.docx` — three short unofficial practice sets with separate keys and explanations.
- `CCDV-F_Revision_Guide.docx` — domain-organized revision outline.
- `CCDV-F_Syllabus_Coverage.xlsx` — provisional domain and version 1.1 skill coverage, course sections, and remaining verification gaps.
- `CCDV-F_Research_Report.docx` — sources, verified guide facts, coverage analysis, and open verification work.
- `CCDV-F_Change_Log.xlsx` — record of changes and review status.

Research was refreshed on 2026-12-24. Direct PDF extraction identified version 1.0, effective July 2026, linked by the Partner Academy's static table, and version 1.1, effective December 7, 2026, referenced in its page-script data. The page does not reconcile which edition governs the exam. Version 1.0 states 53 items; version 1.1 states 70 items, including 60 scored and 10 unscored. Both state 120 minutes and a passing score of 720 on a 100–1,000 scale, but their domain weights differ.

The official Messages API documentation now identifies API version `2026-10-21`; that version rejects `temperature`, `top_p`, and `top_k` request parameters. The updated lesson notes this compatibility change. Refer to `research/verified_sources.json` for source URLs and verification details; do not treat domain mapping as independent validation of keyed answers or distractors.

Modules 1–4 include focused additions for the version 1.1 skills. The 24-skill matrix in `research/syllabus.json` uses locally assigned IDs and illustrative question mappings; neither is an official identifier or independent QA. Version 1.0's detailed objectives have not been mapped. The 50-item generated bank carries forward the existing website questions and includes draft per-option rationales for incorrect choices. Answer keys, domain mappings, distractor rationales, and item-level source alignment remain unvalidated and require independent review.

The compiled course was synchronized with the UTF-8 lesson sources, and the Office package XML and coverage worksheet were checked. These checks do not replace independent content or answer review.
