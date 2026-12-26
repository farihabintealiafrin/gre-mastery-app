# Progress

Last updated: 25 Dec 2026, after the "mistake patterns, weekly review and vocab quizzer" update (step 13) and QA.

Live counts: `node scripts/validate-data.js`. Quant key re-check: `node scripts/verify-quant.js`. Browser QA: `node scripts/qa-e2e.js` (needs Playwright).

## Build steps

- [x] 1. Scaffold, design system (CSS variables, light/dark, responsive), hash router, versioned localStorage state, export/import (merge/replace, validated), backup banner, settings, Help
- [x] 2. Question engine (all 12 formats), Test Mode (timer, Hide Time, Mark, Review, Back/Next, Help, Calculator, N/B/M/R), GRE calculator (order of operations, memory, √, ±, parentheses, Transfer Display, drag, keyboard, divide-by-zero, manual-first nudge, opens tracked), mark & review screen, pacing engine with 2-minute rule, set results (time vs benchmark, time sinks, accuracy-vs-time grid)
- [x] 3. Error log (1–2 click taxonomy tags, notes, filters, one-click redo, retry-after-3-days queue, insights over last 10/25/50 with fixes, CSV/JSON export, manual entry for ETS misses); dashboard; XP, levels, streak with weekly rest-day freeze, 18 badges, mastery bars, weakness tracker + "Fix my weaknesses" drill
- [x] 4. Quant: 36 lessons, 96 questions
- [x] 5. Verbal: 12 lessons, 64 questions on 9 passages
- [x] 6. Vocab: 1,064 words, 74 roots, 54 confusables, 66 sentence-fit; SM-2 SRS (Again/Hard/Good/Easy, 30 new/day), games (match, odd one out, sprint, pick-2), nuance and confusable quizzes; misses feed the error log
- [x] 7. AWA: 30-min editor (spellcheck off, word count, autosave/resume, Cut/Paste/Undo/Redo, warnings, auto-submit), Outline Builder, self-grading checklist → band, essay library + txt/md export; 10 prompts; rubric; 5 lessons
- [x] 8. Diagnostic (20 Q), 8-week plan (56 days, 360 tasks, de-load every 7th day, ETS markers, weekly checkpoint), Test Simulator (exact sections, full mock with adaptive Section 2, PowerPrep entry, mock history)
- [x] 9. Docs: README (incl. Design decisions), docs/CONTENT_GUIDE.md, STUDY_LOG.md, PROGRESS.md
- [x] 10. QA (below)
- [x] 11. Shareable and customizable (8 Dec 2026): personal details removed; first-run setup (plan length, start date, test date, optional targets and name, theme); plan generator for 1/2/3/4-month plans; 10 colour themes; dashboard reorder (goal tracker, mock history and badges above topic mastery); Free resources page; Tools (formula sheet, mental-math sprint, search, saved questions); study-buddy summary; 62 new original questions; fix: saving a weekly checkpoint threw an error

- [x] 12. Feedback, my books, plan upgrades (9 Dec 2026): Feedback page + "Report a problem with this question" (prefilled GitHub issue or copy text) and an issue template; "My books" setting (11 books) that adds chapter-referenced Book tasks to every plan length, ETS practice books scheduled easy → hard as calibration; checkpoint mocks in the hard-drill phase of 2–4-month plans; Help: Section 1 priority and the three-pass method; Error Log: log misses from books, opened straight from Book tasks

- [x] 13. Mistake patterns, weekly review, vocab quizzer (25 Dec 2026): three new tags (Algebra slip, Wrong setup, Time trap), evidence-based tag suggestions, Quant/Verbal patterns with hot spots and avoidable misses, drill per reason, retry ladder (3 then 7 days), automatic weekly review with a rule of the week and calendar file; keyboard quizzer (3 modes) replacing the old flashcards, import for the learner's own word groups; test-date-aware SRS; 5- and 6-month plans
- [x] 14. Advice page (25 Dec 2026): next steps from the learner's progress, what helps / what does not, score-target tips, booking and test day, study-together sites
- [x] 15. Harder Quant set (25 Dec 2026): all 128 existing Quant keys recomputed in code (no wrong keys found); 106 new Quant questions, mostly level 4–5; 4 new chart sets (electricity, online store, enrolment, commuting times) with 22 questions; simulated sections use one chart for Data Interpretation
- [x] 16. Harder reading set (26 Dec 2026): 11 original passages (3 long, 5 short, 3 arguments) with 38 questions, mostly level 4–5; simulated Section 1 prefers easier passages

## QA results (26 Dec 2026, step 16)

