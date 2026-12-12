# 02. Data schema and folder structure

Plan document only. No project code exists yet. Stack: Astro 5 content layer, JSON and Markdown in `src/content/`, KaTeX, GitHub Pages, no backend.

Conventions used below:
- Anything in `<angle brackets>` is a placeholder Krisna must fill in. Nothing here is a real fact about Krisna (grades, textbooks, URLs, dates).
- All example values are illustrative sample data, not claims.
- Math in any string is LaTeX between `$...$`. Inside JSON every backslash is doubled: `\frac` is written `\\frac`. Inside Markdown files no doubling is needed.
- Course slugs (fixed, used as ids everywhere): `life-insurance-1`, `loss-models`, `mathematical-statistics`, `differential-equations`, `statistics-probability`.

## 1. Collections overview

| Collection | Loader | Files | Edited when |
|---|---|---|---|
| courses | `glob` | `src/content/courses/<slug>.json` (5 files) | Course status or topics change |
| questions | `file` | `src/content/questions/questions.json` (ONE file) | Every new question |
| formulas | `glob` | `src/content/formulas/<course-slug>.json` (one per course) | New formula |
| careerTracks | `glob` | `src/content/careerTracks/<track>.json` | Skills, evidence, gaps change |
| projects | `glob` | `src/content/projects/<slug>.md` | New portfolio item |
| profile | `glob` | `src/content/profile/profile.json` (single entry) | Semester, featured items, links change |

## 2. Full `src/content.config.ts`

```ts
import { defineCollection, z, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';

// ---------- courses ----------
const courses = defineCollection({
  // The entry id is the file name (`life-insurance-1.json` -> `life-insurance-1`).
  // It is the single source of truth, so `reference('courses')` uses the file name and there is no `slug` field.
  loader: glob({ pattern: '*.json', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['planned', 'in-progress', 'completed']),
    semester: z.string(), // free text, for example "<semester>"
    textbook: z.object({
      title: z.string(),
      author: z.string(),
      edition: z.string(),
    }),
    topics: z.array(z.string()),
  }),
});

// ---------- questions (all in ONE file) ----------
const questions = defineCollection({
  // The file loader needs an array of objects, each with a unique `id`.
  loader: file('src/content/questions/questions.json'),
  schema: z.object({
    id: z.string(), // for example "q-0001"; must be unique
    date: z.coerce.date(), // "YYYY-MM-DD"
    course: reference('courses'), // a course slug
    topic: z.string(),
    question: z.string(), // LaTeX in $...$
    myAnswer: z.string(),
    correctAnswer: z.string(),
    errorType: z.enum(['concept', 'algebra', 'notation']),
    status: z.enum(['solved', 'review']),
    source: z
      .object({
        textbook: z.string(),
        exercise: z.string(), // for example "Ch. 4, Ex. 12"
      })
      .optional(),
  }),
});

// ---------- formulas (one file per course, file name = course slug) ----------
const formulas = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/formulas' }),
  // The entry id is the file name and must equal a course id; there is no `course` field.
  // The route `formulas/[course].astro` uses the entry id as the course.
  schema: z.object({
    formulas: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        latex: z.string(), // raw LaTeX without $ delimiters, rendered by KaTeX display mode
        meaning: z.string(), // plain English; may contain $...$
        glossary: z.array(
          z.object({
            symbol: z.string(), // LaTeX without $ delimiters
            meaning: z.string(),
          }),
        ),
        topic: z.string(),
      }),
    ),
  }),
});

// ---------- careerTracks ----------
const careerTracks = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/careerTracks' }),
  schema: z.object({
    field: z.string(),
    order: z.number().int().default(0),
    why: z.string(),
    requiredSkills: z.array(z.string()),
    evidence: z.array(
      z
        .object({
          label: z.string(),
          projectRef: reference('projects').optional(),
          url: z.string().url().optional(),
        })
        .refine((e) => e.projectRef || e.url, {
          message: 'Evidence needs a projectRef or a url',
        }),
    ),
    gaps: z.array(z.string()),
    nextActions: z.array(z.string()),
  }),
});

// ---------- projects (Markdown, body = write-up) ----------
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    skills: z.array(z.string()),
    links: z
      .object({
        // Path under public/ WITHOUT a leading slash, for example "files/<report>.pdf".
        // Pages render it as withBase(value) (src/utils/withBase.ts) so it works under the GitHub Pages `base`.
        pdf: z.string().optional(),
        repo: z.string().url().optional(),
        external: z.string().url().optional(),
      })
      .default({}),
  }),
});

// ---------- profile (single entry, id = "profile") ----------
const profile = defineCollection({
  loader: glob({ pattern: 'profile.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    bio: z.string(),
    currentSemester: z.string(),
    // Exactly 3 featured items. Each ref is validated against its collection at build time.
    featured: z
      .array(
        z.discriminatedUnion('type', [
          z.object({
            type: z.literal('project'),
            ref: reference('projects'),
            note: z.string().optional(),
          }),
          z.object({
            type: z.literal('course'),
            ref: reference('courses'),
            note: z.string().optional(),
          }),
          z.object({
            type: z.literal('careerTrack'),
            ref: reference('careerTracks'),
            note: z.string().optional(),
          }),
        ]),
      )
      .length(3),
    // Path under public/ WITHOUT a leading slash, for example "cv.pdf".
    // Pages render it as withBase(value).
    cvUrl: z.string(),
    linkedinUrl: z.string().url().optional(),
  }),
});

export const collections = { courses, questions, formulas, careerTracks, projects, profile };
```

