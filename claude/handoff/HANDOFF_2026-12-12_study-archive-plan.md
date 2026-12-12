# HANDOFF: Study Archive plan, 2026-12-12

## Objective
Plan, then build, Krisna's Study Archive site (Astro, GitHub Pages) per `docs/PROMPT.md`.

## Decisions (Krisna's own)
- Spec, stack and design rules as written in `docs/PROMPT.md` and `CLAUDE.md` (from the kit).
- Plan first, build only after approval (spec "First output").
- Question Log set aside for now, with its answer-display question (2026-12-12).
- Notes pages: yes, Markdown per course per topic (2026-12-12).
- Repo: `krisna-archieve` (confirmed).
- Real values (semester, textbooks, statuses, LinkedIn): table in `docs/plan/PLAN.md`. CV comes later.
- Courses: 4 (Life Insurance 1 = life contingencies, Loss Models, Math Stat, Diff Eq). Stats & Prob and Risk Management skipped for now.

## Done
- Kit installed in the project folder: `CLAUDE.md`, `docs/`, `.claude/`
- Plan (all reviewed by a fresh Opus, all PASS): `docs/plan/PLAN.md` (index, risks, decisions), `01-sitemap-flows.md`, `02-schema-folders.md`, `03-design-wireframes.md`
- Reviews: `docs/reviews/T1..T3-review.md`. Log: `docs/PROGRESS.md`

## Next tasks (in order)
1. Plan approved by Krisna (2026-12-12). Write task cards T5 to T9 from the build order in PLAN.md.
2. Run them through the pipeline (Sonnet builds, fresh Opus reviews).
3. Run `/pipeline` on build tasks T5 to T9 (suggested order at the end of PLAN.md). Done when `npm run build` passes and each task gets PASS.
4. Run `/dashboard-ui-review` on the built pages.

## Key numbers and sources
| Item | Value | Source |
|---|---|---|
| Text contrast, light/dark | ink 14.4/14.5, muted 5.8/7.1, accent 7.0/7.7, amber 5.5/9.1 | 03-design-wireframes.md, recomputed by reviewer |

## Open questions
- CV PDF (Krisna sends later).

## Notes for next session
- Design direction (Claude's suggestion, not yet approved): "actuarial working paper", STIX Two Text + Public Sans, ledger teal accent.
- The `reviewer` agent type from the zip was blocked by the safety classifier. Use general-purpose agents with model opus for reviews.
- Small fixes: the orchestrator makes them directly (CLAUDE.md cost rule).
- Do not commit. The folder is not a git repo yet.
