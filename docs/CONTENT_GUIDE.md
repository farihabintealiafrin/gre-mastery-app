# Content guide

All study content lives in `data/` as plain JavaScript files that push objects into one global namespace, `window.GRE`. The app code in `js/` never contains questions, words, lessons or plan text. To add content you edit only `data/` files (and, for a brand-new file, add one `<script>` tag to `index.html`).

Why plain script tags? The app must run from `file://`, where browsers block `fetch()` and ES modules. A script tag that does `GRE.questions.push({...})` works everywhere, including GitHub Pages.

After any change, run:

```bash
node scripts/validate-data.js
```

It loads every data file listed in `index.html`, checks every rule below, prints content counts, and exits with code 1 if anything is wrong. The app also validates at load time: a malformed item is skipped and logged with `console.warn('[GRE data] …')`, so one bad item never breaks the app.

Every question must be original. Official ETS material is for calibration only; never copy ETS or commercial questions.

---

## 1. File map

| Global | File(s) | Contents |
|---|---|---|
| `GRE.taxonomy` | `data/taxonomy.js` | sections, domains, subtopics, mistake tags + fixes, pacing benchmarks, exact section formats, adaptive threshold |
| `GRE.questions` | `data/quant/*.js`, `data/verbal/*.js` | practice question bank |
| `GRE.passages` | `data/verbal/reading-comprehension.js`, `data/diagnostic.js` | RC passages |
| `GRE.charts` | `data/quant/data-analysis.js` | chart/table sets for Data Interpretation |
| `GRE.diagnostic` | `data/diagnostic.js` | the baseline diagnostic (kept out of the practice bank) |
| `GRE.lessons` | `data/lessons/*.js` | one lesson per subtopic |
| `GRE.vocab` | `data/vocab/words-01.js` … `words-12.js` | vocabulary |
| `GRE.roots` | `data/vocab/roots.js` | roots, prefixes, suffixes |
| `GRE.confusables` | `data/vocab/confusables.js` | confusable pairs |
| `GRE.sentenceFit` | `data/vocab/sentence-fit.js` | nuance drill items |
| `GRE.awaPrompts` | `data/awa/prompts.js` | Issue prompts with model outlines |
| `GRE.awaRubric` | `data/awa/rubric.js` | self-grading checklist, bands, time plan |
| `GRE.buildPlan`, `GRE.planLengths`, `GRE.plan` | `data/plan.js` | plan templates and the generator for 4/8/12/16-week plans |
| `GRE.books`, `GRE.bookMap`, `GRE.bookPriority` | `data/books.js` | prep books (titles, chapter names only) and where each fits in the plan |
| `GRE.feedbackConfig` | `data/feedback.js` | repository and feedback types for the Feedback page |
| `GRE.resources`, `GRE.resourceNotes` | `data/resources.js` | Free resources page (links, cost, what, when) |
| `GRE.formulas` | `data/formulas.js` | Tools → Formula sheet (`{ title, rows: [[rule, note]] }`) |
| `GRE.badges` | `data/badges.js` | badge definitions |
| `GRE.helpContent` | `data/help.js` | Help page text |

---

## 2. ID conventions

| Item | Pattern | Example |
|---|---|---|
| Question | `Q-` + 2–4 capital letters + `-` + 4 digits | `Q-ALG-0042` |
| Prefixes in use | `ARI`, `ALG`, `GEO`, `DAT` (Quant); `TC`, `SE`, `RC` (Verbal); `DIA` (diagnostic) | |
| Passage | `P-` + capitals/digits/hyphens | `P-RC-04`, `P-ARG-02`, `P-DIAG-01` |
| Chart | `CH-` + capitals | `CH-REV` |
| Lesson | `L-` + area + `-` + 2 digits | `L-ARI-07`, `L-AWA-03` |
| Sentence-fit | `SF-` + 3 digits | `SF-012` |
| AWA prompt | `AWA-` + 2 digits | `AWA-07` |
| Plan day / task | `D` + 2 digits, task `D07-3` | generated in `data/plan.js` |

IDs must be unique. Never reuse or renumber an ID: progress, the error log and SRS history refer to IDs, so a renamed question loses its history. Take the next free number instead.

---

## 3. Question schema

