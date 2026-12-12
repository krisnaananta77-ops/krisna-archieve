# HANDOFF: Revision (menu, Insight Log, PDF sheets, empty content), 2026-12-12

## Objective
Build Krisna's Study Archive (Astro, GitHub Pages) per `docs/PROMPT.md`; this session did the UI fixes and Krisna's revision.

## Decisions (Krisna's own)
- All 16 UI review fixes; site must work on Android and desktop.
- Add Insight Log: dated entries (title, date, tags, short Markdown).
- Formula sheets = PDFs Krisna uploads, plus a cover image he uploads (optional). Card look like his friend's archive.
- Delete all content in Courses, Notes, Formulas, Career Tracks, Projects; Krisna fills them himself. Courses split into Actuarial and Investment.
- Menu: three-line button top left, on all screens (dock removed).

## Done
- T10 to T15 all PASS: cards `docs/tasks/T10..T15-*.md`, reviews `docs/reviews/T10..T15-review.md`, log `docs/PROGRESS.md`.
- Old content backed up: `backup/content-2026-12-12/` (18 files).
- How to add content: `docs/CONTENT-GUIDE.md`. Remaining items: `docs/CONTENT-TODO.md`.
- Clean build: 7 pages, empty states everywhere.

## Next tasks (in order)
1. Krisna adds content with `docs/CONTENT-GUIDE.md` (PDFs in `public/formula-sheets/`, covers in `public/formula-sheets/covers/`), bio, `public/cv.pdf`.
2. Krisna checks on his phone: `npm run build; npx astro preview --host`, open the Network URL.
3. Re-run Lighthouse mobile on Home and Formula Sheets (last measured before T11).
4. Before deploy: `git init`, commit only when Krisna says, Pages source = "GitHub Actions".

## Key numbers and sources
| Item | Value | Source |
|---|---|---|
| axe after T14/T15 | 0, light and dark, menu open/closed | `docs/reviews/T14-review.md`, `T15-review.md` |
| Formula grid | 1/2/4 columns at 360/768/1280 | `T14-review.md` |

## Open questions
- Suggestions by Claude, not confirmed: footer CV/LinkedIn hidden on Home; "Built with Astro." deleted; `--review` token kept.
- GitHub username in `astro.config.mjs` `site` is a guess (`krisnaananta`).
- Stray folder `C:\c\`: Krisna deletes by hand.

## Notes for next session
- After deleting the last item of a collection, build with `npx astro build --force` (stale cache).
- Reviews: general-purpose agent, model opus, own `--outDir` and port; test data named `test-*`, removed after.
- axe-core is not in the project; reviewers used a scratchpad copy.
- Not a git repo. Do not commit.
