# T3 review: design system and page wireframes

Reviewed: `docs/plan/03-design-wireframes.md` against `docs/tasks/T3-design-wireframes.md`, `docs/PROMPT.md`, `CLAUDE.md`.
Reviewer: fresh Opus, no edits to the output.

## Verdict: REVISE

All five acceptance criteria pass, and every contrast ratio is correct. But the spec has seven defects that the executor would build as written. The worst three: the print CSS loses to the dark-mode rule, hiding `<td>` cells misaligns the desktop table, and a `<noscript>` cannot hide controls. Each fix is a few lines in the plan. Fixing them now costs less than fixing them in code later.

`npm run build`: not applicable. This task is a plan document with no code.

## 1. Acceptance criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | All six pages have a 375px and a 1280px wireframe | PASS | Home 124/166, Courses 213/251, Question Log 293/341, Formula Sheets 393/444, Career Tracks 502/542, Projects 582/607. Note: the Formula Sheets index page (395-408) has only a 375px frame. The 1280px frame (444-468) shows the sheet page only. This is acceptable because the index is a plain list. |
| 2 | Every banned item absent from wireframes and copy | PASS | grep finds no non-ASCII characters, so no emoji, no middot meta strings and no arrow glyphs. No `->` after link text. No gradient, glow, shadow, uppercase or tracking, except where the doc forbids them (25, 51, 66, 669). There are no card grids: Courses (284), Projects (632) and Formula index (471) are stacked. |
| 3 | Contrast ratios correct to 1 dp | PASS | All 10 values recomputed. See section 2. |
| 4 | Question Log covers search, 4 filters, URL state, empty state, answer toggle | PASS | Search 376, filters 377, URL state 378, empty state 384-386, toggle 381. Defects in how these are specified are listed in section 3. |
| 5 | Plain sentence case, no slogans | PASS, with a note | No slogans. Body copy is in sentence case. Page names stay in title case ("Question Log", "Formula Sheets", "Career Tracks" at 111, 299, 399, 508). These names come from the card and PROMPT.md, so this is accepted. Keep it consistent. |

## 2. Contrast recomputation

The script ran in the session scratchpad, outside the project. It uses WCAG 2.x relative luminance with sRGB linearisation (0.04045 threshold), and ratio = (L1+0.05)/(L2+0.05).

| Pair | Claimed (line) | Computed | Diff | Status |
|---|---|---|---|---|
| ink/paper light | 14.4 (644) | 14.450 (14.4497) | +0.05 | ok |
| ink/paper dark | 14.5 (644) | 14.490 | -0.01 | ok |
| muted/paper light | 5.8 (645) | 5.793 | -0.01 | ok |
| muted/paper dark | 7.1 (645) | 7.135 | +0.03 | ok |
| accent/paper light | 7.0 (646) | 7.021 | +0.02 | ok |
| accent/paper dark | 7.7 (646) | 7.731 | +0.03 | ok |
| review/paper light | 5.5 (647) | 5.461 | -0.04 | ok |
| review/paper dark | 9.1 (647) | 9.091 | -0.01 | ok |
| rule/paper light | 1.4 (648) | 1.391 | -0.01 | ok |
| rule/paper dark | 1.4 (648) | 1.433 | +0.03 | ok |

No value is off by more than 0.1. Every text pair passes AA. The AAA claims at 650 are correct. The rule color is below 3:1 (651), but the doc handles this correctly: rules are decorative, and control borders use `--muted`.

## 3. Banned list and dashboard-UI audit

Banned list: clean. Details are in criterion 2.

Question Log hierarchy: clear. The order is h1, count, search, filters, result count, then the table (388). Status is printed as a word and not shown by color alone (22). One weak point: at 1280px the controls take about 8 lines before the first row. The filters already sit on one row (353-354), so this is acceptable.

Stacked mobile rows (382): keeping the `<table>` and adding explicit ARIA roles is the correct pattern, because `display:block` removes table semantics in some browsers. Two gaps:
- The doc does not say what the `data-label` `::before` text does for screen readers. Most screen readers read generated content, so a cell can be announced as "Course, Course: Loss Models", with the column header and the label both read. Use `content: attr(data-label) / ""` (CSS alt text) or a visually hidden header. The doc should pick one.
- `role="rowgroup"` on `thead` and `tbody` is not mentioned. It is optional, but list it so the role tree is complete.
- In the 375px frame the date line has no label (320, 328), but every other field does. That is fine visually. The spec should say the date cell keeps `data-label="Date"`, visually hidden.