- `validate-data.js`: all valid. `verify-quant.js`: 244 keys, all match (no Quant changes). `qa-e2e.js`: 94 checks pass. `qa-review-vocab.js`: 42 checks pass.
- New reading set: every quotation in an explanation was checked against its passage by script; the right answer is the longest choice in 3 of 29 single-answer questions.

## QA results (25 Dec 2026, step 15)

- `verify-quant.js`: 244 keys (234 practice + 10 diagnostic = 100% of Quant), all match. The script now fails if a Quant question has no check.
- `validate-data.js`: all valid. `qa-e2e.js`: 94 checks pass. `qa-review-vocab.js`: 42 checks pass. No console errors.
- All 106 new questions rendered with no leftover math notation; new charts and figures checked by eye on desktop, the table also at phone width.

## QA results (25 Dec 2026, steps 13 and 14)

- `validate-data.js`: all valid (new: every mistake tag has its texts and kind; all six plan lengths). Task ids of the 4 existing plan lengths are unchanged, so ticks are kept.
- `verify-quant.js`: 64 keys, all match (no Quant items changed).
- `qa-e2e.js`: 94 checks pass. `qa-review-vocab.js` (new): 42 checks pass. No console errors.

## Step 12 checklist (requests → status)

| Request | Status |
|---|---|
| Friends can leave comments and suggestions | done: Feedback page, per-question report link, GitHub issue template (README decision 22) |
| Use my downloaded books and AI notes to improve the app | done: books referenced by chapter in the plan (decision 23); strategy ideas adopted or rejected with reasons (decision 24). Not done: copying their questions, passages or word lists (copyright; public repo). Word Smart PDFs are scanned images with no text, so only the title is referenced |
| Is GregMat worth it? | answered in the thread; GregMat stays an optional resource (decision 25) |
| Make the plan as strong as possible | done: book tasks, ETS calibration ladder, checkpoint mocks, three-pass strategy |

## Step 11 checklist (requests → status)

| Request | Status |
|---|---|
| Study starts the day after a set date | done: start date is a setting (first-run setup, Settings, Plan page); all plan dates derive from it |
| Remove name, school, targets and other personal details | done: no profile in data, README, STUDY_LOG or UI; targets and name are optional per-browser settings |
| Several selectable themes | done: Follow system, Light, Dark, Sepia, Ocean, Forest, Lavender, Midnight, Plum, High contrast |
| Mock score history and badges above topic mastery | done (QA checks the order) |
| Plan length 1, 2, 3 or 4 months | done: `GRE.buildPlan(4/8/12/16)`, chosen at setup and changeable; validator checks all four |
| "More questions from the web" | done the legitimate way: 62 new original questions + Free resources page with checked official links (no copied questions) |
| Research popular prep apps, brainstorm, build the useful ideas | done: see README Design decisions 18–20 |


## Features checklist (spec section → status)

