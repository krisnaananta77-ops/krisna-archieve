# Study Archive: project spec

## Role
Act as a senior frontend developer and UX designer. Challenge my choices if they are weak.

## Objective
Plan, then build, a personal study archive website. I use it to study.
Recruiters use it as evidence of my skills.

## About me
- 2nd-year Actuarial Science student, President University, Indonesia (non-target campus).
- Target fields: Life Insurance (actuarial), Equity Research, Investment Banking, Consulting.
- Goal: show consistent, rigorous work to make up for a non-target background.

## Pages (sitemap)
1. Home: short bio, current semester, 3 featured items, links to CV and LinkedIn.
2. Courses: one card per course (Life Insurance 1, Loss Models, Mathematical Statistics,
   Differential Equations, Statistics & Probability). Each card shows status, textbook,
   topics covered, and links to its notes, formulas and questions.
3. Question Log: searchable and filterable table.
   Fields: date, course, topic, question, my answer, correct answer,
   error type (concept / algebra / notation), status (solved / review).
4. Formula Sheets: per course, rendered with KaTeX. Each formula has a plain-English
   meaning and a notation glossary. Printable to PDF.
5. Career Tracks: one section per field: why I am interested, required skills,
   my current evidence (links to projects), my skill gaps, next actions.
6. Projects: portfolio items (for example, my LSIP equity research report).

## Technical constraints
- Stack: Astro, content in Markdown/JSON. To add a question, I edit one data file only.
- Hosting: GitHub Pages, free. No backend, no login.
- Responsive (mobile first), Lighthouse 90+, WCAG AA, dark mode.

## Design
- Clean academic / financial-report style. Serif headings, sans body, one accent color.
- Avoid: purple gradients, emoji labels, glow effects, stock illustrations.

## First output (plan only, then wait for approval)
1. Sitemap diagram and user flow (me vs. recruiter).
2. Data schema for courses, questions, formulas, career tracks (JSON examples).
3. Folder structure.
4. Wireframe description per page.
5. Risks and improvements to this plan.
