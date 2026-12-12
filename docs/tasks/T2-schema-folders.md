# T2: Data schema and folder structure
Goal: Define the content schemas (Astro content collections) with JSON examples and the project folder structure.
Depends on: none
Context: Spec is `docs/PROMPT.md` ("Pages", "Technical constraints"). Rules: `CLAUDE.md` ("Tech rules"). Stack: Astro, content in `src/content/`, KaTeX, GitHub Pages, no backend. Rule: to add a question, Krisna edits ONE data file only. This is a plan document. No project code yet.
Inputs: docs/PROMPT.md, CLAUDE.md
Steps:
1. Define 6 collections: courses, questions, formulas, careerTracks, projects, profile (bio, current semester, featured items, CV and LinkedIn URLs). For each, give a Zod schema as it would appear in `src/content.config.ts` (Astro 5 content layer, `glob`/`file` loaders), then one realistic JSON or Markdown-frontmatter example.
2. Questions: all fields from PROMPT.md (date, course, topic, question, my answer, correct answer, error type enum concept/algebra/notation, status enum solved/review). Add `id` and optional `source` (textbook + exercise number). Store ALL questions in one file, `src/content/questions/questions.json`, so adding a question is one edit. Use `reference('courses')` for the course field. Math in strings is LaTeX between `$...$`; show the JSON escaping (`\\frac`).
3. Courses: use the five real course names from PROMPT.md. Fields: slug, title, status (planned/in-progress/completed), semester, textbook (title, author, edition), topics[]. Textbook values you are not sure of must be `"<textbook>"` placeholders. Do not guess.
4. Formulas: one file per course. Each formula: id, name, latex, meaning (plain English), glossary [{symbol, meaning}], topic. Example: the whole life insurance APV $A_x = \sum_{k=0}^{\infty} v^{k+1}\, {}_k p_x\, q_{x+k}$ with a correct glossary.
5. Career tracks: field, why, requiredSkills[], evidence [{label, projectRef or url}], gaps[], nextActions[]. Projects: title, date, summary, skills[], links, body in Markdown.
6. Folder structure as a tree: src/content/*, src/pages/* (with dynamic routes such as `courses/[slug].astro`, `formulas/[course].astro`), src/components, src/layouts, src/styles, public/ (CV PDF), `.github/workflows/deploy.yml`, `astro.config.mjs` with `site` and `base` for GitHub Pages. Give a one-line purpose per folder.
Output: `docs/plan/02-schema-folders.md` only.
Acceptance criteria:
- [ ] Every field PROMPT.md lists for Question Log is in the questions schema
- [ ] Adding one question = appending one object to one file (state this explicitly with the example)
- [ ] Zod schemas are valid TypeScript for Astro 5 (`import { defineCollection, z, reference } from 'astro:content'`, loaders from `astro/loaders`)
- [ ] The A_x formula and its glossary are mathematically correct
- [ ] No invented facts about Krisna (grades, textbooks, URLs). Use `<placeholder>`
Limits: Do not create files under src/ or run npm. Do not write wireframes or flows. Write no other file.
Return: output path, a 3-line summary, anything uncertain.
