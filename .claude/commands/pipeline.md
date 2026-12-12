---
description: Run the Opus plan -> Sonnet build -> fresh Opus review loop on a goal
argument-hint: <goal, e.g. "build the Question Log page">
---
Goal: $ARGUMENTS

Follow the Workflow in CLAUDE.md exactly:
1. Read docs/PROMPT.md and docs/PROGRESS.md.
2. Plan 2 to 6 tasks. Write the cards to docs/tasks/ from _TEMPLATE.md. Show the plan table.
3. Ask me one question only if a task is ambiguous or hard to undo. Otherwise continue.
4. Delegate each card to the `executor` subagent (parallel when independent).
5. Delegate each result to the `reviewer` subagent. Max 2 REVISE loops, then stop and ask me.
6. Update docs/PROGRESS.md. Do not commit.
7. Reply: start with "Krisna,", then one line per task (verdict), open risks, next step.