Notes:
- `reference()` values are validated at build time. A typo in a course slug fails `npm run build`, so a bad question cannot ship.
- `profile.featured` uses a discriminated union of `reference()` values because the 3 items may come from different collections. The references are validated at build time, so a wrong id fails `npm run build`.
- Leave a URL field out until the real URL exists. Pages hide missing links. Every URL field keeps `.url()`, and `linkedinUrl` is optional.
- Base path rule: `cvUrl` and `links.pdf` are stored without a leading slash (`"cv.pdf"`, `"files/<report>.pdf"`). Pages render them as `withBase(value)`, a helper in `src/utils/withBase.ts` that joins `import.meta.env.BASE_URL` and the value with exactly one slash. Plain `BASE_URL + value` breaks: with `base: '/<repo-name>'` and the default `trailingSlash`, BASE_URL has no trailing slash, so it yields `/<repo-name>cv.pdf` (404). Helper: `export const withBase = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');`
- Ids: courses and formulas use the file name as the id. There is no `slug` field on courses and no `course` field on formulas, so the two cannot drift apart. A formulas file name must equal a course id.
- Math in JSON strings is rendered by a `<Math>` component that runs KaTeX on `$...$` segments. Markdown projects use `remark-math` and `rehype-katex` in `astro.config.mjs`.

## 2b. Notes collection (added after Krisna's decision, 2026-12-12)

One Markdown file per course per topic: `src/content/notes/<course-id>/<topic-slug>.md`. The file path is the id, for example `life-insurance-1/whole-life`.

```ts
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    course: reference('courses'),
    topic: z.string(),
    updated: z.coerce.date(),
    summary: z.string().max(200),
  }),
});
// add `notes` to the exported `collections` object
```

Example `src/content/notes/life-insurance-1/whole-life.md`:

```markdown
---
title: "<Whole life insurance>"
course: "life-insurance-1"
topic: "<whole-life>"
updated: 2026-12-12  # sample value, replace before creating in src/
summary: "<One sentence on what this note covers.>"
---

<Note body in Markdown. Math with $...$ and $$...$$, rendered by KaTeX.>
```

Route: `src/pages/notes/[...id].astro` (one page per note). Home's "Recent work" table lists the 5 notes with the latest `updated` date.

## 3. Examples

### 3.1 Questions: adding one question = appending ONE object to ONE file

File: `src/content/questions/questions.json`. To add a question, append one object to this array. Touch no other file.

```json
[
  {
    "id": "q-0001",
    "date": "2026-01-15",
    "course": "life-insurance-1",
    "topic": "Term insurance",
    "question": "Given $q_x = 0.1$ and $i = 0.05$, find the APV of a 1-year term insurance paying 1 at the end of the year of death of $(x)$.",
    "myAnswer": "$0.1 \\times 1.05 = 0.105$",
    "correctAnswer": "$v\\, q_x = \\frac{0.1}{1.05} \\approx 0.0952$",
    "errorType": "concept",
    "status": "review",
    "source": { "textbook": "<textbook>", "exercise": "<exercise number>" }
  }
]
```

Sample value: q-0001 is sample data. Delete or replace it before the first deploy.

