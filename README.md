# GRE 335 Mastery

An offline GRE prep web app and study game: lessons, a 160-question original practice bank, a GRE-style Test Mode with calculator and adaptive sections, an error log with mistake taxonomy, spaced-repetition vocabulary (1,064 words), an AWA writing module and an 8-week plan.

It is plain HTML, CSS and JavaScript: no framework, no build step, no backend, no external CDN.

## Open it

**Locally (offline):** download or clone the repository and double-click `index.html`. Everything works from `file://`.

**GitHub Pages:** repository Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save. After a minute the app is at `https://<user>.github.io/gre-mastery-app/`.

Your progress lives in the browser you use (localStorage), so use one browser, and export a backup weekly (see below).

## Features

| Page | What it does |
|---|---|
| **Dashboard** | Today's plan with tick boxes, streak (with one rest-day freeze per week), XP and level, Quant/Verbal accuracy, vocab due, weakness tracker (subtopics under 80% with 5+ attempts) with a "Fix my weaknesses" drill, accuracy by domain, pacing vs benchmark and calculator overuse, topic mastery bars, mock score history, badges |
| **Plan** | 8-week, 56-day calendar starting 7 Dec 2026 (changeable): baseline diagnostic, foundations (weeks 1–3), hard drills and RC (weeks 4–6), mocks and review (weeks 7–8), a de-load day every 7th day, a wind-down before the test. Every task links into a module; ETS tasks are marked. Weekly checkpoint compares this week with last (accuracy, pacing, top mistake tags) and suggests an adjustment |
| **Learn** | 53 lessons, one per subtopic: Definition, Explanation, Key rules, 2–3 worked examples with step-by-step and fastest method, Common traps, Practice link, Takeaway |
| **Practice** | Learning mode (instant feedback, full explanations, "I guessed" box) or timed drills; filters by section, domain, subtopic, format, difficulty, traps, charts, unseen; quick drills (QC trap set, Data Interpretation, level 4–5, arguments); weakness drill |
| **Test Simulator** | Exact sections (Quant 12 Q/21 min and 15 Q/26 min; Verbal 12 Q/18 min and 15 Q/23 min) and a full simulation: AWA 30 min first, then the four sections in random order with section-level adaptive Section 2 (65%+ on Section 1 → harder pool). Estimated scaled scores, PowerPrep score entry, mock history |
| **Test Mode** (all timed sets) | Section name, Question X of N, countdown with Hide/Show Time, Mark, Review, Back, Next, Help, Calculator (Quant only); no feedback until submit; warnings at 5 and 1 minute; auto-submit at 0:00; review screen with Answered / Not answered / Marked / Incomplete status and click-to-jump; multi-select checkboxes with no partial credit; two-box fraction entry |
| **Calculator** | GRE-style: digits, + − × ÷, decimal, √, ±, parentheses, MR/MC/M+, C/CE, Transfer Display (numeric entry only), draggable, keyboard input, correct order of operations, divide-by-zero error; "Could you do this by hand faster?" nudge on easy items; opens per question tracked; "calculator overuse" reported |
| **Pacing engine** | Silent per-question timer in every mode; benchmarks (Quant ≈1:45, Verbal ≈1:30, TC/SE ≈1:00, RC ≈1:45–2:00); 2-minute rule prompt "Flag it and move on?" (adjustable) and whether you moved on; after each set: time vs benchmark chart, time sinks (over 2× benchmark), accuracy vs time grid (fast + wrong = careless, slow + right = needs speed, slow + wrong = concept gap) |
| **Vocab** | 1,064 words in 58 semantic clusters; SM-2 flashcards (Again/Hard/Good/Easy, daily due queue, 30 new/day); deck browser; 74 roots/prefixes/suffixes with quiz; games: match pairs, odd one out, 60-second synonym sprint, SE-style pick-2; nuance drill (66 sentence-fit items); 54 confusable pairs with hooks and quiz. Misses feed the error log |
| **AWA** | 30-minute timer, plain editor with spellcheck off, live word count, autosave and resume, Cut/Paste/Undo/Redo; Outline Builder (position, nuance, counterargument, rebuttal, examples bank); self-grading checklist converted to an estimated band; 10 original annotated prompts with model outlines and 4/5/6 notes; essay library with .txt/.md export |
| **Error Log** | Every miss or "I guessed" item gets 1–2 click tags from the taxonomy plus an optional note; filterable table; one-click redo; "retry misses older than 3 days" queue; pattern insights (top 3 tags over the last 10/25/50 misses, each with a concrete fix); manual entry for misses on official ETS material (PowerPrep, Official Guide) so they share the same tags and insights; CSV and JSON export |
| **Progress / Backup** | Export everything to a dated JSON file; Import (validated; Merge or Replace); backup banner when the last export is over 7 days old; "Generate study log entry" (Markdown row for STUDY_LOG.md); settings |
| **Help** | Current GRE format, Test Mode buttons and shortcuts, calculator, pacing, error log, App vs ETS material, backups, test-day checklist, scoring estimates |

