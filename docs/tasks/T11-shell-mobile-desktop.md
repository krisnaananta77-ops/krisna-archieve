# T11: App shell for Android and desktop, motion, footer
Goal: Make the site feel like Krisna's own apps on Android and desktop: bottom dock nav on phones, top nav on desktop, short motion with tokens, page transitions, plus UI review fixes #4, #5, #9, #10, #11, #12, #15.
Depends on: T10, T12 (both edit `global.css`; run after them)
Context:
- Review: `docs/reviews/ui-review.md`. Design rules: `CLAUDE.md` "Tech rules" (serif headings, sans body, ONE accent, no glow, no glass/blur, no emoji).
- Reference patterns, taken from Krisna's apps (dash, VestTrack). Copy the behavior, NOT the glass look:
  - Phones (<= 700px): fixed bottom dock, `left/right: max(12px, env(safe-area-inset-left/right))`, `bottom: calc(12px + env(safe-area-inset-bottom))`, height 64px, 5 equal tabs, each an inline SVG line icon (stroke currentColor, 1.8, 22px) above a short label (12-13px). A sliding indicator under the active tab: `transform: translateX(calc(var(--i) * 100%))`, set `--i` from the active index in Nav.astro. Solid `var(--paper)` background, 1px `var(--rule)` border, radius 16px. No blur, no shadow glow (a plain 1px border only).
  - `main` gets bottom padding so the dock never covers content: `calc(96px + env(safe-area-inset-bottom))` on phones.
  - Desktop (> 700px): top nav row as now, single line, with the same sliding underline indicator.
  - Motion tokens in `:root`: `--t-fast: 150ms; --t-med: 250ms; --t-slow: 300ms; --ease-out: cubic-bezier(.22, 1, .36, 1);`. All transitions use them and live inside `@media (prefers-reduced-motion: no-preference)`. Keep the existing reduce block, and add `::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }` to it.
  - Hover styles only inside `@media (hover: hover)`. Buttons and dock tabs: `:active { transform: scale(.97); }` (no-preference only). `-webkit-tap-highlight-color: transparent` on dock tabs and buttons (focus ring stays).
  - Page transitions: CSS cross-document view transitions, no JS: `@view-transition { navigation: auto; }` inside the no-preference block; a short fade (`--t-med`) for `root`; give the dock and header `view-transition-name` so they stay still between pages.
- Android/desktop meta in `BaseLayout.astro`: `viewport-fit=cover` in the viewport meta; two `<meta name="theme-color">` with `media` for light (#F4F6F5) and dark (#13181D); `html { scrollbar-gutter: stable; }`; use `100dvh` with `100vh` fallback for body min-height.
Inputs: `src/layouts/BaseLayout.astro`, `src/components/Nav.astro`, `src/components/ThemeToggle.astro`, `src/styles/global.css`, `src/styles/print.css`, `src/content/profile/profile.json`, `src/content.config.ts`
Steps:
1. Nav.astro: build the dock/top nav described above. Labels: Home, Courses, Formulas, Careers, Projects. Keep `aria-current="page"`, `<nav aria-label="Main">`, real links. Icons are decorative (`aria-hidden="true"`). One markup for both sizes; CSS switches layout.
2. #5 + #15 ThemeToggle: short label "Dark" / keep `aria-pressed` and an accessible name "Dark mode" (e.g. `aria-label`). Render with `hidden`; the script removes `hidden`. `white-space: nowrap`.
3. #4 BaseLayout: read `linkedinUrl` and `cvUrl` from the profile entry (`getEntry('profile','profile')`), no hardcoded URL.
4. #10 Footer: hide the CV/LinkedIn pair on Home only (Home already shows them). Pass a prop (e.g. `showContactLinks={false}`) from `index.astro`; that is the only edit allowed in `index.astro`.
5. #11 "Last updated": the newest `updated` date across notes and `date` across projects, not the build date. Wrap in `<time datetime>`.
6. #12 Delete the "Built with Astro." line (GitHub username is unconfirmed, so no source link yet).
7. #9 Keep `--review` tokens, add a one-line comment: reserved for the Question Log.
8. print.css: hide the dock (`nav[aria-label="Main"]` already covered by `header nav`? check: the dock may live outside header; make sure it is hidden) and remove main bottom padding in print.
Output: `src/layouts/BaseLayout.astro`, `src/components/Nav.astro`, `src/components/ThemeToggle.astro`, `src/styles/global.css`, `src/styles/print.css`, one prop in `src/pages/index.astro`
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] At 360x780 and 412x915 (Android): dock fixed at bottom, 5 tabs, each >= 44px tall, labels on one line, no horizontal scroll, last content not hidden behind the dock
- [ ] At 1280x800: single-line top nav, no dock
- [ ] Active indicator slides between tabs on navigation in Chrome (view transition) and is still with reduced motion emulated
- [ ] No transition longer than 300ms; all inside `prefers-reduced-motion: no-preference`
- [ ] axe: 0 violations on Home and a formula sheet at 360 and 1280 (light and dark)
- [ ] Theme toggle hidden without JS, works with JS, accessible name "Dark mode"
- [ ] No hardcoded LinkedIn/CV URL; footer date is newest content date
- [ ] Print preview hides the dock
- [ ] No blur, glow, gradient, or second accent color
Limits: Do not change page content, the heading scale, colors (except adding theme-color meta), or files not listed.
