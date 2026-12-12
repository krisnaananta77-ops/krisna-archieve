# T14: Course sections, formula sheet cards, Insight Log pages
Goal: Build the Courses page with Actuarial and Investment sections, the Formula Sheets card grid that opens Krisna's PDFs, and the Insight Log list and entry pages.
Depends on: T13 (schema), T15 (shell)
Context: Schema from T13 in `src/content.config.ts`; how Krisna adds items: `docs/CONTENT-GUIDE.md`. Reference look (Krisna's friend's archive): a row of cards, each with a cover image on top, a code line (e.g. "MATH-001"), the title, and an outlined full-width button "Open Review Sheet". Adapt it to this site's rules (CLAUDE.md: serif headings, sans body, one accent, no glow/gradient/emoji; tokens in `global.css`). Put new CSS in scoped `<style>` blocks inside the pages, not in global.css.
Inputs: `src/pages/courses/index.astro`, `src/pages/courses/[slug].astro`, `src/pages/formulas/index.astro`, `src/pages/index.astro`, `src/layouts/BaseLayout.astro` (frontmatter `stamps` only), new `src/pages/insights/index.astro`, new `src/pages/insights/[...slug].astro`
Steps:
1. Formula Sheets (`formulas/index.astro`): two sections, "Actuarial" and "Investment" (skip a section with no sheets; whole page empty state if none). Cards sorted by `order` then title. Card: cover image (`withBase(cover)`, `aspect-ratio: 4/3`, `object-fit: cover`, 1px `--rule` border, `loading="lazy"`, `alt=""` because the title follows) or, without a cover, a plain block with the code in large serif text; code line (muted, tabular-nums); title (serif); full-width outlined button-styled link "Open review sheet" to `withBase(pdf)`, with visually hidden text "(PDF, <title>)" so each link name is unique. If `course` is set, a small "Course: <title>" link. Grid: 1 column < 560px, 2 columns < 960px, 4 columns >= 960px, gap `--space-5`. Card hover (hover: hover only): border color to `--ink`; `:active` scale .98 in no-preference.
2. Courses (`courses/index.astro`): sections "Actuarial" and "Investment", each with its courses (code, title as link to the course page, status, semester if set). Empty text per section: "No actuarial courses yet." / "No investment courses yet.".
3. Course page (`courses/[slug].astro`): show category, code, and a "Formula sheets" list of sheets whose `course` is this course (link straight to the PDF), plus its notes.
4. Insight Log: `insights/index.astro` lists entries newest first: date (`<time>`), title link, tags, summary. Empty: "No insights yet.". Entry page `insights/[...slug].astro`: back link (`class="backlink"`), title, date, tags, Markdown body in `.prose` (pass `math` to BaseLayout so KaTeX works).
5. Home: add "Latest insights" (up to 3, newest first) after Selected work, hidden when there are none.
6. BaseLayout `stamps`: also include insight `date`. Do not touch anything else in BaseLayout.
Output: the files listed in Inputs
Acceptance criteria:
- [ ] `npm run build` passes
- [ ] Test data (add, check, then delete): 2 actuarial and 1 investment course; 3 formula sheets (one without cover, one linked to a course) with dummy PDFs/images in `public/formula-sheets/`; 2 insights. Remove ALL test files at the end
- [ ] At 360, 768 and 1280px: grid columns 1 / 2 / 4, no horizontal scroll, buttons >= 44px tall
- [ ] Every "Open review sheet" link has a unique accessible name and points to the right PDF under the base path
- [ ] Empty states show when collections are empty
- [ ] axe 0 violations on Formula Sheets, Courses, Insight Log (with test data), light and dark
- [ ] Content comes from src/content/, not hardcoded in components
Limits: Do not edit global.css, Nav, ThemeToggle, print.css, or the content schema.
