# Content guide

To add an item, add or edit ONE file. Each folder in `src/content/` also has a `README.md` with the same example. File names become ids and URLs: use lowercase letters, digits and hyphens.

## Course
File: `src/content/courses/loss-models.json`

```json
{
  "title": "Loss Models",
  "code": "AS-301",
  "category": "actuarial",
  "status": "in-progress",
  "semester": "5th semester",
  "textbook": { "title": "Loss Models: From Data to Decisions", "author": "Klugman, Panjer, Willmot", "edition": "5th" },
  "topics": ["Severity", "Frequency"]
}
```
`category`: `actuarial` or `investment`. `status`: `planned`, `in-progress`, `completed`. `code`, `semester`, `textbook`, `topics` are optional.

## Note
File: `src/content/notes/loss-models/limited-expected-value.md` (folder = course id)

```md
---
title: "Limited expected value"
course: loss-models
topic: "Severity"
updated: 2026-12-12
summary: "One sentence, 200 characters at most."
---
Note body in Markdown. Math uses KaTeX: $E[X \wedge d]$.
```
`course` must be the file name of a course.

## Formula sheet (PDF and cover)
1. Put the PDF in `public/formula-sheets/loss-models.pdf`.
2. Optional cover image: `public/formula-sheets/covers/loss-models.jpg`.
3. File: `src/content/formulaSheets/loss-models.json`

```json
{
  "title": "Loss Models",
  "code": "AS-301",
  "category": "actuarial",
  "course": "loss-models",
  "pdf": "formula-sheets/loss-models.pdf",
  "cover": "formula-sheets/covers/loss-models.jpg",
  "order": 1
}
```
Paths are relative to `public/`. `code`, `course`, `cover`, `order` are optional.
- `course` is a course file name without `.json` (e.g. `loss-models`). It links the sheet to that course page.
- `order`: lower numbers show first.

## Insight
File: `src/content/insights/2026-12-12-duration.md`

```md
---
title: "Duration is a first-order estimate"
date: 2026-12-12
tags: ["bonds", "risk"]
summary: "Optional, 200 characters at most."
---
Short insight in Markdown.
```

## Career track
File: `src/content/careerTracks/life-insurance.json`

```json
{
  "field": "Life Insurance",
  "order": 1,
  "why": "Why I am interested.",
  "requiredSkills": ["Life contingencies"],
  "evidence": [{ "label": "Pricing exercise", "projectRef": "my-project" }],
  "gaps": ["Excel modelling"],
  "nextActions": ["Finish exam P by March"]
}
```
Each evidence item needs `projectRef` (a project file name) or `url`.

## Project
File: `src/content/projects/my-project.md`. Put a report PDF in `public/reports/` and link it with `links.pdf`. Put images in `public/images/`. Create these folders if they do not exist yet.

```md
---
title: "My project"
date: 2026-12-12
summary: "One sentence."
skills: ["Valuation", "Excel"]
links:
  pdf: "reports/my-project.pdf"
---
Project write-up in Markdown.
```
`links` is optional; `repo` and `external` must be full URLs.

## Profile
File: `src/content/profile/profile.json`. `role` is optional: one line shown under your name on Home (for example "Actuarial Science student, President University"). Remove the line to hide it.

## After deleting an item
Astro keeps a content cache. If a deleted item still shows up, build with a clean cache:

```powershell
npx astro build --force
```
