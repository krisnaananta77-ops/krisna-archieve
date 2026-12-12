# 03. Design system and page wireframes

Direction: an actuarial working paper. The site should read like a well-set exam solution or an annual-report table. Evidence of steady work (dated rows, counts, linked notes) is the hero. The pages have no slogans and no decoration.

Sources: `docs/PROMPT.md` (Pages, Design), `CLAUDE.md`. This is a plan document. The only code is CSS for tokens and print.

## 1. Design tokens

### 1.1 Color

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | #F4F6F5 | #13181D | Page background |
| `--ink` | #1A2430 | #E4E8EB | Body text, headings, "solved" status |
| `--muted` | #566170 | #9AA5B1 | Secondary text, dates, captions, input and button borders |
| `--rule` | #CDD3D8 | #2C353E | Table rules, dividers (decorative only) |
| `--accent` | #0D5E57 | #6BB8AE | Links, focus ring, current-nav marker. Nothing else |
| `--review` | #8A5A00 | #E0B25C | "Review" status text only |

Rules for color use:
- Solved has no color. It is set in `--ink`, because solved is the normal state.
- Status is never color alone. The word "Review" or "Solved" is always printed.
- Links are `--accent` and always underlined (2px offset, 1px thickness).
- Rules (`--rule`) are decorative. They are not the only cue for any control. Input and button borders use `--muted`.
- No gradients, no shadows, no glow, no background tints on content blocks.

### 1.2 Type

| Role | Family | Notes |
|---|---|---|
| Headings | STIX Two Text (serif) | Matches KaTeX math, so formulas and headings read as one system |
| Body and UI | Public Sans | Tables, forms, nav, buttons |
| Math | KaTeX with its own fonts | Loaded only on pages that render math (Formula Sheets, Question Log) |

Both families are self-hosted as WOFF2, with `font-display: swap`, and subset to Latin. No third-party font requests.

Scale (rem), base 16px:

| Step | rem | Use |
|---|---|---|
| -1 | 0.875 | Table cells, captions, footer, form hints |
| 0 | 1 | Body, inputs, buttons |
| 1 | 1.25 | Lead line, h4 |
| 2 | 1.563 | h3 |
| 3 | 1.953 | h2. Also h1 below 640px wide |
| 4 | 2.441 | h1 at 640px and wider |

- Body line-height 1.6. Headings line-height 1.25.
- Text column max 68ch. Tables are not limited to 68ch.
- Every number sits in an element with `font-variant-numeric: tabular-nums` (set on `body`, so dates, counts and table cells all align).
- Headings use weight 600. Body uses 400. Table headers use 600, sentence case, no letter-spacing.

### 1.3 Spacing, radius, focus

| Token | px |
|---|---|
| `--space-1` | 4 |
| `--space-2` | 8 |
| `--space-3` | 12 |
| `--space-4` | 16 |
| `--space-5` | 24 |
| `--space-6` | 32 |
| `--space-7` | 48 |
| `--space-8` | 64 |

- Radius: 4px on inputs and buttons only (`--radius`). Content blocks, tables and entries have no radius and no shadow.
- Focus ring: `outline: 2px solid var(--accent); outline-offset: 2px;` on every focusable element. Never removed.
- Shell: max 72rem, centered in the viewport, content left-aligned inside it. Horizontal padding 16px below 640px, 32px from 640px up. Prose blocks max 68ch.
- Breakpoints: 640px (padding and h1 size), 960px (two-column page header where noted).
- Touch targets: buttons, selects and nav links are at least 44px tall on mobile.

### 1.4 Token CSS

```css
:root {
  --paper: #F4F6F5; --ink: #1A2430; --muted: #566170;
  --rule: #CDD3D8;  --accent: #0D5E57; --review: #8A5A00;
  --font-head: "STIX Two Text", Georgia, serif;
  --font-body: "Public Sans", system-ui, sans-serif;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
  --radius: 4px;
  color-scheme: light;
}
@media screen and (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --paper: #13181D; --ink: #E4E8EB; --muted: #9AA5B1;
    --rule: #2C353E;  --accent: #6BB8AE; --review: #E0B25C;
    color-scheme: dark;
  }
}
@media screen {
  :root[data-theme="dark"] {
    --paper: #13181D; --ink: #E4E8EB; --muted: #9AA5B1;
    --rule: #2C353E;  --accent: #6BB8AE; --review: #E0B25C;
    color-scheme: dark;
  }
}
body {
  background: var(--paper); color: var(--ink);
  font: 1rem/1.6 var(--font-body);
  font-variant-numeric: tabular-nums;
}
h1, h2, h3, h4 { font-family: var(--font-head); font-weight: 600; line-height: 1.25; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
```

