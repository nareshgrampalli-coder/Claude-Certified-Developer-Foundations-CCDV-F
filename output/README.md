# CCDV-F outputs

Generated study deliverables are stored here. They are provisional study aids, not official Anthropic training or validated exam materials:

- `CCDV-F_Updated_Course_Material.docx` — compiled five-module course, including recent gap-driven additions and Domain 8 tools/MCP material.
- `CCDV-F_Question_Bank.docx` and `CCDV-F_Question_Bank.json` — the 90-item bank with 18 Domain 1, 15 Domain 2, 7 Domain 3, 7 Domain 4, 8 Domain 5, 10 Domain 6, 7 Domain 7, and 7 Domain 8 local skill tags. The 2026-12-28 distractor revisions are in the source and published JSON; the DOCX was left unchanged under the no-Office restriction and still needs synchronization. Independent answer and distractor reviews remain open.
- `CCDV-F_Mock_Examinations.docx` — three general unofficial practice sets plus domain-specific sets for Domains 1–8, with separate keys and explanations.
- `CCDV-F_Revision_Guide.docx` — domain-organized revision outline.
- `CCDV-F_Syllabus_Coverage.xlsx` — provisional domain and version 1.1 skill coverage, course sections, and remaining verification gaps.
- `CCDV-F_Research_Report.docx` — sources, verified guide facts, coverage analysis, and open verification work.
- `CCDV-F_Change_Log.xlsx` — record of changes and review status.

Research was refreshed through 2026-12-25. The rendered CCDV-F certification detail page links exam guide version 1.1 (effective December 7, 2026); the separate all-certifications listing's static HTML still links the older version 1.0 PDF. Use the detail-page link as current and recheck it before exam use. The version 1.1 guide states 70 items, 120 minutes, and a passing score of 720 on a 100–1,000 scale.

Domains 1–8 have been added to the course material, question bank, revision guide, research report, coverage workbook and change log. The mock examinations document includes domain-focused practice sets for Domains 1–8 that reuse tagged bank questions.

The `m5v2q09` entry is intentionally cross-listed in the question bank and Domain 7 practice/mock materials; it is one unique question-bank item.

The official Messages API documentation identifies API version `2026-10-21`, which rejects `temperature`, `top_p`, and `top_k`. Refer to `research/verified_sources.json` for source URLs and verification details; do not treat domain mapping as independent validation of keyed answers or distractors.

Modules 1–5 include focused additions for the version 1.1 skills. The 24-skill matrix in `research/syllabus.json` uses locally assigned IDs and illustrative question mappings; neither is an official identifier or independent QA. Version 1.0's detailed objectives have not been mapped. The 90-item generated bank carries forward the existing website questions; the source and published JSON include draft per-option rationales for all 90 items. Domains 1–8 have 18, 15, 7, 7, 8, 10, 7, and 7 locally tagged questions. An earlier read-only review led to fixes for the D2 Messages API statefulness caveat and the `d1q05` audit-trail wording. A 2026-12-28 authoring pass reviewed all 90 questions, revised weak distractors in 71 items, and added rationale coverage for every incorrect option. This is not independent validation: complete answer/distractor review and execution of examples remain open.

The compiled course was synchronized with the UTF-8 lesson sources, and the Office package XML and coverage worksheet were checked. The D5 model and pricing snapshot and D6 prompt, structured-output, citation, and context-management guidance were checked against first-party Anthropic documentation on 2026-12-24. D7 prompt-injection defenses, Developer and Admin API keys, Workload Identity Federation, and Managed Agents security guidance were checked against first-party Anthropic documentation on 2026-12-25. D8 tool-call handling, MCP transport and authorization, connector limitations, and the Python SDK v2 were checked against first-party Anthropic and MCP documentation; recheck version-sensitive behavior before implementation. These checks do not replace independent content or answer review.

Targeted Excel visual QA previously confirmed the D8.1-D8.3 skill-map rows wrap and link to d8q01/d8q02. It found the Source status sheet's B2 text clipped, so wrapping and row height were corrected; the Change Log view zoom was also lowered to fit all five columns. On 2026-12-28, the final Office visual pass could not be completed: the LibreOffice file-open action was interrupted, and Excel did not reach a workbook. No new visual result is claimed. Explicitly unverified: Question Bank D8 pagination around d8q01/d8q02; the Revision Guide status table; compiled-course D8 layout; the Syllabus Coverage Source status B2 wrap/row-height fix; and the Change Log rows 44-45 after their zoom/height adjustments. The earlier D8.1-D8.3 skill-map row visual check remains verified.
