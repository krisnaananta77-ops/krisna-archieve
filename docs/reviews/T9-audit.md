# T9 audit

Tools: Lighthouse (npx, Microsoft Edge 158 headless, `--disable-extensions`) against `npm run preview`; axe-core 4.x run through the same Edge at 375px and 1280px. Real runs, single run each. Scores are perf / a11y / best-practices / SEO.

| Page | Mobile | Desktop | axe before | axe after |
|---|---|---|---|---|
| Home | 100/100/100/100 | 100/100/100/100 | 0 | 0 |
| Courses | 100/100/100/100 | 100/100/100/100 | 0 | 0 |
| Note (loss-models/limited-expected-value) | 100/100/100/100 | 96/100/100/100 | 0 | 0 |
| Formula sheet (loss-models) | 98/100/100/100 | 97/100/100/100 | 0 | 0 |
| Career Tracks | 100/100/100/100 | 100/100/100/100 | 0 | 0 |
| Projects | 100/100/100/100 | 100/100/100/100 | 0 | 0 |

## Fixed
- Display math in notes (`.katex-display`, horizontally scrollable) was not keyboard-focusable. `astro.config.mjs` now has a small rehype plugin that adds `tabindex="0"`, `role="group"`, `aria-label="Equation"`. `role="region"` was tried first and axe reported a moderate `landmark-unique` (identical labels), so `group` is used.
- Added `.github/workflows/deploy.yml` (withastro/action + actions/deploy-pages, push to main + manual dispatch).

## Notes
- A first Lighthouse run scored perf ~72 only because a browser extension (QuillBot) ran in the test browser; rerun with extensions disabled gave the numbers above.
- 375px nav is 88px tall (two rows), no horizontal overflow on any page. At 1280px it is one row.
- `public/cv.pdf` does not exist yet, so that link 404s until Krisna adds it.
- Stale content cache: after changing a rehype plugin, delete `node_modules/.astro` before building, or notes keep old HTML.

## Orchestrator fix after review (2026-12-12)
- `deploy.yml`: `withastro/action@v3` now sets `node-version: 24`. Its default (Node 20) is below Astro 6.4.8's `>=22.12.0`. Action major versions kept as is; upgrading to the newer majors from the current Astro guide is optional.