The dark rules sit inside `@media screen` on purpose. `:root:not([data-theme="light"])` has specificity (0,2,0) and the print override `:root` has (0,1,0), so without the wrapper a system set to dark would win in print and `--muted` would print as #9AA5B1 on white, which fails AA.

## 2. Shared page frame

Every page uses this header and footer. Wireframes below show them in full once (Home) and abbreviate after that.

- Skip link: first focusable element. Visually hidden until focused, so the wireframes mark it "hidden until focused" and do not draw a row for it. Text: "Skip to main content".
- Header: site name "Krisna's study archive" (link to Home) with the theme toggle button at the right end of the same row, then the nav list: Home, Courses, Question Log, Formula Sheets, Career Tracks, Projects. The toggle comes right after the site name in the DOM, so tab order matches what the eye sees.
- Current page: the nav link has `aria-current="page"` and a 2px `--accent` underline. No other styling.
- Nav on mobile: two rows of three links, no hamburger menu, so it works without JavaScript. With the toggle on the site-name row, the header is three rows in total.
- Theme toggle: a `<button>` with `aria-pressed`. Visible text "Dark mode". It sets `data-theme` on `<html>`.
- Footer: "Last updated <date>", links to CV and LinkedIn, one line "Built with Astro. Source on GitHub."
- Each page has exactly one `<h1>`.

## 3. Pages

Legend for wireframes: `[text]` is a link or button. `< >` marks a value filled from data. `{ }` marks a form control. Sample rows are placeholders.

### 3.1 Home

375px

```
+--------------------------------------+
| (skip link, hidden until focused)    |
| Krisna's study archive   [Dark mode] |
| Home   Courses   Question Log        |
| Formula Sheets Career Tracks Projects|
+--------------------------------------+
|                                      |
| Krisna                         (h1)  |
| <One-line bio>                       |
| Current semester: <semester>         |
| [CV]   [LinkedIn]                    |
|                                      |
| Recent work                    (h2)  |
| +----------------------------------+ |
| | Date    Course   Topic   Status  | |
| |----------------------------------| |
| | 10 Dec  Loss M.  Poisson Review  | |
| | 09 Dec  Math St. MLE     Solved  | |
| | 08 Dec  Life I.  Annuity Solved  | |
| | 06 Dec  Diff Eq  Laplace Solved  | |
| | 05 Dec  Stat&Pr  Bayes   Review  | |
| +----------------------------------+ |
| <n> questions logged, <n> marked for |
| review.                              |
| [All questions]                      |
|                                      |
| Featured                       (h2)  |
| [<Item title>]                       |
| <One sentence.>                      |
| [<Item title>]                       |
| <One sentence.>                      |
| [<Item title>]                       |
| <One sentence.>                      |
|                                      |
| Last updated <date>  CV  LinkedIn    |
+--------------------------------------+
```

1280px

```
+--------------------------------------------------------------------------------------------+
| (skip link, hidden until focused)                                                          |
| Krisna's study archive                                                         [Dark mode] |
| Home  Courses  Question Log  Formula Sheets  Career Tracks  Projects                       |
+--------------------------------------------------------------------------------------------+
|                                                                                            |
| Krisna                                                                              (h1)   |
| <One-line bio, max 68ch>                                                                   |
| Current semester: <semester>        [CV]   [LinkedIn]                                      |
|                                                                                            |
| Recent work                                                                         (h2)   |
| ------------------------------------------------------------------------------------------ |
| Date          Course                    Topic                         Status               |
| ------------------------------------------------------------------------------------------ |
| 2026-12-10    Loss Models               Poisson mixtures              Review               |
| 2026-12-09    Mathematical Statistics   Maximum likelihood            Solved               |
| 2026-12-08    Life Insurance 1          Whole life annuity            Solved               |
| 2026-12-06    Differential Equations    Laplace transform             Solved               |
| 2026-12-05    Statistics & Probability  Bayes' theorem                Review               |
| ------------------------------------------------------------------------------------------ |
| <n> questions logged, <n> marked for review.                      [All questions]          |
|                                                                                            |
| Featured                                                                            (h2)   |
| [<Item title>]   <One sentence, max 68ch.>                                                 |
| [<Item title>]   <One sentence, max 68ch.>                                                 |
| [<Item title>]   <One sentence, max 68ch.>                                                 |
|                                                                                            |
| ------------------------------------------------------------------------------------------ |
| Last updated <date>     [CV]   [LinkedIn]     Built with Astro. Source on GitHub.          |
+--------------------------------------------------------------------------------------------+
```

