# GRE Mastery

An offline GRE prep web app and study game: lessons, a 366-question original practice bank, a GRE-style Test Mode with calculator and adaptive sections, an error log with mistake taxonomy, spaced-repetition vocabulary (1,064 words), an AWA writing module and a 1- to 6-month study plan.

It is written for anyone preparing for the current (shorter) GRE General Test: nothing in it is tied to one person. On first open, a short setup asks for the plan length, start date, optional test date and optional target scores; everything stays in that browser.

It is plain HTML, CSS and JavaScript: no framework, no build step, no backend, no external CDN.

## Open it

**Locally (offline):** download or clone the repository and double-click `index.html`. Everything works from `file://`.

**GitHub Pages:** repository Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save. After a minute the app is at `https://<user>.github.io/gre-mastery-app/`.

Your progress lives in the browser you use (localStorage), so use one browser, and export a backup weekly (see below).

**Sharing with friends:** send them the GitHub Pages link (or the repository zip). Each person's progress, targets and settings stay in their own browser; nothing is uploaded and nobody sees anyone else's data. The Progress page has a *Study-buddy summary* that copies a short, share-safe weekly update (no name, no targets) for a study group.

**Updating your copy on GitHub:** merge the pull request on GitHub, or download the repository as a zip (Code → Download ZIP) and replace your local folder. Your progress is not in the files, so updating the app never touches it.

## Features

