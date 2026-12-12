# T5: Project setup and layout shell
Goal: An Astro project in the repo root that builds, with the design tokens, self-hosted fonts, BaseLayout (header, nav, theme toggle, footer) and a 404 page.
Depends on: none
Context:
- Folder tree and astro.config sketch: `docs/plan/02-schema-folders.md` section 4.
- Tokens, type, spacing, focus, page frame: `docs/plan/03-design-wireframes.md` sections 1, 2, 4.2, 4.3, 4.4.
- Repo `krisna-archieve`, `base: '/krisna-archieve'`, `site: 'https://krisnaananta.github.io'` (GitHub username unknown: use this value and list it under Uncertain).
- Question Log is OUT of this build (PLAN.md, Decisions). Nav = Home, Courses, Formula Sheets, Career Tracks, Projects (5 links). On mobile: 2 rows (3 + 2) with no hamburger.
Inputs: the files above.
Steps:
1. Set up Astro (latest stable) in the repo root (`package.json`, `astro.config.mjs`, `tsconfig.json` strict). Do not delete `docs/`, `.claude/`, `claude/`, `CLAUDE.md`. Add `.gitignore` (node_modules, dist, .astro).
2. Install `remark-math`, `rehype-katex`, `katex`, `@fontsource/stix-two-text`, `@fontsource/public-sans` (Latin, WOFF2, weights 400/600 only). Wire remark-math + rehype-katex in `astro.config.mjs`.
3. Write `src/styles/global.css` with the exact token CSS from 03 section 1.4 plus base styles (shell max 72rem, padding 16/32px at 640px, prose 68ch, links underlined, 44px touch targets, reduced-motion rule). Write `src/styles/print.css` (black on white, hide nav and toggle, no URL suffix on the site-name link) and load it AFTER global.css.
4. Write `src/utils/withBase.ts` (joins `import.meta.env.BASE_URL` with a path, no double slashes, leaves absolute http(s) URLs unchanged).
5. Write `src/layouts/BaseLayout.astro` (props: title, description, `math?: boolean` that loads `katex/dist/katex.min.css` only when true) and `src/components/Nav.astro`, `src/components/ThemeToggle.astro` per 03 section 2 and 4.4 (inline head script, `localStorage` key `theme`, `aria-pressed`, skip link, `aria-current="page"`). Footer: "Last updated <build date>", CV and LinkedIn links (LinkedIn `https://www.linkedin.com/in/krisnaananta`, CV `withBase('cv.pdf')`), "Built with Astro."
6. Add `src/pages/index.astro` (temporary: h1 "Krisna's study archive" inside BaseLayout, T8 replaces it), `src/pages/404.astro`, `public/favicon.svg` (plain letter K, accent color, no gradient). Run `npm run build`.
Output: `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `src/styles/global.css`, `src/styles/print.css`, `src/utils/withBase.ts`, `src/layouts/BaseLayout.astro`, `src/components/Nav.astro`, `src/components/ThemeToggle.astro`, `src/pages/index.astro`, `src/pages/404.astro`, `public/favicon.svg`.
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] Token CSS matches 03 section 1.4 values exactly (both modes)
- [ ] No request to any third-party font host; fonts come from `@fontsource` packages
- [ ] Every internal href in the shell goes through `withBase()`; built HTML links start with `/krisna-archieve/`
- [ ] Theme toggle sets `data-theme` on `<html>`, `aria-pressed` reflects state, choice survives reload, no flash (script in head)
- [ ] Skip link is the first focusable element and targets `<main id="main" tabindex="-1">`; one h1 per page
- [ ] No gradients, shadows, glow, emoji
Limits: No content collections, no course/notes/formula pages (T6, T7). No Question Log. No deploy workflow (T9). No git commands.
Return: files changed, checks run, Uncertain (max 10 lines).
