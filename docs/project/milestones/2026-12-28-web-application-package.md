# Milestone M1: CCDV-F Web-Only Application Package

**Date:** 2026-12-28

**Status:** Application documentation baseline complete; independent course-content review remains open.

**Scope:** Document the existing static study application as a coherent candidate-facing package. This milestone is not an official Anthropic release, a final content sign-off, or a claim that every assessment item has been independently validated.

## Milestone outcome

The repository now has a single application guide covering the candidate experience, routes, static architecture, canonical content, assessment behavior, data persistence, privacy boundaries, local setup, tests, GitHub Pages deployment, the optional MCP lab, and known review gaps.

The app remains a static website. It is not an installable npm package, native application, hosted backend, or authenticated learning-management system. The application requires no package installation or build step. Students use the web app; generated Office deliverables are not part of the package. The original user-provided `docs/course/CCDV-F.docx` remains preserved unchanged as a read-only source and is not rendered by the app.

## Acceptance checklist

- [x] Document the five-module course path and the separate eight-domain review path.
- [x] Document the home, course reader, practice, mock, and exam-preparation routes.
- [x] Explain the current 70-question domain-weighted mock behavior and its ten-per-module fallback.
- [x] Identify the runtime question bank, internal QA snapshot, research records, source DOCX, and optional lab.
- [x] Document local hosting, test commands, and branch-based GitHub Pages setup without inventing a build pipeline.
- [x] Document browser-local session storage, the absence of an application backend, and the known privacy/accessibility boundaries.
- [x] Keep the Domain 8 review gate and outstanding content-QA items visible.
- [x] Run the existing automated test suite: `node --test` passed all 28 tests on 2026-12-28.
- [x] Run `git diff --check` after documentation edits.
- [ ] Complete independent review of every question, rationale, source, and objective mapping.
- [ ] Complete remaining example execution, technical fact checks, and site-wide visual/accessibility review.
- [ ] Obtain the user's review and explicit confirmation at the Domain 8 gate before any further domain work.

## Application snapshot

| Area | Milestone description |
| --- | --- |
| Candidate delivery | Static browser app with modules, domain guides, practice, mock, and revision material |
| Content source of truth | `docs/content/developer_course/` and `docs/content/question_bank.json` |
| Internal QA artifact | `output/CCDV-F_Question_Bank.json`; not loaded by the app |
| Progress storage | One browser-local saved session; no server sync or candidate account |
| Runtime dependencies | Browser with JavaScript; Python HTTP server for local preview |
| Test tooling | Node.js built-in test runner; no package install required |
| Optional lab | Local Domain 8 MCP exercise; Python 3.11+ and the MCP SDK |
| Retained source | `docs/course/CCDV-F.docx`, unchanged and read-only |
| Deployment target | GitHub Pages from `main` and repository root, when configured |

## Evidence and limits

The automated test result validates implemented invariants such as question-bank structure, assessment behavior, and Markdown rendering. It does not prove that every keyed answer is correct, the course fully covers the blueprint, the live Pages deployment is current, or every browser and assistive technology is supported.

The official exam-guide link and version discrepancy were last recorded in `research/verified_sources.json` and `HANDOFF.md` on 2026-12-25. Recheck the official source before relying on exam-specific details. All unverified or provisional content remains subject to the review list in `HANDOFF.md`.

## Next gate

The next project decision is the user's review of the pushed Domain 8 work and this package documentation. Stop at the existing Domain 8 review gate. Do not start further domain work until the user explicitly confirms.