| Page | What it does |
|---|---|
| **First-run setup** | Plan length (1 to 6 months), start date, optional test date (suggests the plan length that fits), optional Quant/Verbal/AWA targets, optional display name, books you own, colour theme. Re-run any time from Progress → Settings |
| **Dashboard** | Today's plan with tick boxes, streak (with one rest-day freeze per week), XP and level, Quant/Verbal accuracy, vocab due, weakness tracker (subtopics under 80% with 5+ attempts) with a "Fix my weaknesses" drill, accuracy by domain, pacing vs benchmark and calculator overuse, goal tracker (latest mock vs your targets), mock score history and badges, then topic mastery bars |
| **Plan** | Generated from `data/plan.js` for the length you choose: 4, 8, 12, 16, 20 or 24 weeks. Every plan has a baseline diagnostic, foundations, hard drills and RC, mocks with review days, a de-load day every 7th day and a 3-day wind-down before the test (no full mock the day before). Longer plans add "deepen" days (harder timed practice on the topic just learned) and cumulative reviews; the 1-month plan teaches two Quant topics a day. Start date and length are changeable on the Plan page; ticks are kept by day number. Every task links into a module; ETS tasks are marked. Tick the prep books you own (Settings → My books) and the plan adds "Book" tasks naming the chapter for that day (drill chapters per Quant topic, the matching ETS Math Review section, ETS practice-question sets easy → hard as calibration, verbal method chapters, mixed sets in the mock weeks). In 2- to 4-month plans every second hard-drill week ends with a checkpoint mock and a review day. Weekly checkpoint compares this week with last and suggests an adjustment; a callout shows how the plan's end lines up with your test date |
| **Learn** | 53 lessons, one per subtopic: Definition, Explanation, Key rules, 2–3 worked examples with step-by-step and fastest method, Common traps, Practice link, Takeaway |
| **Practice** | Learning mode (instant feedback, full explanations, "I guessed" box) or timed drills; filters by section, domain, subtopic, format, difficulty, traps, charts, unseen; quick drills (QC trap set, Data Interpretation, level 4–5, arguments); weakness drill |
| **Test Simulator** | Exact sections (Quant 12 Q/21 min and 15 Q/26 min; Verbal 12 Q/18 min and 15 Q/23 min) and a full simulation: AWA 30 min first, then the four sections in random order with section-level adaptive Section 2 (65%+ on Section 1 → harder pool). Estimated scaled scores, PowerPrep score entry, mock history |
| **Test Mode** (all timed sets) | Section name, Question X of N, countdown with Hide/Show Time, Mark, Review, Back, Next, Help, Calculator (Quant only); no feedback until submit; warnings at 5 and 1 minute; auto-submit at 0:00; review screen with Answered / Not answered / Marked / Incomplete status and click-to-jump; multi-select checkboxes with no partial credit; two-box fraction entry |
| **Calculator** | GRE-style: digits, + − × ÷, decimal, √, ±, parentheses, MR/MC/M+, C/CE, Transfer Display (numeric entry only), draggable, keyboard input, correct order of operations, divide-by-zero error; "Could you do this by hand faster?" nudge on easy items; opens per question tracked; "calculator overuse" reported |
| **Pacing engine** | Silent per-question timer in every mode; benchmarks (Quant ≈1:45, Verbal ≈1:30, TC/SE ≈1:00, RC ≈1:45–2:00); 2-minute rule prompt "Flag it and move on?" (adjustable) and whether you moved on; after each set: time vs benchmark chart, time sinks (over 2× benchmark), accuracy vs time grid (fast + wrong = careless, slow + right = needs speed, slow + wrong = concept gap) |
| **Vocab** | 1,064 words in 58 semantic clusters. Keyboard-driven quizzer on one SM-2 deck with three modes (pick the meaning, flip and grade, type the word), undo, memory hooks, trouble words and a daily queue of 30 new words; My words: paste or upload your own groups (GregMat or any list), kept only in the browser; deck browser; 74 roots/prefixes/suffixes with quiz; games: match pairs, odd one out, 60-second synonym sprint, SE-style pick-2; nuance drill (66 sentence-fit items); 54 confusable pairs with hooks and quiz. Misses feed the error log |
| **AWA** | 30-minute timer, plain editor with spellcheck off, live word count, autosave and resume, Cut/Paste/Undo/Redo; Outline Builder (position, nuance, counterargument, rebuttal, examples bank); self-grading checklist converted to an estimated band; 10 original annotated prompts with model outlines and 4/5/6 notes; essay library with .txt/.md export |
| **Error Log** | Every miss or "I guessed" item gets 1–2 click tags, with suggestions read from the evidence (time spent, wrong sign, trap type, calculator use). Mistake patterns for Quant and Verbal: top reasons, where each one happens, how many misses were avoidable, and a drill per reason. Weekly review that prompts by itself: tag, spot the pattern, redo, set one rule; optional calendar reminder. Retry queue (3 days, then 7), top tags over the last 10/25/50 misses, filterable table, quick entry for GregMat, ETS and book misses, CSV and JSON export |
| **Tools** | Formula sheet (printable, with a "hide notes" self-test), 3-minute mental-math sprint (fraction↔percent, squares, powers, quick products; best score kept), search across lessons, vocabulary and questions, and saved questions (☆ Save for later in learning mode, with your own note) |
| **Advice** | Next steps picked from your own progress, what helps and what does not, tips for high Quant and Verbal targets, booking and test day, and checked places to study with others on video. Text lives in `data/advice.js` |
| **Free resources** | Checked links to free official ETS material (2 free POWERPREP Online tests, Math Review, Math Conventions, Issue topic pool and scored samples, Khan Academy video map, Mini Quiz) and good free third-party material, with when to use each |
| **Progress / Backup** | Export everything to a dated JSON file; Import (validated; Merge or Replace); backup banner when the last export is over 7 days old; "Generate study log entry" (Markdown row for STUDY_LOG.md); study-buddy summary; settings (10 colour themes, plan length, dates, targets, daily goal, practice options) |
| **Feedback** | Anyone using the app can leave a comment, suggestion or problem report. The form builds a prefilled GitHub issue on the app's repository (public; needs a free GitHub account) or copies the text to send directly. Every explanation has a "Report a problem with this question" link that prefills the question ID |
| **Help** | Section strategy (Section 1 accuracy first, three passes), My books, Feedback, current GRE format, Test Mode buttons and shortcuts, calculator, pacing, error log, App vs ETS material, backups, test-day checklist, scoring estimates |

Keyboard shortcuts in Test Mode: **N** next, **B** back, **M** mark, **R** review. Quizzer: **Enter** start, **1–4** answer or grade, **Space** flip or continue, **U** undo, **E** memory hook, **Esc** finish.