| Feature | Status |
|---|---|
| Test Mode screen: section name, X of N, countdown + Hide/Show, Mark, Review, Back, Next, Help, Calculator (Quant only), no feedback until submit, 5 and 1 min warnings, auto-submit at 0:00, multi-select checkboxes with no partial credit | done |
| Calculator incl. Transfer Display (numeric entry only), drag, keyboard, nudge, overuse report | done |
| Mark and Review: status Answered / Not answered / Marked / Incomplete, counts, click to jump | done |
| QC trap set: 15+ items with plug-in tables (1, 0, −1, ½, −½, 10) naming the breaking case | done (16) |
| Pacing engine: silent timer everywhere, benchmarks, 2-minute rule (adjustable, records move-on), post-set charts, learning / custom timed / exact section / full simulation modes, adaptive Section 2 at 65% | done |
| Error log and taxonomy (exact tag lists from the spec), insights, retry queue, CSV/JSON | done |
| AWA module | done |
| Gamification and dashboard (today's plan, due vocab, streak, XP, accuracy by domain, pacing vs benchmark, top tags, mock history) | done |
| Persistence: versioned localStorage, export/import, 7-day banner, study-log generator | done |
| Plan page: week calendar, tick boxes linking into modules, weekly checkpoint with adjustment | done |
| Works from file:// and GitHub Pages, no external requests | done (all paths relative; no CDN) |

## Content counts (target in brackets)

| Content | Count |
|---|---|
| Practice questions | 366 [150+] |
| Quant | 234 [90+]: Arithmetic 53 [22], Algebra 59 [24], Geometry 52 [20], Data 70 [24] |
| Quant formats | QC 65 [30+], MC-single 73 [25+], MC-multi 35 [15+], numeric 47 + fraction 14 [15+ incl. 4+ fraction] |
| Trap QCs with plug-in tables | 21 [15+] |
| Data Interpretation | 31 on 7 chart sets [8+ on 2–3] |
| Verbal | 132 [60+]: TC 31 (tc-1 12, tc-2 12, tc-3 7) [20+], SE 24 [15+], RC 77 [25+] |
| RC passages | 25 incl. 11 argument [6+, 3+ argument]; select-in-passage 8 [2+] |
| Difficulty mix | 11% L1–2, 32% L3, 57% L4–5 [≈25/45/30] — skewed hard on purpose (README decision 21) |
| Diagnostic | 10 Quant + 5 TC/SE + 5 RC [≈10/5/5], 2 own passages |
| Lessons | 53: Quant 36, Verbal 12, AWA 5 (one per taxonomy subtopic) |
| Vocabulary words | 1,064 [1,000+] in 58 clusters, 12 files |
| Roots / prefixes / suffixes | 74 [60+] |
| Sentence-fit items | 66 [60+] |
| Confusable pairs | 54 [50+] |
| AWA prompts | 10 [10], each with model outline, nuance, counterargument, 4/5/6 notes |
| Plans | 4 weeks / 214 tasks, 8 / 363, 12 / 541, 16 / 738, 20 / 931, 24 / 1,124 |
| Formula sheet | 8 sections, 57 rules |
| Free resources | 15 links (9 official ETS, 5 other free, 1 community), checked Dec 2026 |

## QA results (9 Dec 2026, step 12)

- `validate-data.js`: all valid. New checks: every book id in `GRE.bookMap`/`GRE.bookPriority` is known; each plan length builds with no books, all books and ETS-only books, with unique task ids, and owning books never shifts ordinary task ids. Book tasks with every book ticked: 48 (1 month), 89 (2 months), 125 (3 months), 169 (4 months).
- `verify-quant.js`: 64 keys, all match (no Quant items changed).
- `qa-e2e.js`: **87 checks pass**, no console errors. New: setup saves ticked books; the plan shows Manhattan chapter and ETS Verbal Easy-set tasks; none when no books are ticked; Feedback page renders, prefills a question ID, and opens a GitHub new-issue URL with title and body and no personal settings; the per-question report link; `#/errors?add=1` opens the book/ETS miss form.

## QA results (8 Dec 2026)

- `node scripts/validate-data.js`: **All data files valid**, including all four plan lengths (7 × weeks days, de-load every 7th day, wind-down, wind-down, rest at the end, no mock in the last three days).
- `node scripts/verify-quant.js`: **64 answer keys recomputed independently, all match**: all 32 new Quant questions (each by brute force or enumeration where possible, separately from the written explanation, which itself shows two methods), 22 of the original 96 (seeded sample), and all 10 diagnostic items. 54 of 128 practice Quant = 42%.
- `node scripts/qa-e2e.js` (headless Chromium): **78 checks pass**, no console errors or warnings. New checks: fresh browser opens setup; setup suggests a length from the test date and saves start date, length and targets; 4/8/12/16-week plans render the right number of weeks and end dates; all 10 themes apply; dashboard order (mock history and badges above topic mastery); greeting uses the user's targets; Free resources and all Tools tabs render; save for later; weekly checkpoint saves; mental-math sprint; export → clear → import also restores saved questions, start date and plan length. Earlier checks (Test Mode, calculator, Transfer Display, fraction entry, multi-select scoring, auto-submit, adaptive Section 2, AWA) still pass.

Earlier QA (4 Dec 2026): mobile (390 px) overflow check on all main pages; dark theme check.

## Remaining (for a later session)

1. **Harder Text Completion and Sentence Equivalence.** These are now the smallest hard pools (TC 31, SE 24); add level 4–5 items, especially three-blank.
2. **Easier items.** The bank skews hard (decisions 21, 34 and 36). If it grows again, add level 1–2 items (especially Verbal) to bring the mix back toward 25/45/30.
3. **Keep the key check at 100%.** Every new Quant question needs an entry in `verify-quant.js`.
4. **Score model.** Simulator scaled scores use a simple weighted-accuracy model (README, decision 8). Recalibrate against official POWERPREP scores once users log a few.
5. **Vocab clusters.** 58 clusters; a few are small (e.g. "Skeptical and doubtful", 6 words). Optional: merge or grow them to 15+.
6. **Resource links.** Re-check the Free resources links every few months (ETS moves pages); update `GRE.resourcesChecked`.
7. **Book map.** Chapter numbers come from the editions listed in `data/books.js` (Manhattan 5 lb 4th ed., Kaplan Prep Plus 2024, ETS practice books). If someone owns another edition, add it as a separate book rather than changing these.
8. **Optional:** mobile screenshot check of the new setup and Tools pages on a real phone; PWA (needs a service worker, which does not run from file://).
