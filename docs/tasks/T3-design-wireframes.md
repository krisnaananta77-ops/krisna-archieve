# T3: Design system and page wireframes
Goal: Write the design tokens and a wireframe description for each of the six pages.
Depends on: none
Context: Spec `docs/PROMPT.md` ("Pages", "Design"). Rules `CLAUDE.md`. This is a plan document, no code. The planner has set this design direction. Follow it, do not replace it:

Direction: "an actuarial working paper". Like a well-set exam solution or an annual-report table, not a SaaS dashboard. Evidence of steady work is the hero, not slogans.
- Colors (light / dark):
  paper #F4F6F5 / #13181D. ink #1A2430 / #E4E8EB. muted #566170 / #9AA5B1. rule #CDD3D8 / #2C353E.
  accent "ledger teal" #0D5E57 / #6BB8AE (links, focus ring, current-nav marker only).
  Semantic colors, used only for status: review = amber #8A5A00 / #E0B25C, solved = ink (no color, since solved is the normal state).
- Type: headings in STIX Two Text (it matches KaTeX math, so formulas and headings read as one system). Body and UI in Public Sans. Self-host both as WOFF2. Scale (rem): 0.875 / 1 / 1.25 / 1.563 / 1.953 / 2.441. Body line-height 1.6. Text column max 68ch. Every number uses `font-variant-numeric: tabular-nums`.
- Layout: left-aligned single column (max 72rem shell, 68ch prose). Tables run full width and scroll horizontally on small screens. Radius 4px on inputs and buttons only. Content blocks get no radius, no shadow.
- Banned (CLAUDE.md plus planner): purple gradients, emoji, glow, stock art, uppercase tracked eyebrow labels, "A · B · C" meta strings, arrows appended to link text, identical icon-number-label card grids, hover scale, entrance animations on scroll.
- Home hero: name, one-line bio, current semester, then a "Recent work" ledger: the 5 latest Question Log rows (date, course, topic, status) as a compact table, with totals under it ("<n> questions logged, <n> marked for review"). No big-number stat tiles.

Inputs: docs/PROMPT.md, CLAUDE.md
Steps:
1. Write the token table (color, type, spacing on a 4px scale: 4/8/12/16/24/32/48/64, radius, focus ring 2px accent with 2px offset).
2. For each page (Home, Courses, Question Log, Formula Sheets, Career Tracks, Projects): an ASCII wireframe at 375px and one at 1280px. Then 3 to 6 bullets: content order, what is largest, interactions, empty state text.
3. Courses: stacked full-width course entries, not a grid of identical tiles. Each shows title, status, textbook, topics, and three links: Notes, Formulas, Questions (filtered).
4. Question Log: search box plus filters (course, topic, error type, status). The filter state lives in the URL query string, so a link can share a filtered view. Columns follow PROMPT.md. On mobile, each row becomes a stacked block, OR the table scrolls horizontally with the first column sticky. Pick one and say why. Answers can be hidden behind a "Show answer" toggle (a `<button>` with aria-expanded) so Krisna can self-test. Give empty-state copy for "no results" that names the active filters and offers "Clear filters".
5. Formula Sheets: per-course page with formula, meaning, glossary. Print stylesheet rules: hide nav, black on white, avoid page breaks inside a formula block, show URLs after links.
6. Accessibility notes: contrast pairs to verify (state each ratio you claim, computed with the WCAG formula), keyboard order, skip link, reduced motion, dark mode via `prefers-color-scheme` plus a manual toggle stored in localStorage.
Output: `docs/plan/03-design-wireframes.md` only.
Acceptance criteria:
- [ ] All six pages have both a 375px and a 1280px wireframe
- [ ] Every banned item above is absent from the wireframes and copy
- [ ] Every contrast ratio stated is correct to 1 decimal place (ink/paper, muted/paper, accent/paper, review amber/paper, in light and dark)
- [ ] Question Log spec covers search, 4 filters, URL state, empty state, answer toggle
- [ ] Copy is plain sentence case. No slogans like "Unlock your potential"
Limits: Do not change the palette or fonts. If a contrast pair fails AA, report it under "Uncertain" and propose the nearest passing hex. Write no other file. No code beyond CSS snippets for print and tokens.
Return: output path, a 3-line summary, anything uncertain.