Adding a second question means adding a comma after the last `}` and appending one more object, such as `{ "id": "q-0002", "date": "...", ... }`, before the closing `]`. Nothing else changes. The Question Log, course pages and filters read from this one file.

JSON escaping: LaTeX `\frac` is written `\\frac`, `\times` is written `\\times`, `\,` is written `\\,`.

### 3.2 Courses

File: `src/content/courses/life-insurance-1.json`. The other four files have the same shape.

```json
{
  "title": "Life Insurance 1",
  "status": "in-progress",
  "semester": "<semester>",
  "textbook": {
    "title": "<textbook>",
    "author": "<textbook>",
    "edition": "<textbook>"
  },
  "topics": ["<topic 1>", "<topic 2>"]
}
```

The id is the file name (`life-insurance-1`). `status` shown here is a sample value: Krisna must set the real one (`planned`, `in-progress` or `completed`) for each course before this file is created in `src/`.

The course titles are exactly: Life Insurance 1, Loss Models, Mathematical Statistics, Differential Equations (four courses; Statistics & Probability and Risk Management skipped for now, Krisna 2026-12-12).

### 3.3 Formulas

File: `src/content/formulas/life-insurance-1.json` (file name = course id).

```json
{
  "formulas": [
    {
      "id": "apv-whole-life",
      "name": "Whole life insurance APV",
      "latex": "A_x = \\sum_{k=0}^{\\infty} v^{k+1}\\, {}_k p_x\\, q_{x+k}",
      "meaning": "The expected present value of a benefit of 1 paid at the end of the year of death of a life aged $x$, with no end date on the policy. Each term is the discounted benefit for death in year $k+1$, weighted by the probability of that outcome.",
      "glossary": [
        { "symbol": "A_x", "meaning": "Actuarial present value (APV) of the whole life insurance of 1 on a life aged x, benefit paid at the end of the year of death." },
        { "symbol": "k", "meaning": "Number of complete years lived from age x before the year of death; the sum runs over k = 0, 1, 2, ..." },
        { "symbol": "v", "meaning": "Discount factor for one year, v = 1/(1+i)." },
        { "symbol": "i", "meaning": "Effective annual interest rate." },
        { "symbol": "{}_k p_x", "meaning": "Probability that a life aged x survives at least k more years." },
        { "symbol": "q_{x+k}", "meaning": "Probability that a life aged x+k dies within the next year." },
        { "symbol": "v^{k+1}", "meaning": "Discount factor for k+1 years, because the benefit is paid at the end of the year of death." }
      ],
      "topic": "Whole life insurance"
    }
  ]
}
```

Check: the probability of surviving k years then dying in year k+1 is ${}_k p_x \, q_{x+k}$, and the payment is at time k+1, so $A_x = \sum_{k=0}^{\infty} v^{k+1}\,{}_k p_x\, q_{x+k}$ is the standard whole life APV.

### 3.4 Career tracks

File: `src/content/careerTracks/equity-research.json`. Other files: `life-insurance.json`, `investment-banking.json`, `consulting.json`.

```json
{
  "field": "Equity Research",
  "order": 2,
  "why": "<why I am interested>",
  "requiredSkills": ["<skill 1>", "<skill 2>"],
  "evidence": [
    { "label": "<LSIP equity research report>", "projectRef": "lsip-equity-research" }
  ],
  "gaps": ["<gap 1>"],
  "nextActions": ["<next action 1>"]
}
```

Each `evidence` item needs `projectRef` (a project id, validated) or `url`. Leave `url` out until the real URL exists; a `<https://...>` string would fail `.url()` validation.

### 3.5 Projects

File: `src/content/projects/lsip-equity-research.md`. Frontmatter holds the schema fields. The body is Markdown, and math here needs no backslash doubling.

```markdown
---
title: "<LSIP equity research report>"
date: 2026-01-01
summary: "<one-sentence summary>"
skills: ["<skill 1>", "<skill 2>"]
links:
  pdf: "files/<report>.pdf"
---

## Question
<what the report asks>

## Method
<valuation approach, with math such as $P = \frac{D_1}{r - g}$ if used>

## Result
<findings>
```

Sample value: `date` must be a valid date, so `2026-01-01` is a stand-in. Krisna must set the real date before this file is created in `src/`. `links.repo` and `links.external` are left out until real URLs exist. The `pdf` path has no leading slash (see the base path rule).

