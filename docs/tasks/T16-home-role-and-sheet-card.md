# T16: Role line on Home, plain formula sheet card
Goal: Show Krisna's role under his name on Home, and stop the formula sheet card from acting clickable when only its button is a link.
Depends on: none
Context: Audit findings #4 and #6 in `docs/reviews/UI-audit-2026-12-12.md`. Project rules in `CLAUDE.md`. How Krisna edits content: `docs/CONTENT-GUIDE.md`.
Inputs: `src/content.config.ts` (profile schema, line ~100), `src/content/profile/profile.json`, `src/pages/index.astro`, `src/pages/formulas/index.astro`, `docs/CONTENT-GUIDE.md`.
Steps:
1. Add an optional string field `role` to the profile schema in `src/content.config.ts`.
2. Set `"role": "Actuarial Science student, President University"` in `profile.json` (Krisna may change it later).
3. In `src/pages/index.astro`, render `role` directly under the h1 when present, as a `<p class="role">` styled with color `var(--ink)`, `font-size: 1.125rem`, `margin-top: calc(-1 * var(--space-2))` so it sits close to the name. Use a scoped `<style>` in that page. Keep the order: h1, role, bio.
4. In `src/pages/formulas/index.astro`, delete the `.sheet-card:hover` rule and the `.sheet-card:active` scale rule, and drop `transform` from the `.sheet-card` transition (keep the button's own hover from global CSS).
5. Add one line about `role` to the profile section of `docs/CONTENT-GUIDE.md`.
6. Run `npx astro build --force`.
Output: changes to the 5 input files only.
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] Built Home (`dist/index.html`) has the role text right after the h1
- [ ] Removing `role` from profile.json still builds and Home shows no empty `<p>`
- [ ] No `:hover` or `:active` rule targets `.sheet-card` in `src/pages/formulas/index.astro`
- [ ] Contrast of the role text is at least 4.5:1 in light and dark (it uses `--ink`)
- [ ] Content comes from src/content/, not hardcoded in components
Limits: Do not touch `src/styles/global.css`, `src/components/ThemeToggle.astro`, `src/layouts/BaseLayout.astro` (T17 owns them). No commits.
