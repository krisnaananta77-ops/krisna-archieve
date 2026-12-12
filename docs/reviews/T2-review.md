# T2 review: Data schema and folder structure

Card: `docs/tasks/T2-schema-folders.md`. Output: `docs/plan/02-schema-folders.md`. Reviewer: fresh Opus, did not write the output.
Build check: not applicable. T2 is a plan document and no `src/` exists, so `npm run build` was not run. Every finding below comes from reading the code in the plan.

## Verdict: REVISE

All 5 acceptance criteria pass. The verdict is REVISE because 3 defects would surface in the next build task. First, URL placeholders either break the build or pass validation without anyone noticing. Second, the plan claims a build-time check on `profile.featured` that nothing performs. Third, data-file paths ignore the GitHub Pages `base`. Each fix is small and stays inside this file.

## Acceptance criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Every Question Log field from PROMPT.md is in the questions schema | PASS | PROMPT.md L21-22 lists date, course, topic, question, my answer, correct answer, error type, status. The plan has all of them at L56-63, with enums matching exactly (L62 concept/algebra/notation, L63 solved/review). `id` is at L55 and the optional `source` (textbook + exercise) at L64-69, as step 2 asks. |
| 2 | Adding one question = appending one object to one file, stated with the example | PASS | Stated at L170, L172 and L191, with the example array at L174-189. The `file()` loader points at one file (L53). `reference('courses')` (L57) means no second file has to change. |
| 3 | Zod schemas are valid TypeScript for Astro 5 | PASS | L25-26 import `defineCollection, z, reference` from `astro:content` and `glob, file` from `astro/loaders`. The file sits at `src/content.config.ts` (L22), the correct Astro 5 location. See the code check for caveats. |
| 4 | A_x formula and glossary are mathematically correct | PASS | Formula L229 / L246 is the standard curtate whole life APV. Glossary L232-238 is correct: k is the curtate future lifetime, `{}_k p_x` is survival for k years, `q_{x+k}` is death within one year at age x+k, v = 1/(1+i), and v^{k+1} reflects end-of-year payment. The JSON escaping at L229 is correct (`\\sum`, `\\infty`, `\\,`). |
| 5 | No invented facts about Krisna; use `<placeholder>` | PASS (with notes) | Textbooks, semester, URLs and bio are placeholders (L186, L204-210, L256-262, L275-281, L302-311). The name "Krisna" comes from CLAUDE.md L4. Two sample values are not in placeholder form. One is the course `status: "in-progress"` at L203, disclosed at L214. The other is the project `date: 2026-01-01` at L276, disclosed at L294. Both pass schema validation, so if they are copied into `src/` as-is they will ship without anyone noticing (see fix 5). |

## Code correctness check (Astro 5 content layer, Zod)

- `glob` + `generateId: ({ data }) => String(data.slug)` (L31-35) is valid, because `data` is `Record<string, unknown>`. It is redundant, though. The glob default id is already the file name (`life-insurance-1.json` becomes `life-insurance-1`), and keeping a separate `slug` field adds a way for the two to drift apart. If `slug` is missing, the id becomes the literal string `"undefined"`. This is an acceptable choice but not the best one (see fix 6).
- `file('src/content/questions/questions.json')` (L53) is correct. The file is a top-level array and each object has `id`, which the file loader requires. Keeping `id: z.string()` in the schema is fine. Risk: a duplicate `id` makes Astro log a warning and keep only one of the entries, so a question disappears without failing the build (see open risks).
- `reference('courses')` inside the file-loaded collection (L57) is valid, and the build validates it against course ids. This works only because course ids equal the slugs.
- Glob over `.json` for formulas, careerTracks and profile (L75, L98, L140) is valid. Each JSON file becomes one entry whose data is the top-level object. The profile id `"profile"` (L138) is correct.
- careerTracks evidence `.refine` (L111) is valid on an object inside an array. `reference('projects').optional()` is valid.
- Formulas have a redundant `course` field (L77) next to a file-name id. Nothing enforces that they match, and the route `formulas/[course].astro` must use one of them. This is minor (see fix 6).
- `z.string().url()` is used for evidence `url`, `links.repo`, `links.external` and `linkedinUrl` (L109, L131, L132, L156). Zod 3 checks URLs with `new URL()`, which leads to inconsistent results on the placeholders:
  - `"<https://...>"` (L260) fails the build.
  - `"https://<repo-url>"` (L281) fails the build, because `<` is a forbidden host character.
  - `"https://www.linkedin.com/in/<handle>"` (L311) PASSES, because `<` and `>` in the path are percent-encoded. A placeholder LinkedIn link would deploy without warning.

  The plan says placeholders "must be replaced before the build" (L267, L294). That leaves the next build task either broken or deploying fake links.
