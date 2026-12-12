PASS

# T14 review: Course sections, formula sheet cards, Insight Log pages

Reviewer: fresh Opus reviewer, 2026-12-12. Build output: scratchpad `rev-t14`, served with `astro preview --port 4414`, checked in the built-in browser. axe-core 4.14.1, tags wcag2a/2aa/21a/21aa/22aa + best-practice.

Test data used, then deleted: 3 courses (2 actuarial, 1 investment), 3 formula sheets (one without cover, one with `course`), 3 dummy PDFs + 1 PNG cover in `public/formula-sheets/`, 2 insights (one with KaTeX, one with no tags or summary).

## Criteria

| Criterion | Result | Evidence |
|---|---|---|
| `npm run build` passes | PASS | `astro build` with test data: 12 pages, "Complete!". After deleting test data, `astro build --force`: 6 pages, "Complete!". Only warnings are empty `notes`/`projects`/`careerTracks` collections. |
| Grid 1 / 2 / 4 columns | PASS | `.sheet-grid` computed columns: 360px gives 1 (328px); 768px gives 2 (332.5px each); 1280px gives 4 (254px each). Gap is 24px (`--space-5`) at all widths. |
| No horizontal scroll | PASS | scrollWidth == clientWidth: 360/360, 753/753, 1265/1265. The 15px difference from the viewport is `scrollbar-gutter: stable`. |
| Buttons >= 44px | PASS | Every "Open review sheet" link and the "Course:" link is 44px tall at all three widths. The buttons are 294px wide at 360px, which is the full card width. |
| Unique accessible names, correct PDF hrefs | PASS | The names are "Open review sheet (PDF, Test Sheet Alpha/Beta/Gamma)". The hrefs are `/krisna-archieve/formula-sheets/test-{a,b,c}.pdf`, and every fetch returns 200 `application/pdf`. The cover returns 200 `image/png`. |
| Card details | PASS | Covers: `alt=""`, `loading=lazy`, aspect-ratio 4/3, object-fit cover, `withBase` src. The no-cover card shows "MATH-002" in STIX Two Text (serif). Order follows `order` (Alpha 1, Beta 2). Sections are Actuarial, then Investment. The "Course: Test Life Contingencies" link goes to `/krisna-archieve/courses/test-life-contingencies/`. Hover is inside `(hover: hover)` and `:active` scale is inside `no-preference` (`formulas/index.astro:89-95`). |
| Courses sections | PASS | Actuarial lists "TST-101 Test Life Contingencies", "In progress, Semester 3" and "Test Loss Models", "Planned". Investment lists "TST-201 Test Corporate Finance", "Completed, Semester 2". |
| Course page | PASS | The page shows Category Actuarial and Code TST-101. "Formula sheets" links "Test Sheet Alpha (PDF)" to `/krisna-archieve/formula-sheets/test-a.pdf`, and the Notes list follows. A course without sheets shows "No formula sheets yet.". |
| Insight Log list and entry | PASS | The list is newest first (2026-12-10, then 2026-12-01) and shows `<time datetime>`, tags, and the summary when one is set. The entry page has `p.backlink` linking to `/krisna-archieve/insights/`, the title, date and tags, and the body in `.prose`. KaTeX CSS is loaded and 1 `.katex` node renders. |
| Home "Latest insights" | PASS | With test data it lists 2 insights, newest first. After the delete it is absent (0 matches in the built `index.html`). It sits after the Selected work block (`index.astro:73`). |
| BaseLayout stamps include insight date | PASS | `BaseLayout.astro:27`. The footer showed "Last updated 2026-12-10", which came from an insight alone. |
| Empty states | PASS | After the delete and rebuild: /formulas/ shows "No formula sheets yet.". /courses/ shows "No actuarial courses yet." and "No investment courses yet.". /insights/ shows "No insights yet.". |
| axe 0 violations, light and dark | PASS | /formulas/, /courses/, /insights/ (with test data): 0 violations in light and in dark. The course page, the insight entry and Home also have 0. |
| Content from src/content/ | PASS | No titles, codes or paths are hardcoded in the pages. Everything comes from `getCollection`. |
| Design rules | PASS | No gradient, shadow, blur, glow or filter in the changed files, and no emoji (unicode scan). Colors come only from tokens; the accent is used only on links. New CSS is in scoped `<style>` blocks. |
| Limits (global.css, Nav, ThemeToggle, print.css, schema) | PASS (by inspection) | global.css contains no new T14 classes (`sheet-grid`, `sheet-card` and `cover-plain` are only in the page). There is no git repository, so I could not confirm this from a diff. |

## Notes (no fix required)

1. In light mode the first axe run on /formulas/ found 14 color-contrast hits. The `.site-name` text was still the dark-theme color after I clicked the theme button. This came from the browser tab: it was in the background, so the 150ms `a, button` color transition never finished. After a reload, all three pages had 0 violations. In a visible tab the transition completes.
2. Astro content cache: deleting the last JSON or MD file in a collection leaves its pages in a normal build, because the stale entries stay in `node_modules/.astro/data-store.json`. `astro build --force` clears them. This is not caused by T14, but Krisna may hit it when removing items. Consider a note in CONTENT-GUIDE.
3. `dist/courses/test-{life,loss,port}` and `dist/insights/test-{one,two}` were left by an earlier build at 19:36, before this review began. The next `npm run build` replaces them. The `src/` and `public/` folders are clean.
4. Course title links on /courses/ are 19px tall inline text links. That is allowed under the inline exception of WCAG 2.5.8, and axe passes them. The card only asks for the buttons to be 44px or taller.