Keyboard shortcuts in Test Mode: **N** next, **B** back, **M** mark, **R** review. Flashcards: **Space** flips, **1–4** grade.

Gamification: XP for every attempt (more for harder questions and for correct answers under target time), for tagging misses, plan tasks, essays, games and mocks; levels; 18 badges (e.g. Trap Spotter after 10 correct trap QCs).

## Folder structure

```
index.html                 app shell; loads data files, then app scripts
css/styles.css             design system (CSS variables, light/dark, responsive)
js/                        app logic (no content)
  utils.js schema.js state.js calculator.js practice.js errorlog.js lessons.js
  dashboard.js vocab.js awa.js plan.js simulator.js app.js
data/                      all content (plain script files)
  taxonomy.js badges.js help.js diagnostic.js plan.js
  lessons/                 quant-arithmetic, quant-algebra, quant-geometry, quant-data, verbal, awa
  quant/                   arithmetic, algebra, geometry, data-analysis (+ chart sets)
  verbal/                  text-completion, sentence-equivalence, reading-comprehension (+ passages)
  vocab/                   words-01 … words-12, roots, confusables, sentence-fit
  awa/                     prompts, rubric
docs/CONTENT_GUIDE.md      every schema, ID conventions, how to add content
scripts/validate-data.js   data validator (run before every commit that touches data/)
scripts/verify-quant.js    independent re-computation of Quant answer keys
scripts/qa-e2e.js          headless browser QA (Playwright)
README.md  STUDY_LOG.md  PROGRESS.md
```

## Backup and import

Progress is stored in `localStorage` under `greMastery.state.v1`. It disappears if you clear site data, use private browsing or switch browsers or devices.

* **Export:** Progress / Backup → *Export progress* downloads `gre-mastery-backup-YYYY-MM-DD.json` containing everything: attempts, error log, SRS cards, essays, mock scores, plan ticks, badges, settings. A banner reminds you when the last export is more than 7 days old.
* **Import:** choose a backup file. It is validated first. *Merge* adds anything missing (by id) to what is in this browser; *Replace* overwrites this browser's data with the file.
* **Study log:** *Generate study log entry* builds a Markdown table row (week, hours, accuracy, average time per question, mock scores, top 3 mistake tags, weak topics) to paste into `STUDY_LOG.md`.

## Content counts

| Content | Count | Target |
|---|---|---|
| Practice questions | **160** | 150+ |
| Quant | 96 (Arithmetic 25, Algebra 25, Geometry 21, Data 25) | 90+ (22/24/20/24) |
| Quant formats | QC 31, MC-single 30, MC-multi 15, numeric 15 + fraction 5 | 30+/25+/15+/15+ incl. 4+ fraction |
| Trap QCs with plug-in tables | 16 | 15+ |
| Data Interpretation | 9 on 3 chart sets | 8+ on 2–3 sets |
| Verbal | 64 (TC 21: 8 one-blank, 8 two-blank, 5 three-blank; SE 16; RC 27) | 60+ (20+/15+/25+) |
| RC passages | 9 (5 argument), 3 select-in-passage items | 6+ (3+ argument), 2+ |
| Difficulty | 24% level 1–2 · 43% level 3 · 33% level 4–5 | ≈25 / 45 / 30 |
| Diagnostic | 10 Quant + 5 TC/SE + 5 RC (2 passages) | ≈10 + 5 + 5 |
| Lessons | 53 (36 Quant, 12 Verbal, 5 AWA) | one per subtopic |
| Vocabulary words | 1,064 in 58 clusters | 1,000+ |
| Roots / prefixes / suffixes | 74 | 60+ |
| Sentence-fit nuance items | 66 | 60+ |
| Confusable pairs | 54 | 50+ |
| AWA prompts | 10, each with model outline and 4/5/6 notes | 10 |
| Plan | 8 weeks, 56 days, 360 tasks | 8 weeks |

`node scripts/validate-data.js` prints the live counts.

## Design decisions

Choices made where the specification left room, so a later session can follow or revisit them:

