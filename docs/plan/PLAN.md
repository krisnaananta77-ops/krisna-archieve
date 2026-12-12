# Study Archive: plan (first output, for approval)

Status: **approved by Krisna, 2026-12-12.** Build starts with T5 in a new session.

| Spec item (PROMPT.md "First output") | Where |
|---|---|
| 1. Sitemap and user flows | [01-sitemap-flows.md](01-sitemap-flows.md) |
| 2. Data schema (JSON examples) | [02-schema-folders.md](02-schema-folders.md), sections 1 to 4 |
| 3. Folder structure | [02-schema-folders.md](02-schema-folders.md), folder tree |
| 4. Wireframes per page | [03-design-wireframes.md](03-design-wireframes.md) |
| 5. Risks and improvements | below |

Reviews: `docs/reviews/T1-review.md`, `T2-review.md`, `T3-review.md`.

## Design direction (one paragraph)
"An actuarial working paper." STIX Two Text headings (they match KaTeX, so math and headings read as one system), Public Sans body, one accent ("ledger teal" #0D5E57, dark #6BB8AE), amber only for the "review" status. The Home page leads with your 5 most recent logged questions as a small table, not slogans or stat tiles: steady work is the evidence. All text pairs pass WCAG AA (computed, see 03).

## Risks and improvements

I'm challenging these parts of the spec, per your "challenge my choices" rule.

1. **The Question Log is your strongest evidence and your biggest risk.** A recruiter who opens it sees every wrong answer. Showing error types publicly (for example "12 algebra errors") is honest, but it needs a framing line: errors fall over time, and review items get re-solved. Decision needed: show error-type counts publicly, or only totals?
2. **An empty archive hurts more than no archive.** A Question Log with 6 rows reads as abandoned. Suggestion: launch only once you have about 40+ questions across at least 3 courses, and show a "last updated" date. Consistency beats volume, so log weekly, even if only 3 questions.
3. **Notes have no home yet.** The spec says course cards link to "notes", but nothing defines notes pages. Options: (a) a Markdown note file per course per topic in `src/content/notes/`, or (b) drop notes and link to formulas and questions only. Decision needed.
4. **Career Tracks with four fields can read as unfocused.** Life Insurance, ER, IB and Consulting want different signals. Suggestion: order the tracks by real priority, and keep each "why" to 2 sentences. A field with zero evidence (IB, today) should say so plainly with a dated next action, rather than look padded.
5. **Projects carry the recruiter flow.** Equity Research and IB recruiters reach Projects in 1 click, and the LSIP report is the only known item. One strong project with a one-line result ("Target price X vs. market Y, method: DCF + comps") beats three thin ones.
6. **Filters need JavaScript.** Search and filter state in the URL need a small client script. Without JS the full table still shows, and pre-built pages like `/questions/review/` cover the main study flow.
7. **Data entry errors break the build.** That is intended: a wrong course id or a duplicate question id should fail `npm run build` loudly, not silently drop a row. The schema plan covers course ids; a duplicate-id check is listed as an open risk in 02.
8. **Math in JSON is fiddly.** LaTeX inside JSON needs doubled backslashes (`\\frac`). If this gets annoying, move each question to its own Markdown file later. That breaks the "one file" rule, so it's your call.
9. **GitHub Pages base path.** Every internal link must use the `withBase()` helper (02), or links 404 under `/<repo-name>/`. Repo name needed before the build starts.
10. **Fonts and Lighthouse.** Self-host the two fonts as WOFF2 subsets and load KaTeX CSS only on pages with math, to keep Lighthouse 90+.

## Decisions (Krisna, 2026-12-12)
1. Question Log: **set aside for now.** It is out of the first build. Risks 1, 2, 6, 7 (question parts) and 8 wait until it comes back.
2. Answers shown/hidden: **set aside** with the Question Log.
3. Notes: **yes.** One Markdown file per course per topic in `src/content/notes/` (schema in 02, section 2b).
4. Repo: **`krisna-archieve`** (confirmed). Site address `https://<github-username>.github.io/krisna-archieve/`, `base: '/krisna-archieve'`.
5. Real values: given 2026-12-12, see the table below. CV PDF: Krisna will send later.

## Real values (Krisna, 2026-12-12)
| Field | Value |
|---|---|
| Current semester | 4th semester |
| LinkedIn | https://www.linkedin.com/in/krisnaananta |
| CV | to come (goes to `public/cv.pdf`) |

| Course | Textbook (as Krisna gave it) | Status |
|---|---|---|
| Loss Models | Klugman, *Loss Models*, 5th ed. | in progress |
| Mathematical Statistics | Hogg, 9th ed. | in progress |
| Differential Equations | Logan, 3rd ed. | in progress |
| Life Insurance 1 (life contingencies) | ACTEX MLC study manual, Johnny Li, 2013 ed. | in progress |

Course list (Krisna, 2026-12-12): four courses above. "Life Contingencies" is the same course as Life Insurance 1. Statistics & Probability and Risk Management are skipped for now. Wireframes in 03 still show Statistics & Probability as a sample row; drop it during the build.

Knock-on effects of setting the Question Log aside:
- Home hero: the "Recent work" table now lists the 5 most recently updated **notes** (date, course, topic), not questions.
- Courses: each course entry links to Notes and Formulas only. The Questions link returns with the Question Log.
- The recruiter flow's "Question Log stats" second click (Life Insurance, Consulting) becomes the Courses page with its notes until the log returns.

## Suggested build order (after approval)
T5 project setup and layout shell, T6 content data (courses, notes, formulas, profile), T7 Courses, Notes and Formula Sheets, T8 Home, Career Tracks and Projects, T9 deploy workflow plus an accessibility and Lighthouse pass, then a `/dashboard-ui-review` audit of the built pages. Question Log: later.

## Carried into the build (non-blocking, from the T3 re-review)
- Without JS, start the "Hide answers to self-test" and "Clear filters" buttons hidden, like the filters.
- Make the Projects, Formula Sheets index and Home footer frames match at 375px and 1280px.
- Load print CSS after token CSS. Skip the URL suffix on the site-name link in print.
- Check the 375px nav: the second row is close to wrapping to a third.
