# T8 review: Home, Career Tracks and Projects pages

Verdict: **PASS**

Reviewed 2026-12-12 against `docs/tasks/T8-home-careers-projects.md` and `docs/plan/03-design-wireframes.md` sections 2, 3.1, 3.5, 3.6 and 4.
Files: `src/pages/index.astro`, `src/pages/careers/index.astro`, `src/pages/projects/index.astro`, `src/pages/projects/[slug].astro`, the `/* T8 */` block in `src/styles/global.css`.

## Checks run
- `npx astro build --outDir <scratch>/t8-dist`: 19 pages built, no errors.
- Bad-ref test on a scratch copy of the project (project data not touched): set `profile.featured[1].ref` to `no-such-course`. The build failed with `Featured course "no-such-course" in profile.json does not exist`. Copy deleted afterwards.
- Served the build with `astro preview` on port 4332 in a new tab and checked it at 375px and 1280px, in dark and light mode. Server stopped and tab closed afterwards.

## Acceptance criteria
| # | Criterion | Result | Reason |
|---|---|---|---|
| 1 | `npm run build` passes | PASS | Clean build, 19 pages. |
| 2 | Recent work shows notes sorted by `updated` desc, max 5 | PASS | Sorted by `updated.getTime()` desc, then `.slice(0, 5)`. All 4 notes show. There are no question stats or links. |
| 3 | Featured items resolve from `profile.json`; a bad ref fails the build | PASS | `getEntry` plus an explicit `throw`, confirmed by the bad-ref test above. Career evidence `projectRef` uses the same pattern. |
| 4 | No hardcoded content; no slogans, stat tiles, emoji, gradients | PASS | Name, bio, semester, CV, LinkedIn, featured items, tracks and projects all come from collections. The only fixed text is page intro and label copy taken from the wireframes. No gradients, glow, emoji or tiles. |
| 5 | 375px with no horizontal scroll; one h1 per page; internal links via `withBase()` | PASS | `scrollWidth` equals the viewport width at 375 and 1280 on all 4 pages. Each page has exactly 1 h1. Every internal href in the built HTML carries `/krisna-archieve/`. The only links without `withBase()` are in-page `#id` anchors, and they don't need it. |

## Other checks
- Heading order: Home h1 > h2 > h2. Careers h1 > h2 x4. Projects h1 > h2. Project detail h1 > h2 (Markdown body). No levels skipped.
- Table: has a `<caption>`, `th scope="col"` for headers and `th scope="row"` for the date cell. It sits in a scroll wrapper with `role="region"`, an `aria-label` and `tabindex="0"`, as section 4.2 requires.
- Link names: all links have descriptive text, including "Read the report (PDF)".
- Frames: the main and footer `.shell` have the same left offset and width on Home, Careers, Projects and the project detail page (375px: 0/375; 1280px: 62/1152). This meets the carried fix.
- Dark and light modes both render correctly. Contrast comes from existing tokens.
- `TODO(Krisna)` values render as-is, as intended.
- Careers: each track has its own `id`, sections follow `order`, all five parts appear, and empty evidence shows "No evidence yet.". At 960px and wider the layout is a two-column grid with a 14rem label column, which matches the wireframe.
- Projects: the detail page renders the Markdown body. `links.pdf` goes through `withBase()`. When a project has no links it shows "Files for this project are not public.".

## Executor's notes, judged
- Columns Updated/Course/Topic/Note: accepted, since PLAN replaces questions with notes.
- Tie order on equal `updated`: right now it is load order (all 4 notes are 2026-12-12). Recommended stable tiebreak (non-blocking) in `src/pages/index.astro`: `(b.data.updated.getTime() - a.data.updated.getTime()) || a.id.localeCompare(b.id)`.
- Featured fallback to summary/textbook/why when `note` is unset: accepted.
- Bad refs throw: verified by test.
- TODO placeholders render: verified.

## Non-blocking notes (for the orchestrator)
1. CSS collision with T7: the `/* T7 */` block comes after T8 and redefines `.plain-list { margin: 0; }`. That cancels T8's `margin-bottom: var(--space-4)`. T7 also repeats `.meta` with the same values. Remove the duplicates when both tasks are merged.
2. `public/cv.pdf` does not exist, so the CV link returns 404. This is content (also used by the footer), not T8 code.
3. The table caption "Five most recently updated notes" is wrong while there are fewer than 5 notes. Consider "Most recently updated notes".
4. The wireframe asks for "10 Dec" dates at 375px. The page shows ISO dates at every width, which makes the table scroll inside its region at 375px. This is allowed by the wireframe, but it is a small drift.
5. Career track order comes from data (`consulting` order 3, `investment-banking` order 4). Wireframe 3.5 lists Investment banking before Consulting. Krisna should decide in the data files.
6. Wireframe extras not in the card: skills linking to career sections, PDF size in link text, "undated" on next actions, PDF link on the Projects index. Optional later.
7. `getEntry(f.ref as never) as any` in `index.astro` drops type safety. It works fine at runtime.
8. Page titles hardcode "Krisna's study archive", which matches BaseLayout's fixed site name. They could come from `profile.name` later.