Gamification: XP for every attempt (more for harder questions and for correct answers under target time), for tagging misses, plan tasks, essays, games and mocks; levels; 18 badges (e.g. Trap Spotter after 10 correct trap QCs).

## Folder structure

```
index.html                 app shell; loads data files, then app scripts
css/styles.css             design system (CSS variables, light/dark, responsive)
js/                        app logic (no content)
  utils.js schema.js state.js calculator.js practice.js errorlog.js lessons.js
  review.js (patterns, weekly review) quizzer.js (vocab quizzer, own word groups)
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
scripts/qa-review-vocab.js headless QA for patterns, weekly review and quizzer (can run alongside qa-e2e.js)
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
| Practice questions | **366** | 150+ |
| Quant | 234 (Arithmetic 53, Algebra 59, Geometry 52, Data 70) | 90+ (22/24/20/24) |
| Quant formats | QC 65, MC-single 73, MC-multi 35, numeric 47 + fraction 14 | 30+/25+/15+/15+ incl. 4+ fraction |
| Trap QCs with plug-in tables | 21 | 15+ |
| Data Interpretation | 31 on 7 chart sets | 8+ on 2–3 sets |
| Verbal | 132 (TC 31: 12 one-blank, 12 two-blank, 7 three-blank; SE 24; RC 77) | 60+ (20+/15+/25+) |
| RC passages | 25 (11 argument), 8 select-in-passage items | 6+ (3+ argument), 2+ |
| Difficulty | 11% level 1–2 · 32% level 3 · 57% level 4–5 | ≈25 / 45 / 30 (see Design decision 21) |
| Diagnostic | 10 Quant + 5 TC/SE + 5 RC (2 passages) | ≈10 + 5 + 5 |
| Lessons | 53 (36 Quant, 12 Verbal, 5 AWA) | one per subtopic |
| Vocabulary words | 1,064 in 58 clusters | 1,000+ |
| Roots / prefixes / suffixes | 74 | 60+ |
| Sentence-fit nuance items | 66 | 60+ |
| Confusable pairs | 54 | 50+ |
| AWA prompts | 10, each with model outline and 4/5/6 notes | 10 |
| Plans | 4 weeks (214 tasks), 8 (363), 12 (541), 16 (738), 20 (931), 24 (1,124) | 8 weeks |
| Formula sheet / free resources | 8 sections, 57 rules / 15 checked links | – |

`node scripts/validate-data.js` prints the live counts.

## Design decisions

Choices made where the specification left room, so a later session can follow or revisit them:

1. **Extra files.** `js/utils.js` (helpers, Markdown-lite math formatter, SVG charts), `js/schema.js` (one validator shared by the browser and Node), `data/help.js` and `data/badges.js` keep text and definitions out of app code. Lessons live in `data/lessons/` because the spec required lessons for every subtopic but did not name a file.
2. **Data loading.** Data files are plain scripts that push into `window.GRE`; the app validates everything at load and skips malformed items with a console warning instead of failing.
3. **Vocab file format.** Words are written as compact `|`-separated rows converted by a small `GRE.addWords` helper at the top of each words file. This keeps 1,000+ entries readable and diff-friendly. Files are grouped by semantic cluster rather than alphabetically, so each cluster doubles as a deck; "All decks" interleaves clusters for daily new words.
4. **SRS.** SM-2 variant: Again resets the interval (and logs a "Vocab unknown" error once per word per day), Hard ×1.2, Good ×EF, Easy ×EF×1.3; new cards capped at 30/day (setting).
5. **Answer formats.** TC letters run across blanks (A–C, D–F, G–I). Select-in-passage answers are 0-based sentence indexes. Fraction entry accepts any equivalent fraction. Transfer Display is enabled only on single-box numeric entry (as on the real test, it cannot fill a fraction).
6. **Error log.** Guessed questions are logged even when correct, because a lucky guess hides a gap. Each entry allows at most 2 tags to keep tagging to 1–2 clicks. The retry rule changed in decision 28.
7. **Streak freeze.** One automatic rest-day freeze per calendar week: missing a single day keeps the streak if that week's freeze is unused.
8. **Scoring estimates.** Simulator scores use a simple model: Section 1 questions weigh 1.0, Section 2 weighs 1.2 on the harder route and 0.8 on the easier one; scaled = 130 + 40 × weighted fraction. All correct on the harder route gives 170; all correct on the easier route caps at about 162. This is for trends only; PowerPrep Online is the calibration.
9. **Adaptive Section 2.** 65% or more on Section 1 of a measure draws Section 2 from difficulty 3–5 (sorted toward 4–5); otherwise from difficulty 1–3. Unseen questions are used first. Standalone Section 2 practice lets you choose the route.
10. **Full simulation order.** AWA first; then the four sections in random order with each measure's Section 1 before its Section 2 (the shorter GRE varies section order). Interstitial screens between sections have no timer; there are no scheduled breaks.
11. **AWA self-grade.** A 7-item weighted checklist (12 points) maps to bands 1.0–2.5 / 3.0–3.5 / 4.0–4.5 / 5.0 / 5.5–6.0. It is deliberately strict about following task instructions, specific examples and a real concession, which separate 4 from 5. Spellcheck is off in the editor, as on the test. Cut/Paste use the editor's own clipboard, like the ETS editor.
12. **Plan dates.** The start date is a user setting chosen in first-run setup (default: tomorrow) and changeable on the Plan page; every date in the calendar derives from it. Older saved data that still had the original fixed start date (7 Dec 2026) is treated as "not chosen yet", so setup asks again.
13. **Plan structure and lengths.** `GRE.buildPlan(weeks)` in `data/plan.js` builds the calendar from templates: 16 Quant sub-modules, 16 Verbal steps, 6 AWA steps, 6 hard-drill templates and a mock cycle. Phase split (foundations / hard drills / mocks) is 2/1/1 weeks for 1 month, 3/3/2 for 2 months, 5/4/3 for 3 months and 7/6/3 for 4 months. Short plans merge topics into one day; long plans add a "deepen" day after a topic and then cumulative reviews. Mocks alternate in-app simulation and official ETS tests, each followed by a review day; the 2 free POWERPREP tests are scheduled first, later official mocks are marked optional (POWERPREP PLUS is paid). Every 7th day is de-load and the last 3 days are always wind-down, wind-down, rest. `validate-data.js` checks all four lengths.
14. **Diagnostic.** 20 questions in one 34-minute Test Mode block (10 Quant first, then Verbal), kept out of the practice bank so the baseline is not seen in practice.
15. **Accessibility.** Semantic landmarks, labelled controls, focus management in modals, `aria-live` timers and counts, keyboard shortcuts, reduced-motion friendly; 10 colour themes (Follow system, Light, Dark, Sepia, Ocean, Forest, Lavender, Midnight, Plum, High contrast); each theme only overrides CSS variables, and a `data-tone` attribute carries the light/dark base so dark-mode contrast fixes apply to every dark theme.
16. **Content originality.** All questions, passages, examples, prompts and outlines were written for this app. ETS material is referenced only as calibration (tasks marked ETS). Asked to add "questions from the web", we did not copy any: ETS and commercial questions are copyrighted, and the project rules forbid it. Instead we wrote 62 more original questions in the real style and added a Free resources page that links to the legitimate free sources.
17. **Shareable by default.** No name, school, target or date is built in. Targets and a display name are optional settings stored only in the browser; the dashboard shows "Set your target scores" until they are set. The study-buddy summary deliberately leaves out name and targets.
18. **Research: what popular GRE prep products offer (Dec 2026).** Magoosh: video lessons, curated 1-/3-/6-month schedules, score prediction, free vocab flashcards. GregMat: structured study plans, "Vocab Mountain", strategy videos, many quizzes. Manhattan Prep: drills, flashcards, large question bank, harder-than-real practice tests. Target Test Prep: personalised plan, custom quiz builder, easy/medium/hard practice, analytics. Kaplan: customisable Qbank, detailed score reports. Achievable: spaced-repetition review, interactive planner, vocab memory tracking. ETS: 2 free POWERPREP tests, Math Review, Issue pool. (Sources: provider pages and comparison guides; see the Free resources page for links.)
19. **Brainstorm (tutor and student view, three rounds).** *Tutor:* Are students choosing a plan length that fits their test date? (→ test-date-aware setup and end-date callout.) Do they over-rely on the calculator? (→ mental-math sprint.) Do they forget formulas under pressure? (→ formula sheet with self-test.) Are they using official tests at the right time? (→ resources page tied to plan tasks; free POWERPREP saved for the mock phase.) Do mocks repeat questions? (→ 62 new questions, mostly level 3–5.) *Student:* "How far am I from my goal?" (→ goal tracker.) "Where was that lesson about remainders?" (→ search.) "I want to revisit a clever question." (→ save for later with a note.) "My friends and I want to keep each other going." (→ study-buddy summary.) "This looks the same every day." (→ 10 themes.) "I only have a month / I have four months." (→ plan generator.)
20. **Built vs not built.** Built: everything in decision 19. Not built (needs a server, accounts or paid licences, or does not work from `file://`): video lessons, live classes, AI essay scoring, cross-device sync, leaderboards between friends, a service-worker PWA, official ETS questions.
21. **Difficulty mix.** The new questions are mostly level 3–5, because the earlier bank ran short of hard items for the adaptive Section 2 and the mock phase. After the harder Quant and reading sets (decisions 34 and 36) the bank is 11% / 32% / 57% (level 1–2 / 3 / 4–5) against the ≈25 / 45 / 30 target; the easier pool is still large enough for the easier Section 2 route (difficulty 1–3: 158 questions).