- The `profile.featured` note at L165 says "The build step checks it with `getEntry`". `getEntry` returns `undefined` for a missing id and does not throw, so nothing checks it unless page code throws on purpose. Astro can validate this directly, for example with a discriminated union of references (fix 2).
- `cvUrl: "/cv.pdf"` (L310) and `links.pdf: "/files/<report>.pdf"` (L280) are root-absolute paths. With `base: '/<repo-name>'` (L377) they return 404 on GitHub Pages unless code adds `import.meta.env.BASE_URL` in front. L385 covers internal links in general but does not mention these data fields.
- Sample question arithmetic (L181-183) is correct. v·q_x = 0.1/1.05 = 0.095238..., which rounds to 0.0952. The wrong answer 0.1 × 1.05 = 0.105 is also computed correctly. Labelling it `concept` (accumulating where the formula discounts) is defensible.

## Judgement on executor choices

- **Courses via glob with `generateId` from slug**: works, but adds a second source of truth. Prefer the file-name id (fix 6). Does not block.
- **`profile.featured` as plain `{collection, id}`**: the reason given (mixed collections) is valid. The conclusion is not: Astro can validate mixed collections with a discriminated union, and the "build step checks it" claim is false. Must fix (fix 2).
- **Placeholder URLs that fail `z.string().url()`**: a real defect. The next executor will copy these examples into `src/`, and the build will fail, or worse, the LinkedIn placeholder will pass. Must fix (fix 1).
- **Extras beyond the card**:
  - `careerTracks.order` (L101) is useful for the "one section per field" page. Accept.
  - `profile.name` (L142) is harmless. Accept.
  - `featured[].note` (L151) is harmless. Accept.
  - `utils/` (L364) and `404.astro` (L357) are small and reasonable, and a 404 page is good practice on GitHub Pages. Accept.
  - None of these is serious scope creep.
- **Invented sample question data** (L176-187): generic textbook-style content, labelled as sample (L7), and it uses placeholders for source. Acceptable. It must not be copied into `src/` as real data (fix 5).

## Gaps

- PROMPT.md L19 says course cards link to "notes". There is no notes collection or route, and the course page at L346 links only to formulas and questions. The card limits the plan to 6 collections, so this is not the executor's fault. The plan should still name the gap (fix 4).
- PROMPT.md asks for a printable formula sheet. `print.css` is listed at L363. Fine.

## Fix list (all in `docs/plan/02-schema-folders.md`)

1. **URLs and placeholders (L109, L131-132, L156, L260, L281, L311, L267, L294).**
   - Make `linkedinUrl` `.optional()`. Keep `.url()` on all URL fields.
   - In the examples, leave out every URL field that does not have a real value yet, instead of writing a `<...>` string. Use L260 evidence with `projectRef` only, and leave out `repo` at L281 and `linkedinUrl` at L311.
   - Add one sentence: "Leave a URL field out until the real URL exists. Pages hide missing links."
   - Replace the notes at L267 and L294 to match.
2. **`profile.featured` (L146-154, L165).** Replace the plain object with a discriminated union of references:
   `z.discriminatedUnion('type', [z.object({ type: z.literal('project'), ref: reference('projects'), note: z.string().optional() }), z.object({ type: z.literal('course'), ref: reference('courses'), note: ... }), z.object({ type: z.literal('careerTrack'), ref: reference('careerTracks'), note: ... })])`, keeping `.length(3)`.
   Update the L302-309 example (`"type": "project", "ref": "lsip-equity-research"` and so on). Rewrite L165 to say the references are validated at build time.
3. **Base path (L130, L155, L280, L310, L315, L385).**
   - Add a note: `cvUrl` and `links.pdf` are stored without a leading slash (`"cv.pdf"`, `"files/<report>.pdf"`), and pages render them as `import.meta.env.BASE_URL + value`.
   - Alternatively, keep the leading slash and state that pages must join it with `BASE_URL`.
   - Either way, state the rule explicitly next to the schema comments.
4. **Notes gap (section 1 or after L346).** Add one line: "PROMPT.md asks course cards to link to notes. No notes collection is in T2 scope. Open question for Krisna: add a `notes` collection (Markdown, `course: reference('courses')`) later, or drop the link."
5. **Sample values that pass validation (L203, L276, after L189).**
   - Add one line under each example: "Sample value: Krisna must set the real one before this file is created in `src/`." L214 already does this for status. Add the same for the project `date` at L294 and for the whole question q-0001: "sample, delete or replace before first deploy".