```js
{
  id: 'Q-ALG-0042',
  section: 'quant',               // 'quant' | 'verbal'
  domain: 'algebra',              // quant: arithmetic|algebra|geometry|data ; verbal: tc|se|rc
  subtopic: 'inequalities',       // must exist in GRE.taxonomy.curriculum[section].domains[domain].subtopics
  format: 'qc',                   // see the format table below
  difficulty: 3,                  // integer 1-5
  trap: true,                     // boolean
  trapType: 'negative',           // 'zero' | 'negative' | 'fraction' | 'large-number' | 'non-integer' | null
  stem: 'x < 0',                  // question text (QC: the centered information; may be '' for QC)
  quantityA: 'x^{2}', quantityB: 'x^{3}',   // QC only
  passageId: 'P-RC-01',           // RC only
  choices: [...],                 // by format (below)
  answer: 'A',                    // by format (below)
  explanation: {
    steps: ['step 1', 'step 2'],  // string or array of strings
    fastMethod: 'the fastest test-day method',
    takeaway: 'one line'
  },
  choiceExplanations: { A: 'Wrong. …', B: 'Correct. …' },  // why EACH choice is right or wrong
  likelyMistakeTags: ['Sign/negative trap'],                 // from GRE.taxonomy.mistakeTags
  targetTimeSec: 90
}
```

### Formats, choices and answers

| `format` | Choices | `answer` | Notes |
|---|---|---|---|
| `qc` | none (A–D are fixed) | `'A'`/`'B'`/`'C'`/`'D'` | A = A greater, B = B greater, C = equal, D = cannot be determined |
| `mc-single` | 4+ strings | one letter | |
| `mc-multi` | 3+ strings | array of letters, e.g. `['B','D']` | no partial credit; optional `selectCount` for "select two" |
| `numeric` | none | a number | optional `tolerance`, `unitBefore`, `unitAfter` |
| `numeric-fraction` | none | `{ num: 5, den: 12 }` | any equivalent fraction is accepted |
| `tc-1` | exactly 5 | one letter | stem contains `{1}` |
| `tc-2` | 2 arrays of 3 | `['A','E']` | blank (i) uses A–C, (ii) uses D–F; stem has `{1}` `{2}` |
| `tc-3` | 3 arrays of 3 | `['B','D','I']` | (iii) uses G–I |
| `se` | exactly 6 | exactly 2 letters | both must give the same meaning |
| `rc-single` | 4+ (usually 5) | one letter | needs `passageId` |
| `rc-multi` | exactly 3 | array of letters | "select all that apply" |
| `rc-select-sentence` | none | 0-based sentence index | optional `sentenceRange: [from, to]`; explanations keyed `S1`…`Sn` (1-based) |

`choiceExplanations` rules:

* Lettered formats: one entry per letter (for TC, letters run across blanks: A–C, D–F, G–I).
* Numeric formats: `{ correct: '…', commonWrong: 'why the usual wrong answers fail' }`.
* Select-sentence: `S1`…`Sn` for every sentence in range.

### Optional fields

| Field | Used for |
|---|---|
| `plugTable` | trap QCs: `{ headers: ['x','A','B','Bigger'], rows: [['1',…],['0',…],['−1',…],['½',…],['−½',…],['10',…]], breaks: 'which case breaks the pattern' }`. Required for every QC with `trap: true` (at least 5 rows). |
| `chartId` | Data Interpretation: id of a `GRE.charts` entry |
| `figure`, `figureNote` | inline SVG string and caption (for geometry; add "not drawn to scale" notes here) |
| `mentalMath: true` | shows the "Could you do this by hand faster?" nudge when the calculator opens |
| `selectCount` | mc-multi "select N" wording |
| `unitBefore`, `unitAfter`, `tolerance` | numeric entry |
| `sentenceRange` | select-in-passage limited to some sentences |

### Math formatting (`G.U.fmt`)

Strings in stems, choices and explanations go through a small formatter:

| Write | Renders |
|---|---|
| `x^{2}` | x² (superscript) |
| `a_{1}` | subscript |
| `\\frac{3}{4}` | stacked fraction |
| `\\sqrt{2}` | square root |
| `\\pi`, `\\le`, `\\ge`, `\\ne`, `\\times`, `\\div` | π ≤ ≥ ≠ × ÷ |
| `**bold**`, `*italic*` | bold, italic |

Because `*text*` means italic, write multiplication as `×` or `\\times`, never `*`. Unicode (½, −, √) also works.

### Charts (`GRE.charts`)

