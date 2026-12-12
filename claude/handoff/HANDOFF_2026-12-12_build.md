# HANDOFF: Study Archive build, 2026-12-12

## Objective
Build Krisna's Study Archive site (Astro, GitHub Pages) per `docs/PROMPT.md` and `docs/plan/PLAN.md`.

## Decisions (Krisna's own)
- Spec, stack, design rules: `docs/PROMPT.md`, `CLAUDE.md`. Plan approved 2026-12-12.
- Question Log set aside for now (with its answer-display question).
- Notes: Markdown per course per topic. 4 courses only (Life Insurance 1, Loss Models, Math Stat, Diff Eq).
- Repo `krisna-archieve`. Real values: `docs/plan/PLAN.md`, "Real values". CV comes later.

## Done
- T5 to T9 built (Sonnet) and reviewed (fresh Opus). Cards: `docs/tasks/T5..T9-*.md`. Reviews: `docs/reviews/T5..T9-review.md`, `T9-audit.md`. Log: `docs/PROGRESS.md`.
- 19 pages build (`npm run build`). Lighthouse mobile 98 to 100 in all 4 categories, axe 0 violations (T9, re-measured by reviewer).
- Astro 6.4.8, not 7: Astro 7's native binary is blocked by Windows Application Control on this PC.
- Deploy workflow: `.github/workflows/deploy.yml` (Node 24 pinned).

## Next tasks (in order)
1. `/dashboard-ui-review` on the built pages: input `src/pages/`, `src/components/`, `src/styles/`; output scored audit with file:line fixes; done when the audit is saved to `docs/reviews/ui-review.md` and Krisna picks which fixes to run.
2. Run the chosen fixes through `/pipeline` (max 2 loops each).
3. Krisna fills `docs/CONTENT-TODO.md` (17 `TODO(Krisna)` items: bio, career "why", LSIP details) and adds `public/cv.pdf`.
4. Before deploy: `git init`, commit (only when Krisna says), GitHub Pages source = "GitHub Actions".

## Key numbers and sources
| Item | Value | Source |
|---|---|---|
| Lighthouse mobile | 98 to 100, all categories, 6 pages | `docs/reviews/T9-audit.md`, `T9-review.md` |
| axe violations | 0 at 375 and 1280px | same |

## Open questions
- GitHub username: `site` in `astro.config.mjs` uses `krisnaananta` as a guess (suggestion, unconfirmed).
- Career track order: data has Consulting 3, IB 4; wireframe has the reverse.
- Footer "Source on GitHub" line: in plan 03, left out by T5 card.
- Stray folder `C:\c\` (18 duplicate content files from a T6 path bug): Krisna deletes it by hand.

## Notes for next session
- Use general-purpose agents with model opus for reviews (`reviewer` type was blocked before).
- Parallel reviewers: build to separate `--outDir` and preview ports.
- After changing a rehype plugin, delete `node_modules/.astro`.
- Markdown `remarkPlugins`/`rehypePlugins` config is deprecated in Astro 6: migrate later.
- Do not commit. Not a git repo yet.
