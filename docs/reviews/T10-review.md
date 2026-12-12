PASS

# T10 review: Type scale and content order

Reviewer: fresh Opus reviewer, 2026-12-12. Build output: scratchpad `rev-t10`, served with `astro preview --port 4410`, measured in the built-in browser at 360x780.

| Criterion | Result | Evidence |
|---|---|---|
| `npm run build` passes | PASS | `npx astro build --outDir .../rev-t10`: "19 page(s) built", "Complete!" |
| At 360px, h1 > h2 > h3 on Home | PASS | Computed: h1 31.248px (1.953rem), h2 25.008px (1.563rem), h3 20px (1.25rem). `global.css:37-43`; h1 2.441rem at >=640px kept |
| Redundant h3 font-size removed | PASS | `global.css:151` `.plain-list > li > h3` and `:166` `.formula-block h3` keep margins only |
| Home order: h1, bio, links, "Selected work", "Recent work" | PASS | DOM order: H1 Krisna, P bio, P semester, P CV/LinkedIn, H2 Selected work, list, H2 Recent work, table region (`index.astro:47-65`) |
| Note column first, fully visible at 360px without scrolling | PASS | Headers: Note, Course, Topic, Updated. Note cells x 16-100px inside scroll container x 16-344px (container scrollWidth 386 > 328 only for later columns). Row header is `<th scope="row"><a ...>`; date cell `class="nowrap"`; caption, role=region, aria-label, tabindex kept (`index.astro:69-86`) |
| Course titles on /courses/ are links; "Notes (N)" visible | PASS | All 4 h2 contain `<a href="/krisna-archieve/courses/<id>/">`; link text "Notes (1)", aria-label null; Formulas link kept with aria-label (`courses/index.astro:17,24-25`) |
| `tabular-nums` not on body; on `.ledger`, `.meta`, `time` | PASS | body computed `normal` (`global.css:25-28`); rule at `global.css:126`; computed tabular-nums on table.ledger, a test `time` and a test `p.meta` |
| Content from src/content/, not hardcoded | PASS | Home reads `profile` and `notes`/`courses` collections; courses page reads `courses` and `notes` collections; links built with `withBase()` |
| Limits (no header/nav/footer/BaseLayout/other pages, no new colors/fonts) | PASS | Changes confined to the named lines and two pages; no new tokens |

Note (not blocking): `.sheet-index h2 { font-size: 1.25rem }` at `global.css:156` is outside this card's scope and was correctly left alone.