1. **Extra files.** `js/utils.js` (helpers, Markdown-lite math formatter, SVG charts), `js/schema.js` (one validator shared by the browser and Node), `data/help.js` and `data/badges.js` keep text and definitions out of app code. Lessons live in `data/lessons/` because the spec required lessons for every subtopic but did not name a file.
2. **Data loading.** Data files are plain scripts that push into `window.GRE`; the app validates everything at load and skips malformed items with a console warning instead of failing.
3. **Vocab file format.** Words are written as compact `|`-separated rows converted by a small `GRE.addWords` helper at the top of each words file. This keeps 1,000+ entries readable and diff-friendly. Files are grouped by semantic cluster rather than alphabetically, so each cluster doubles as a deck; "All decks" interleaves clusters for daily new words.
4. **SRS.** SM-2 variant: Again resets the interval (and logs a "Vocab unknown" error once per word per day), Hard ×1.2, Good ×EF, Easy ×EF×1.3; new cards capped at 30/day (setting).
5. **Answer formats.** TC letters run across blanks (A–C, D–F, G–I). Select-in-passage answers are 0-based sentence indexes. Fraction entry accepts any equivalent fraction. Transfer Display is enabled only on single-box numeric entry (as on the real test, it cannot fill a fraction).
6. **Error log.** Guessed questions are logged even when correct, because a lucky guess hides a gap. Each entry allows at most 2 tags to keep tagging to 1–2 clicks. "Retry misses older than 3 days" excludes misses already redone correctly.
7. **Streak freeze.** One automatic rest-day freeze per calendar week: missing a single day keeps the streak if that week's freeze is unused.
8. **Scoring estimates.** Simulator scores use a simple model: Section 1 questions weigh 1.0, Section 2 weighs 1.2 on the harder route and 0.8 on the easier one; scaled = 130 + 40 × weighted fraction. All correct on the harder route gives 170; all correct on the easier route caps at about 162. This is for trends only; PowerPrep Online is the calibration.
9. **Adaptive Section 2.** 65% or more on Section 1 of a measure draws Section 2 from difficulty 3–5 (sorted toward 4–5); otherwise from difficulty 1–3. Unseen questions are used first. Standalone Section 2 practice lets you choose the route.
10. **Full simulation order.** AWA first; then the four sections in random order with each measure's Section 1 before its Section 2 (the shorter GRE varies section order). Interstitial screens between sections have no timer; there are no scheduled breaks.
11. **AWA self-grade.** A 7-item weighted checklist (12 points) maps to bands 1.0–2.5 / 3.0–3.5 / 4.0–4.5 / 5.0 / 5.5–6.0. It is deliberately strict about following task instructions, specific examples and a real concession, which separate 4 from 5. Spellcheck is off in the editor, as on the test. Cut/Paste use the editor's own clipboard, like the ETS editor.
12. **Plan dates.** The plan starts Monday 7 Dec 2026 (the day after IELTS) and runs 56 days to 31 Jan 2027, assuming a test date in early February 2027. The start date can be changed on the Plan page. The weekly study-log row reports plan weeks.
13. **Plan structure.** Weeks 1–3 bundle the 36 Quant lessons into 16 one-day sub-modules so that "one Quant sub-module per day" fits the 18 study days around the diagnostic and de-load days. Mocks in weeks 7–8: app simulation (day 43), PowerPrep (day 46), app simulation (day 50), PowerPrep (day 52), each followed by a review day; days 54–56 are wind-down with no mock the day before the test.
14. **Diagnostic.** 20 questions in one 34-minute Test Mode block (10 Quant first, then Verbal), kept out of the practice bank so the baseline is not seen in practice.
15. **Accessibility.** Semantic landmarks, labelled controls, focus management in modals, `aria-live` timers and counts, keyboard shortcuts, reduced-motion friendly; light/dark theme follows the system unless set.
16. **Content originality.** All questions, passages, examples, prompts and outlines were written for this app. ETS material is referenced only as calibration (tasks marked ETS).

## Adding content

See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for every schema and step-by-step instructions, including ready-to-use prompts for drafting new questions, passages and word lists. In short:

1. Add the item to the right `data/` file (copy a neighbour of the same format).
2. Run `node scripts/validate-data.js` and fix every failure.
3. For Quant, solve the question twice; add a check to `scripts/verify-quant.js` where possible and run it.

## Development checks

```bash
node scripts/validate-data.js   # schema, IDs, answers, explanations for every choice, counts
node scripts/verify-quant.js    # recomputes Quant answer keys independently
node scripts/qa-e2e.js          # headless click-through and Test Mode checks (needs Playwright)
```

Progress and remaining work are tracked in [PROGRESS.md](PROGRESS.md); weekly study results go in [STUDY_LOG.md](STUDY_LOG.md).
