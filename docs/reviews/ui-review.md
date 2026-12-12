# UI review (anti AI-slop), 2026-12-12

Scope: `src/pages/`, `src/components/`, `src/styles/`, `src/layouts/BaseLayout.astro`.
Method: code read + built site checked at 360 px (dark mode). Build passes (19 pages).
Primary question for this site: "Can a recruiter see what Krisna studies and has made, in 10 seconds?"

## 1. Scores

| Area | Score | One line |
|---|---|---|
| Slop-free | 10/10 | No gradients, glow, emoji, badges, card grids, hover-scale. Clean. |
| Hierarchy | 6/10 | h1 = h2 on mobile; home leads with an activity table, not the work. |
| Consistency (tokens) | 8/10 | Full token set and 4/8 px scale. One dead token, one hardcoded link. |
| Accessibility | 9/10 | Lighthouse 98 to 100, axe 0. Small mobile layout issues only. |
| Deploy-ready | 8/10 | `base` set, `withBase` everywhere. `site` username still a guess. |

## 2. Top 5 fixes

1. **`src/styles/global.css:38-39` h1 and h2 are the same size on mobile** (both 31.2 px, measured).
   Fix: drop h2 one step.
   ```css
   h2 { font-size: 1.563rem; }
   h3 { font-size: 1.25rem; }
   ```
   Then remove the now-redundant `font-size: 1.25rem` overrides on h3 (lines 151, 164).

2. **`src/pages/index.astro:55-92` home puts "Recent work" (a dated log) above "Featured"** (the proof of skill). For a recruiter, Featured is the point.
   Fix: move the Featured block above Recent work, and rename it "Selected work".

3. **`src/pages/index.astro:63-76` the table's link column is last, so at 360 px it is cut off** (screenshot: "Note" column clipped). The only clickable cell is hidden.
   Fix: put the Note column first, date last.
   ```astro
   <th scope="col">Note</th><th scope="col">Course</th><th scope="col">Topic</th><th scope="col">Updated</th>
   ...
   <th scope="row"><a href={r.href}>{r.title}</a></th><td>{r.course}</td><td>{r.topic}</td><td class="nowrap">{r.date}</td>
   ```

4. **`src/layouts/BaseLayout.astro:58` LinkedIn URL is hardcoded**, and also lives in `profile.json:20`. Breaks the "edit one data file" rule.
   Fix: read it from the profile entry.
   ```astro
   const profile = await getEntry('profile', 'profile');
   ...
   {profile?.data.linkedinUrl && <a href={profile.data.linkedinUrl}>LinkedIn</a>}
   ```

5. **`src/styles/global.css:76-91` mobile nav: 3-column grid makes "Formula Sheets" wrap to 2 lines and misalign** (seen at 360 px). Theme button also wraps ("Dark / mode").
   Fix: let the list flow and keep labels on one line.
   ```css
   .nav-list { display: flex; flex-wrap: wrap; column-gap: var(--space-5); }
   .nav-list a, .theme-toggle { white-space: nowrap; }
   ```

## 3. Full findings

| # | Category | file:line | Problem | Fix | Effort |
|---|---|---|---|---|---|
| 1 | Hierarchy | `global.css:38-39` | h1 = h2 size on mobile | h2 1.563rem, h3 1.25rem | S |
| 2 | Hierarchy | `index.astro:55-92` | Featured below activity log | Move Featured up, rename "Selected work" | S |
| 3 | Responsive | `index.astro:63-76` | Link column clipped at 360 px | Note column first | S |
| 4 | Tokens / data | `BaseLayout.astro:58` | LinkedIn hardcoded, duplicated | Read from profile | S |
| 5 | Responsive | `global.css:76-91` | Nav wraps unevenly, toggle wraps | Flex wrap + nowrap | S |
| 6 | Spacing | `global.css:45`, pages with back link first (`courses/[slug].astro:23`, `formulas/[course].astro:28`, `notes/[...id].astro:19`, `projects/[slug].astro:17`) | Back link touches the header rule (0 px top gap) | Add `.backlink { margin-top: var(--space-5); }` and use it | S |
| 7 | Semantics | `formulas/[course].astro:28` | Back link uses class `print-button` only to hide it in print | Rename to `.no-print`, add to `print.css:7-8` | S |
| 8 | Dead code | `print.css:10` | `.glossary tr` matches nothing | Use `.formula-glossary` | S |
| 9 | Tokens | `global.css:3,14,21` | `--review` defined, never used (Question Log set aside) | Keep with a comment, or remove until Question Log returns | S |
| 10 | Duplication | `index.astro:50-53` + `BaseLayout.astro:56-59` | CV + LinkedIn shown twice on home | Keep the home pair; footer keeps them for other pages, fine. Or hide footer pair on home. Krisna's call | S |
| 11 | Copy | `BaseLayout.astro:19,55` | "Last updated" = build date, not content date | Use the newest note/project date | M |
| 12 | Copy | `BaseLayout.astro:60` | "Built with Astro." is filler | Replace with "Source on GitHub" link (plan 03 open item) or delete | S |
| 13 | UX | `courses/index.astro:17,24` | Course title not clickable; note count only in aria-label | Make h2 a link; show "Notes (3)" visibly | S |
| 14 | Layout | `global.css:161` | Sticky sheet index can exceed viewport height with long sheets | `max-height: calc(100vh - 2rem); overflow-y: auto;` | S |
| 15 | No-JS | `ThemeToggle.astro:3` | Button shows but does nothing without JS | Render with `hidden`, unhide in script (same as print button) | S |
| 16 | Type | `global.css:28` | `tabular-nums` on all body text, also prose | Move to `.ledger, .meta, time` | S |

Good, no change needed: focus ring, skip link, 44 px targets, reduced motion, table scroll region, empty states on every list, print stylesheet, KaTeX overflow handling.

Not applicable (static site): loading skeletons, error states, charts.

## 4. Direction note

A quiet academic ledger: serif headings, dated rows, one teal accent. Keep it plain; the fixes above only sharpen order and spacing, they add nothing decorative.
