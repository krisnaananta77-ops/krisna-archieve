REVISE

# T11 review: app shell for Android and desktop, motion, footer

Reviewer: fresh Opus reviewer, 2026-12-12. Build: `npx astro build --outDir <scratch>/rev-t11`, 19 pages, passes. Served with `astro preview` on port 4411; checked in the built-in browser (own tab). axe-core 4.14.1 (npm tarball) loaded from the scratch build folder.

## Criteria

| Criterion | Result | Evidence |
|---|---|---|
| `npm run build` passes | PASS | `astro build` (the `build` script) completed, 19 pages, no errors. |
| 360x780 and 412x915: dock fixed at bottom, 5 tabs | PASS | `.main-nav` computed `position: fixed`; rect 704-768 at 360x780, 839-903 at 412x915; left/right 12px; bg = `--paper`, 1px `--rule` border, `box-shadow: none`, `backdrop-filter: none`. 5 links. |
| Each tab >= 44px tall, labels on one line | PASS | Each tab 62px tall, 67px wide (360). Label box 16px tall = one line (line-height 15.6px), no overflow. |
| No horizontal scroll | PASS | `scrollWidth == clientWidth` (360/360, 412/412) on Home and /formulas/loss-models/. |
| Last content not hidden behind the dock | FAIL | Last element of `main` is clear (Home: bottom 557 vs dock top 704; loss-models: 640 vs 839). But the footer sits below `main` and is covered: at 360x780 Home scrolled to the bottom, "Last updated" p is at 726-748, inside the dock 704-768 (screenshot confirms only the footer rule shows). At 412x915 on /formulas/loss-models/, "Last updated" 809-831 is partly covered and the CV and LinkedIn links (839-883) are fully under the dock (839-903), so they cannot be tapped. Cause: the 96px safe padding is on `main`, not after the footer. |
| 1280x800: single-line top nav, no dock | PASS | `.main-nav` `position: relative`, 44px tall, all 5 links share one top (64), icons `display: none`, underline indicator 2px under the active tab (left 88.5 on Home, 344.5 on Formulas). |
| Active indicator slides on navigation; still with reduced motion | PARTIAL (env) | `--i` set from Nav.astro (Home 0, Formulas 2, prefix match works for /formulas/loss-models/). `@view-transition` parses as `CSSViewTransitionRule` inside the no-preference media rule (valid in conditional group rules). Clicking Home -> Formulas in the dock navigated correctly, but the console logged `InvalidStateError: Transition was aborted because of invalid state. Page already revealed`. The pane was hidden and the tab was in the background (CSS transitions also did not advance there), which skips view transitions, so this is most likely environmental; recheck in a visible Chrome tab. Reduced motion: by inspection all transitions and `@view-transition` sit in no-preference; the reduce block sets `animation: none` on all view-transition pseudos. |
| No transition > 300ms; all inside no-preference | PASS | global.css:143-152 only. Durations: `--t-fast` 150ms, `--t-med` 250ms, `--t-slow` 300ms, and 0s. No transition/animation in any .astro file. Hover rules in `@media (hover: hover)` (135-140). |
| axe: 0 violations, Home and formula sheet, 360 and 1280, light and dark | PASS | 8 runs (2 pages x 2 widths x 2 themes, theme set via localStorage then reload): 0 violations each. One earlier run right after clicking the toggle in the background tab showed color-contrast failures because the 150ms color transitions were frozen mid-way (no frames in a hidden pane); after reload it was 0. Not a code issue. |
| Theme toggle hidden without JS, works with JS, name "Dark mode" | PASS | Built HTML: `<button type="button" class="theme-toggle" aria-pressed="false" aria-label="Dark mode" hidden>Dark`; `.theme-toggle[hidden] { display: none }` (global.css:118). With JS: visible, 44px tall, click sets `aria-pressed="true"`, `data-theme="dark"`, localStorage "dark", body bg #13181D. Visible text "Dark" is contained in the name (WCAG 2.5.3 OK). |
| No hardcoded LinkedIn/CV URL | PASS | BaseLayout.astro:21-23 reads `cvUrl`, `linkedinUrl` from `getEntry('profile','profile')`; grep for linkedin.com / .pdf in layouts and components: none. |
| Footer date = newest content date | PASS | BaseLayout.astro:24-28 takes the max of notes `updated` and projects `date`; newest in src/content is 2026-12-12; built footer: `<time datetime="2026-12-12">2026-12-12</time>`. "Built with Astro." line removed. Home passes `showContactLinks={false}` (index.astro:46). |
| Print preview hides the dock | PASS | print.css:141 `header nav` and :145 `.main-nav { display: none !important }`; :144 `main { padding-bottom: 0 }`; print block comes after the 96px rule in the bundled CSS, so it wins. |
| No blur, glow, gradient, second accent | PASS | grep for blur/backdrop/gradient/box-shadow/glow/text-shadow/filter in global.css, print.css, components, layout: no hits. Only `--accent` used for active state and indicator; `--review` kept with the "reserved for the Question Log" comment (global.css:4). |
| Meta: viewport-fit, theme-color, scrollbar-gutter, dvh | PASS | BaseLayout.astro:34-36; global.css:37-38. |

## Fix list

1. `src/styles/global.css:40-42`: the dock covers the footer on phones ("Last updated" and the CV/LinkedIn links sit under the dock when scrolled to the bottom). Move the bottom clearance from `main` to the end of the page, for example `body { padding-bottom: calc(96px + env(safe-area-inset-bottom)); }` (or the same on `.site-footer`) inside `@media (max-width: 700px)`, and drop it from `main`. Then update `src/styles/print.css:144` to reset that same element's padding in print. Recheck at 360x780 and 412x915 that the last footer line ends above the dock top (704 and 839).
2. (Verify only, no code change expected) Recheck the Home -> Formulas dock navigation in a visible Chrome tab: the indicator should slide and the console should show no `InvalidStateError`. In this review the pane was hidden, so the result is inconclusive.

## Re-check by orchestrator, 2026-12-12
Fix 1 applied directly (small change rule): dock clearance moved from `main` to `body` (`global.css:41`), print reset moved to `body` (`print.css:10`).
- 360x780 Home, scrolled to bottom: last footer line bottom 652px, dock top 704px. No horizontal scroll.
- 360x780 dock tap Home -> Formulas in a visible pane: navigates, `aria-current` and `--i: 2` correct, no console errors.
Verdict after fix: PASS.
