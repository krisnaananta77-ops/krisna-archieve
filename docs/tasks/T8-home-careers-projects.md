# T8: Home, Career Tracks and Projects pages
Goal: Build Home, Career Tracks and the Projects index and detail pages.
Depends on: T6 (can run in parallel with T7; do not touch T7's files)
Context:
- Wireframes: `docs/plan/03-design-wireframes.md` sections 3.1 (Home), 3.5 (Career Tracks), 3.6 (Projects); tokens and a11y sections 1 and 4.
- PLAN.md "Knock-on effects": Home "Recent work" table lists the 5 most recently updated NOTES (date, course, topic, link), not questions. No Question Log stats or links anywhere.
- PLAN.md carried fixes: Projects and Home footer frames match at 375px and 1280px.
- Layout and `withBase()` exist: `src/layouts/BaseLayout.astro`, `src/utils/withBase.ts`.
- Values that are `TODO(Krisna): ...` in data: render them as-is (they are visible placeholders by design); do not hide or replace them.
Inputs: `src/content/**` from T6.
Steps:
1. Replace `src/pages/index.astro`: name, bio, current semester, CV and LinkedIn links, Recent work table (5 newest notes, `<table>` with caption and `<th scope>`), and the 3 featured items from `profile.featured` resolved to their entries (project, course, career track) with links.
2. `src/pages/careers/index.astro`: one section per track sorted by `order`, each with `id` anchor, why, required skills, evidence (projectRef links resolved via collection; url links external), gaps, next actions. Empty evidence shows "No evidence yet." plainly.
3. `src/pages/projects/index.astro` (list: title, date, summary, skills) and `src/pages/projects/[slug].astro` (renders the Markdown body; `links.pdf` via `withBase()`).
4. Run `npm run build` and check at 375px and 1280px if a browser is available.
Output: `src/pages/index.astro`, `src/pages/careers/index.astro`, `src/pages/projects/index.astro`, `src/pages/projects/[slug].astro`, optional components in `src/components/` with new names only; style additions marked `/* T8 */`.
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] Home recent-work table shows notes sorted by `updated` desc, max 5
- [ ] Featured items resolve from `profile.json`; a bad ref fails the build (uses `reference()`/`getEntry` with a thrown error)
- [ ] No hardcoded content; no slogans, stat tiles, emoji, gradients
- [ ] Works at 375px with no horizontal scroll; one h1 per page; all internal links via `withBase()`
Limits: Do not touch courses, notes, formulas pages or FormulaCard (T7). No Question Log. No git commands.
Return: files changed, checks run, Uncertain (max 10 lines).
