# T7: Courses, Notes and Formula Sheets pages
Goal: Build the Courses index, course detail, note pages, Formula Sheets index and printable per-course formula sheets.
Depends on: T6
Context:
- Wireframes: `docs/plan/03-design-wireframes.md` sections 3.2 (Courses) and 3.4 (Formula Sheets); tokens and a11y sections 1 and 4. Ignore every Question Log element and every "Questions" link (Question Log is out). Drop the Statistics & Probability sample row.
- Notes route: `docs/plan/02-schema-folders.md` section 2b (`src/pages/notes/[...id].astro`).
- Layout, nav and `withBase()` already exist from T5: `src/layouts/BaseLayout.astro`, `src/utils/withBase.ts`.
- Non-blocking fixes carried from T3 (PLAN.md, last section): print CSS after token CSS; formula sheets index frame must match at 375px and 1280px.
Inputs: `src/content/**` from T6.
Steps:
1. `src/pages/courses/index.astro`: one entry per course (title, status word, textbook, topics, links to its notes and formula sheet). Sorted by title.
2. `src/pages/courses/[slug].astro`: course detail with the list of its notes (title, updated date, summary), topics and a link to its formula sheet.
3. `src/pages/notes/[...id].astro`: renders a note (`math` on), shows course link, updated date.
4. `src/components/FormulaCard.astro` (name, KaTeX display render of `latex` at build time via `katex.renderToString` with MathML output, `meaning` with inline math rendered, glossary as `<dl>`). Wide formulas sit in a scroll region with `tabindex="0"` and `aria-label`.
5. `src/pages/formulas/index.astro` (course picker) and `src/pages/formulas/[course].astro` (sheet, grouped by `topic`, a "Print or save as PDF" button that calls `window.print()`, hidden without JS). Print: black on white, no nav, each card avoids page breaks.
6. Run `npm run build` and check the built pages at 375px and 1280px in a browser if available (no horizontal page scroll).
Output: the page and component files above; small additions to `src/styles/global.css` or `print.css` only if needed (mark them with a comment `/* T7 */`).
Acceptance criteria:
- [ ] `npm run build` passes; 4 course pages, 4 note pages, 4 formula sheets built
- [ ] All content comes from `src/content/`, nothing hardcoded per course
- [ ] KaTeX CSS loads only on note and formula pages
- [ ] Works at 375px with no horizontal page scroll; wide math scrolls inside its own focusable region
- [ ] One h1 per page, headings in order, all internal links via `withBase()`
- [ ] Print preview of a formula sheet: black on white, no nav or buttons
Limits: Do not touch Home, Career Tracks, Projects (T8). No Question Log. Do not change token values. No git commands.
Return: files changed, checks run, Uncertain (max 10 lines).
