# T9 review: Deploy workflow, accessibility and Lighthouse pass

Verdict: **REVISE**

Reviewed: `.github/workflows/deploy.yml`, `astro.config.mjs`, `docs/reviews/T9-audit.md`, built `dist/`.
Date: 2026-12-12. Local: Windows, Node 26.14.0, Astro 6.4.8.

## Blocking finding

`withastro/action@v3` defaults to **Node 20** (checked its `action.yml`: `node-version` default `"20"`).
Astro 6.4.8 declares `"engines": { "node": ">=22.12.0" }` (`node_modules/astro/package.json`).
The workflow passes no `node-version`, so the first CI build on GitHub will run Astro on Node 20 and fail.
The YAML is valid, but the deploy it describes does not work.

The pinned versions are also behind the current official Astro guide (withastro/docs `guides/deploy/github.mdx`),
which uses `actions/checkout@v7`, `withastro/action@v6` (default Node 24) and `actions/deploy-pages@v5`.
v3 of the action also pulls `actions/setup-node@v4` and `upload-pages-artifact@v3`, which run on the deprecated Node 20 Actions runtime.

## Checklist

| # | Acceptance criterion | Result | Reason |
|---|---|---|---|
| 1 | `npm run build` passes | PASS | Deleted `node_modules/.astro`, ran `npm run build`: 19 pages, "Complete!", no errors. |
| 2 | Lighthouse mobile ≥ 90, all 4 categories, every listed page, real numbers | PASS | My reruns on Home and Loss Models formula sheet: 100/100/100/100 both (table below). Audit table records real runs on all 6 pages; my numbers agree with or beat the executor's (formula sheet perf 100 vs 98 recorded, within run variance). |
| 3 | axe: 0 serious or critical violations | PASS | axe-core 4.14.1 in headless Edge, Home, formula sheet and LEV note, at 375 and 1280px, light and dark: 0 violations of any impact. |
| 4 | Workflow is valid YAML and uses Pages deploy, not gh-pages push | PARTIAL, treated as FAIL | `npx js-yaml` parses it. Uses `actions/deploy-pages`, permissions `contents: read`, `pages: write`, `id-token: write`, `concurrency: pages` with `cancel-in-progress: false`, push to main + `workflow_dispatch`, `github-pages` environment: all match the guide. But the build job would fail on Node 20 (see above), so the step 1 goal "a GitHub Pages deploy workflow" is not met. |
| - | Limits: no redesign, no new features, no token changes, fixes small | PASS | Only change in `src`-adjacent code is a 15-line rehype plugin in `astro.config.mjs`. |
| - | 375px nav carried fix | PASS | Audit records 88px (two rows), no horizontal overflow; my run confirms `scrollWidth == clientWidth == 375` on the formula sheet. |

## My measured numbers

Lighthouse (npx lighthouse, mobile form factor, headless Edge `--headless=new --disable-extensions`, `npx astro preview --port 4333`), single run each:

| Page | Perf | A11y | Best practices | SEO |
|---|---|---|---|---|
| Home `/krisna-archieve/` | 100 | 100 | 100 | 100 |
| Formula sheet `/krisna-archieve/formulas/loss-models/` | 100 | 100 | 100 | 100 |

Formula sheet: LCP 0.9 s, CLS 0.041, TBT 10 ms.

axe-core 4.14.1 (injected through CDP into headless Edge), violations of any impact:

| Page | 375 light | 375 dark | 1280 light | 1280 dark |
|---|---|---|---|---|
| Home | 0 | 0 | 0 | 0 |
| Formula sheet (loss-models) | 0 | 0 | 0 | 0 |
| Note (limited-expected-value) | 0 | 0 | 0 | 0 |

All servers and browsers I started were stopped (preview on 4333, my Edge on debug port 9444, Lighthouse Edge instances). No headless Edge processes remain.

## role=group and scroll regions

- `role="group"` with `aria-label="Equation"` on note `.katex-display` is a sound choice. Design section 4.2 asks for `tabindex="0"` plus an `aria-label` on scrollable formulas; it does not require a landmark. `region` would create several landmarks with the same name, which is noise in the landmarks list and triggered axe `landmark-unique`. `group` keeps the element named and focusable without polluting landmarks.
- Built note HTML: both `.katex-display` elements have `tabindex="0" role="group" aria-label="Equation"`; the wide one overflows at 375px and is reachable by keyboard.
- Formula sheet: all 6 `.formula-scroll` wrappers have `tabindex="0"`, `role="group"` and a specific label ("Formula: Limited expected value. Scrolls sideways if wide."). At 375px the wrapper is the scroller (`overflow-x: auto`, 4 of 6 overflow, widest 701px in 343px); the inner `.katex-display` is `overflow: visible`, not focusable and does not need to be. Correct.

## Fix list (REVISE)

1. `.github/workflows/deploy.yml`, build job: replace
   `- uses: actions/checkout@v4` with `- uses: actions/checkout@v7`, and
   `- uses: withastro/action@v3` with `- uses: withastro/action@v6`
   (v6 defaults to Node 24, which satisfies Astro's `>=22.12.0`). If staying on an older action major for any reason, add
   `with:` / `node-version: 24` under it instead.
2. `.github/workflows/deploy.yml`, deploy job: replace `uses: actions/deploy-pages@v4` with `uses: actions/deploy-pages@v5` (matches the current official guide).
3. `docs/reviews/T9-audit.md`: add one line under "Fixed" noting the action versions and that Node 24 is used on the runner.

No other changes needed. Re-validate with `npx --yes js-yaml .github/workflows/deploy.yml` afterwards.

## Non-blocking notes

- `astro preview` warns that `markdown.remarkPlugins` / `markdown.rehypePlugins` are deprecated in favour of `unified({...})` from `@astrojs/markdown-remark`. Works today; worth a future task before Astro 7.
- `package-lock.json` exists; it must be committed, since the action detects the package manager from the lockfile.
- GitHub repo settings: Pages source must be set to "GitHub Actions", and the repo name must be `krisna-archieve` to match `base` in `astro.config.mjs`.
- `public/cv.pdf` is still missing (404), as the audit notes.
- The stale-cache note in the audit (delete `node_modules/.astro` after changing a rehype plugin) is correct; CI caches `node_modules/.astro` too (`cache: true` by default in the action). Fine for a fresh repo, but if a plugin change ever seems ignored in CI, set `cache: false` once.
- Housekeeping: while stopping my Lighthouse browsers I also stopped leftover headless Edge processes from earlier runs that used Lighthouse temp profiles. The normal (non-headless) Edge was untouched.
