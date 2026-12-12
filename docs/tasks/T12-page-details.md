# T12: Back links, print and formula sheet details
Goal: Fix spacing, print and sticky-index details on inner pages (UI review fixes #6, #7, #8, #14).
Depends on: none
Context: `docs/reviews/ui-review.md`. Another executor (T10) edits the heading lines (25-45) and `.plain-list > li > h3` / `.formula-block h3` in `global.css` at the same time: edit ONLY the rules named here, and re-read the file right before each edit.
Inputs: `src/pages/courses/[slug].astro`, `src/pages/formulas/[course].astro`, `src/pages/notes/[...id].astro`, `src/pages/projects/[slug].astro`, `src/styles/print.css`, `src/styles/global.css`
Steps:
1. #6 Add class `backlink` to the first `<p>` (the "All courses" / "All formula sheets" / course name / "All projects" link) on the four pages above. In `global.css` add `.backlink { margin: var(--space-5) 0 0; }` and make the h1 that follows sit closer: `.backlink + h1 { margin-top: var(--space-3); }`.
2. #7 `formulas/[course].astro:28`: the back link must not use class `print-button`. Use `class="backlink no-print"`. In `print.css` line 7-8 add `.no-print` to the hidden list. Keep `.print-button` on the real print button.
3. #8 `print.css:10`: replace `.glossary tr` with `.formula-glossary`.
4. #14 `global.css` `.sheet-index` sticky rule (>=960px): add `max-height: calc(100vh - var(--space-6)); overflow-y: auto;`.
Output: the six files above, only the parts named
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] On each of the four page types, the back link has >= 24px gap to the header rule at 360px
- [ ] Print preview (emulate print media) of a formula sheet hides the back link, nav, toggle, print button
- [ ] `print.css` has no selector that matches nothing (`.glossary` gone)
- [ ] Sticky index on a formula sheet at 1280x600 scrolls inside itself if taller than the viewport
- [ ] Content comes from src/content/, not hardcoded in components
Limits: Do not touch header, nav, footer, BaseLayout, Home, Courses index, or heading font sizes.
