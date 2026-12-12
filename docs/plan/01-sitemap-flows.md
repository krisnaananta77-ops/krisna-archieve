# 01 Sitemap and user flows

Source: `docs/PROMPT.md` (sections "Pages" and "About me"). Plan only, no code.
Placeholders in angle brackets (for example `<semester>`) stand for facts Krisna fills in later.

## 1. Sitemap

Six top-level pages, always reachable from the main navigation. Sub-views are listed under their parent page.

```mermaid
flowchart TD
    Home["Home"]
    Courses["Courses"]
    QLog["Question Log"]
    Formulas["Formula Sheets"]
    Career["Career Tracks"]
    Projects["Projects"]

    Home --> Courses
    Home --> QLog
    Home --> Formulas
    Home --> Career
    Home --> Projects

    Courses --> CourseDetail["Course detail: notes, one per course"]
    Formulas --> FormulaSheet["Formula sheet: one per course, printable"]
    QLog --> QLogFiltered["Question Log filtered by course"]
    Career --> TrackLI["Section: Life Insurance"]
    Career --> TrackER["Section: Equity Research"]
    Career --> TrackIB["Section: Investment Banking"]
    Career --> TrackCons["Section: Consulting"]
    Projects --> ProjectDetail["Project detail: one per project"]

    Home --> CV["External: CV"]
    Home --> LinkedIn["External: LinkedIn"]
```

Notes on the sitemap:
- Courses list (Krisna, 2026-12-12): Life Insurance 1, Loss Models, Mathematical Statistics, Differential Equations. Statistics & Probability and Risk Management are skipped for now. Each gets one course detail view, one formula sheet and one filtered Question Log view.
- The filtered Question Log is the same page as Question Log with a course filter applied (for example via URL query), not a separate template. Query params need client-side JS; build-time routes per course are the no-JS alternative; final choice in T2/T3.
- Career Tracks sections are anchors on one page, not separate pages.

## 2. Recruiter flow (about 90 seconds on site)

Assumption: the recruiter arrives from a CV, LinkedIn or email link, on a phone or laptop, and decides within about 90 seconds whether the work is credible. Evidence means a project, a career track with linked proof, or Question Log statistics.

```mermaid
flowchart TD
    Land["Land on Home: bio, current semester, 3 featured items"]
    Land --> Type{"Recruiter type"}

    Type -->|Life Insurance| LI1["Click 1: Career Tracks, Life Insurance section"]
    Type -->|Equity Research| ER1["Click 1: Projects, equity research report"]
    Type -->|Investment Banking| IB1["Click 1: Career Tracks, Investment Banking section"]
    Type -->|Consulting| CO1["Click 1: Career Tracks, Consulting section"]

    LI1 --> LI2["Click 2: Question Log stats or Courses card"]
    ER1 --> ER2["Click 2: Project detail"]
    IB1 --> IB2["Click 2: Career Tracks evidence list, IB project placeholder"]
    CO1 --> CO2["Click 2: Question Log stats, shows consistency"]

    LI2 --> Proof["Evidence seen: rigor and consistency"]
    ER2 --> Proof
    IB2 --> Proof
    CO2 --> Proof

    Proof --> Exit["Open CV or LinkedIn from Home or footer"]
```

Where each type goes first:

| Recruiter type | First click from Home | Second click | Evidence they should see |
|---|---|---|---|
| Life Insurance | Career Tracks, Life Insurance section | Question Log stats, or Courses card for Life Insurance 1 | Actuarial coursework, error-type stats, topics covered |
| Equity Research | Projects | Project detail of the equity research report (spec example: LSIP report) | Written research output |
| Investment Banking | Career Tracks, Investment Banking section | Career Tracks evidence list for the section, with `<IB project>` placeholder | Skills, gaps and next actions stated honestly. Dead-end risk: if no IB project exists yet, the evidence list is thin and the click adds nothing. |
| Consulting | Career Tracks, Consulting section | Question Log stats | Structured self-assessment and consistent habit |

Because the Home featured items can themselves link straight to Projects, a recruiter can also reach a project in 1 click when a featured item points to it.

