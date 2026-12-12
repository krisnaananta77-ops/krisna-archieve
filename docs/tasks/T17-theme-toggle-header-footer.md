# T17: Theme toggle label, header name, footer spacing, CSS cleanup
Goal: Make the theme button say what it will do, keep the browser bar color in step with it, fit the site name on one line at 360 to 375 px, tighten footer link rows, and tidy global CSS.
Depends on: none
Context: Audit findings #5, #7, #8, #9, #10 in `docs/reviews/UI-audit-2026-12-12.md`. Project rules in `CLAUDE.md`. Colors are tokens at the top of `src/styles/global.css`.
Inputs: `src/components/ThemeToggle.astro`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`.
Steps:
1. ThemeToggle: the visible text shows the action: "Dark" when the page is light, "Light" when the page is dark. Remove `aria-pressed`; set `aria-label` to "Switch to dark theme" / "Switch to light theme" to match. Remove the now unused `button[aria-pressed="true"]` rule in global.css only if nothing else uses aria-pressed (grep `src/`).
2. ThemeToggle: on click (and on load when `data-theme` is set), set every `<meta name="theme-color">` content to `#13181D` for dark and `#F4F6F5` for light, and drop their `media` attribute so the chosen theme wins. With no saved choice, leave the metas as they are.
3. Site name (`.site-name` in global.css): at widths under 400 px use `font-size: 1.125rem` and `white-space: nowrap`; check the name, menu button and theme button fit on one row at 360 px with no horizontal scroll. If it still does not fit, report it, do not shorten the text.
4. Footer: `.site-links { row-gap: 0; }` so link rows are 44 px apart; keep 44 px tap targets.
5. global.css: replace task-named section comments (`/* T7 */`, `/* T8 */`) with component names (e.g. `/* Lists, tables, entries */`, `/* Courses and formula sheets */`). Keep `--review` (Krisna has not decided on the Question Log).
6. Run `npx astro build --force`.
Output: changes to the 3 input files only.
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] In light mode the button reads "Dark"; after a click the page is dark and it reads "Light"; reload keeps both
- [ ] With JS off, the button stays hidden (as now)
- [ ] After toggling, both theme-color metas hold the chosen theme's color
- [ ] At 360 px and 375 px the site name is one line and `scrollWidth == clientWidth`
- [ ] Footer link rows are 44 px apart at 375 px
- [ ] axe-core finds 0 violations on Home at 375 px, light and dark
- [ ] No `T7`/`T8` comments remain in global.css
Limits: Do not touch `src/pages/`, `src/content/`, `src/content.config.ts` (T16 owns them). No new colors, fonts or dependencies. No commits.