Answer toggle (381): this is a real defect. "Collapsed answer cells use the `hidden` attribute." A `hidden` `<td>` drops out of the row, so at 1280px Error type and Status slide left under the answer headers. The wireframe also contradicts itself. At 363 the button sits in the My answer column. At 368 it sits under the Question column.

Filters (377-378): two problems.
1. "filter controls are hidden behind a `<noscript>` note" cannot work. `<noscript>` only shows content when JavaScript is off. It cannot hide sibling controls.
2. When the course changes, the doc does not say what happens to a selected topic that is not in the new course.

Empty state (385): it names the active filters and offers Clear filters. Good. The gap: after the user clicks that button, the button disappears because rows return, and focus falls to `<body>`. Focus target after clearing is not specified. The disabled toolbar Clear filters button (380) has no disabled styling spec.

Focus ring (67, 103, 661): correct. 2px accent with 2px offset, `:focus-visible`, 7:1 or better in both modes.

Tabular figures (50, 100): set on `body`. Public Sans and STIX Two Text both ship `tnum`. Pass.

Reduced motion (671): pass. Nothing animates except a 100ms color transition.

Print CSS (481-497): three defects.
1. Specificity bug. The dark rule `:root:not([data-theme="light"])` (85-91) has specificity (0,2,0). The print override `:root` has (0,1,0). On a system set to dark with no stored choice, the dark tokens win in print. Body is forced black on white (487), but anything using `var(--muted)` prints #9AA5B1 on white, which is 2.4:1.
2. `a[href^="http"]::after` (494) shows only absolute URLs. Internal links such as `/courses/loss-models/` print with no URL. The card asks to "show URLs after links".
3. `.katex-display { overflow: visible }` (496) does not reset the formula scroll wrapper. That wrapper is the element that gets `overflow-x: auto` (475). Wide formulas will clip on paper.

## 4. Executor choices

| Choice | Judgement |
|---|---|
| Stacked mobile rows instead of a sticky-column table (382) | Agree. There are 8 columns and 3 of them hold paragraphs. A sticky date column wastes the narrow screen on the least useful field. The reason given is sound. |
| Answers collapsed by default (381) | Disagree. The site's second goal is proof of skill for recruiters (CLAUDE.md line 5). The evidence is "my answer vs correct answer, and the error type". Collapsed, it sits behind 42 clicks, and most recruiters will not click. The card says answers *can* be hidden, not that they must start hidden. Show answers by default. Make self-test an opt-in page-level "Hide answers to self-test" toggle, stored in the URL (`answers=hidden`) so Krisna can bookmark the mode. |
| Invented placeholder copy | Partly a problem. Sample ledger rows are declared as placeholders (120). Some unbracketed copy reads as fact: course statuses "In progress" and "Completed" per course (261-277), "Current semester: <Semester 3>", "42 questions logged, 7 marked", "Five courses this year" (220, 258), and the LSIP entry's "Excel modelling" skill and "[Source and model]" link (619-620), which implies a model file exists. Counts should be computed, and facts should be bracketed. |
| Home featured as a numbered list (155-160, 192-194, 205) | Disagree. Featured items have no order, so numbers suggest a ranking or sequence that does not exist. Use a `<ul>` with no markers and a title link plus one sentence. Use `<ol>` only for real sequences. |
| Nav wraps without a hamburger (113, 130-132) | Agree in principle. Six links, no JavaScript needed, and nothing hidden. But the 375px frame uses 3 rows plus the site name and skip link. With 44px targets, that is about 200px of header before the h1. Put the theme toggle on the site-name row and limit the nav to two rows. The skip link should be drawn as hidden-until-focus, not as a visible row (129). |
| URL params q/course/topic/error/status (376-378) | Mostly fine, short and readable. Two changes. First, rename `error` to `type`. `error=` in a URL is commonly read by monitoring and by humans as an error state, and the label is "Error type" anyway. Second, topic slugs must be unique across courses, or `topic` must only be valid together with `course`. The doc lets `topic` exist without `course`, but topic names can repeat across courses. |

