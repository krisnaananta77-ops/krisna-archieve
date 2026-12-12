PASS

# T13 review: Content model reset
Reviewer: fresh Opus, 2026-12-12. Scope: T13 only (T14 pages/styling and T15 layout files not judged).

| Criterion | Result | Evidence |
|---|---|---|
| Build passes (own outDir) | PASS | `npx astro build --outDir .../scratchpad/rev-t13` exit 0, "Completed". Only warnings: empty-collection glob warnings (expected with zero content). |
| Five collections emptied, folders kept, README per folder | PASS | `src/content/{courses,notes,formulaSheets,insights,careerTracks,projects}` contain only `README.md`. Globs exclude READMEs: `*.json` (courses, formulaSheets, careerTracks), `['**/*.md','!**/README.md']` (notes, insights), `['*.md','!README.md']` (projects). No README entries in the build. |
| Backup untouched | PASS | `backup/content-2026-12-12/` holds 18 files: careerTracks (consulting, equity-research, investment-banking, life-insurance), courses (differential-equations, life-insurance-1, loss-models, mathematical-statistics), formulas (same 4), notes (4 .md in course folders), profile/profile.json, projects/lsip-equity-research.md. No file newer than the task card (`find -newer`). |
| Schema: courses | PASS | `src/content.config.ts:7-24`: title, code optional, category enum, status enum, semester optional, textbook optional object, topics default []. |
| Schema: notes unchanged | PASS | `content.config.ts:26-35`. |
| Schema: formulas removed, formulaSheets added | PASS | `content.config.ts:37-48` matches card (course `reference('courses').optional()`, pdf string, cover optional, order int default 0). No `formulas` collection. |
| Schema: insights | PASS | `content.config.ts:50-58` matches card. |
| profile.featured max 3 default [] and set to [] | PASS | `content.config.ts:106-115`; `profile.json` has `"featured": []`. |
| careerTracks, projects unchanged | PASS | `content.config.ts:60-98`. |
| public/formula-sheets + covers with .gitkeep | PASS | both `.gitkeep` present. |
| FormulaCard and formulas/[course] deleted | PASS | `src/components/` holds only Nav, ThemeToggle; `src/pages/formulas/` holds only `index.astro`; no `FormulaCard` references in src. |
| formulas/index minimal + empty state | PASS | built `formulas/index.html`: h1 "Formula Sheets", "No formula sheets yet." |
| Home empty state | PASS | built `index.html`: no "Selected work" heading; "Recent work" followed by "No work added yet." |
| Careers empty state, no empty in-page nav | PASS | built `careers/index.html`: "No career tracks yet.", no `<nav aria-label="Career tracks">`. |
| Projects empty state | PASS | "No projects added yet." |
| Courses index empty state | PASS | "No courses yet." |
| courses/[slug] uses new fields, optional textbook/semester | PASS | `src/pages/courses/[slug].astro:26-29` guards code, semester, textbook; category shown. |
| No empty headings | PASS | grep for `<hN ...></hN>` in all built HTML: 0 hits. |
| No broken internal links (T13 scope) | PASS (with 2 out-of-scope notes) | All hrefs checked against outDir. OK: `/`, careers/, courses/, formulas/, projects/, favicon.svg, CSS. MISSING: `insights/` (nav link from T15 BaseLayout; page is T14's job) and `cv.pdf` (Krisna supplies it; listed in CONTENT-TODO.md). Neither is created or owned by T13. |
| CONTENT-GUIDE examples match schema | PASS | Checked field by field: course (all fields valid, enums correct), note (course ref, topic, updated date, summary <200), formula sheet (all fields valid, paths relative to public/), insight (date, tags, summary <200), career track (evidence has projectRef; consistent with project example `my-project`), project (date, summary, skills, links.pdf string). Not file-tested in src/content per orchestrator instruction (T14 working there). |
| CONTENT-GUIDE clarity for non-developer | PASS (minor gaps) | Says where each file goes, PDF path `public/formula-sheets/`, cover path `public/formula-sheets/covers/`, file name = id. See notes below. |
| CONTENT-TODO replaced | PASS | Bio in profile.json, `public/cv.pdf`, fill content via CONTENT-GUIDE.md. |
| Content from src/content, not hardcoded | PASS | All pages read via `getCollection`/`getEntry`. |
| Forbidden files untouched | Not verifiable (no git) | No T13-related changes seen in Nav/BaseLayout; their insights links come from T15. |

## Non-blocking notes (optional polish)
1. `docs/CONTENT-GUIDE.md:52`: says `course` is optional but does not say what it does. Add: "`course` = the course file name (e.g. `loss-models`); it links this sheet to that course." Also say "`order`: lower numbers show first."
2. `docs/CONTENT-GUIDE.md:84`: `public/reports/` and `public/images/` do not exist yet; add "create the folder if it is missing."
3. `src/content/courses/README.md`: last line omits that `topics` is optional (the guide says it is).
4. Orchestrator follow-up (not T13): `insights/` page must exist before deploy (T14), and `public/cv.pdf` is still missing (Krisna).
