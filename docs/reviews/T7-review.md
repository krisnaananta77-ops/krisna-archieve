# T7 review: Courses, Notes and Formula Sheets pages

Verdict: **PASS**

Reviewer: fresh Opus reviewer, 2026-12-12. Build run with `npx astro build --outDir <scratch>/t7-dist`. Checked in the browser on port 4331 at 375px, 1280px and 800px, in dark mode (system) and with the print rules applied.

## Acceptance criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Build passes; 4 course, 4 note, 4 formula sheet pages | PASS | 19 pages built, no errors. `/courses/<4 ids>/`, `/notes/<course>/<topic>/` x4, `/formulas/<4 ids>/`, plus both index pages. The only warning is Astro's markdown plugin deprecation, which comes from the config and is not T7's. |
| 2 | All content from `src/content/`, nothing hardcoded per course | PASS | Searched the T7 files for course names: nothing found. Everything comes from `getCollection('courses' / 'notes' / 'formulas')`. Empty states are present for topics, notes and formulas. |
| 3 | KaTeX CSS only on note and formula pages | PASS | `katex.min.css` link appears in the 4 note pages and 4 sheet pages only. It is absent from both index pages, the course pages, Home, Careers and Projects (`math` prop in BaseLayout). |
| 4 | 375px, no horizontal page scroll; wide math scrolls in its own focusable region | PASS | At 375px, `scrollWidth` equals 375 on the courses index, the course detail, 2 notes, the formulas index and the Loss Models sheet. On that sheet, 3 of 6 `.formula-scroll` regions overflow on their own (417, 606 and 378 against 343). Each has `tabindex="0"`, `role="group"` and an `aria-label`. At 1280px nothing overflows and the sticky index is 14rem (224px). |
| 5 | One h1, headings in order, internal links via `withBase()` | PASS | Exactly one `<h1>` on all 18 built pages. Sheet order: h1 > h2 (index) > h2 topic > h3 formula. Course detail: h1 > h2 Notes > h3 > h2 Topics. No root-relative or bare internal hrefs; all are `/krisna-archieve/...`. Fragment links (`#topic-n`) are correctly left without the base. |
| 6 | Print preview: black on white, no nav or buttons | PASS | The `@media print` rules were applied as screen CSS with `data-theme="dark"` set. Results: body is rgb(0,0,0) on rgb(255,255,255); header nav, theme toggle, Print button, "All formula sheets" link, sheet index and footer links are all `display:none`; `.formula-block` has `break-inside: avoid`. The screenshot reads cleanly. `print.css` comes after the token CSS in the bundle (byte 7826 against 1080), so the T3 carry-over is fixed. |

## A11y and other checks
- Landmarks: header, `nav[aria-label=Main]`, main, `nav[aria-label="On this sheet"]`, footer. OK.
- Link names: Notes and Formulas links have `aria-label="Notes for <course> (<n>)"` and `"Formulas for <course>"`. The visible text is contained in the label. OK.
- KaTeX: formula cards use `output: 'mathml'`. Native `<math>` is present (52 on the Loss Models sheet), with no `katex-error`. Notes use rehype-katex's default output (HTML plus MathML). OK.
- Dark mode: computed colors match the tokens (ink #E4E8EB and accent #6BB8AE on #13181D, muted #9AA5B1). The ratios in the plan section 4.1 apply. Muted is used only at 0.875rem or larger. OK.
- Print button: `hidden` in the markup and shown by the script, so it never appears without JS (card step 5). OK.

## Deviations judged
1. Sheets grouped by the formula's `topic` (h2 = topic, h3 = name): accepted. The orchestrator asked for it, the card says "grouped by `topic`", and the heading order stays valid.
2. Glossary as a `<dl>` per card instead of a sheet-wide table: accepted. Card step 4 asks for exactly this, and step 5 does not ask for a sheet-wide table. The wireframe's extra "Notation glossary" table is not built. That is a small gap from the wireframe but not from the card.
3. Print button hidden in markup and shown by script: accepted. This is what "hidden without JS" means.

## Non-blocking notes (for a later task)
1. **Display math in notes renders inline.** All 4 notes write `$$...$$` on a single line, and remark-math treats that as inline math. So "Key formula" and the worked-example equation are inline, with no `.katex-display`, and wrap at 375px. Fix in the note files (T6 content): put `$$` on its own line before and after the formula. Once that is done, `.note-body .katex-display` will scroll sideways but has no `tabindex` or `aria-label`, which plan section 4.2 requires. Add a small rehype step, or wrap display math, to give it `tabindex="0"` and a label.
2. The "All formula sheets" link sits in `<p class="print-button">` only so that it hides in print. A separate `no-print` class (in `print.css`, marked `/* T7 */`) would be clearer.
3. Formula cards are MathML-only, so they render in the browser's native math font (Cambria Math on Windows), not KaTeX/STIX. The KaTeX CSS on sheet pages is then mostly unused. Consider `output: 'htmlAndMathml'` so sheets match the notes and the serif headings. Check that print still looks right if you change it.
4. The courses index is sorted by title (as the card says). The wireframe said data order. Fine; just noting the difference.
5. The topic anchors are `topic-1..n` and the card ids are formula ids. A formula id of the form `topic-<n>` would clash. Unlikely, but a `t-` or slug-based prefix would rule it out.