- Content order: name, one-line bio, current semester with CV and LinkedIn links, "Recent work" ledger, totals line, featured items, footer.
- Largest element: the h1 name at 2.441rem. The ledger comes next in visual weight because it is the only table above the fold at 1280px.
- The ledger shows the 5 latest Question Log rows, sorted by date descending. Columns: date, course, topic, status. Each row's topic links to the Question Log filtered by that course and topic. Dates are ISO format (2026-12-10) at 1280px and "10 Dec" at 375px.
- Totals line is computed at build time: "<n> questions logged, <n> marked for review". If n is 1 for logged, "1 question logged".
- Featured items: an unordered list (`<ul>`, no markers) of three links, each with one sentence. It is a list, not a card grid. The three items are chosen in a data file (`featured` array of content ids).
- No stat tiles, no hero image, no slogan.
- Interactions: links only. The ledger has no sorting or filtering. At 375px the ledger table scrolls horizontally if a cell cannot wrap.
- Empty state, no questions yet: "No questions logged yet. Rows appear here after the first entry is added to the questions data file." The totals line shows "0 questions logged, 0 marked for review."
- Empty state, fewer than 5 rows: show the rows that exist, with no filler.

### 3.2 Courses

375px

```
+--------------------------------------+
| (header as on Home)                  |
+--------------------------------------+
| Courses                        (h1)  |
| <n> courses this year. Each has      |
| notes, a formula sheet and logged    |
| questions.                           |
|                                      |
| ------------------------------------ |
| Life Insurance 1              (h2)   |
| Status: <status>                     |
| Textbook: <Title, author>            |
| Topics covered:                      |
|   <Topic>, <Topic>, <Topic>,         |
|   <Topic>                            |
| [Notes]  [Formulas]  [Questions]     |
| ------------------------------------ |
| Loss Models                   (h2)   |
| Status: <status>                     |
| Textbook: <Title, author>            |
| Topics covered: <Topic>, <Topic>     |
| [Notes]  [Formulas]  [Questions]     |
| ------------------------------------ |
| Mathematical Statistics       (h2)   |
| ...same fields...                    |
| ------------------------------------ |
| Differential Equations        (h2)   |
| ...same fields...                    |
| ------------------------------------ |
| Statistics & Probability      (h2)   |
| ...same fields...                    |
| ------------------------------------ |
+--------------------------------------+
```

1280px

```
+--------------------------------------------------------------------------------------------+
| (header as on Home)                                                                        |
+--------------------------------------------------------------------------------------------+
| Courses                                                                             (h1)   |
| <n> courses this year. Each has notes, a formula sheet and logged questions.               |
|                                                                                            |
| ------------------------------------------------------------------------------------------ |
| Life Insurance 1                                              Status: <status>             |
| Textbook:  <Title, author, edition>                                                        |
| Topics:    <Topic>, <Topic>, <Topic>, <Topic>, <Topic>                                     |
| [Notes]    [Formulas]    [Questions]                                                       |
| ------------------------------------------------------------------------------------------ |
| Loss Models                                                   Status: <status>             |
| Textbook:  <Title, author, edition>                                                        |
| Topics:    <Topic>, <Topic>, <Topic>                                                       |
| [Notes]    [Formulas]    [Questions]                                                       |
| ------------------------------------------------------------------------------------------ |
| Mathematical Statistics                                       Status: <status>             |
| ...same fields...                                                                          |
| ------------------------------------------------------------------------------------------ |
| Differential Equations                                        Status: <status>             |
| ...same fields...                                                                          |
| ------------------------------------------------------------------------------------------ |
| Statistics & Probability                                      Status: <status>             |
| ...same fields...                                                                          |
| ------------------------------------------------------------------------------------------ |
+--------------------------------------------------------------------------------------------+
```

- Content order: h1, one sentence of intro, then five stacked full-width entries. Order follows the data file (current courses first).
- Each entry is a `<section>` with an h2 title, a definition list (status, textbook, topics covered) and three links. Entries are separated by a 1px `--rule` line. No cards, no grid, no icons.
- Link targets: Notes goes to `/courses/<slug>/`. Formulas goes to `/formulas/<slug>/`. Questions goes to `/questions/?course=<slug>`, the Question Log with the course filter set.
- Link text is exactly "Notes", "Formulas", "Questions". For screen readers each link has an `aria-label` such as "Notes for Loss Models".
- Largest: the h1, then the five h2 course titles at 1.953rem.
- Interactions: links only. No filters on this page.
- Empty state for topics: "No topics logged yet." For a course with no questions, the Questions link still works and the Question Log shows its own empty state.

