# T15: Hamburger menu, top left, all screens
Goal: Replace the bottom dock and top nav with one menu button (three lines) at the top left that opens a side panel, on phones and desktop.
Depends on: none
Context: Krisna's decision (2026-12-12): three-line menu button top left, on all screen sizes; dock removed. Keep the motion rules from T11 (`docs/tasks/T11-shell-mobile-desktop.md`: motion tokens, everything inside `prefers-reduced-motion: no-preference`, hover only in `(hover: hover)`, no blur/glow/gradient, one accent). Another executor (T13) edits content and pages at the same time: do NOT touch `src/pages/**` or `src/content/**`.
Inputs: `src/components/Nav.astro`, `src/layouts/BaseLayout.astro` (header and footer markup only; leave the frontmatter data logic as is), `src/components/ThemeToggle.astro`, `src/styles/global.css`, `src/styles/print.css`
Steps:
1. Header row: [menu button] [site name] ... [theme toggle]. Menu button: `<button type="button" aria-controls="site-menu" aria-expanded="false" aria-label="Menu">` with an inline SVG of three lines (decorative, 24px, stroke currentColor), 44x44px minimum.
2. Panel: use a `<dialog id="site-menu" aria-label="Main menu">` opened with `showModal()` (native focus trap, Esc closes). Slides in from the left, width `min(20rem, 85vw)`, full height, `var(--paper)` background, 1px `var(--rule)` border on the right, `::backdrop` a plain semi-transparent ink (no blur). Inside: a close button (X icon, `aria-label="Close menu"`), then `<nav aria-label="Main">` with links in this order: Home, Courses, Formula Sheets, Insight Log (`insights/`), Career Tracks, Projects. Each link 48px tall, current page marked with `aria-current="page"` and a 3px accent bar on the left. Links via `withBase`.
3. Behavior: clicking a link, the backdrop, the close button, or Esc closes the panel; focus returns to the menu button; `aria-expanded` stays in sync. Body does not scroll while open.
4. Motion (no-preference only): panel `transform: translateX(-100%)` to `0` with `--t-slow var(--ease-out)`, backdrop fade `--t-med`. Use `@starting-style` plus `transition-behavior: allow-discrete` for open, or a class-based approach; closing must also animate or close instantly, never get stuck.
5. No JS: the button is `hidden` until the script runs; add a plain "Site map" link list in the footer (same 6 links) so every page is reachable without JS.
6. Remove all dock CSS, the `body` bottom padding for the dock, the dock view-transition names and the `.nav-indicator`. Keep the cross-page view transition and the header `view-transition-name`.
7. print.css: hide the menu button and the dialog; keep the footer site map hidden in print.
Output: the five input files only
Acceptance criteria:
- [ ] `npx astro build --outDir C:/Users/produ/AppData/Local/Temp/claude/s/638507801144/scratchpad/t15` passes (own outDir; T13 builds at the same time)
- [ ] At 360x780, 412x915 and 1280x800: menu button at top left, no dock, no horizontal scroll
- [ ] Panel opens, traps focus, closes on Esc, backdrop click, close button, and link click; focus returns to the button
- [ ] With reduced motion emulated, open/close is instant and works
- [ ] axe: 0 violations with the panel closed and open, light and dark
- [ ] Without JS: no dead button visible; footer site map links work
- [ ] No blur, glow, gradient, second accent, or emoji
Limits: Do not touch pages, content, or the heading scale.
