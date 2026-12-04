# Progress

Last updated: 4 Dec 2026, after the full build (steps 1–10) and QA.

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
| Practice questions | 160 [150+] |
| Quant | 96 [90+]: Arithmetic 25 [22], Algebra 25 [24], Geometry 21 [20], Data 25 [24] |
| Quant formats | QC 31 [30+], MC-single 30 [25+], MC-multi 15 [15+], numeric 15 + fraction 5 [15+ incl. 4+ fraction] |
| Trap QCs with plug-in tables | 16 [15+] |
| Data Interpretation | 9 on 3 chart sets [8+ on 2–3] |
| Verbal | 64 [60+]: TC 21 (tc-1 8, tc-2 8, tc-3 5) [20+], SE 16 [15+], RC 27 [25+] |
| RC passages | 9 incl. 5 argument [6+, 3+ argument]; select-in-passage 3 [2+] |
| Difficulty mix | 24% L1–2, 43% L3, 33% L4–5 [≈25/45/30] |
| Diagnostic | 10 Quant + 5 TC/SE + 5 RC [≈10/5/5], 2 own passages |
| Lessons | 53: Quant 36, Verbal 12, AWA 5 (one per taxonomy subtopic) |
| Vocabulary words | 1,064 [1,000+] in 58 clusters, 12 files |
| Roots / prefixes / suffixes | 74 [60+] |
| Sentence-fit items | 66 [60+] |
| Confusable pairs | 54 [50+] (all pairs named in the spec included) |
| AWA prompts | 10 [10], each with model outline, nuance, counterargument, 4/5/6 notes |
| Plan | 8 weeks, 56 days, 360 tasks |

## QA results (4 Dec 2026)

- `node scripts/validate-data.js`: **All data files valid** (unique IDs, valid answers, an explanation for every choice, complete fields, trap plug-in tables, a lesson for every subtopic, vocab/roots/confusables/sentence-fit/AWA/plan shapes).
- `node scripts/verify-quant.js`: **32 answer keys recomputed independently, all match** (22 of 96 practice Quant questions = 23%, seeded random sample, plus all 10 diagnostic Quant items). QC items are brute-forced over plug-in values; others are computed directly (counting by enumeration, probability by enumeration).
- `node scripts/qa-e2e.js` (headless Chromium): **all checks passed**, no console errors or warnings:
  - every page and all 53 lessons render;
  - Transfer Display fills single-box numeric entry; calculator 2+3×4 = 14; 1÷0 shows Error;
  - review screen shows not answered / marked / incomplete counts;
  - multi-select scoring: exact set right, partial and superset wrong; fraction entry accepts equivalent fractions (e.g. 3/6 for 1/2);
  - auto-submit at 0:00 and correct scoring of answered / unanswered / incomplete items;
  - full simulation: AWA + sections of 12/12/15/15; 100% on Section 1 → harder Section 2, 0% → easier (average difficulty 4.2/4.1 vs 2.5/1.9); random order with each Section 1 before its Section 2;
  - AWA word count, spellcheck off, auto-submit at 0:00 → self-grade;
  - export → clear storage → import (replace) restores attempts, errors, essays, mocks and XP exactly; invalid backup rejected.
- Mobile (390 px) check: no horizontal overflow on Dashboard, Plan, Simulator, AWA, Vocab, Error Log, Test Mode. Dark theme checked.

## Remaining (for a later session)

1. **Question bank depth for mocks.** Each full simulation uses 27 Quant + 27 Verbal questions; the bank (96 Q / 64 V) gives about 3 Quant and 2 Verbal mocks before repeats (unseen questions are used first). Add about 60 Verbal (especially RC passages and SE) and 30 Quant level 4–5 questions so weeks 7–8 mocks stay fresh.
2. **Extend `verify-quant.js` to 100% of Quant.** It currently re-solves 23% of the bank plus the diagnostic. Every new Quant question should get a check.
3. **Score model.** Simulator scaled scores use a simple weighted-accuracy model (README, Design decision 8). Recalibrate after the first two PowerPrep scores are entered (compare app vs PowerPrep for the same week).
4. **Vocab clusters.** 58 clusters; a few (e.g. "Skeptical and doubtful", 6 words) are small. Optional: merge small clusters or add words so every deck has 15+.
5. **Optional:** printable formula sheet page; per-question "report a problem" note; offline install as a PWA for phone use (would need a service worker, which does not run from file://).