### 3.3 Question Log

Pending Krisna's approval: answers are shown by default, and self-test is an opt-in page toggle kept in the URL (`answers=hidden`). The earlier draft collapsed every answer by default. See the "Answers" bullet below.

375px

```
+--------------------------------------+
| (header as on Home)                  |
+--------------------------------------+
| Question Log                   (h1)  |
| <n> questions. Filters are saved in  |
| the address, so a filtered view can  |
| be shared.                           |
|                                      |
| Search                               |
| {search box                       }  |
| Course                               |
| {All courses                  v   }  |
| Topic                                |
| {All topics                   v   }  |
| Error type                           |
| {All types                    v   }  |
| Status                               |
| {All                          v   }  |
| [Clear filters]                      |
|                                      |
| Showing <n> of <total> questions.    |
| [Hide answers to self-test]          |
|   (aria-pressed=false)               |
|                                      |
| ------------------------------------ |
| 2026-12-10                           |
| Course:    Loss Models               |
| Topic:     Poisson mixtures          |
| Question:  <Question text, KaTeX>    |
| Error type: Concept                  |
| Status:    Review                    |
| My answer:      <text>               |
| Correct answer: <text>               |
| ------------------------------------ |
| 2026-12-09                           |
| Course:    Mathematical Statistics   |
| Topic:     Maximum likelihood        |
| Question:  <Question text, KaTeX>    |
| Error type: Algebra                  |
| Status:    Solved                    |
| My answer:      <text>               |
| Correct answer: <text>               |
| ------------------------------------ |
+--------------------------------------+
```

Self-test mode (`?answers=hidden`), first row only:

```
+--------------------------------------+
| Showing <n> of <total> questions.    |
| [Hide answers to self-test]          |
|   (aria-pressed=true)                |
|                                      |
| ------------------------------------ |
| 2026-12-10                           |
| Course:    Loss Models               |
| Topic:     Poisson mixtures          |
| Question:  <Question text, KaTeX>    |
| Error type: Concept                  |
| Status:    Review                    |
| My answer: [Show answer]             |
|   (aria-expanded=false)              |
| Correct answer: (hidden)             |
| ------------------------------------ |
+--------------------------------------+
```

1280px

```
+--------------------------------------------------------------------------------------------+
| (header as on Home)                                                                        |
+--------------------------------------------------------------------------------------------+
| Question Log                                                                        (h1)   |
| <n> questions. Filters are saved in the address, so a filtered view can be shared.         |
|                                                                                            |
| Search                                                                                     |
| {search question, topic or answer text                                                  }  |
|                                                                                            |
| Course                 Topic                  Error type             Status                |
| {All courses       v}  {All topics        v}  {All types         v}  {All            v}   |
| [Clear filters]                                                                            |
|                                                                                            |
| Showing <n> of <total> questions.                           [Hide answers to self-test]    |
|                                                                                            |
| ------------------------------------------------------------------------------------------ |
| Date       Course        Topic       Question          My answer  Correct    Error  Status |
|                                                                              answer type   |
| ------------------------------------------------------------------------------------------ |
| 2026-12-10 Loss Models   Poisson     <Question text>   <My text>  <Correct   Concept Review|
|                          mixtures                                 text>                    |
| ------------------------------------------------------------------------------------------ |
| 2026-12-09 Math Stat     Maximum     <Question text>   <My text>  <Correct   Algebra Solved|
|                          likelihood                               text>                    |
| ------------------------------------------------------------------------------------------ |
+--------------------------------------------------------------------------------------------+
```

Self-test mode (`?answers=hidden`), first row only:

```
+--------------------------------------------------------------------------------------------+
| Showing <n> of <total> questions.                           [Hide answers to self-test]    |
|                                                                                            |
| ------------------------------------------------------------------------------------------ |
| Date       Course        Topic       Question          My answer  Correct    Error  Status |
|                                                                              answer type   |
| ------------------------------------------------------------------------------------------ |
| 2026-12-10 Loss Models   Poisson     <Question text>   [Show      (hidden)   Concept Review|
|                          mixtures                       answer]                            |
| ------------------------------------------------------------------------------------------ |
+--------------------------------------------------------------------------------------------+
```

Spec:

