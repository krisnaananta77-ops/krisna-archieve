# T9: Deploy workflow, accessibility and Lighthouse pass
Goal: A GitHub Pages deploy workflow, and a verified accessibility and performance pass on all built pages.
Depends on: T7, T8
Context:
- Folder tree (`.github/workflows/deploy.yml`): `docs/plan/02-schema-folders.md` section 4. A11y rules: `docs/plan/03-design-wireframes.md` section 4. Targets: WCAG AA, Lighthouse 90+ (CLAUDE.md).
- PLAN.md carried fix: check the 375px nav does not wrap past its intended rows.
Inputs: the built site from T5 to T8.
Steps:
1. Write `.github/workflows/deploy.yml` using the official `withastro/action` and `actions/deploy-pages` (push to main + manual dispatch, Pages permissions).
2. `npm run build`, then serve `dist/` with `npm run preview`. Run Lighthouse (`npx lighthouse` in headless Chrome, mobile and desktop) on Home, Courses, one note, one formula sheet, Career Tracks, Projects. Run `npx @axe-core/cli` (or pa11y) on the same pages.
3. Fix only real failures (contrast, labels, landmarks, heading order, link names, image alt, font loading). Keep fixes small and inside existing files.
4. Write `docs/reviews/T9-audit.md`: table of page, Lighthouse perf/a11y/best-practices/SEO (mobile), axe violations before and after, and what was fixed.
Output: `.github/workflows/deploy.yml`, small fixes in existing `src/` files, `docs/reviews/T9-audit.md`.
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] Lighthouse mobile scores ≥ 90 in all four categories on every listed page, numbers recorded from real runs (or the tool failure stated plainly, never estimated)
- [ ] axe: 0 serious or critical violations
- [ ] Workflow file is valid YAML and uses Pages deploy, not a gh-pages branch push
Limits: No redesign, no new features, no token value changes. No git commands, no push.
Return: files changed, checks run, scores, Uncertain (max 10 lines).
