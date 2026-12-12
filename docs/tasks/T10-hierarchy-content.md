# T10: Type scale and content order
Goal: Fix heading hierarchy and put the most useful content first on Home and Courses (UI review fixes #1, #2, #3, #13, #16).
Depends on: none
Context: `docs/reviews/ui-review.md` (fix numbers below). Stack: Astro 6, plain CSS tokens in `src/styles/global.css`. Base path via `withBase()` in `src/utils/withBase.ts`. Another executor (T12) edits other parts of `global.css` at the same time: edit ONLY the lines named here, and re-read the file right before each edit.
Inputs: `src/styles/global.css`, `src/pages/index.astro`, `src/pages/courses/index.astro`
Steps:
1. #1 `global.css` lines 38-44 (heading sizes): h1 1.953rem (2.441rem at >=640px, keep), h2 1.563rem, h3 1.25rem, h4 1.125rem. Then remove the `font-size: 1.25rem` that is now redundant in `.plain-list > li > h3` (line ~151) and `.formula-block h3` (line ~164); keep their margins.
2. #16 `global.css` line 28: remove `font-variant-numeric: tabular-nums` from `body`; add a rule `.ledger, .meta, time { font-variant-numeric: tabular-nums; }` next to the `.ledger` rules.
3. #2 `index.astro`: move the Featured block above Recent work and rename its heading to "Selected work".
4. #3 `index.astro` table: column order Note, Course, Topic, Updated. The Note cell becomes the row header: `<th scope="row"><a href=...>title</a></th>`. Date cell gets `class="nowrap"`. Keep the caption, region, tabindex.
5. #13 `courses/index.astro`: make each course h2 a link to `courses/<id>/`. Show the count visibly: link text `Notes (N)`; remove the aria-label from that link (visible text is enough) or make it start with the visible text. Keep the Formulas link.
Output: `src/styles/global.css` (only the lines above), `src/pages/index.astro`, `src/pages/courses/index.astro`
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] At 360px, computed h1 > h2 > h3 font size on Home
- [ ] Home order: h1, bio, links, "Selected work", "Recent work"; Note column is first and fully visible at 360px without scrolling the table
- [ ] Course titles on /courses/ are links; "Notes (N)" count is visible text
- [ ] `tabular-nums` no longer on body; present on `.ledger`, `.meta`, `time`
- [ ] Content comes from src/content/, not hardcoded in components
Limits: Do not touch header, nav, footer, buttons, BaseLayout, print.css, or any other page. No new colors or fonts.
