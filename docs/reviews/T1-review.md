# T1 review: Sitemap and user flows

Reviewed: `docs/plan/01-sitemap-flows.md` against `docs/tasks/T1-sitemap-flows.md`, `docs/PROMPT.md`, `CLAUDE.md`.
Build: not applicable (plan document, no code; `npm run build` rule does not apply to this task).

## Verdict: REVISE

All five acceptance criteria pass. Revision is still needed for one spec coverage gap (course notes are missing), one cross-link gap the recruiter flow depends on, one internal contradiction, and two design calls that overreach into T3. All fixes are small text edits.

## Acceptance criteria

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | All six pages appear, same names | PASS | L12-17: Home, Courses, Question Log, Formula Sheets, Career Tracks, Projects. Names match PROMPT.md L16-27 exactly. |
| 2 | Mermaid valid (fenced, no HTML in labels) | PASS | Three blocks fenced as ```mermaid (L10, L47, L92), all close (L36, L68, L106). See syntax check below. |
| 3 | Recruiter reaches Projects and Career Tracks in 2 clicks or fewer | PASS, with a condition | L52-55: Career Tracks section or Projects at click 1; project detail at click 2 (L58-59). The "click 1 lands on a section" claim only holds if Home links to each section anchor, which L84 requires but section 4 does not list (fix 2). |
| 4 | Adding a question edits one data file only | PASS | L90, L94 ("Edit the single questions data file: add one entry"), L109. |
| 5 | No invented facts | PASS | No grades, employers or dates. LSIP report (L75) comes from PROMPT.md L27. Featured items and CV left as placeholders (L138-140). |

## Step coverage (card steps 2-6)

- Step 2 sub-views: per-course detail L25, formula sheet L26, filtered Question Log L27, career sections L28-31, project detail L32. Present.
- Step 3 recruiter types marked: L52-55 and table L72-77. Present.
- Step 4 study flow: log, push, rebuild, review filter, formula sheet, print (L94-105). Present.
- Step 5 bullets: recruiter 5 (L82-86), study 5 (L109-113). Sitemap gets 3 notes (L39-41), but they describe structure, not page design. Minor.
- Step 6 cross-link table: present (L117-135), with gaps (fixes 1, 2).

## Mermaid syntax check (by hand)

- All blocks start with `flowchart TD`. All node labels are double-quoted, so colons (L25, L26, L49), commas (L52, L60, L99) and `=` (L99) are safe.
- Decision node `Type{"Recruiter type"}` (L50) is valid.
- Edge labels `-->|Life Insurance|` etc. (L52-55) are valid; spaces inside pipes are allowed.
- No node ID is the reserved word `end`. No ID starts with `o` or `x` directly after an arrow (all arrows have spaces), so no accidental circle/cross edges.
- No HTML, no `<br>`, no unescaped quotes in labels. Re-entry edge `Resolve --> Build` (L102) is a valid loop.
- Result: valid.

## Judgement on the executor choices you asked about

1. Recruiter routing per field: required by card step 3, and the structure is fine. Weak points: (a) the decision node is a trait of the visitor, so Home must expose four field entry points for "click 1" to be true; the plan says so in L84 but nowhere in section 4. (b) The IB row (L76) routes click 2 to "linked project detail", but its evidence column describes the Career Tracks section, not a project, and no IB project is known to exist (only LSIP). Risk of a dead end. (c) Life Insurance is the field where coursework is the strongest evidence; routing it through Career Tracks first is defensible but Courses or Question Log first would be more direct. Keep, but fix (b).
2. Stats strip on Question Log (L85): PROMPT.md does not ask for it, but card step 3 lists "Question Log stats" as recruiter evidence, so the executor followed the card. Accept. It is computed from the existing data file, so it does not break the one-file rule. It is still a spec addition, so it should be flagged for Krisna's approval in Open points, not only the placement question (L139). Note the side effect: counts by error type publicly show weaknesses; Krisna should agree to that.
3. Filtered Question Log as query params (L40, L110) and career sections as anchors (L41): anchors are correct, PROMPT.md L25 says "one section per field" on one page. Query params are acceptable but carry an unstated cost: on GitHub Pages they only work with client-side JS, so a shared link shows the unfiltered table without JS, and filtered views are not separate pages. The alternative (build-time routes per course) works without JS. This is an implementation choice that belongs to T2/T3; the plan should state the trade-off or leave the mechanism open rather than decide it.
4. Build-time course-id validation (L109): useful and short, but it is a schema/build concern owned by T2, and the sentence contradicts itself: it validates "course and topic values ... against existing course ids" (topics are not course ids) in the same bullet that says "no tag list elsewhere". Validating topics needs a topic list, which is a second file. Narrow it to course ids and hand topic handling to T2.

## Other findings

- Spec gap: PROMPT.md L19 says each course card links to its "notes, formulas and questions". The word "notes" appears nowhere in the output. Course detail (L25) is the natural home for notes, but the plan never says so, and L122 gives a wrong "why" (topics, textbook and status are already on the card per spec).
- L83 "no hidden menu" on mobile: six nav items plus four section anchors (L84) do not fit a 375px bar without a menu or horizontal scroll. This is a wireframe decision (T3 scope) stated as a requirement, and it conflicts with L82's above-the-fold demand.
- L82: bio, semester, 3 featured items, nav and evidence links all above the fold at 375px is tight. Fine as a goal; flag as a risk.
- L120 "Home, nav" should be "Every page, nav": the nav is global (L8, L83).
- L127 topic cell to formula sheet at matching topic implies shared topic ids between questions and formulas. Unstated dependency for T2.
- L131: Consulting click 2 goes to Question Log stats (L60), but the cross-link only covers coursework evidence items. Add a general Career Tracks to Question Log link or reroute.
- Study flow omits search, which PROMPT.md L20 requires on the Question Log. Minor.
- Footer (L67, L135) is not in the spec; harmless addition.

## Fix list (all in `docs/plan/01-sitemap-flows.md`)

1. Notes: change L25 label to `"Course detail: notes, one per course"`. Add a row to section 4: `Courses, course card | Course detail (notes) | Spec: card links to its notes`. Replace the L122 "why" with "Read the course notes".
2. Add a row to section 4: `Home | Career Tracks, each field section anchor | Recruiter click 1 lands on the right section`. Change L120 "From" to `Every page, nav`.
3. L109: replace "Course and topic values should be validated against existing course ids at build time" with "The course value should be validated against existing course ids at build time (mechanism and topic handling: T2)".
4. L83: replace "(no hidden menu that needs discovery)" with "(menu pattern on 375px is decided in T3; the first target per recruiter type must be reachable in one tap)".
5. L76 (and L54/L59): either route IB click 2 to the Career Tracks evidence list with a `<IB project>` placeholder, or change the evidence column to match a project detail, and note the dead-end risk if no IB project exists yet.
6. Add a row to section 4: `Career Tracks, evidence item | Question Log (stats strip) | Consulting and Life Insurance click 2` (covers L57, L60).
7. L40 and L110: add one clause: "query params need client-side JS; build-time routes per course are the no-JS alternative; final choice in T2/T3".
8. Open points: add "Question Log stats strip is not in PROMPT.md (it comes from the T1 card). Approve adding it, and approve showing error-type counts publicly."

## Open risks

- Above-the-fold content at 375px (L82) may not fit; T3 must test it.
- Query-param filtering depends on JS; affects shareable filtered links and no-JS users.
- Topic-level cross-links (L127) need shared topic ids across data files; may pressure the one-file rule.
- A build that fails on a bad course id (L109) blocks the push silently unless Krisna watches the Actions run; ties to the "last updated" bullet (L111).
- IB and Consulting evidence may be thin at launch; routing them to empty sections hurts credibility more than not routing.

## Re-review (loop 1)

Reviewed the revised `docs/plan/01-sitemap-flows.md` (145 lines) against the fix list above and the T1 card.

### Verdict: REVISE

All 8 fixes were applied, and the acceptance criteria still pass. Fixes 1 and 5 left two small inconsistencies behind, and the fix 7 sentence was copied into a place where it does not fit. All three are one-line text edits.

### Fix checklist

| Fix | Status | Line(s) | Note |
|---|---|---|---|
| 1 Notes | Done, with a side effect | L25, L123, L124 | Label and new row added. The old L122 row was not replaced: it now reads "Read the course notes", so L123 and L124 are two rows with the same From and To. |
| 2 Home anchors, global nav | Done | L120, L121 | |
| 3 Course-id validation | Done | L109 | |
| 4 Mobile menu wording | Done | L83 | |
| 5 IB click 2 | Done | L59, L76 | Placeholder and dead-end risk noted. L84 not updated (see new errors). |
| 6 Career Tracks to Question Log | Done | L133 | |
| 7 Query-param trade-off | Done, but L110 wording is off | L40, L110 | At L110 the filter is status = review, so "build-time routes per course" does not apply there. |
| 8 Stats strip approval | Done | L143 | |

### Acceptance criteria (re-checked)

| # | Result | Evidence |
|---|---|---|
| 1 Six pages, same names | PASS | L12-17 |
| 2 Mermaid valid | PASS | Checked all 3 blocks by hand (L10-36, L47-68, L92-106). The new labels at L25 and L59 are quoted. Their colons and commas are safe. No HTML, no `end` ID, all fences close. |
| 3 Projects and Career Tracks in 2 clicks or fewer | PASS | L52-55 (Career Tracks at click 1), L53 (Projects at click 1), L58 (project detail at click 2), L79 |
| 4 One data file per question | PASS | L90, L94, L109, L113 |
| 5 No invented facts | PASS | Placeholders at L76 and L141-144. No grades, employers or dates. |

### New errors from the revision

- L84 says each Career Tracks evidence list "must link to a project detail page (this is the second click)". This no longer matches the flow. For Life Insurance and Consulting, click 2 is Question Log stats (L57, L60, L133). For IB, click 2 is the evidence list itself (L59, L76).
- L123 and L124 repeat the same link (see fix 1).
- L110 has the wrong no-JS alternative (see fix 7).

### Remaining fix list

1. L84: replace "and its \"current evidence\" list must link to a project detail page (this is the second click)" with "and its \"current evidence\" list must link to the second-click target for that type (project detail, Question Log stats or course detail; see the table above)".
2. Delete L123 (`Courses, course card | Course detail | Read the course notes`). Keep L124.
3. L110: change "build-time routes per course are the no-JS alternative" to "build-time pre-filtered pages (for example a review page) are the no-JS alternative".
