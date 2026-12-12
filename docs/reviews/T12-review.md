PASS

# T12 review: Back links, print and formula sheet details

Reviewer: fresh Opus reviewer, 2026-12-12. Build was output to a scratch folder and served with `astro preview` on port 4412. Checks ran in the built-in browser.

## Step check
| Step | Result | Evidence |
|---|---|---|
| 1 `.backlink` on 4 pages + CSS | Done | `courses/[slug].astro:23`, `formulas/[course].astro:28`, `notes/[...id].astro:19`, `projects/[slug].astro:17`; `global.css:158-159` |
| 2 back link not `print-button`; `.no-print` hidden | Done | `formulas/[course].astro:28` `class="backlink no-print"`; `.print-button` kept on the real button at line 32; `print.css:7` lists `.no-print` |
| 3 `.glossary tr` replaced | Done | `print.css:10` `.formula-glossary`; class exists at `FormulaCard.astro:38` |
| 4 sticky index max-height/overflow | Done | `global.css:163` |

## Acceptance criteria
| Criterion | Result | Evidence |
|---|---|---|
| `npm run build` passes | PASS | `astro build --outDir <scratch>/rev-t12`: 19 pages built, "Complete!", no errors |
| Back link >= 24px gap to header rule at 360px (4 page types) | PASS | At 360x780, measured backlink top minus header bottom (border included): course `differential-equations` 24px, formula sheet 24px, note `integrating-factor` 24px, project `lsip-equity-research` 24px. The following h1 has margin-top 12px on all four |
| Print emulation of formula sheet hides back link, nav, toggle, print button | PASS | All `@media print` rules were copied into a screen stylesheet on the formula sheet. Computed display: `.backlink` none, `header nav` none, `.theme-toggle` none, `.print-button` none, `.sheet-index` none. h1 stays block, `.formula-glossary` is grid with break-inside avoid |
| `print.css` has no dead selector (`.glossary` gone) | PASS | No `.glossary` in `print.css`. `document.querySelectorAll('.glossary')` = 0. Every remaining selector maps to existing markup |
| Sticky index at 1280x600 scrolls inside itself when taller | PASS | Computed: position sticky, max-height 568px (600 - 32), overflow-y auto. Its natural height is 232px, so it fits without scrolling. With max-height forced to 150px: clientHeight 150, scrollHeight 232, scrollTop set to 50 and held, so it scrolls internally. After page scroll it sticks at top 16px |
| Content from src/content/, not hardcoded | PASS | The only literal text added is the fixed link labels ("All courses", etc.), which were already there. Titles come from collection data |
| Limits (header/nav/footer/BaseLayout untouched by T12) | PASS (as far as can be checked) | T12 edits are limited to the named rules. Not a git repo, so no diff was available. T11 header work was ignored as instructed |

## Notes (non-blocking)
- In the print emulation the header site name rendered in a light grey. That comes from header styling, which belongs to T11's area, not T12. Worth checking in T11's review.
