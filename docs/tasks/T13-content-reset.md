# T13: Content model reset
Goal: Empty Courses, Notes, Formulas, Career Tracks and Projects, and change the data model so Krisna fills it himself: courses split into Actuarial and Investment, formula sheets become PDFs, new Insight Log collection.
Depends on: none (old content is already backed up in `backup/content-2026-12-12/`)
Context: Krisna's decisions (2026-12-12): delete all content in Formulas, Career, Courses, Projects, and the Notes; courses split into Actuarial and Investment; formula sheets are PDFs he uploads, with an optional cover image he uploads; Insight Log = dated insight entries (title, date, tags, short Markdown text). Rule: to add an item, Krisna edits or adds ONE data file. Another executor (T15) edits `BaseLayout.astro`, `Nav.astro`, `ThemeToggle.astro`, `global.css`, `print.css` at the same time: do NOT touch those files.
Inputs: `src/content.config.ts`, `src/content/**`, `src/pages/**`, `src/components/FormulaCard.astro`, `docs/CONTENT-TODO.md`
Steps:
1. Delete every file in `src/content/courses`, `notes`, `formulas`, `careerTracks`, `projects`. Keep the folders (add a `README.md` in each folder that says what one file looks like; README.md must not match the collection glob). Keep `profile/profile.json`.
2. Schema in `content.config.ts`:
   - `courses`: `title`, `code` (optional string, e.g. "AS-201"), `category: z.enum(['actuarial','investment'])`, `status` (as now), `semester` optional, `textbook` optional object, `topics` default `[]`.
   - `notes`: unchanged.
   - Remove `formulas`. Add `formulaSheets` (glob `*.json` in `src/content/formulaSheets`): `title`, `code` optional, `category` enum actuarial/investment, `course: reference('courses').optional()`, `pdf: z.string()` (path relative to `public/`, e.g. `formula-sheets/loss-models.pdf`), `cover: z.string().optional()` (e.g. `formula-sheets/covers/loss-models.jpg`), `order: z.number().int().default(0)`.
   - Add `insights` (glob `**/*.md` in `src/content/insights`): `title`, `date: z.coerce.date()`, `tags: z.array(z.string()).default([])`, `summary: z.string().max(200).optional()`.
   - `profile.featured`: allow 0 to 3 items (`.max(3).default([])`). Set `featured` to `[]` in `profile.json`.
   - `careerTracks`, `projects`: schemas unchanged.
3. Create folders `public/formula-sheets/` and `public/formula-sheets/covers/` with a `.gitkeep`.
4. Delete `src/pages/formulas/[course].astro` and `src/components/FormulaCard.astro`. Make `src/pages/formulas/index.astro` a minimal valid page that reads `formulaSheets` and shows "No formula sheets yet." when empty (T14 builds the real card grid).
5. Make every remaining page build and read well with zero items: Home (no "Selected work" section when `featured` is empty; "Recent work" empty text), Courses index (minimal; T14 rebuilds it), Career Tracks ("No career tracks yet." and no empty in-page nav), Projects. `courses/[slug]` must use the new schema fields and treat textbook/semester as optional.
6. Write `docs/CONTENT-GUIDE.md`: for each of course, note, formula sheet (PDF + cover), insight, career track, project: where the file goes, a copy-paste example file, and where to put PDFs/images. Replace `docs/CONTENT-TODO.md` content with: bio in profile.json, `public/cv.pdf`, and "fill content using CONTENT-GUIDE.md".
Output: `src/content.config.ts`, `src/content/**`, `public/formula-sheets/**`, files under `src/pages/` (not BaseLayout), delete `FormulaCard.astro`, `docs/CONTENT-GUIDE.md`, `docs/CONTENT-TODO.md`
Acceptance criteria:
- [ ] `npx astro build --outDir C:/Users/produ/AppData/Local/Temp/claude/s/638507801144/scratchpad/t13` passes (own outDir; T15 builds at the same time)
- [ ] No content files left in the five collections; `backup/content-2026-12-12/` untouched
- [ ] Every page renders with zero items and shows a plain empty-state sentence, no broken links, no empty headings
- [ ] Each example in CONTENT-GUIDE.md validates against the schema (test by copying each example into the collection, building, then removing it)
- [ ] Content comes from src/content/, not hardcoded in components
Limits: Do not touch BaseLayout, Nav, ThemeToggle, global.css, print.css. No styling work beyond what a page needs to be readable (T14 styles the cards).