## 5. Fix list (all in `docs/plan/03-design-wireframes.md`)

1. **Print specificity (lines 85-91, 483).** Wrap the system-dark block in `@media screen and (prefers-color-scheme: dark)`, and put `:root[data-theme="dark"]` (92-96) inside `@media screen`. Another option: change the print selector to `:root, :root:not([data-theme="light"]), :root[data-theme]`. Add one sentence saying why.
2. **Print internal URLs (line 494).** Add `a[href^="/"]::after { content: " (<site-origin>" attr(href) ")"; }`, with the origin filled at build time, or state that relative links print their path. Keep the `#` exclusion.
3. **Print wide formulas (line 496).** Replace it with `.formula-scroll, .katex-display { overflow: visible; }`, using the actual wrapper class named at 475. Name that class at 475.
4. **Answer cells (line 381, frames 363-368).** Replace "Collapsed answer cells use the `hidden` attribute" with: "Each answer cell keeps its `<td>`. Its content is wrapped in a `<div id=...>` that gets `hidden`. `aria-controls` lists those div ids." Pin the button to one place in both frames, for example the start of the My answer cell.
5. **Answers default (line 381).** Make answers visible by default. Replace the per-row default and the "Show all answers" button with a page-level "Hide answers to self-test" button (`aria-pressed`), stored as `answers=hidden` in the URL. Keep per-row toggles only when self-test is on. Update frames 317, 326 and 357.
6. **No-JS controls (line 378).** Replace the `<noscript>` sentence with: "Filter controls render with the `hidden` attribute. The script removes it on load. A `<noscript>` paragraph says: Filtering needs JavaScript. All questions are listed below."
7. **Topic on course change (line 377).** Add: "If the selected topic is not in the newly chosen course, reset topic to All and drop `topic` from the URL."
8. **Focus after clear (lines 380, 385).** Add: "After Clear filters, move focus to the search input." For the disabled state, specify `--muted` text and border, and keep `disabled` or use `aria-disabled="true"` so the button stays focusable.
9. **Mobile labels (line 382).** Specify `content: attr(data-label) / "";` (or `aria-hidden` labels) so labels are not read twice. Add `role="rowgroup"` on `thead`/`tbody`. Note that the date cell keeps a visually hidden "Date" label.
10. **Featured list (lines 155-160, 192-194, 205).** Remove the numbers. Specify a `<ul>` with no markers, and change "a numbered list of three links" to "an unordered list of three links".
11. **Invented facts (lines 137, 150, 177, 189, 220, 258, 261-277, 619-620).** Bracket every value that comes from data: `<semester>`, `<n> questions logged, <n> marked for review`, `<status>` per course, "<n> courses this year" computed from data, and `<skills>`. Remove "[Source and model]" unless the files exist, or mark it "<optional: source link>".
12. **URL param (lines 377-378).** Rename `error` to `type`. State that topic slugs are globally unique, for example `loss-models-poisson-mixtures`, or that `topic` is ignored without `course`.
13. **Mobile header (lines 113, 128-132).** Move [Dark mode] onto the site-name row and draw the nav in two rows. Mark the skip link as "(hidden until focused)" instead of drawing it as a visible row.

## 6. Open risks

- **Theme toggle reset.** The doc says clearing `localStorage` returns to the system setting (676), but no control does that. After one click, the site never follows the system again. Consider a three-state choice (System, Light, Dark), or accept and document it.
- **Toggle state.** `aria-pressed` on a button labelled "Dark mode" must reflect the effective theme, including when the system is dark and nothing is stored. Specify this in T-build.
- **Live region noise.** The live region (379) with a 150ms debounce will announce on nearly every keystroke. Consider debouncing the announcement separately, at 500ms or more.
- **KaTeX on the Question Log** adds CSS and font weight to the heaviest page. Watch Lighthouse 90+.
- **Skip link focus ring.** `main tabindex="-1"` gets a focus ring around the whole main region after the skip link in some browsers. Decide whether to suppress `:focus-visible` on `main` only.
- **PROMPT.md vs card.** PROMPT.md says "one card per course". The card overrides it with stacked entries. Krisna should know about this deviation from his own spec.

## Re-review (loop 1)

Reviewed the revised `docs/plan/03-design-wireframes.md`. Fresh reviewer, no edits to the output.

