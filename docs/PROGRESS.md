# Progress log

| Date | Task | Executor result | Review verdict | Loops | Notes |
|---|---|---|---|---|---|
| 2026-12-12 | T1 Sitemap and user flows | Done, `docs/plan/01-sitemap-flows.md` | REVISE, REVISE, then PASS after orchestrator text fixes | 1 + 3 orchestrator wording fixes | IB route ends at evidence list with `<IB project>` placeholder; stats strip needs Krisna's approval |
| 2026-12-12 | T2 Data schema and folders | Done, `docs/plan/02-schema-folders.md` | REVISE, REVISE, then PASS after orchestrator fix | 1 + 1 orchestrator fix (`withBase()` helper) | Notes collection undefined (open question); replace sample values before build |
| 2026-12-12 | T3 Design system and wireframes | Done, `docs/plan/03-design-wireframes.md` | REVISE, then PASS | 1 | Answers-shown-by-default pending Krisna; 6 minor non-blocking fixes carried to build (see T3-review.md, re-review) |
| 2026-12-12 | T4 Merge and risks | Done, `docs/plan/PLAN.md` | n/a (orchestrator) | 0 | 10 risks, 5 decisions for Krisna |
| 2026-12-12 | Plan approval | Approved by Krisna | n/a | 0 | Build T5 to T9 next, in a new session |
| 2026-12-12 | T5 Setup and layout shell | Done, Astro 6.4.8 (Astro 7 native binary blocked by Windows Application Control) | PASS | 0 | site URL unconfirmed; markdown config deprecation to migrate later; cv.pdf missing |
| 2026-12-12 | T6 Content collections and data | Done, 18 content files, 26 formulas | PASS | 0 + orchestrator fixes (5 glossary entries, 3 topic names, CLT wording) | 17 TODO(Krisna) in docs/CONTENT-TODO.md; build alone does not validate content until T7/T8 query it |
| 2026-12-12 | T7 Courses, Notes, Formula Sheets | Done, 19 pages total | PASS | 0 | Grouped by formula topic; orchestrator fixes after merge: KaTeX htmlAndMathml in FormulaCard (STIX/KaTeX match), note display math on own lines |
| 2026-12-12 | T8 Home, Career Tracks, Projects | Done | PASS | 0 | Orchestrator fixes: CSS dedupe with T7 (.plain-list, .meta), stable sort tiebreak, caption wording. Open: career order Consulting 3 vs IB 4 (Krisna), dates ISO at 375px |
| 2026-12-12 | T9 Deploy workflow, a11y and Lighthouse | Done; Lighthouse mobile 98-100 all categories, axe 0 violations | REVISE, then fixed by orchestrator | 0 + 1 orchestrator fix (node-version 24 in deploy.yml) | Reviewer remeasured Home and formula sheet: 100/100/100/100. Repo Pages source must be "GitHub Actions"; commit package-lock.json |
| 2026-12-12 | T10 Type scale and content order (UI fixes 1, 2, 3, 13, 16) | Done | PASS | 0 | h1 31 > h2 25 > h3 20 px at 360; Note column first and fully visible |
| 2026-12-12 | T12 Back links, print, formula sheet (UI fixes 6, 7, 8, 14) | Done | PASS | 0 | 24 px back-link gap on 4 page types; reviewer saw grey site name in simulated print (passed to T11 review) |
| 2026-12-12 | T11 Android/desktop shell: bottom dock, motion tokens, view transitions, footer (UI fixes 4, 5, 9, 10, 11, 12, 15) | Done | REVISE, then PASS after orchestrator fix | 0 + 1 orchestrator fix (dock covered footer: clearance moved to body) | axe 0 in 8 runs (360/1280, light/dark); all motion <= 300 ms, reduced-motion safe |
| 2026-12-12 | T13 Content reset: empty collections, Actuarial/Investment, PDF formula sheets, insights schema, CONTENT-GUIDE | Done | PASS | 0 + 3 orchestrator wording fixes in CONTENT-GUIDE/README | Old content backed up in backup/content-2026-12-12/ (18 files) |
| 2026-12-12 | T15 Three-line menu top left, side panel, all screens; dock removed | Done | PASS | 0 + 2 orchestrator tweaks (darker dark-mode backdrop, visible menu hover) | axe 0 open/closed, light/dark; footer site map for no-JS |
| 2026-12-12 | T14 Course sections, formula sheet card grid (PDF + cover), Insight Log pages, Home latest insights | Done | PASS | 0 + orchestrator note in CONTENT-GUIDE (build --force after deleting items) | Grid 1/2/4 cols at 360/768/1280; axe 0 light/dark; test data removed |
| 2026-12-12 | UI audit (dashboard-ui-review) + Lighthouse | Done, `docs/reviews/UI-audit-2026-12-12.md` | n/a (orchestrator) | 0 | Lighthouse mobile 100/100/100/100 on Home, Formulas, Insights, Courses (empty content) |
| 2026-12-12 | T16 Role line on Home, plain formula sheet card (audit #4, #6) | Done | PASS | 0 + orchestrator removed dead card transition | Role text is a placeholder in profile.json, Krisna may edit |
| 2026-12-12 | T17 Theme toggle label, theme-color, header name, footer rows, CSS comments (audit #5, #7-#10) | Done | PASS | 0 | axe 0 light/dark at 375; name one line at 360; OS theme change while open needs reload |