22. **Feedback without a backend.** The app is static (no server, works from `file://`), so it cannot store comments itself. The Feedback page turns a comment into a prefilled GitHub "new issue" link on the repository (`data/feedback.js`; on GitHub Pages it detects its own repository, so a fork gets feedback on the fork). GitHub notifies the owner, issues are public so friends can see and add to each other's ideas, and nothing is sent until the person presses Submit on GitHub. Without a GitHub account, "Copy text" lets them send it by any messenger. We chose this over a mailto link (would publish the owner's email in a public repo) and over a third-party form service (external dependency, privacy). An issue template (`.github/ISSUE_TEMPLATE/feedback.md`) gives the same structure to people who open an issue directly.
23. **Prep books: referenced, never copied.** `data/books.js` lists common prep books with chapter names and section numbers only, and `GRE.bookMap` maps each to the plan's Quant modules and Verbal skills. Owned books (Settings → My books) add "Book" tasks; their task ids (`D12-b1`) are separate from ordinary task ids, so ticking books on or off never moves existing ticks (the validator checks this for every length). Questions, passages and word lists from the books are not copied: they are copyrighted, the repository is public and the app is meant to be shared. Priority when several books fit: Quant drills Manhattan 5 lb → Kaplan Math Workbook → Kaplan Prep Plus → GRE Math Book; Verbal method Kaplan Verbal Workbook → Kaplan Prep Plus → Manhattan → Magoosh. ETS books are scheduled as calibration: Verbal practice-question sets go Easy (de-load days in foundations) → Medium/Hard (hard drills) → Mixed sets (mock weeks); Quant practice-question chapters at the end of each content area, then mixed sets. Pre-2023 books are flagged in the picker (removed Argument essay, old section lengths) and "GRE Math Book v0.2" is flagged as unofficial.
24. **Strategy additions from the uploaded study notes.** Kept, in our own words: Section 1 accuracy first (it decides the Section 2 route), a three-pass method inside each section, never leaving a blank, calculator as a last resort, checkpoint mocks during the hard-drill phase in longer plans, logging every book/ETS miss with the same tags. Not adopted: exact routing cut-offs (e.g. "8 of 12 correct"), because ETS does not publish them; a fixed MC → DI → QC answering order, because it costs time on the real interface and the three-pass method already moves hard items to the end; the Argument essay template, because that task was removed in 2023. The error log already has the matrix fields those notes suggest (source, subtopic, my/correct answer, time, cause tag, note and "next time" directive).
25. **Paid courses.** The plan never requires a paid product. GregMat (GregMat+ $11.99/month for new subscribers, checked Dec 2026) and POWERPREP PLUS are marked optional on the Free resources page and in the plan.
26. **Mistake tags.** Added "Algebra slip", "Wrong setup" (words turned into the wrong equation) and "Time trap" (sank time into one question; "Time pressure" means the section was running out). Misread wording keeps its existing name, "Misread constraint", so old entries still count. Each tag is process, knowledge or timing; a miss with only process/timing tags counts as avoidable. Suggestions are never applied automatically: the learner decides why.
27. **Flashcard misses stay out of patterns.** They remain in the log, but a few dozen forgotten words a week would hide every Quant pattern.
28. **Retry ladder.** A miss returns after 3 days and again 7 days later; a miss on the way restarts it. A correct redo minutes after reading the explanation no longer clears an entry.
29. **Weekly review timing.** Due on the plan's de-load day (or a chosen weekday) when there are new misses, and it stays due until done; a review up to 3 days early counts. A static app cannot notify while closed, so it offers a repeating calendar file instead.
30. **GregMat word lists are not included.** They are GregMat's content and this repository is public. The app imports whatever the learner pastes and stores it in the browser only. Imported groups are taught first; words the app already knows share one review card, so nothing is studied twice.
31. **Quizzer grading.** Pick-the-meaning grades Good, or Hard after 8 seconds, never Easy, because recognising is easier than recalling. Typing grades Easy when exact and Hard with one typo. Wrong options are never listed synonyms or near-matches of the word.
32. **5- and 6-month plans.** Same foundations as the 4-month plan with longer hard-drill phases, so someone moving up from 4 months keeps their foundation ticks.
33. **Advice page.** General advice only, so it suits anyone the app is shared with. Study-together sites were checked in Dec 2026: Focusmate (video pairs) and StudyStream (video rooms; StudyTogether merged into it). GregMat's Discord was shut down (their staff said so in June 2026), so it is not listed.
34. **Harder Quant set and key checks.** 106 new Quant questions, mostly level 4–5, because a high Quant score is decided in the harder Section 2 and that pool repeated too soon. Every Quant answer key, old and new, is now recomputed in code by a different route from the written solution, and `verify-quant.js` fails if a Quant question has no check. Chart checks read the numbers from the chart itself, so a chart edit cannot silently break a key.
35. **One chart per section.** Simulated Quant sections now take their Data Interpretation questions from a single chart, as the real test does, instead of mixing charts.
36. **Harder reading set.** 11 original passages with 38 questions, mostly level 4–5: three long passages with a layered argument, five shorter ones and three arguments. In the hard set the right answer is rarely the longest choice, so length is not a clue. Section 1 of a simulated Verbal measure prefers the easier passages while unseen ones remain; the hardest are kept for the harder Section 2.

## Adding content

See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for every schema and step-by-step instructions, including ready-to-use prompts for drafting new questions, passages and word lists. In short:

1. Add the item to the right `data/` file (copy a neighbour of the same format).
2. Run `node scripts/validate-data.js` and fix every failure.
3. For Quant, solve the question twice; add a check to `scripts/verify-quant.js` (it fails if a Quant question has none) and run it.

## Development checks

```bash
node scripts/validate-data.js   # schema, IDs, answers, explanations for every choice, counts
node scripts/verify-quant.js    # recomputes Quant answer keys independently
node scripts/qa-review-vocab.js # mistake patterns, weekly review and quizzer (needs Playwright)
node scripts/qa-e2e.js          # headless click-through and Test Mode checks (needs Playwright)
```

Progress and remaining work are tracked in [PROGRESS.md](PROGRESS.md); weekly study results go in [STUDY_LOG.md](STUDY_LOG.md).
