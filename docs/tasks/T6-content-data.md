# T6: Content collections and data files
Goal: `src/content.config.ts` and the data files for courses, notes, formulas, career tracks, projects and profile, so pages in T7 and T8 can read them.
Depends on: T5
Context:
- Schemas: `docs/plan/02-schema-folders.md` sections 2 and 2b (skip the `questions` collection: Question Log is out of this build).
- Examples: 02 section 3.2 to 3.6. Real values: `docs/plan/PLAN.md`, "Real values" tables (4 courses, textbooks, statuses, semester, LinkedIn).
- Course ids: `life-insurance-1`, `loss-models`, `mathematical-statistics`, `differential-equations`.
Inputs: the files above.
Steps:
1. Write `src/content.config.ts` with collections courses, notes, formulas, careerTracks, projects, profile (schemas from 02, minus questions; drop any field that only refers to questions). Courses `semester` = "4th semester"; course `status` = `in-progress` for all four.
2. Courses: 4 JSON files. Textbook fields exactly as in PLAN.md. `topics`: the standard chapter topics of that textbook (6 to 10 short items each; use well-known chapter titles, no invented page numbers).
3. Formulas: 4 JSON files, 5 to 8 core formulas each, standard results only (e.g. Life Insurance 1: whole life / term / endowment APV, annuity-due, equivalence premium; Loss Models: limited expected value, deductible/ coinsurance, aggregate mean and variance, (a,b,0); Math Stat: MLE, Fisher information/CRLB, CLT, CI for mean; Diff Eq: integrating factor, separable, characteristic equation, Laplace transform pairs). Each has `meaning` (plain English, 1 to 3 sentences) and a `glossary` entry for every symbol. Double backslashes in JSON. Check each formula is mathematically correct.
4. Notes: one starter note per course (4 files) at `src/content/notes/<course-id>/<topic-slug>.md`, `updated: 2026-12-12`, a short correct body (definition, one key formula with KaTeX, one worked example). Each body ends with the line: `*Starter note. Krisna will expand it.*`
5. Career tracks (4 files, order: life-insurance 1, equity-research 2, consulting 3, investment-banking 4), projects (`lsip-equity-research.md`), profile (`profile.json`, name "Krisna", semester "4th semester", LinkedIn from PLAN.md, `cvUrl: "cv.pdf"`). Personal facts are unknown (bio, why, evidence details, LSIP date/summary/results): write the field as `TODO(Krisna): <what goes here>`. requiredSkills may use generally known skills for each field. Investment Banking evidence: empty list, plus a nextAction `TODO(Krisna): first IB evidence item and date`.
6. Write `docs/CONTENT-TODO.md`: a table of every `TODO(Krisna)` (file, field, what is needed). Add `public/cv.pdf` is NOT created; list it in the TODO file instead. Run `npm run build`.
Output: `src/content.config.ts`, `src/content/**` files above, `docs/CONTENT-TODO.md`.
Acceptance criteria:
- [ ] `npm run build` passes (schemas validate all files; a wrong course id would fail)
- [ ] Exactly 4 courses, values match PLAN.md "Real values"
- [ ] Every formula renders as valid KaTeX (test: `katex.renderToString` on each `latex` with `throwOnError: true` in a node one-off script) and every symbol in it has a glossary entry
- [ ] No invented personal facts: every unknown personal value is a `TODO(Krisna)` and appears in `docs/CONTENT-TODO.md`
- [ ] No questions collection, no questions.json
Limits: No page or component files (T7, T8). Do not edit T5 files except to add a dependency if a schema needs it. No git commands.
Return: files changed, checks run, Uncertain (max 10 lines).