- **Columns** (from `docs/PROMPT.md`): date, course, topic, question, my answer, correct answer, error type (concept, algebra, notation), status (solved, review). Header cells use `<th scope="col">`. Math in question and answer text is rendered by KaTeX at build time.
- **Search**: one `<input type="search">` with a visible `<label>` ("Search"). Matches case-insensitive text in question, my answer, correct answer, topic. Updates the table as the user types, with a 150ms debounce. Pressing Enter does nothing extra. Query parameter: `q`.
- **Four filters**, each a native `<select>` with a visible label and an "All" option first: course (`course`), topic (`topic`), error type (`type`), status (`status`). Values in the URL use slugs (`loss-models`, `concept`, `review`). Topic slugs are globally unique: each starts with its course slug, for example `loss-models-poisson-mixtures`. The topic list shows only topics for the selected course when a course is set. If the selected topic is not in the newly chosen course, reset topic to All and drop `topic` from the URL. A `topic` value that does not belong to the `course` value is ignored and dropped.
- **URL state**: the query string is the single source of truth. Example: `/questions/?course=loss-models&status=review&type=concept&q=poisson`. Self-test mode adds `answers=hidden`. On load the page reads the string and sets the controls. On every change it calls `history.replaceState` (no new history entry per keystroke). Unknown or invalid values are ignored and dropped from the URL. Without JavaScript, all rows are shown unfiltered and answers are visible. The filter controls render with the `hidden` attribute and the script removes it on load. A `<noscript>` paragraph says: "Filtering needs JavaScript. All questions are listed below."
- **Result count**: a line "Showing <n> of <total> questions." in an `aria-live="polite"` region so screen readers hear the change.
- **Clear filters**: a `<button>` that removes `q`, `course`, `topic`, `type` and `status` from the URL and resets the controls. It leaves `answers` as it is. When nothing is active it carries `aria-disabled="true"` (not `disabled`, so it stays in the tab order), its text and border use `--muted`, and activating it does nothing. After Clear filters, move focus to the search input.
- **Answers (Pending Krisna's approval)**: answers are visible by default, because my answer, correct answer and error type are the evidence a reader came to see. Self-test is an opt-in, page-level `<button>` "Hide answers to self-test" with `aria-pressed`. Its state lives in the URL as `answers=hidden`, so Krisna can bookmark the mode. Only while self-test is on does each row get a `<button>` with `aria-expanded` and `aria-controls`; collapsed label "Show answer", expanded label "Hide answer". The button sits at the start of the My answer cell in both layouts. Each answer cell keeps its `<td>`. Its content is wrapped in a `<div id="...">` that gets `hidden`, and `aria-controls` lists those div ids, so Error type and Status stay in their own columns. A row's expanded state is not stored in the URL. Without JavaScript, answers render open.
- **Mobile layout: stacked blocks.** At 639px and below, each row becomes one block, with a date line then labeled fields (course, topic, question, error type, status, answers). Reason: the table has eight columns and three of them are paragraphs of text. A horizontally scrolling table with a sticky first column would show the date beside a sliver of one other column, and the question and answers would need constant side-scrolling to compare. Stacked blocks keep a question and its answers in one reading line. Implementation: keep the real `<table>` markup, switch `display` to `block` in CSS, and add `role="table"`, `role="row"`, `role="cell"`, `role="columnheader"` so semantics survive. Each cell shows its column name through a `data-label` attribute and `::before`, written as `content: attr(data-label);` followed by `content: attr(data-label) / "";`. The second declaration is CSS alt text, so supporting browsers do not read the label a second time on top of the column header. Put `role="rowgroup"` on `thead` and `tbody` so the role tree is complete. The date cell keeps `data-label="Date"`, with the label visually hidden because the date line shows no visible label. The header row is visually hidden but stays in the DOM.
- **Sort**: date descending by default. No sort controls in version 1.
- **Empty states**:
  - No results with filters or search active. Heading line: "No questions match your filters." Under it, a sentence naming the active ones, for example: "Course: Loss Models. Status: Review. Search: "poisson"." Then a `<button>` "Clear filters". Only active filters are listed. After the user activates it, move focus to the search input, because the button disappears when the rows return.
  - No questions at all: "No questions logged yet. Add rows to the questions data file and they will appear here."
- Largest: the h1. The status column uses `--review` text for "Review" and `--ink` for "Solved".
- Content order: h1, intro line, search, four filters, clear button, result count and "Hide answers to self-test", then the table.
- Keyboard: filters are plain form controls in tab order. Toggle buttons respond to Enter and Space.

### 3.4 Formula Sheets

375px

```
+--------------------------------------+
| (header as on Home)                  |
+--------------------------------------+
| Formula Sheets                 (h1)  |
| One sheet per course.                |
|                                      |
| Courses:                             |
| [Life Insurance 1]                   |
| [Loss Models]                        |
| [Mathematical Statistics]            |
| [Differential Equations]             |
| [Statistics & Probability]           |
+--------------------------------------+

(sheet page, e.g. /formulas/loss-models/)
+--------------------------------------+
| (header as on Home)                  |
+--------------------------------------+
| Loss Models: formula sheet     (h1)  |
| Textbook: <Title, author>            |
| [Print or save as PDF]               |
|                                      |
| On this sheet                        |
|  [Poisson distribution]              |
|  [Compound Poisson]                  |
|  [Deductibles]                       |
|                                      |
| Poisson distribution           (h2)  |
| ------------------------------------ |
|   P(N = k) = e^-l l^k / k!           |
|   (KaTeX, scrolls sideways if wide)  |
| Meaning:                             |
|   <Plain-English sentence.>          |
| Notation:                            |
|   N    <number of events>            |
|   l    <expected number of events>   |
|   k    <count, 0, 1, 2, ...>         |
| ------------------------------------ |
| Compound Poisson               (h2)  |
| ...same block...                     |
|                                      |
| Notation glossary              (h2)  |
| Symbol   Meaning                     |
| N        <...>                       |
| l        <...>                       |
+--------------------------------------+
```

1280px

```
+--------------------------------------------------------------------------------------------+
| (header as on Home)                                                                        |
+--------------------------------------------------------------------------------------------+
| Loss Models: formula sheet                                                          (h1)   |
| Textbook: <Title, author>                                    [Print or save as PDF]        |
|                                                                                            |
| On this sheet                          |  Poisson distribution                       (h2)  |
|  [Poisson distribution]                |  ---------------------------------------------   |
|  [Compound Poisson]                    |  P(N = k) = e^-l l^k / k!        (KaTeX)         |
|  [Deductibles]                         |  Meaning:  <Plain-English sentence, 68ch max.>    |
|  [Notation glossary]                   |  Notation:                                        |
|                                        |    N    <number of events>                        |
|  (sticky, left, 14rem)                 |    l    <expected number of events>               |
|                                        |    k    <count, 0, 1, 2, ...>                     |
|                                        |  ---------------------------------------------   |
|                                        |  Compound Poisson                           (h2)  |
|                                        |  ...same block...                                 |
|                                        |                                                   |
|                                        |  Notation glossary                          (h2)  |
|                                        |  Symbol     Meaning                               |
|                                        |  N          <...>                                 |
+--------------------------------------------------------------------------------------------+
```

- Index page: h1, one line, then a plain list of five course links. No cards.
- Sheet page content order: h1, textbook line, print button, "On this sheet" index, one block per formula (h2, rendered formula, meaning, notation list), then a full notation glossary table (symbol, meaning).
- At 1280px the index is a sticky left column (14rem) and the blocks fill the rest. The two-column layout starts at 960px. Below 960px the index sits above the blocks as a simple list.
- Largest: the h1, then the rendered formula (KaTeX display size, about 1.25rem to 1.563rem).
- Interactions: index links jump to blocks. "Print or save as PDF" calls `window.print()`. A wide formula scrolls horizontally inside its own wrapper (`<div class="formula-scroll">` with `overflow-x: auto`, `tabindex="0"` and a label so keyboard users can scroll it).
- Each formula block is a `<section>` or `<article>`. KaTeX output includes MathML for screen readers.
- Empty state: "No formulas on this sheet yet." For a missing glossary: omit the glossary section.

Print stylesheet:

```css
@media print {
  :root, :root[data-theme="dark"] {
    --paper: #fff; --ink: #000; --muted: #000; --rule: #000;
    --accent: #000; --review: #000;
  }
  body { background: #fff; color: #000; font-size: 11pt; }
  .skip-link, header nav, .theme-toggle, .print-button,
  .sheet-index, footer .site-links { display: none !important; }
  main, .shell { max-width: none; padding: 0; }
  .formula-block, .glossary tr { break-inside: avoid; page-break-inside: avoid; }
  h2, h3 { break-after: avoid; page-break-after: avoid; }
  a { color: #000; text-decoration: underline; }
  a[href^="http"]::after, a[href^="/"]::after { content: " (" attr(href) ")"; font-size: 0.875em; }
  a[href^="#"]::after { content: ""; }
  .formula-scroll, .katex-display { overflow: visible; }
}
```

Absolute links print their full URL. Relative links print their path (for example `/courses/loss-models/`). Fragment links (`#...`) print nothing.

### 3.5 Career Tracks

375px

```
+--------------------------------------+
| (header as on Home)                  |
+--------------------------------------+
| Career Tracks                  (h1)  |
| Four fields I am working toward.     |
|                                      |
| Jump to:                             |
|  [Life insurance (actuarial)]        |
|  [Equity research]                   |
|  [Investment banking]                |
|  [Consulting]                        |
|                                      |
| ------------------------------------ |
| Life insurance (actuarial)     (h2)  |
| Why I am interested            (h3)  |
|   <Paragraph, 68ch max.>             |
| Required skills                (h3)  |
|   - <Skill>                          |
|   - <Skill>                          |
| My current evidence            (h3)  |
|   - [<Project or question set>]      |
| My skill gaps                  (h3)  |
|   - <Gap>                            |
| Next actions                   (h3)  |
|   - <Action>, <target date>          |
| ------------------------------------ |
| Equity research                (h2)  |
| ...same five parts...                |
| ------------------------------------ |
| Investment banking             (h2)  |
| ...same five parts...                |
| ------------------------------------ |
| Consulting                     (h2)  |
| ...same five parts...                |
+--------------------------------------+
```

1280px

```
+--------------------------------------------------------------------------------------------+
| (header as on Home)                                                                        |
+--------------------------------------------------------------------------------------------+
| Career Tracks                                                                       (h1)   |
| Four fields I am working toward.                                                           |
| [Life insurance (actuarial)]   [Equity research]   [Investment banking]   [Consulting]     |
|                                                                                            |
| ------------------------------------------------------------------------------------------ |
| Life insurance (actuarial)                                                          (h2)   |
|                                                                                            |
| Why I am interested          | <Paragraph, 68ch max.>                                      |
| Required skills              | <Skill>, <Skill>, <Skill>                                   |
| My current evidence          | [<Project or question set>]   [<Project>]                   |
| My skill gaps                | <Gap>, <Gap>                                                |
| Next actions                 | <Action>, <target date>                                     |
| ------------------------------------------------------------------------------------------ |
| Equity research                                                                     (h2)   |
| ...same five rows...                                                                       |
| ------------------------------------------------------------------------------------------ |
| Investment banking                                                                  (h2)   |
| ...same five rows...                                                                       |
| ------------------------------------------------------------------------------------------ |
| Consulting                                                                          (h2)   |
| ...same five rows...                                                                       |
+--------------------------------------------------------------------------------------------+
```

- Content order: h1, one line, jump links, then one section per field in this order: Life insurance (actuarial), Equity research, Investment banking, Consulting. Each section has the five parts from `docs/PROMPT.md`: why I am interested, required skills, my current evidence, my skill gaps, next actions.
- At 1280px each section is a two-column definition list: label column (14rem) and value column. At 375px the label sits above its value.
- Largest: the h1, then the four h2 field names.
- Evidence items link to Projects entries or to filtered Question Log views, for example `/questions/?course=life-insurance-1`.
- Interactions: jump links to `#<field-slug>`. Each section has an `id`. The skill gaps and next actions are plain lists, not progress bars.
- Next actions each carry a target date or the word "undated".
- Empty states: evidence: "No evidence linked yet." Gaps: "No gaps listed yet." Next actions: "No next actions yet."

### 3.6 Projects

375px

```
+--------------------------------------+
| (header as on Home)                  |
+--------------------------------------+
| Projects                       (h1)  |
| Work I can show, with the files.     |
|                                      |
| ------------------------------------ |
| LSIP equity research report    (h2)  |
| Completed <date>                     |
| <Two sentences on what the work      |
|  is and what it concludes.>          |
| Skills shown: <valuation>,           |
|  <financial statement analysis>      |
| [Read the report (PDF)]              |
| [<Optional: source link>]            |
| ------------------------------------ |
| <Next project title>           (h2)  |
| ...same fields...                    |
| ------------------------------------ |
+--------------------------------------+
```

1280px

```
+--------------------------------------------------------------------------------------------+
| (header as on Home)                                                                        |
+--------------------------------------------------------------------------------------------+
| Projects                                                                            (h1)   |
| Work I can show, with the files.                                                           |
|                                                                                            |
| ------------------------------------------------------------------------------------------ |
| LSIP equity research report                                          Completed <date>      |
| <Two sentences on what the work is and what it concludes, 68ch max.>                       |
| Skills shown:  <valuation>, <financial statement analysis>, <Excel modelling>              |
| [Read the report (PDF)]     [<Optional: source link>]                                      |
| ------------------------------------------------------------------------------------------ |
| <Next project title>                                                 <Status, date>        |
| ...same fields...                                                                          |
| ------------------------------------------------------------------------------------------ |
+--------------------------------------------------------------------------------------------+
```

- Content order: h1, one line, then stacked project entries, newest first. Each entry: h2 title, status and date, two-sentence summary, skills shown, link to the PDF and, only where the files exist, to source files.
- The LSIP equity research report is first. Its PDF link text names the format "(PDF)" so the user knows what opens.
- Largest: the h1, then each project's h2.
- Interactions: links only. File links state the type and, when known, the size, for example "Read the report (PDF, 1.2 MB)".
- Entries are stacked, like Courses. They are not a grid of tiles.
- Skills shown link to the matching Career Tracks section where one exists.
- Empty state: "No projects added yet." If a project has no public files: "Files for this project are not public."

## 4. Accessibility notes

### 4.1 Contrast pairs

Ratios use the WCAG 2.x relative luminance formula, ratio = (L1 + 0.05) / (L2 + 0.05), computed by script and rounded to 1 decimal place. Each pair is foreground against `--paper` of the same mode.

| Pair | Light ratio | Dark ratio | AA target | Result |
|---|---|---|---|---|
| ink on paper | 14.4 (#1A2430 on #F4F6F5) | 14.5 (#E4E8EB on #13181D) | 4.5 | Pass |
| muted on paper | 5.8 (#566170 on #F4F6F5) | 7.1 (#9AA5B1 on #13181D) | 4.5 | Pass |
| accent on paper | 7.0 (#0D5E57 on #F4F6F5) | 7.7 (#6BB8AE on #13181D) | 4.5 text, 3.0 focus ring | Pass |
| review amber on paper | 5.5 (#8A5A00 on #F4F6F5) | 9.1 (#E0B25C on #13181D) | 4.5 | Pass |
| rule on paper (decorative) | 1.4 (#CDD3D8) | 1.4 (#2C353E) | Not required | See note |

- All text pairs meet AA (4.5:1) in both modes. Ink, accent, dark muted and dark amber also meet AAA (7:1). Light muted (5.8) and light amber (5.5) meet AA only.
- The rule color is below 3:1. This is acceptable only because rules are decorative and no meaning depends on them. Input, select and button borders use `--muted` (5.8 light, 7.1 dark), which meets the 3:1 rule for interface components.
- Status text is always accompanied by the word, so meaning does not depend on amber.
- Do not use `--muted` for text smaller than 0.875rem.

### 4.2 Keyboard and screen readers

- Tab order follows DOM order: skip link, site name, theme toggle, nav links (Home to Projects), main content, footer links.
- The skip link targets `<main id="main" tabindex="-1">`.
- Question Log tab order: search, course, topic, error type, status, Clear filters, "Hide answers to self-test", then, only while self-test is on, each row's "Show answer" button in table order.
- Landmarks: `<header>`, `<nav aria-label="Main">`, `<main>`, `<footer>`. One h1 per page, headings do not skip levels.
- Focus ring: 2px `--accent`, 2px offset, on every interactive element, in both modes.
- Form controls have visible `<label>` elements, not placeholders as labels.
- Scrollable regions (wide tables, wide formulas) have `tabindex="0"` and an `aria-label` so keyboard users can scroll them.
- The result-count line is `aria-live="polite"`. Filter changes do not move focus.
- Page `lang="en"`. Math is KaTeX with MathML output.

### 4.3 Motion

- No entrance or scroll animations. No hover scale. Hover on links and buttons only changes underline thickness or border color.
- The only transition allowed is a 100ms color change on buttons.
- `@media (prefers-reduced-motion: reduce)` sets `transition: none` and `scroll-behavior: auto` on everything.

### 4.4 Dark mode

- Default follows `prefers-color-scheme`.
- A manual toggle button ("Dark mode", `aria-pressed`) in the header overrides the system. The choice is stored in `localStorage` under the key `theme` with values `light` or `dark`. Clearing it returns to the system setting.
- A small inline script in `<head>` reads `localStorage` and sets `data-theme` on `<html>` before first paint, so there is no flash of the wrong theme.
- If `localStorage` is unavailable, the toggle still works for the current page.
- The print stylesheet forces black on white in both modes.