```js
{ id: 'CH-REV', type: 'bar', title: '…', categories: ['North','South'], yMin: 0, yMax: 60, yStep: 10, yLabel: '$ millions',
  series: [{ name: '2022', values: [40, 30] }], note: 'values in text, for screen readers' }
// type: 'bar' | 'line' | 'pie' ({ slices: [{label, value}], unit }) | 'table' ({ headers, rows })
// a multi-chart set uses { id, title, parts: [chart, chart, …] }
```

### Passages (`GRE.passages`)

```js
{ id: 'P-ARG-02', title: 'Short title', type: 'short' | 'long' | 'argument',
  paragraphs: [ ['Sentence 1.', 'Sentence 2.'], ['Sentence 3.'] ] }   // each paragraph is an array of sentences
```

Sentence indexes for select-in-passage count across paragraphs from 0. Every passage should have at least one question.

---

## 4. How to add a question

1. Open the right file, e.g. `data/quant/algebra.js`.
2. Copy an existing question of the same format and change the copy.
3. Give it the next free ID.
4. Fill every required field, including a reason for every wrong choice and 1–2 mistake tags.
5. **Quant: solve it twice, by two methods if possible.** A wrong key is the worst bug in this app. Then add a check to `scripts/verify-quant.js` that reaches the answer by another route (enumeration, simulation or coordinates); the script fails if a Quant question has no check.
6. Run `node scripts/validate-data.js` and fix anything it reports.
7. Open `index.html` and try the question in Practice → Browse.

No app code changes are needed. A new file needs one `<script src="data/…"></script>` tag in `index.html`, placed before the `<!-- DATA:… -->` marker of its group.

---

## 5. Lessons (`GRE.lessons`)

```js
{ id: 'L-ARI-07', section: 'quant', domain: 'arithmetic', subtopic: 'percent-change', title: '…',
  definition: '…', explanation: '…',            // markdown-lite via fmt; blank line = new paragraph
  rules: ['key rule', …],
  examples: [ { problem: '…', steps: ['…'] | '…', fast: 'fastest method' }, … ],   // at least 2
  traps: ['common trap', …],
  practice: 'go=1&mode=learn&subtopic=…',     // optional: custom practice query
  ets: 'where to calibrate with official material',  // optional
  takeaway: 'one line' }
```

Every subtopic in the taxonomy must have at least one lesson (the validator checks this).

---

## 6. Vocabulary

### Words (`data/vocab/words-NN.js`)

Words are written as compact rows, one per line, inside `GRE.addWords(cluster, text)`:

```
word | pos (v, n, adj, adv) | definition | connotation (+ - 0) | original example | synonyms, comma-separated | antonyms | root note | intensity note
```

Example:

```
laud|v|to praise highly, often publicly|+|The committee lauded the nurse for working three straight shifts.|extol, acclaim, commend|censure, disparage|L. laus = praise|strong
```

Each row becomes `{ word, pos, def, connotation: 'positive'|'negative'|'neutral', example, synonyms[], antonyms[], cluster, roots, intensity }`.

Rules: the word must be unique across all files; the example must contain the word (an inflected form is fine); at least one synonym. The cluster (deck) name groups words for the deck filter and the odd-one-out game, so put each word under the cluster whose meaning it shares. Keep files at about 100–150 words; start `words-13.js` when the last file is full and add its script tag.

Do not put `|`, backticks or `${` inside a row.

### Roots (`data/vocab/roots.js`)

`root | type (root, prefix, suffix) | meaning | example (gloss), example (gloss), …` — at least 2 examples.

### Confusables (`data/vocab/confusables.js`)

`wordA | wordB | meaning A | meaning B | memory hook | quiz sentence with ___ | answer (wordA or wordB)`

### Sentence-fit nuance items (`data/vocab/sentence-fit.js`)

`SF-NNN | sentence with ___ | option 1 | option 2 | answer | why only that word fits (tone, intensity, contrast)`

---

## 7. AWA

`data/awa/prompts.js` — each prompt:

```js
{ id: 'AWA-11', theme: 'Education', prompt: 'the claim', instructions: 'one of the Issue instruction variants',
  outline: { position, reasons: [...], counter, rebuttal, examples: { personal, historical, current, business } },
  nuance: 'the move that lifts the essay', counter: 'tip on the strongest objection',
  scoring: { '4': '…', '5': '…', '6': '…' } }
```

