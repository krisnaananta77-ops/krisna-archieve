# HANDOFF: UI fixes and Android/desktop shell, 2026-12-12

## Objective
Build Krisna's Study Archive (Astro, GitHub Pages) per `docs/PROMPT.md`; this session applied the UI review and phone/desktop support.

## Decisions (Krisna's own)
- Run all 16 fixes from `docs/reviews/ui-review.md`.
- Make it work on Android and desktop; borrow transitions, simplicity and ease of use from his apps (dash, VestTrack).
- Earlier decisions stand: see `claude/handoff/HANDOFF_2026-12-12_build.md`.

## Done
- UI audit: `docs/reviews/ui-review.md`.
- T10, T12: PASS. T11: REVISE, then PASS after orchestrator fix. Cards `docs/tasks/T10..T12-*.md`, reviews `docs/reviews/T10..T12-review.md`, log `docs/PROGRESS.md`.
- Phones (<=700px): bottom dock nav with sliding indicator; desktop: top nav. Motion tokens 150/250/300 ms, reduced-motion safe, CSS cross-page view transitions. theme-color, safe-area insets.

## Next tasks (in order)
1. Krisna checks the site on his Android phone (`npm run build` then `npx astro preview --host`, open the LAN URL): done when he OKs the dock and transitions or lists changes.
2. Krisna fills `docs/CONTENT-TODO.md` (17 TODO items) and adds `public/cv.pdf`.
3. Re-run Lighthouse mobile on Home and one formula sheet after T11 (last measured before T11).
4. Before deploy: `git init`, commit only when Krisna says, Pages source = "GitHub Actions".

## Key numbers and sources
| Item | Value | Source |
|---|---|---|
| axe violations after T11 | 0 in 8 runs (360/1280, light/dark) | `docs/reviews/T11-review.md` |
| Heading sizes at 360px | h1 31 / h2 25 / h3 20 px | `docs/reviews/T10-review.md` |
| Dock clearance | footer ends 52 px above dock at 360x780 | T11 re-check |

## Open questions
- My calls, not confirmed by Krisna (suggestions): footer CV/LinkedIn hidden on Home only; "Built with Astro." deleted, no GitHub link until username confirmed; `--review` token kept for Question Log.
- GitHub username in `astro.config.mjs` `site` still a guess (`krisnaananta`).
- Career track order (Consulting 3, IB 4 vs wireframe).
- Stray folder `C:\c\`: Krisna deletes by hand.

## Notes for next session
- Reviews: general-purpose agent, model opus; parallel reviewers use own `--outDir` and ports.
- Executors editing the same CSS file in parallel: tell them to use Edit, not whole-file rewrite scripts.
- View transitions only run in a visible browser pane.
- Not a git repo. Do not commit.