6. **Single source of truth for ids (L30-37, L77, L201).** Optional but recommended.
   - Drop `generateId` and the `slug` field from courses, so the id is the file name.
   - Drop `course` from formulas, so the id is the file name, which equals the course slug. Or keep `course` and state that it must equal the file name.
   - Update the comment and the example to match.

## Open risks (not blocking)

- A duplicate question `id` logs a warning and drops one entry, so a question is lost without the build failing. Suggest a later check, or a convention: next id = last id + 1.
- The `<Math>` component splits text on `$`, so a literal dollar sign (currency in an equity research question) breaks rendering. A later build task should decide on an escape such as `\$`.
- The `z` import from `astro:content` is correct for Astro 5 but deprecated in Astro 6 (`astro/zod`). Pin Astro 5 in `package.json`.
- The project root is named `study-archive/` (L320), but the real folder is `Krisna's Archieve`. The apostrophe matters for shell commands and for the GitHub repo name used in `base`. Confirm the repo name with Krisna.
- The KaTeX CSS import is not mentioned. Without it, formulas render unstyled.

## Re-review (loop 1)

Reviewer: fresh Opus, did not write the output. Line numbers refer to the revised `docs/plan/02-schema-folders.md`.

### Verdict: REVISE

Fixes 1, 2, 4, 5 and 6 are applied correctly. Fix 3 is applied, but the joining rule it states produces broken paths under the plan's own `base` setting. One small fix remains.

### Fix checklist

| # | Fix | Status | Evidence |
|---|---|---|---|
| 1 | URLs and placeholders | DONE | `.url()` kept on all URL fields (L106, L130-131, L169). `linkedinUrl` optional (L169). Rule sentence at L179. Evidence uses `projectRef` only (L275-276). `repo` and `linkedinUrl` omitted from examples (L296, L325). Notes L283, L309, L329 match. |
| 2 | `profile.featured` discriminated union | DONE | L144-165. `z.discriminatedUnion('type', [...])` with `z.literal` discriminators and `reference()` as a non-discriminator field is valid Zod 3 in Astro 5: each option is a plain `ZodObject`, and `reference()` (a transformed schema) is allowed in other fields. `.length(3)` kept. Example L320-324 uses `type` and `ref`, and all three refs exist in the other examples. Note L178 is correct. |
| 3 | Base path | DONE, BUT WRONG | Rule stated at L127-128, L166-167, L180, L399. Stated join is `import.meta.env.BASE_URL + value` with no leading slash on value. With `base: '/<repo-name>'` (L391) and the default `trailingSlash: 'ignore'`, Astro sets `BASE_URL` to `/<repo-name>` with no trailing slash, so the result is `/<repo-name>cv.pdf` (404). The join only works when `base` is `/`, when `base` is written with a trailing slash, or when `trailingSlash: 'always'` is set. |
| 4 | Notes gap | DONE | L403. |
| 5 | Sample values flagged | DONE | q-0001 at L207, course status at L231, project date at L309. |
| 6 | Single id source | DONE | No `slug` field on courses (L30-31). No `course` field on formulas (L72-73). Summary note at L181. Examples L215, L237 match. |

### Examples against schemas

All examples now validate. The question (L192-203) passes because `date` is coerced and the `source` strings are placeholders. The course (L218-228) passes. The formula (L240-259) passes. The career track (L269-280) passes the evidence `.refine` through `projectRef`. The project frontmatter (L290-297) passes because `links` holds `pdf` only. The profile (L316-326) passes with three valid discriminated refs and no `linkedinUrl`.

### Acceptance criteria

| # | Criterion | Result |
|---|---|---|
| 1 | All Question Log fields in schema | PASS (L51-65, enums L58-59) |
| 2 | One question = one object in one file, stated with example | PASS (L186-209) |
| 3 | Valid Astro 5 TypeScript, correct imports | PASS (L25-26, L144-165) |
| 4 | A_x formula and glossary correct | PASS (L245-262) |
| 5 | No invented facts, placeholders used | PASS (sample values are flagged at L207, L231, L309) |

### New issues introduced

- Minor, not blocking: L276 is labelled "external proof, for example a certificate" but points `projectRef` at the same project as L275. It validates, but it shows a pattern the next executor may copy. Either drop the second item or relabel it.

### Remaining fix list

1. **BASE_URL join (L127-128, L166-167, L180, L399).** Replace "`import.meta.env.BASE_URL + value`" with a join that works whether or not `BASE_URL` ends in `/`. For example, add a helper in `src/utils/` such as `withBase(p) => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '')`, and state that pages must use it for `cvUrl`, `links.pdf` and internal links. Alternatively, fix `base` to `'/<repo-name>/'` with a trailing slash (L391) and say why. The helper is safer because it does not depend on config.
2. (Optional) Fix the L276 evidence example as noted above.
