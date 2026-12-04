/* data/plan.js — the 8-week (56-day) study plan, plus the learner profile.
   Every task has a link into a module. Every 7th day is a light review/de-load day.
   "App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty."
   Edit the arrays below to change the plan; js/plan.js only renders it. */
window.GRE = window.GRE || {};
GRE.profile = { name: 'Fariha', target: '335+ (Quant 168–170 · Verbal 166–168 · AWA 5.0+)', dailyMinutes: '90–120' };

(function () {
  var L = function (id) { return '#/learn/' + id; };
  var P = function (q) { return '#/practice?go=1&mode=learn&count=8&' + q; };
  var T = function (q) { return '#/practice?go=1&mode=test&' + q; };
  var VOCAB = { text: 'Vocab: due reviews + 30 new words (flashcards)', link: '#/vocab/study', kind: 'vocab' };
  var VOCAB_REVIEW = { text: 'Vocab: due reviews only (no new words today)', link: '#/vocab/study', kind: 'vocab' };

  // Weeks 1-3: one Quant sub-module per day (lessons + learning-mode practice)
  var QUANT_MODULES = [
    { t: 'QC strategy & plug-in sets + Quant formats', lessons: ['L-STR-01', 'L-STR-02'], practice: 'trap=1&format=qc&title=QC%20trap%20set' },
    { t: 'Primes, factorization & divisibility', lessons: ['L-ARI-01', 'L-ARI-02'], practice: 'subtopic=primes-factors,divisibility' },
    { t: 'Remainders, GCD & LCM', lessons: ['L-ARI-03', 'L-ARI-04'], practice: 'subtopic=remainders,gcd-lcm' },
    { t: 'Odd/even, signs, number line & absolute value', lessons: ['L-ARI-05', 'L-ARI-11', 'L-ARI-10'], practice: 'subtopic=odd-even-signs,number-line,absolute-value' },
    { t: 'Fractions, decimals, percents & percent-change traps', lessons: ['L-ARI-06', 'L-ARI-07'], practice: 'subtopic=fractions-decimals-percents,percent-change' },
    { t: 'Ratios, exponents & roots', lessons: ['L-ARI-08', 'L-ARI-09'], practice: 'subtopic=ratios,exponents-roots' },
    { t: 'Linear equations & systems', lessons: ['L-ALG-01', 'L-ALG-04'], practice: 'subtopic=linear-equations,systems' },
    { t: 'Quadratics & inequalities', lessons: ['L-ALG-02', 'L-ALG-03'], practice: 'subtopic=quadratics,inequalities' },
    { t: 'Functions, custom symbols & sequences', lessons: ['L-ALG-05', 'L-ARI-12'], practice: 'subtopic=functions-symbols,sequences' },
    { t: 'Coordinate geometry', lessons: ['L-ALG-06'], practice: 'subtopic=coordinate-geometry' },
    { t: 'Word problems: rates, work, mixtures, interest, profit', lessons: ['L-ALG-07', 'L-ALG-08'], practice: 'subtopic=word-rates,word-other' },
    { t: 'Lines, angles, triangles & "not drawn to scale"', lessons: ['L-GEO-01', 'L-GEO-02', 'L-GEO-06'], practice: 'subtopic=lines-angles,triangles,not-to-scale' },
    { t: 'Polygons, circles & 3D solids', lessons: ['L-GEO-03', 'L-GEO-04', 'L-GEO-05'], practice: 'subtopic=polygons,circles,solids' },
    { t: 'Statistics, SD & normal distribution, quartiles & box plots', lessons: ['L-DAT-01', 'L-ARI-13', 'L-DAT-02'], practice: 'subtopic=statistics,sd-normal,quartiles-boxplots' },
    { t: 'Weighted averages, sets & Venn, counting', lessons: ['L-DAT-03', 'L-DAT-04', 'L-DAT-05'], practice: 'subtopic=weighted-averages,sets-venn,counting' },
    { t: 'Probability & Data Interpretation', lessons: ['L-DAT-06', 'L-DAT-07'], practice: 'subtopic=probability,data-interpretation' }
  ];
  // Weeks 1-3: one Verbal skill per day
  var VERBAL_STEPS = [
    { t: 'TC: predict the blank & clue words', lesson: 'L-TC-01', practice: 'subtopic=tc-predict' },
    { t: 'TC: pivot / trigger words', lesson: 'L-TC-02', practice: 'subtopic=tc-pivots' },
    { t: 'SE: synonym pairs & trap pairs', lesson: 'L-SE-01', practice: 'domain=se' },
    { t: 'RC: passage mapping (intro)', lesson: 'L-RC-01', practice: 'subtopic=rc-mapping' },
    { t: 'TC: 2- and 3-blank strategy', lesson: 'L-TC-03', practice: 'subtopic=tc-multi-blank' },
    { t: 'RC: main idea & primary purpose', lesson: 'L-RC-02', practice: 'subtopic=rc-main-idea' },
    { t: 'RC: detail & inference', lesson: 'L-RC-03', practice: 'subtopic=rc-detail-inference' },
    { t: 'SE + TC mixed set', lesson: 'L-SE-01', practice: 'domain=tc,se' },
    { t: 'RC: tone, function & vocabulary in context', lesson: 'L-RC-04', practice: 'subtopic=rc-tone-function' },
    { t: 'RC: select-in-passage & select-all', lesson: 'L-RC-05', practice: 'subtopic=rc-select' },
    { t: 'RC: wrong-answer patterns', lesson: 'L-RC-06', practice: 'subtopic=rc-wrong-answers,rc-main-idea' },
    { t: 'Arguments: strengthen, weaken, assumption', lesson: 'L-RC-07', practice: 'subtopic=rc-argument' },
    { t: 'TC pivots review (double negatives, time contrasts)', lesson: 'L-TC-02', practice: 'domain=tc' },
    { t: 'Arguments: boldface, paradox, evaluate', lesson: 'L-RC-08', practice: 'subtopic=rc-argument-advanced' },
    { t: 'SE pairing under time pressure', lesson: 'L-SE-01', practice: 'domain=se' },
    { t: 'RC mixed: long + argument passages', lesson: 'L-RC-06', practice: 'domain=rc' }
  ];
  // AWA in weeks 1-3: lesson or outline every 3-4 days, keyed by foundation day index (0-based)
  var AWA_FOUNDATION = {
    1: { text: 'AWA: lesson, the 30-minute structure', link: L('L-AWA-01') },
    3: { text: 'AWA: lesson, qualified thesis + outline prompt AWA-01 (10 min, outline only)', link: L('L-AWA-02') },
    7: { text: 'AWA: lesson, concrete examples + outline AWA-02 and build your examples bank', link: L('L-AWA-03') },
    10: { text: 'AWA: lesson, concession and rebuttal + outline AWA-03', link: L('L-AWA-04') },
    13: { text: 'AWA: lesson, how essays are scored (4 vs 5 vs 6) + outline AWA-04', link: L('L-AWA-05') },
    15: { text: 'AWA: first full timed essay (30:00) on AWA-05, then self-grade', link: '#/awa/run?p=AWA-05' }
  };

  var weeks = [];
  function day(w, title, type, tasks, note) {
    var d = weeks[w - 1].days.length + 1 + (w - 1) * 7;
    var id = 'D' + (d < 10 ? '0' : '') + d;
    weeks[w - 1].days.push({ id: id, day: d, title: title, type: type, note: note || '', tasks: tasks.map(function (t, i) { return { id: id + '-' + (i + 1), text: t.text, link: t.link || '', kind: t.kind || 'study', ets: !!t.ets }; }) });
  }
  function deload(w, extra) {
    day(w, 'Review / de-load day (45–60 min)', 'deload', [
      { text: 'Error log: retry the queue of misses older than 3 days', link: '#/errors', kind: 'review' },
      { text: 'Redo this week\'s missed questions; write the fix for each in its note', link: '#/errors', kind: 'review' },
      VOCAB_REVIEW,
      { text: 'Weekly checkpoint: compare this week with last and read the suggested adjustment', link: '#/plan/checkpoint', kind: 'review' },
      { text: 'Generate this week\'s study-log entry and paste it into STUDY_LOG.md', link: '#/progress', kind: 'review' }
    ].concat(extra || []), 'No new content today. Rest is part of the plan.');
  }
  for (var w = 1; w <= 8; w++) weeks.push({ n: w, days: [] });

  // ---------- Weeks 1-3: foundations ----------
  weeks[0].title = 'Foundations I: baseline, number properties, QC habits'; weeks[0].phase = 'Foundations';
  weeks[1].title = 'Foundations II: algebra and word problems; RC mapping'; weeks[1].phase = 'Foundations';
  weeks[2].title = 'Foundations III: geometry and data; arguments'; weeks[2].phase = 'Foundations';
  day(1, 'Baseline diagnostic & pacing calibration', 'diagnostic', [
    { text: 'Take the 20-question timed diagnostic (about 34 min). Do not look anything up.', link: '#/plan/diagnostic', kind: 'test' },
    { text: 'Tag every miss and every guess in the results screen (1–2 clicks each)', link: '#/errors', kind: 'review' },
    { text: 'Read your pacing chart: which formats were slower than the benchmark?', link: '#/dashboard', kind: 'review' },
    { text: 'Vocab: start flashcards (30 new words)', link: '#/vocab/study', kind: 'vocab' },
    { text: 'Set your test date and daily goal in Progress → Settings', link: '#/progress', kind: 'setup' }
  ], 'The diagnostic seeds the weakness tracker and measures your natural time per question.');
  var fIdx = 0;
  function foundationDay(w) {
    var q = QUANT_MODULES[fIdx], v = VERBAL_STEPS[fIdx - 1];
    var tasks = q.lessons.map(function (id) { return { text: 'Quant lesson: ' + id, link: L(id), kind: 'quant' }; });
    tasks.push({ text: 'Quant practice (learning mode, 8 Q): ' + q.t, link: P(q.practice + (q.practice.indexOf('title=') < 0 ? '&title=' + encodeURIComponent(q.t) : '')), kind: 'quant' });
    tasks.push({ text: 'Verbal lesson: ' + v.t, link: L(v.lesson), kind: 'verbal' });
    tasks.push({ text: 'Verbal practice (6 Q): ' + v.t, link: '#/practice?go=1&mode=learn&count=6&' + v.practice + '&title=' + encodeURIComponent(v.t), kind: 'verbal' });
    tasks.push(VOCAB);
    if (fIdx % 3 === 2) tasks.push({ text: 'Nuance drill: one round of 10 sentence-fit items', link: '#/vocab/nuance', kind: 'vocab' });
    if (AWA_FOUNDATION[fIdx]) tasks.push({ text: AWA_FOUNDATION[fIdx].text, link: AWA_FOUNDATION[fIdx].link, kind: 'awa' });
    tasks.push({ text: 'Tag every miss with a reason before you stop', link: '#/errors', kind: 'review' });
    day(w, q.t + ' · ' + v.t, 'study', tasks);
    fIdx++;
  }
  // Day 2: diagnostic review + module 1 + optional PowerPrep 1
  (function () {
    var q = QUANT_MODULES[0];
    day(1, 'Diagnostic review + QC strategy', 'study', [
      { text: 'Redo every diagnostic miss; write one fix per miss', link: '#/errors', kind: 'review' },
      { text: 'Quant lesson: QC & plug-in sets (L-STR-01)', link: L('L-STR-01'), kind: 'quant' },
      { text: 'Quant lesson: formats, select-all, numeric entry (L-STR-02)', link: L('L-STR-02'), kind: 'quant' },
      { text: 'QC trap set: 15 classic traps in learning mode', link: '#/practice?go=1&mode=learn&trap=1&format=qc&count=15&title=QC%20trap%20set', kind: 'quant' },
      VOCAB,
      { text: 'Optional (ETS): PowerPrep Online Test 1 as a second baseline, in one sitting', link: '', kind: 'ets', ets: true }
    ], 'App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty.');
    fIdx = 1;
  })();
  for (var i = 0; i < 4; i++) foundationDay(1); // D3-D6
  deload(1);                                    // D7
  for (i = 0; i < 6; i++) foundationDay(2);     // D8-D13 (modules 6-11)
  deload(2, [{ text: 'ETS: Official Guide Quant practice — one topic set on arithmetic (calibration)', link: '', kind: 'ets', ets: true }]);
  for (i = 0; i < 5; i++) foundationDay(3);     // D15-D19 (modules 12-16)
  day(3, 'Foundations checkpoint: first exact-section timing', 'study', [
    { text: 'Exact section: Quant Section 1 (12 Q / 21 min)', link: '#/simulator/section/quant-1', kind: 'test' },
    { text: 'Exact section: Verbal Section 1 (12 Q / 18 min)', link: '#/simulator/section/verbal-1', kind: 'test' },
    { text: 'Read the results: time sinks, careless (fast + wrong), concept gaps (slow + wrong)', link: '#/dashboard', kind: 'review' },
    VOCAB,
    { text: 'Confusables: study the list, then one 10-item quiz', link: '#/vocab/confusables', kind: 'vocab' }
  ]);
  deload(3, [{ text: 'ETS: Official Verbal practice — one TC/SE topic set (calibration)', link: '', kind: 'ets', ets: true }]);

  // ---------- Weeks 4-6: hard drills and RC ----------
  weeks[3].title = 'Hard drills I: weaknesses, 12-question sections, daily RC'; weeks[3].phase = 'Hard drills';
  weeks[4].title = 'Hard drills II: 15-question sections, arguments, nuance'; weeks[4].phase = 'Hard drills';
  weeks[5].title = 'Hard drills III: speed under pressure, 2-minute rule'; weeks[5].phase = 'Hard drills';
  var HARD = [
    // [quant focus, verbal focus, timed section, extra]
    [{ t: 'Level 4–5 Quant drill (timed, 10 Q)', l: T('diff=4-5&section=quant&count=10&minutes=18&title=Level%204-5%20Quant') }, { t: 'Daily RC: long passage set', l: P('domain=rc&title=RC%20long') }, { t: 'Quant Section 1 (12 Q / 21 min)', l: '#/simulator/section/quant-1' }, null],
    [{ t: 'QC trap set (timed)', l: T('trap=1&format=qc&count=12&minutes=18&title=QC%20traps%20timed') }, { t: 'Daily RC: argument passages', l: P('subtopic=rc-argument,rc-argument-advanced&title=Arguments') }, { t: 'Verbal Section 1 (12 Q / 18 min)', l: '#/simulator/section/verbal-1' }, { t: 'Nuance drill (10)', l: '#/vocab/nuance', k: 'vocab' }],
    [{ t: 'Data Interpretation sets (timed)', l: T('chart=1&count=9&minutes=16&title=Data%20Interpretation') }, { t: 'Daily RC: select-in-passage + select-all', l: P('subtopic=rc-select,rc-detail-inference&title=RC%20select') }, { t: 'Quant Section 1 (12 Q / 21 min)', l: '#/simulator/section/quant-1' }, { t: 'Full timed AWA essay (30:00) + self-grade', l: '#/awa/write', k: 'awa' }],
    [{ t: 'Weakest Quant subtopic: 10 Q', l: '#/practice' }, { t: 'Daily RC: wrong-answer patterns', l: P('domain=rc&title=RC%20mixed') }, { t: 'Verbal Section 1 (12 Q / 18 min)', l: '#/simulator/section/verbal-1' }, { t: 'Confusables quiz (10)', l: '#/vocab/confusables', k: 'vocab' }],
    [{ t: 'Mixed Quant, timed with the 2-minute rule on', l: T('section=quant&count=12&minutes=21&title=2-minute%20rule%20Quant') }, { t: 'TC + SE timed mix', l: T('domain=tc,se&count=10&minutes=12&title=TC%2BSE%20timed') }, { t: 'ETS: Official Guide — one Quant topic set matching your weakest area', l: '', ets: true }, null],
    [{ t: 'Algebra and word problems, level 3–5', l: T('domain=algebra&diff=3-5&count=10&minutes=18&title=Algebra%20hard') }, { t: 'Daily RC: argument passages', l: P('subtopic=rc-argument,rc-argument-advanced&title=Arguments') }, { t: 'ETS: Official Verbal — one RC topic set', l: '', ets: true }, { t: 'Nuance drill (10)', l: '#/vocab/nuance', k: 'vocab' }]
  ];
  function hardWeek(w, sectionSize) {
    for (var k = 0; k < 6; k++) {
      var h = HARD[k], tasks = [];
      tasks.push({ text: 'Fix my weaknesses: 10-question drill on subtopics under 80%', link: '#/practice', kind: 'quant' });
      tasks.push({ text: h[0].t, link: h[0].l, kind: 'quant' });
      tasks.push({ text: h[1].t, link: h[1].l, kind: 'verbal' });
      var sec = h[2];
      if (!sec.ets && sectionSize === 15) sec = { t: sec.t.replace('Section 1 (12 Q / 21 min)', 'Section 2 (15 Q / 26 min)').replace('Section 1 (12 Q / 18 min)', 'Section 2 (15 Q / 23 min)'), l: sec.l.replace('-1', '-2') };
      tasks.push({ text: (sec.ets ? '' : 'Exact section: ') + sec.t, link: sec.l, kind: sec.ets ? 'ets' : 'test', ets: !!sec.ets });
      tasks.push(VOCAB);
      if (h[3]) tasks.push({ text: h[3].t, link: h[3].l, kind: h[3].k || 'study' });
      tasks.push({ text: '2-minute rule: in every timed set, flag and move on past 2:00', link: '#/progress', kind: 'review' });
      tasks.push({ text: 'Tag every miss; redo yesterday\'s misses', link: '#/errors', kind: 'review' });
      day(w, 'Hard drills: ' + h[0].t.replace(/ \(.*\)/, '') + ' · ' + h[1].t.replace('Daily RC: ', 'RC '), 'study', tasks);
    }
    deload(w);
  }
  hardWeek(4, 12); hardWeek(5, 15); hardWeek(6, 15);

  // ---------- Weeks 7-8: mocks and review ----------
  weeks[6].title = 'Mocks I: full simulations, PowerPrep, review days'; weeks[6].phase = 'Mocks';
  weeks[7].title = 'Mocks II and wind-down'; weeks[7].phase = 'Mocks & wind-down';
  var REVIEW_DAY = function (what) {
    return [
      { text: 'Review ' + what + ': tag every miss and every guess', link: '#/errors', kind: 'review' },
      { text: 'Redo every miss without the timer; write "the fix" for each', link: '#/errors', kind: 'review' },
      { text: 'Pacing: list the time sinks (over 2× benchmark) and decide a skip rule', link: '#/dashboard', kind: 'review' },
      { text: 'Targeted drill on the top mistake tag (Fix my weaknesses)', link: '#/practice', kind: 'quant' },
      VOCAB_REVIEW
    ];
  };
  day(7, 'Full in-app simulation #1', 'mock', [
    { text: 'Full simulation: AWA 30 min, then 4 sections in random order with adaptive Section 2 (about 2 h)', link: '#/simulator/full', kind: 'test' },
    { text: 'Self-grade the essay', link: '#/awa/essays', kind: 'awa' },
    VOCAB_REVIEW
  ], 'Simulate test conditions: one sitting, no phone, no breaks.');
  day(7, 'Review day: simulation #1', 'review', REVIEW_DAY('simulation #1'));
  day(7, 'Targeted drills + timed sections', 'study', [
    { text: 'Fix my weaknesses: 10-question drill', link: '#/practice', kind: 'quant' },
    { text: 'Exact section: Quant Section 2 (15 Q / 26 min)', link: '#/simulator/section/quant-2', kind: 'test' },
    { text: 'Exact section: Verbal Section 2 (15 Q / 23 min)', link: '#/simulator/section/verbal-2', kind: 'test' },
    VOCAB, { text: 'Nuance drill (10)', link: '#/vocab/nuance', kind: 'vocab' }
  ]);
  day(7, 'PowerPrep Online mock #1 (ETS)', 'mock', [
    { text: 'ETS: take a full PowerPrep Online practice test in one sitting', link: '', kind: 'ets', ets: true },
    { text: 'Enter the PowerPrep scores in the Test Simulator page', link: '#/simulator', kind: 'review' },
    VOCAB_REVIEW
  ], 'ETS = calibrate on exact phrasing and difficulty.');
  day(7, 'Review day: PowerPrep #1', 'review', REVIEW_DAY('PowerPrep #1 (log ETS misses by hand with the same tags)'));
  day(7, 'Drills + timed essay', 'study', [
    { text: 'Full timed AWA essay (30:00) on an official ETS Issue topic, then self-grade', link: '#/awa/write', kind: 'awa', ets: true },
    { text: 'Level 4–5 mixed drill (timed)', link: T('diff=4-5&count=12&minutes=21&title=Level%204-5%20mixed'), kind: 'test' },
    { text: 'Daily RC: argument passages', link: P('subtopic=rc-argument,rc-argument-advanced&title=Arguments'), kind: 'verbal' },
    VOCAB
  ]);
  deload(7);
  day(8, 'Full in-app simulation #2', 'mock', [
    { text: 'Full simulation #2: AWA, then 4 sections with adaptive Section 2', link: '#/simulator/full', kind: 'test' },
    { text: 'Self-grade the essay', link: '#/awa/essays', kind: 'awa' },
    VOCAB_REVIEW
  ]);
  day(8, 'Review day: simulation #2', 'review', REVIEW_DAY('simulation #2'));
  day(8, 'PowerPrep Online mock #2 (ETS)', 'mock', [
    { text: 'ETS: take the second PowerPrep Online practice test', link: '', kind: 'ets', ets: true },
    { text: 'Enter the PowerPrep scores in the Test Simulator page', link: '#/simulator', kind: 'review' },
    VOCAB_REVIEW
  ], 'This is the last full mock. No full mock in the final three days.');
  day(8, 'Review day: PowerPrep #2', 'review', REVIEW_DAY('PowerPrep #2'));
  day(8, 'Wind-down 1: light review', 'winddown', [
    { text: 'Error-log highlights: reread your fixes for the top 3 tags', link: '#/errors', kind: 'review' },
    { text: 'One short timed set (10 Q mixed)', link: T('count=10&minutes=16&title=Short%20timed%20set'), kind: 'test' },
    VOCAB_REVIEW
  ]);
  day(8, 'Wind-down 2: test-day checklist', 'winddown', [
    { text: 'Read the test-day checklist on the Help page (ID, arrival time, 30-min AWA first, no scheduled breaks)', link: '#/help', kind: 'review' },
    { text: 'Light vocab: due cards only', link: '#/vocab/study', kind: 'vocab' },
    { text: 'Reread the AWA 30-minute plan and your examples bank', link: '#/awa/guide', kind: 'awa' }
  ]);
  day(8, 'Rest day before the test', 'deload', [
    { text: 'Rest. At most 20 minutes of light vocab. No mock, no new content.', link: '#/vocab/study', kind: 'vocab' },
    { text: 'Prepare ID and route; sleep early', link: '', kind: 'setup' }
  ], 'No full mock the day before the test.');

  GRE.plan = {
    title: '8-week plan to 335+',
    principle: 'App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty.',
    defaultStart: '2026-12-07',
    weeks: weeks
  };
})();
