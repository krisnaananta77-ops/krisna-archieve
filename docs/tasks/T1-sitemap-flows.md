# T1: Sitemap and user flows
Goal: Write the sitemap diagram and two user flows (Krisna studying vs. recruiter scanning) for the Study Archive.
Depends on: none
Context: Spec is `docs/PROMPT.md` (sections "Pages" and "About me"). Project rules: `CLAUDE.md`. This is a plan document. No code.
Inputs: docs/PROMPT.md
Steps:
1. Read docs/PROMPT.md and CLAUDE.md.
2. Draw the sitemap as a Mermaid `flowchart` with the six pages and their key sub-views: per-course detail, per-course formula sheet, Question Log filtered by course, career track sections, project detail.
3. Write the recruiter flow as a Mermaid flowchart. Assume about 90 seconds on site: lands on Home, then reaches evidence (Projects, Career Tracks, Question Log stats) in 2 clicks or fewer. Mark where each recruiter type (Life Insurance, Equity Research, IB, Consulting) goes first.
4. Write Krisna's study flow: log a new question (edit one data file, push, GitHub Pages rebuild), review questions with status "review", open a formula sheet, print it to PDF.
5. Under each diagram, give 3 to 5 bullets on what the flow means for page design (for example: "Home must show evidence links above the fold on a 375px screen").
6. List cross-links between pages (course card links to its formulas and to a filtered Question Log, and so on) as a table: from, to, why.
Output: `docs/plan/01-sitemap-flows.md` only.
Acceptance criteria:
- [ ] All six pages from PROMPT.md appear, with the same names
- [ ] Mermaid blocks are valid syntax (fenced ```mermaid, no HTML inside node labels)
- [ ] Recruiter flow reaches Projects and Career Tracks in 2 clicks or fewer from Home
- [ ] Study flow covers adding a question by editing one data file only
- [ ] No invented facts about Krisna (grades, employers, dates). Use placeholders like `<semester>`
Limits: Do not write code, schemas or wireframes (other tasks own those). Write no other file. No emoji.
Return: output path, a 3-line summary, anything uncertain.