What this flow means for page design:
- Home must show the 3 featured items and links to Projects and Career Tracks above the fold on a 375px wide screen, without scrolling.
- The main navigation must be visible on every page and on mobile (menu pattern on 375px is decided in T3; the first target per recruiter type must be reachable in one tap); each recruiter type needs one obvious first target.
- Each Career Tracks section needs a direct anchor link from Home or the nav, and its "current evidence" list must link to the second-click target for that recruiter type: Question Log stats (Life Insurance, Consulting), the evidence list itself with project links (Investment Banking).
- Question Log needs a summary strip at the top (totals, share solved, counts by error type) so a recruiter gets value without reading the table.
- Project detail pages must open with a one-line result and a link to the artifact (for example a PDF), not with long background text.

## 3. Krisna's study flow

Krisna uses the site to log mistakes, revisit them, and revise from formula sheets. Adding a question touches exactly one data file.

```mermaid
flowchart TD
    Start["Finish a practice question"] --> Edit["Edit the single questions data file: add one entry"]
    Edit --> Commit["Commit and push to GitHub"]
    Commit --> Build["GitHub Pages rebuilds the site"]
    Build --> Live["New question appears in Question Log"]

    Live --> Filter["Open Question Log, filter status = review"]
    Filter --> Study["Re-attempt question, compare with correct answer"]
    Study --> Resolve["Change status to solved in the same data file, push again"]
    Resolve --> Build

    Study --> OpenF["Open the course Formula Sheet"]
    OpenF --> Print["Print to PDF from the browser"]
```

What this flow means for page design:
- Adding a question must need only one file edit: no second index, no tag list elsewhere. The course value should be validated against existing course ids at build time (mechanism and topic handling: T2) so a typo fails the build instead of silently hiding a row.
- Question Log must offer a one-click "review" status filter (and keep it in the URL) so the review session starts in one step. Query params need client-side JS; build-time pre-filtered pages (for example a `/questions/review/` page) are the no-JS alternative; final choice in T2/T3.
- The log needs a visible "last updated" date, because feedback after a push depends on the Pages rebuild finishing.
- Formula Sheets need a print stylesheet: no navigation, KaTeX rendering intact, sensible page breaks, black on white regardless of dark mode.
- The status change (review to solved) is also a one-file edit, so the data format should make that a one-line change.

## 4. Cross-links between pages

| From | To | Why |
|---|---|---|
| Home, featured item | Projects, project detail | Recruiter reaches evidence in 1 click |
| Home | Career Tracks, each field section anchor | Recruiter click 1 lands on the right section |
| Every page, nav | All five other pages | Every page reachable in 1 click |
| Home | CV and LinkedIn (external) | Recruiter next step |
| Courses, course card | Course detail (notes) | Spec: card links to its notes |
| Courses, course card | Formula Sheets, that course's sheet | Quick revision for Krisna |
| Courses, course card | Question Log filtered by that course | See mistakes for one course |
| Course detail | Formula sheet and filtered Question Log for the same course | Same links, at full size |
| Question Log, course cell | Courses, that course's detail | Context for a question |
| Question Log, topic cell | Formula Sheets, that course's sheet at the matching topic, where one exists | Jump from a mistake to the formula involved |
| Formula Sheets, sheet header | Question Log filtered by that course | Practice what was just revised |
| Formula Sheets, sheet header | Courses, that course's detail | Back to course context |
| Career Tracks, evidence item | Projects, project detail | Prove each claimed skill |
| Career Tracks, evidence item | Question Log (stats strip) | Consulting and Life Insurance click 2 |
| Career Tracks, evidence item (coursework) | Courses, course detail, or Question Log filtered by that course | Show academic base |
| Career Tracks, skill gap or next action | Courses or Formula Sheets where relevant | Show the plan is being acted on |
| Projects, project detail | Career Tracks, the sections the project supports | Tie each project to a target field |
| Projects, project detail | Courses, related course, where one applies | Show coursework behind the project |
| Footer, every page | CV and LinkedIn | Recruiter exit from any page |

## Open points for the orchestrator
- Which Home featured items to show (the spec says 3 but does not name them): `<featured item 1>`, `<featured item 2>`, `<featured item 3>`.
- Whether the Question Log summary strip counts as part of the Question Log page or a Home element (this plan puts it on Question Log and links to it).
- Question Log stats strip is not in PROMPT.md (it comes from the T1 card). Approve adding it, and approve showing error-type counts publicly.
- Whether CV is a hosted PDF or an external link: `<cv url>`.
