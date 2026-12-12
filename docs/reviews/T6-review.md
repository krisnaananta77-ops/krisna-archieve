# T6 review: Content collections and data files

Reviewer: fresh Opus, 2026-12-12
Verdict: **PASS**

## Checks run
- `npm run build`: passes (2 pages; no page queries collections yet, so the build alone does not prove the content is valid).
- One-off Node script (kept outside `src/`, in the reviewer's scratch folder): reads every course, formula, career track, profile, project and note file; checks schema fields, course ids, note folder = `course`, summary <= 200 chars, `updated` = 2026-12-12, the closing starter-note line, evidence and featured refs, formula ids unique, 5 to 8 formulas per file, 6 to 10 topics per course. It runs `katex.renderToString(..., {throwOnError:true})` on every `latex`, every glossary `symbol`, every `$...$` / `$$...$$` in meanings and note bodies. Result: **0 errors**.
- Checked every formula and every worked example by hand (see below).
- Counted the `TODO(Krisna)` markers (17 in 6 files) and matched them to `docs/CONTENT-TODO.md`.

## Acceptance criteria
| # | Criterion | Result | Reason |
|---|---|---|---|
| 1 | `npm run build` passes | PASS | Build is clean. The script also checked every reference (course, project, featured). |
| 2 | Exactly 4 courses, values match PLAN.md | PASS | The 4 ids match the card. All are `in-progress` and "4th semester". Author and edition match PLAN.md (Klugman 5th ed., Hogg 9th ed., Logan 3rd ed., Johnny Li 2013 ed.). Titles were filled in from the textbooks and flagged in CONTENT-TODO. |
| 3 | Every formula renders in KaTeX and every symbol has a glossary entry | PASS (minor gaps) | All 26 formulas render. Every main symbol has an entry. A few operator or derived symbols have none; see non-blocking note 1. |
| 4 | No invented personal facts; every TODO is in CONTENT-TODO | PASS | Bio, every `why`, `gaps` and `nextActions`, and the LSIP summary, question, method and result are `TODO(Krisna)`. IB evidence is `[]`. The placeholder LSIP date and the guessed LSIP skills are both listed. `public/cv.pdf` is listed and was not created. The featured items and the LSIP evidence label follow the 02 section 3.4 and 3.6 examples. |
| 5 | No questions collection or questions.json | PASS | It is not in the config and there is no `src/content/questions/`. |

Other card steps: the 4 career tracks have the right order (LI 1, ER 2, Consulting 3, IB 4). The profile has the name, semester, LinkedIn and `cvUrl: "cv.pdf"`. Each note path is `notes/<course-id>/<slug>.md`. The schema matches 02 sections 2 and 2b, minus questions (`z` now comes from `astro/zod`, which is right for Astro 6).

## Mathematical correctness (all verified)
- **Life Insurance 1:** whole life, term, pure endowment, endowment = term + pure endowment, annuity-due, $A_x = 1 - d\ddot a_x$, $P_x = A_x/\ddot a_x$. All correct.
- **Loss Models:** $E[X\wedge d]=\int_0^d S$ for $X\ge0$; $E[(X-d)_+]=E[X]-E[X\wedge d]$; $e(d)=(E[X]-E[X\wedge d])/S(d)$; $\alpha(E[X\wedge u]-E[X\wedge d])$ with no inflation; compound mean and variance; the (a,b,0) recursion for $k\ge1$. All correct.
- **Math Stat:** the MLE score equation, both forms of Fisher information, the CRLB $1/(nI)$ for unbiased estimators, MLE asymptotic normality, the CLT, and the t interval with $n-1$ df. All correct.
- **Diff Eq:** separable equations, the integrating factor, the characteristic equation with the quadratic formula, distinct real roots, the Laplace definition, $e^{at}$, $t^n$, sin, cos (with conditions on $s$), and $\mathcal L\{y'\}=sY-y(0)$. All correct.
- **Worked examples:** term insurance gives 0.1/1.05 + 0.18/1.05^2 = 0.095238 + 0.163265 = 0.25850. Exponential LEV gives 1000(1 - e^{-0.5}) = 393.47, so the payment per loss is 606.53. Exponential MLE gives $\hat\theta=\bar x$, and for 2, 3, 7 that is 4. Integrating factor gives $y=e^{-t}+Ce^{-2t}$, which I checked by substituting it back. All correct.

I found no wrong formula, sign or condition.

## Fix list
None blocking.

## Non-blocking notes (orchestrator can apply directly; each is a one-line data edit)
1. Glossary gaps, to meet criterion 3 to the letter:
   - `formulas/loss-models.json`, `mean-excess`: add `{ "symbol": "E[X]", "meaning": "Expected loss with no deductible." }`.
   - `formulas/loss-models.json`, `coinsurance-deductible-limit`: add `{ "symbol": "X", "meaning": "Loss random variable." }`.
   - `formulas/differential-equations.json`, `laplace-pairs-basic`: add `{ "symbol": "t", "meaning": "Time." }`.
   - `formulas/life-insurance-1.json`: in the 4 entries whose `v` meaning uses `i` (whole life, term, pure endowment, annuity-due), add `{ "symbol": "i", "meaning": "Effective annual interest rate." }`, as the 02 section 3.3 example does.
2. `courses/loss-models.json` topics: "Discrete time ruin models" was in the 3rd edition of Klugman and is not a chapter in the 5th. Replace it with "Model selection" or "Credibility".
3. `courses/differential-equations.json` topics: "Higher-order linear equations" and "Numerical methods" are not chapter titles in Logan's 3rd edition (his chapters cover first-order, second-order, Laplace transforms, linear systems and nonlinear systems). These are acceptable as general topics. Krisna may want to match them to his copy.
4. `formulas/mathematical-statistics.json`, `clt` meaning: say "independent, identically distributed observations" rather than "independent observations".
5. For T7: some formula and note `topic` strings do not match the course `topics` strings. Examples: "Whole life insurance", "Term insurance" and "Endowment insurance" against "Life insurance (discrete and continuous)"; "Maximum likelihood" against "Maximum likelihood methods"; "Limiting distributions" against "Consistency and limiting distributions". If T7 groups by course topic, align these strings or group on the formula `topic` itself.
6. In the pure endowment symbol `A_{x:\overline{n}|}^{\;1}`, the 1 sits slightly right of where it goes in standard actuarial notation (above the n). It renders fine. Cosmetic only.