### 3.6 Profile

File: `src/content/profile/profile.json`.

```json
{
  "name": "Krisna",
  "bio": "<short bio>",
  "currentSemester": "4th semester",
  "featured": [
    { "type": "project", "ref": "lsip-equity-research", "note": "<why featured>" },
    { "type": "course", "ref": "life-insurance-1" },
    { "type": "careerTrack", "ref": "equity-research" }
  ],
  "cvUrl": "cv.pdf"
}
```

`linkedinUrl` is `https://www.linkedin.com/in/krisnaananta` (given by Krisna). Real course values are in PLAN.md, "Real values". The CV file sits at `public/cv.pdf`.

## 4. Folder structure

```
study-archive/
├─ astro.config.mjs            Astro config: `site`, `base`, remark-math, rehype-katex
├─ package.json                Dependencies and scripts (dev, build, preview)
├─ tsconfig.json               TypeScript config (Astro strict preset)
├─ .github/
│  └─ workflows/
│     └─ deploy.yml            Build with Astro, deploy `dist/` to GitHub Pages on push to main
├─ public/                     Files copied as-is to the site root
│  ├─ cv.pdf                   CV (placeholder until Krisna adds it)
│  ├─ files/                   Project PDFs (for example the equity research report)
│  └─ favicon.svg              Site icon
├─ src/
│  ├─ content.config.ts        All 6 collection schemas (section 2)
│  ├─ content/                 All site data; the only folder Krisna edits routinely
│  │  ├─ courses/              5 JSON files, one per course
│  │  ├─ questions/
│  │  │  └─ questions.json     ALL questions; append one object per new question
│  │  ├─ formulas/             One JSON file per course, named by course slug
│  │  ├─ careerTracks/         One JSON file per career field
│  │  ├─ projects/             One Markdown file per portfolio item
│  │  └─ profile/
│  │     └─ profile.json       Bio, semester, 3 featured items, CV and LinkedIn
│  ├─ pages/                   File-based routes
│  │  ├─ index.astro           Home
│  │  ├─ courses/
│  │  │  ├─ index.astro        Course cards
│  │  │  └─ [slug].astro       One course: status, textbook, topics, links to formulas and questions
│  │  ├─ questions/
│  │  │  └─ index.astro        Searchable and filterable Question Log
│  │  ├─ formulas/
│  │  │  ├─ index.astro        Course picker for formula sheets
│  │  │  └─ [course].astro     One printable formula sheet per course
│  │  ├─ careers/
│  │  │  └─ index.astro        One section per career field
│  │  ├─ projects/
│  │  │  ├─ index.astro        Project list
│  │  │  └─ [slug].astro       One project write-up
│  │  └─ 404.astro             Not-found page
│  ├─ components/              Reusable UI: Math (KaTeX), CourseCard, QuestionTable, FormulaCard, ThemeToggle, Nav
│  ├─ layouts/
│  │  └─ BaseLayout.astro      Shared head, nav, footer, dark-mode script
│  ├─ styles/
│  │  ├─ global.css            Design tokens (serif headings, sans body, one accent), dark mode, base styles
│  │  └─ print.css             Print rules for formula sheets (PDF export)
│  └─ utils/                   Helpers: withBase() link joining, LaTeX rendering, question filtering
└─ docs/                       Planning docs (not part of the site build)
```

`astro.config.mjs` for GitHub Pages (sketch, placeholders to fill):

```js
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://<github-username>.github.io',
  base: '/krisna-archieve', // repo name confirmed by Krisna
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
```

All internal links, and data fields such as `cvUrl` and `links.pdf`, must be built with `withBase()` (never raw string concatenation with `import.meta.env.BASE_URL`) so they work under the `base` path.

## 5. Gaps and open risks

Resolved (Krisna, 2026-12-12): notes pages are in. See section 2b.

Open risks (not blocking):
- Duplicate question ids: Astro logs a warning and keeps only one entry, so a question can vanish without failing the build. Convention: next id = last id + 1. A later task could add a check.
- A literal `$` in text (for example currency in an equity research question) collides with the KaTeX `$...$` delimiters in the `<Math>` component. A later task must decide an escape such as `\$`.
- KaTeX CSS: import `katex/dist/katex.min.css` (for example in `BaseLayout.astro`). Without it, formulas render unstyled.
