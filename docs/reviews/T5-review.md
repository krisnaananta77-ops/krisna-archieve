# T5 review: project setup and layout shell

Reviewed: the 14 changed files plus `package-lock.json`, checked against `docs/tasks/T5-setup-shell.md`, `CLAUDE.md`, `docs/plan/03-design-wireframes.md` (sections 1, 2, 4) and `docs/plan/02-schema-folders.md` (section 4).
Method: `npm run build`, a read through the built `dist/` HTML and CSS, and a live check in the browser pane against `astro preview` (theme toggle, reload, skip link, 320px viewport, network resources).

## Verdict: PASS

## Acceptance criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | `npm run build` passes | PASS | Astro 6.4.8 built 2 pages (`/index.html`, `/404.html`) in about 2.3s. The only warning is the deprecation of `markdown.remarkPlugins`/`rehypePlugins` config. It is not an error. Astro 6 is accepted instead of Astro 7 because of the Windows Application Control block. |
| 2 | Token CSS matches 03 §1.4 exactly (both modes) | PASS | Lines 1-31 of `src/styles/global.css` match the 1.4 block character for character: light `:root`, dark rules inside `@media screen` for both the system and `[data-theme="dark"]` cases, body, headings, `:focus-visible`. Live check: body background was `rgb(19,24,29)` (#13181D) in dark and `rgb(244,246,245)` (#F4F6F5) in light. |
| 3 | No third-party font host; fonts from `@fontsource` | PASS | `dist/` has no `fonts.googleapis`/`gstatic`. All `url()`s point to `/krisna-archieve/_astro/*-latin-{400,600}-normal.*`. The live page fetched only the CSS and two local WOFF2 files. KaTeX CSS is not linked on index or 404, and is emitted to `_astro/katex.min.*.css` with base-prefixed font URLs for when `math` is true. |
| 4 | Internal hrefs go through `withBase()`; built links start with `/krisna-archieve/` | PASS | Every href in `index.html` and `404.html` is `/krisna-archieve/...` (favicon, CSS, site name, 5 nav links, cv.pdf, 404 home link), plus `#main` and the external LinkedIn link. `withBase` strips duplicate slashes and passes http(s) URLs through unchanged. |
| 5 | Theme toggle: `data-theme` on `<html>`, `aria-pressed` reflects state, survives reload, no flash | PASS | Live check with the system set to dark and no stored value: `aria-pressed="true"`. Click 1 set `data-theme=light`, pressed `false`, stored `light`. Click 2 set `dark`, pressed `true`, stored `dark`. After reload the stored `light` was applied and pressed was `false`. The inline `is:inline` script sits in `<head>` before the stylesheet link, and both `getItem` and `setItem` are in try/catch, so the toggle still works for the current page when localStorage throws. |
| 6 | Skip link first focusable, targets `<main id="main" tabindex="-1">`; one h1 per page | PASS | The first Tab focused "Skip to main content", shown at the top left with the accent focus ring. Enter moved focus to `MAIN#main`. Index and 404 each have exactly one `<h1>`. |
| 7 | No gradients, shadows, glow, emoji | PASS | No `gradient`, `shadow`, `glow` or `blur` in `src/`. No emoji in the source or the favicon (plain "K", #0D5E57). |

## Other checks

- Nav has 5 links, no Question Log, `aria-label="Main"` and `aria-current="page"` (on Home for index). At 320px it lays out as 3 + 2 with no hamburger and no horizontal overflow (`scrollWidth` = 320).
- Touch targets: nav links, site name, toggle and footer links are 44px tall on mobile.
- Print stylesheet is bundled after global CSS. It hides the nav, toggle, skip link and footer links. The site-name link gets no URL suffix.
- Reduced-motion rule is present. The only transition is 100ms color/border on buttons, which matches 4.3.
- `tsconfig.json` extends `astro/tsconfigs/strict`. `.gitignore` is correct. `docs/`, `.claude/`, `claude/` and `CLAUDE.md` are untouched. `package-lock.json` is present.
- Out-of-scope limits respected: no content collections, no deploy workflow, no Question Log.

## Minor notes (non-blocking)

1. At 320px, "Formula Sheets", "Career Tracks" and the "Dark mode" button wrap onto two lines. Nothing overflows, but it looks cramped. Option: on mobile use `column-gap: var(--space-4)` on `.nav-list` and `white-space: nowrap` on the toggle (`src/styles/global.css`).
2. When no theme is stored, `aria-pressed` does not update if the OS theme changes while the page is open. Option: add a `matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync)` in `ThemeToggle.astro`.
3. The `@fontsource` CSS also lists WOFF fallbacks, and those files are emitted to `dist/`. Browsers fetch only the WOFF2 files, so there is no runtime cost, but strictly this is not "WOFF2 only".
4. `/krisna-archieve/cv.pdf` returns 404 until Krisna adds `public/cv.pdf`. This was expected.
5. The footer reads "Built with Astro." as the card asks. 03 §2 also says "Source on GitHub". The orchestrator should decide whether to add it once the repo URL is confirmed.
6. The build date is in UTC (`toISOString`). Near midnight in WIB (UTC+7) it can show the previous day.
7. The markdown plugin config deprecation should be migrated when T6/T7 first render Markdown math, or when moving to Astro 7.
8. Without JavaScript, the toggle button renders but does nothing. This is acceptable because the system theme still applies.
9. `main:focus { outline: none; }` removes the ring on the skip-link target only. This is a common pattern and does not affect interactive controls.
10. The `site` value `https://krisnaananta.github.io` is still unconfirmed, as the card notes.
