# T17 review: Theme toggle label, header name, footer spacing, CSS cleanup

Verdict: **PASS**

Reviewed: `src/components/ThemeToggle.astro`, `src/styles/global.css` (BaseLayout.astro unchanged).
Build: `npx astro build --force --outDir <scratchpad>/dist-r17` passed, 7 pages.
Browser: headless Edge over CDP, `astro preview` on :4335, light and dark set by `prefers-color-scheme` emulation, axe-core from a scratchpad copy.

## Acceptance criteria
| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | `npm run build` passes | PASS | Forced build completed, 7 pages. |
| 2 | Light shows "Dark", click gives dark + "Light", reload keeps both | PASS | ThemeToggle.astro:24-25, 31-37. With OS light: "Dark" / "Switch to dark theme", then after a click `data-theme=dark`, body bg #13181D, "Light" / "Switch to light theme". Both survive reload. Same in reverse with OS dark. No `aria-pressed` set. |
| 3 | JS off: button hidden | PASS | ThemeToggle.astro:3 `hidden`, global.css:107. With scripts off: `hidden` set, `display:none`. |
| 4 | Both theme-color metas hold the chosen color after toggling | PASS | ThemeToggle.astro:15-20, 30, 35. After a click both are `#13181D` (dark) or `#F4F6F5` (light) with `media` removed. Also true on reload with a saved theme. With no saved theme the metas keep their original `media` attributes. |
| 5 | Site name on one line at 360/375, `scrollWidth == clientWidth` | PASS | global.css:83. At 18px, nowrap, the name is 1 line. Width is 360/360 and 375/375. |
| 6 | Footer link rows 44 px apart at 375 | PASS | global.css:120. Rows sit at top 676 and 720, so they are 44 px apart. Links are 44 px tall. |
| 7 | axe: 0 violations on Home at 375, light and dark | PASS | Run with wcag2a/aa, 21a/aa, 22aa and best-practice tags. Result: [] in both schemes. Also [] after toggling to the other theme (after a 2 s wait) and after reload. Courses and Formulas: []. |
| 8 | No T7/T8 comments in global.css | PASS | The comments are now Base, Skip link, Header, Buttons, Footer, "Lists, tables, entries" and "Courses and formula sheets". `--review` is kept (line 4). |

## Other checks
- Header overlap at 360 px on Home, with T16's role line: no overlap. The boxes are menu 16-60, name 76-254, toggle 272/275-344. All sit on one 44 px row.
- Keyboard: Tab order is skip link, menu, site name, theme toggle. Each shows a solid focus outline.
- `aria-pressed`: nothing in `src/` uses it any more, and its rule is gone.
- Label in name: the visible "Dark"/"Light" is part of its aria-label (WCAG 2.5.3 ok).
- Scope: only the 2 files changed. BaseLayout, pages and content are untouched. No new colors, fonts or dependencies. The two hex values in the script are the existing paper tokens, as the card asked.
- Design rules: no emoji, gradients or glow.

## Fix list
None.

## Open risks (non-blocking)
1. With no saved choice, the label does not update if the OS scheme changes while the page is open (no `matchMedia` change listener). It is correct again after reload.
2. The theme-color hex values in ThemeToggle.astro:8 copy the `--paper` tokens. If the tokens change, change these too.
3. An axe run started 400 ms after a toggle flagged color-contrast on 10 nodes. This was a transition artifact: body has `transition: all`. It is clean after 2 s.
