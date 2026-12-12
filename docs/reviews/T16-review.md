# T16 review: Role line on Home, plain formula sheet card

Verdict: **PASS**

Build: `npx astro build --force --outDir <scratchpad>/dist-r16` completed, 7 pages. Warnings only for empty `projects`/`insights` collections (pre-existing, not T16).

## Acceptance criteria
| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Build passes | PASS | 7 page(s) built, Complete |
| 2 | Role text right after h1 in built Home | PASS | `dist/index.html`: `<h1>Krisna</h1> <p class="role">Actuarial Science student, President University</p><p class="lead">` (source `src/pages/index.astro:51-53`) |
| 3 | Removing `role` still builds, no empty `<p>` | PASS | Rebuilt with `role` line removed: h1 is followed directly by `<p class="lead">`; 0 empty `<p></p>`. Guard `{p.role && ...}` at `src/pages/index.astro:52`. `profile.json` restored and verified. |
| 4 | No `:hover`/`:active` on `.sheet-card` in formulas page | PASS | `src/pages/formulas/index.astro:56-89` has no hover, active, transform or transition rules for `.sheet-card` |
| 5 | Role contrast >= 4.5:1 light and dark | PASS | `--ink` on `--paper`: light #1A2430 on #F4F6F5 = 14.45:1; dark #E4E8EB on #13181D = 14.49:1 (`src/styles/global.css:2,16,23`) |
| 6 | Content from `src/content/` | PASS | Role read from `profile.json:3` via schema `src/content.config.ts:104` (`z.string().optional()`) |

## Other checks
- Scope: only the 5 listed files changed; no edits to T17 files observed in this task. Style is scoped in `index.astro:118-120` as the card asked.
- Spacing: h1 margin-bottom 16px collapses with role margin-top -8px to an 8px gap, as intended.
- Accessibility: role is plain text in a `<p>`, no new interactive elements. Sheet card keeps a single link target (button) plus the course link; no false hover affordance remains.
- Mobile: no layout changes beyond one text line at 1.125rem; wraps normally.
- Design rules: no emoji, gradients or glow added.
- Docs: `docs/CONTENT-GUIDE.md:102` documents `role` as optional and how to hide it.

## Fix list
None.

## Open risks
- Role (1.125rem, `--ink`) is smaller than the lead bio (1.25rem); visual hierarchy h1 > role < bio may look slightly inverted. Design call for Krisna, not a defect against the card.
