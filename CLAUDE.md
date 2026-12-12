# Study Archive: project rules

## Owner
Krisna, 2nd-year Actuarial Science student (President University, Indonesia).
Site goal: personal study archive for self-study, and proof of skill for recruiters.
Full spec: `docs/PROMPT.md`. Read it before any planning.

## Team (3 roles)
| Role | Who | Model | Does | Does not |
|---|---|---|---|---|
| Orchestrator | Main session | Opus 5.5 | Plans, writes task cards, merges, talks to Krisna | Write feature code |
| Executor | `executor` subagent | Sonnet 5.5 | Builds one task card | Change scope or other tasks |
| Reviewer | `reviewer` subagent | Opus 5.5 (fresh) | Checks output against the card, runs build | Edit code |

## Workflow (run with /pipeline <goal>)
1. Plan: split the goal into 2 to 6 tasks. Write each card to `docs/tasks/T<n>-<slug>.md`
   using `docs/tasks/_TEMPLATE.md`. Show Krisna the table: #, task, depends on.
2. Gate: if a task is ambiguous or hard to undo, ask Krisna one question first.
3. Execute: send each card to `executor`. Run independent tasks in parallel.
4. Review: send the card + changed files to `reviewer`. It writes
   `docs/reviews/T<n>-review.md` with PASS or REVISE.
5. Loop: on REVISE, send the reviewer's fix list back to `executor`.
   Max 2 loops per task. After that, stop and ask Krisna.
6. Merge: update `docs/PROGRESS.md` (one row per task: date, task, verdict, notes).
7. Commit only when Krisna says so. One commit per passed task.

## Tech rules
- Stack: Astro + Markdown/JSON content in `src/content/`. KaTeX for math. Hosted on GitHub Pages.
- To add a question, Krisna edits one data file only.
- Mobile first, dark mode, WCAG AA, Lighthouse 90+.
- Design: serif headings, sans body, one accent color.
  No purple gradients, emoji labels, glow effects, stock illustrations.
- `npm run build` must pass before any PASS verdict.

## Cost rules
- Subagents start cold: give them file paths, not pasted history.
- A single small change (typo, one CSS value): the orchestrator does it directly, no pipeline.