### Verdict: PASS

All 13 fixes are applied correctly. All 5 acceptance criteria still pass. The revision added no blocking error. The minor notes below can be fixed during the build (T-build) and do not need another plan loop.

### Fix checklist

| # | Fix | Status | Line(s) |
|---|---|---|---|
| 1 | Print specificity | Done | 85-98 (system-dark and `[data-theme="dark"]` both inside `@media screen`), 108 (reason given), 526 |
| 2 | Print internal URLs | Done | 537 (`a[href^="/"]` prints the path), 538 (`#` excluded), 543 |
| 3 | Print wide formulas | Done | 518 names `.formula-scroll`, 539 resets it |
| 4 | Answer cells keep `<td>` | Done | 424. The button is at the start of the My answer cell in both frames (362, 410) |
| 5 | Answers shown by default, opt-in self-test | Done | 296, 322-323, 352-353, 404, 424 (`answers=hidden`, `aria-pressed`) |
| 6 | No-JS controls | Done | 421 |
| 7 | Topic reset on course change | Done | 420 |
| 8 | Focus after clear, disabled style | Done | 423 (`aria-disabled`, `--muted`, focus to search), 428 |
| 9 | Mobile labels | Done | 425 (fallback then `attr(data-label) / ""`, `rowgroup`, hidden Date label) |
| 10 | Featured as `<ul>` | Done | 157-163, 195-197, 208 |
| 11 | Invented facts bracketed | Done | 140, 153, 192, 223, 229/237, 261, 264-280, 641-644, 664-665 |
| 12 | `error` renamed to `type`, unique topic slugs | Done | 420, 421, 423. grep finds no `error=` left |
| 13 | Mobile header | Done | 114, 117, 132-135 |

### CSS validity and specificity

- Tokens: base `:root` (0,1,0) applies in all media. The dark rules are screen-only, so in print only the base and the print `:root` compete. They have equal specificity, so source order decides. The `:root[data-theme="dark"]` in the print selector list is now redundant but harmless.
- `content: attr(data-label); content: attr(data-label) / "";` is valid. Browsers without CSS alt-text support drop the second declaration and keep the first.
- Print block: `break-inside`/`page-break-inside` pairs are valid. `!important` on display none is fine. `::after` on `a[href^="http"], a[href^="/"]`, then reset for `#`: correct.

### Print contrast (computed by script in the session scratchpad, WCAG 2.x)

- In print, `--muted` is `#000` (line 527). Black on white is 21.0:1, which passes.
- If the print CSS ever loads before the token CSS, the equal-specificity tie gives `--muted` #566170 on white, which is 6.3:1 and still passes AA. The old defect, #9AA5B1 on white at 2.5:1, can no longer happen. No change needed. Muted text already prints in ink.

### Acceptance criteria

1. Both frames for all six pages: PASS. The Question Log now also has self-test frames at both widths.
2. Banned items: PASS. No non-ASCII characters, no `->`, no numbered featured list.
3. Contrast to 1 dp: PASS. The table is unchanged and was verified in loop 0.
4. Question Log scope: PASS.
5. Sentence case, no slogans: PASS.

### Minor notes (non-blocking, carry to T-build)

1. No JS: the "Hide answers to self-test" button (and Clear filters) should also render `hidden` until the script runs, like the filter controls (421). Otherwise the button is dead.
2. Projects frames disagree. The 375px frame shows 2 skills (641-642) and the 1280px frame shows 3 (664). The first entry says "Completed <date>" (638, 662) and the second says "<Status, date>" (667). Use `<status> <date>` and the same skill placeholders in both.
3. Formula sheet: the 375px "On this sheet" list (461-464) leaves out `[Notation glossary]`, which the 1280px list includes (500).
4. Home footer at 375px (165) leaves out the link brackets and "Built with Astro. Source on GitHub.", which the shared frame (119) and the 1280px frame (200) include.
5. State that the print CSS loads after the token CSS (it relies on source order). Print `::after` also shows "(/)" after the site-name link. Consider `header a::after { content: none; }`.
6. Risk: the second nav row at 375px ("Formula Sheets  Career Tracks  Projects") needs about 340px of the 343px content width at 16px. Check that it does not wrap to a third row, or set nav text to 0.875rem.