`data/awa/rubric.js` holds the self-grading checklist (`{id, weight, label, hint}`), the bands (`{min, score, label, note}`, checked from the top), the 5/22/3 time plan and the score guide. Change weights or bands there; no code changes needed.

---

## 8. Plan (`data/plan.js`)

`GRE.buildPlan(weeks)` returns `{ title, weeksCount, totalDays, principle, weeks: [ { n, title, phase, days: [ { id, day, title, type, note, tasks: [ { id, text, link, kind, ets } ] } ] } ] }` for `weeks` = 4, 8, 12 or 16 (`GRE.planLengths` lists the options shown in setup, with label, blurb and minutes per day). `GRE.plan` is the 8-week default for tools; the app builds the length chosen in Settings. Dates are not stored in the plan: day N is `settings.planStart + (N − 1)`.

* `type`: `diagnostic | study | deload | mock | review | winddown`.
* `link`: an app hash such as `#/learn/L-ARI-01`, `#/practice?go=1&mode=learn&subtopic=ratios&count=8`, `#/simulator/section/quant-1`, `#/awa/run?p=AWA-03`, `#/vocab/nuance`, `#/tools/mental`, `#/resources`.
* `ets: true` marks official-material tasks (they link to the Free resources page).
* Lesson IDs written in task text (e.g. `Quant lesson: L-ARI-01`) are replaced by the lesson title on screen.

Templates you can edit without touching app code: `QUANT_MODULES` (16 Quant sub-modules), `VERBAL_STEPS` (16), `AWA_FOUNDATION` (6) and `AWA_EXTRA`, `HARD` (6 hard-drill day templates), `SPLIT` (foundation / hard / mock weeks per length) and the mock cycle in `mockDay` / `drillDay`. **Books.** `GRE.buildPlan(weeks, { books: ['m5lb', 'ets-vpq', …] })` adds tasks with `kind: 'book'` and `book: <id>` for owned books; their ids are `D12-b1`, `D12-b2`… so plain task ids never change. To add a book: add an entry to `GRE.books` (`id, short, title, group, role, warn`), then its chapters to `GRE.bookMap.quant[i]` (same order as `QUANT_MODULES`), `bookMap.verbal.tc|se|rc|arg`, `hardQuant`, `hardVerbal`, `awa` or `vocab`, and its id to the right list in `GRE.bookPriority`. List chapter names and numbers only, never questions or passages. The validator checks that every id in the map is a known book and that owning books does not shift other task ids.

Rules the validator enforces for every length: exactly 7 × weeks days numbered without gaps, every 7th day a de-load day (except the last), the last three days wind-down, wind-down, rest, and no full mock in them.

## 9. Taxonomy (`data/taxonomy.js`)

* `curriculum` — sections → domains → subtopics. Adding a subtopic requires a lesson for it.
* `mistakeTags` — `quant`, `verbal`, `both` lists; `fixes` gives one concrete fix per tag (shown in Error Log insights and the weekly checkpoint).
* `benchmarks` — target seconds by format (pacing charts).
* `sections` — exact section formats used by the simulator; `adaptiveThreshold` (0.65).

---

Adding a mistake tag: put it in `mistakeTags`, then add the same key to `fixes`, `tagHelp`, `tagKinds` (`process`, `knowledge` or `timing`) and `reviewPrompts`. If no question lists it in `likelyMistakeTags`, give it a drill pool in `tagPools` (`section`, `domains`, `subtopics`, `minDifficulty`, `mentalMath`). `scripts/validate-data.js` checks the maps.

## 10. Prompts for adding content with an AI assistant

Paste the relevant schema section above, then for example:

* "Write 5 new original GRE Quantitative Comparison questions on absolute value for `data/quant/arithmetic.js`, IDs Q-ARI-0026 to Q-ARI-0030, difficulty 3–5, at least two trap items with full plug-in tables (x = 1, 0, −1, ½, −½, 10). Solve each twice by two methods and show both solutions to me before writing the file."
* "Write a new argument passage P-ARG-06 (paradox type) with 3 questions (rc-single), explanations for every choice naming the wrong-answer pattern (too extreme, out of scope, reversed, half-right, true but irrelevant)."
* "Add 100 GRE words as rows for `data/vocab/words-13.js`, clusters: Praise, Criticism, … No word may already appear in words-01 to words-12 (list attached). Each example sentence must be original and contain the word."

Always run the validator afterwards and spot-check answers yourself.
