PASS

# T15 review: Hamburger menu, top left, all screens

Reviewer: fresh Opus reviewer, 2026-12-12. Build: `npx astro build --outDir .../scratchpad/rev-t15`, served with `astro preview --port 4415`, tested in a private Browser pane tab. The pane was hidden during testing, so transitions only advanced on screenshots; states were re-read after a frame was rendered.

| Criterion | Result | Evidence |
|---|---|---|
| Build passes (own outDir) | PASS | "6 page(s) built ... Complete!". Only warnings are empty `notes`/`projects` collections (T14 content state, not T15). |
| 360x780: button top left, no dock, no h-scroll | PASS | Button at (16,22) 44x44, first child of `.header-row`; 0 elements matching `dock`/`.nav-indicator`; body padding-bottom 0; no fixed/sticky elements; scrollWidth 360 == clientWidth 360. |
| 412x915 | PASS | Button (16,12) 44x44; scrollWidth 412 == clientWidth 412; no dock. |
| 1280x800 | PASS | Button (89,12) 44x44 (left edge of the 72rem shell); scrollWidth 1265 <= clientWidth 1280 (scrollbar-gutter); no dock. |
| Opens via click, modal, focus inside | PASS | After real click: `open: true`, `:modal` true, focus on `.menu-close`, `aria-expanded="true"`. Panel width 306px (85vw), final transform `none`. |
| Focus trap | PASS | 9 x Tab: Home, Courses, Formula Sheets, Insight Log, Career Tracks, Projects, Close menu, Home, Courses: never outside the dialog. |
| Esc closes, focus returns, aria-expanded syncs | PASS | After Esc: open false, focus on `.menu-button`, `aria-expanded="false"`, display none, body overflow visible. |
| Backdrop click closes | PASS | Click at viewport (340,400) closes; focus back on button; expanded false. Click on empty area inside panel (150,600) keeps it open. |
| Close button closes | PASS | Click on X: closed, focus on button, expanded false. |
| Link click navigates and closes | PASS | Click "Courses" -> `/krisna-archieve/courses/`, Courses has `aria-current="page"`, dialog closed. Back navigation (pageshow handler): dialog closed, expanded false, body overflow visible. |
| 48px links, current marked | PASS | All 6 links 48px tall; Home `aria-current="page"` with 3px accent left border (seen in screenshots). |
| Body does not scroll while open | PASS | With a 3000px spacer: wheel scroll while closed moved to 1000; while open scrollY stayed 0 (`body:has(dialog.site-menu[open]) { overflow: hidden }`, global.css:100). |
| Reduced motion: instant and works | PASS | grep: every `transition`, `@starting-style`, `@view-transition` is inside `@media (prefers-reduced-motion: no-preference)` (global.css:128-147); reduce block (149-152) forces none. Simulated by disabling all transitions: open gives display block, transform none, 0 animations immediately; close gives display none immediately; expanded resyncs; focus returns. |
| axe 0 violations: closed/open, light/dark | PASS | axe-core 4.14.1: closed dark 0, open dark 0, closed light 0, open light 0 (light via stored theme + reload). A first run that toggled the theme live while open reported color-contrast on nav links; this was mid-transition colour (pane hidden froze the 150ms colour transition) and disappeared on a clean load. |
| No JS: no dead button; site map works | PASS | Built HTML of all 6 pages: `<button ... class="menu-button" ... hidden>`; `.menu-button[hidden]{display:none}` (global.css:81). Footer `<nav class="site-map" aria-label="Site map">` with 6 links: `/`, `courses/`, `formulas/`, `careers/`, `projects/` exist in outDir; `insights/` does not exist yet (page owned by T14, not a T15 failure). |
| Print | PASS | print.css:8 hides `.menu-button, .site-menu, .site-map` (and `footer .site-links`). |
| No blur, glow, gradient, second accent, emoji | PASS | grep `blur|backdrop-filter|gradient|glow|box-shadow|text-shadow|drop-shadow` in src/styles, src/components, src/layouts: no hits. One accent per theme; backdrop is plain `rgb(26 36 48 / .5)`. No non-ASCII symbols in the 5 files. |
| Dock CSS, body padding, dock VT names, `.nav-indicator` removed; header VT kept | PASS | `grep -i "dock|nav-indicator" src/`: no hits. `.site-header { view-transition-name: site-header }` and `@view-transition { navigation: auto }` kept (global.css:143-144). |
| Scope: five input files only | PASS | Changes confined to Nav.astro, BaseLayout.astro (header/footer markup; frontmatter logic intact), ThemeToggle.astro, global.css, print.css. |

## Notes (non-blocking)
1. In dark mode the backdrop (`rgb(26 36 48 / .5)`, global.css:89) is barely distinguishable from the dark paper; the panel edge is only marked by the 1px rule. Consider a darker backdrop in dark mode (e.g. `rgb(0 0 0 / .5)`) in a later polish task.
2. `.nav-list a:hover { color: var(--ink) }` (global.css:125) is a no-op since links are already ink; hover feedback comes only from the global underline-thickness rule, which does not apply because nav links have no underline. Optional: give hover a visible change (e.g. underline or rule-colored left border).
