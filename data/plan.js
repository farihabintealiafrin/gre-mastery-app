/* data/plan.js — study-plan templates and the plan generator.
   GRE.buildPlan(weeks) builds a 4-, 8-, 12- or 16-week calendar (1, 2, 3 or 4 months) from the
   templates below: foundations → hard drills → mocks and wind-down. Every 7th day is a light
   review/de-load day; the last three days are always a wind-down with no full mock.
   "App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty."
   Edit the arrays below to change the plan; js/plan.js only renders it. */
window.GRE = window.GRE || {};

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
  // AWA during foundations: spread evenly over the foundation days
  var AWA_FOUNDATION = [
    { text: 'AWA: lesson, the 30-minute structure', link: L('L-AWA-01') },
    { text: 'AWA: lesson, qualified thesis + outline prompt AWA-01 (10 min, outline only)', link: L('L-AWA-02') },
    { text: 'AWA: lesson, concrete examples + outline AWA-02 and build your examples bank', link: L('L-AWA-03') },
    { text: 'AWA: lesson, concession and rebuttal + outline AWA-03', link: L('L-AWA-04') },
    { text: 'AWA: lesson, how essays are scored (4 vs 5 vs 6) + outline AWA-04', link: L('L-AWA-05') },
    { text: 'AWA: first full timed essay (30:00) on AWA-05, then self-grade', link: '#/awa/run?p=AWA-05' }
  ];
  var AWA_EXTRA = ['AWA-06', 'AWA-07', 'AWA-08', 'AWA-09', 'AWA-10'];

  // Weeks of hard drills: [quant focus, verbal focus, timed section, extra]
  var HARD = [
    [{ t: 'Level 4–5 Quant drill (timed, 10 Q)', l: T('diff=4-5&section=quant&count=10&minutes=18&title=Level%204-5%20Quant') }, { t: 'Daily RC: long passage set', l: P('domain=rc&title=RC%20long') }, { t: 'Quant Section 1 (12 Q / 21 min)', l: '#/simulator/section/quant-1' }, null],
    [{ t: 'QC trap set (timed)', l: T('trap=1&format=qc&count=12&minutes=18&title=QC%20traps%20timed') }, { t: 'Daily RC: argument passages', l: P('subtopic=rc-argument,rc-argument-advanced&title=Arguments') }, { t: 'Verbal Section 1 (12 Q / 18 min)', l: '#/simulator/section/verbal-1' }, { t: 'Nuance drill (10)', l: '#/vocab/nuance', k: 'vocab' }],
    [{ t: 'Data Interpretation sets (timed)', l: T('chart=1&count=9&minutes=16&title=Data%20Interpretation') }, { t: 'Daily RC: select-in-passage + select-all', l: P('subtopic=rc-select,rc-detail-inference&title=RC%20select') }, { t: 'Quant Section 1 (12 Q / 21 min)', l: '#/simulator/section/quant-1' }, { t: 'Full timed AWA essay (30:00) + self-grade', l: '#/awa/write', k: 'awa' }],
    [{ t: 'Weakest Quant subtopic: 10 Q', l: '#/practice' }, { t: 'Daily RC: wrong-answer patterns', l: P('domain=rc&title=RC%20mixed') }, { t: 'Verbal Section 1 (12 Q / 18 min)', l: '#/simulator/section/verbal-1' }, { t: 'Confusables quiz (10)', l: '#/vocab/confusables', k: 'vocab' }],
    [{ t: 'Mixed Quant, timed with the 2-minute rule on', l: T('section=quant&count=12&minutes=21&title=2-minute%20rule%20Quant') }, { t: 'TC + SE timed mix', l: T('domain=tc,se&count=10&minutes=12&title=TC%2BSE%20timed') }, { t: 'ETS: Official Guide — one Quant topic set matching your weakest area', l: '', ets: true }, { t: 'Mental math sprint (3 min)', l: '#/tools/mental', k: 'quant' }],
    [{ t: 'Algebra and word problems, level 3–5', l: T('domain=algebra&diff=3-5&count=10&minutes=18&title=Algebra%20hard') }, { t: 'Daily RC: argument passages', l: P('subtopic=rc-argument,rc-argument-advanced&title=Arguments') }, { t: 'ETS: Official Verbal — one RC topic set', l: '', ets: true }, { t: 'Nuance drill (10)', l: '#/vocab/nuance', k: 'vocab' }]
  ];

  // Phase split (foundations, hard drills, mocks) in weeks for each plan length.
  var SPLIT = { 4: [2, 1, 1], 8: [3, 3, 2], 12: [5, 4, 3], 16: [7, 6, 3] };
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  GRE.planLengths = [
    { weeks: 4, label: '1 month (4 weeks)', blurb: 'Compressed: two Quant topics a day, one week of hard drills, one week of mocks. Best if you already know most of the math.', minutes: '120–150' },
    { weeks: 8, label: '2 months (8 weeks)', blurb: 'The standard plan: three weeks of foundations, three of hard drills, two of mocks and review.', minutes: '90–120' },
    { weeks: 12, label: '3 months (12 weeks)', blurb: 'Steadier pace: every topic gets a second "deepen" day with harder timed practice.', minutes: '75–100' },
    { weeks: 16, label: '4 months (16 weeks)', blurb: 'Relaxed pace for busy schedules: more deepen days, more drills, same mock phase.', minutes: '60–90' }
  ];

  GRE.buildPlan = function (nWeeks) {
    nWeeks = SPLIT[nWeeks] ? nWeeks : 8;
    var split = SPLIT[nWeeks], F = split[0], H = split[1], M = split[2];
    var weeks = [];
    for (var w = 1; w <= nWeeks; w++) weeks.push({ n: w, days: [] });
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
        { text: 'Generate this week\'s study-log entry (Progress page) and keep it in your notes', link: '#/progress', kind: 'review' }
      ].concat(extra || []), 'No new content today. Rest is part of the plan.');
    }

    // ---------- Foundations ----------
    for (w = 0; w < F; w++) {
      var fr = (w + 0.5) / F;
      weeks[w].title = 'Foundations ' + ROMAN[w] + ': ' + (w === 0 ? 'baseline, number properties, QC habits' : fr < 0.45 ? 'number properties, TC and SE' : fr < 0.75 ? 'algebra and word problems; RC' : 'geometry and data; arguments');
      weeks[w].phase = 'Foundations';
    }
    day(1, 'Baseline diagnostic & pacing calibration', 'diagnostic', [
      { text: 'Take the 20-question timed diagnostic (about 34 min). Do not look anything up.', link: '#/plan/diagnostic', kind: 'test' },
      { text: 'Tag every miss and every guess in the results screen (1–2 clicks each)', link: '#/errors', kind: 'review' },
      { text: 'Read your pacing chart: which formats were slower than the benchmark?', link: '#/dashboard', kind: 'review' },
      { text: 'Vocab: start flashcards (30 new words)', link: '#/vocab/study', kind: 'vocab' },
      { text: 'Check your targets, test date and daily goal in Progress → Settings', link: '#/progress', kind: 'setup' }
    ], 'The diagnostic seeds the weakness tracker and measures your natural time per question.');
    var q0 = QUANT_MODULES[0];
    day(1, 'Diagnostic review + QC strategy', 'study', [
      { text: 'Redo every diagnostic miss; write one fix per miss', link: '#/errors', kind: 'review' },
      { text: 'Quant lesson: ' + q0.lessons[0], link: L(q0.lessons[0]), kind: 'quant' },
      { text: 'Quant lesson: ' + q0.lessons[1], link: L(q0.lessons[1]), kind: 'quant' },
      { text: 'QC trap set: 15 classic traps in learning mode', link: '#/practice?go=1&mode=learn&trap=1&format=qc&count=15&title=QC%20trap%20set', kind: 'quant' },
      VOCAB,
      { text: 'Optional (ETS): POWERPREP Online Test 1 as a second baseline, in one sitting', link: '#/resources', kind: 'ets', ets: true }
    ], 'App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty.');

    // Foundation study days: modules 1..15 and verbal steps 0..15 spread over N days.
    // N < 15: several modules per day. N > 15: extra "deepen" days revisit the module just taught.
    var slots = [];
    for (w = 1; w <= F; w++) {
      var free = 6 - weeks[w - 1].days.length; // days 1-6 of the week (day 7 is de-load)
      if (w === F) free -= 1;                   // last foundation week ends with a timed checkpoint day
      for (var k = 0; k < free; k++) slots.push(w);
    }
    var N = slots.length, MODS = QUANT_MODULES.length - 1, VS = VERBAL_STEPS.length;
    var introDay = {}; // day index -> module index (N >= MODS)
    if (N >= MODS) for (var m = 0; m < MODS; m++) introDay[Math.round(m * (N - 1) / Math.max(1, MODS - 1))] = m + 1;
    var awaAt = {}; AWA_FOUNDATION.forEach(function (a, i) { awaAt[Math.round(i * (N - 1) / (AWA_FOUNDATION.length - 1))] = a; });
    var lastMod = 1, extraAwa = 0, deepenCount = {};
    slots.forEach(function (wk, i) {
      var mods = [], deepen = false;
      if (N < MODS) { for (var mm = Math.floor(i * MODS / N); mm < Math.floor((i + 1) * MODS / N); mm++) mods.push(mm + 1); }
      else if (introDay[i]) mods.push(introDay[i]);
      else deepen = true;
      if (mods.length) lastMod = mods[mods.length - 1];
      var vFrom = Math.floor(i * VS / N), vTo = Math.max(vFrom + 1, Math.floor((i + 1) * VS / N));
      var vsteps = VERBAL_STEPS.slice(vFrom, Math.min(VS, vTo));
      var tasks = [], perSet = mods.length > 1 ? 5 : 8;
      var cumulative = false;
      if (deepen) { deepenCount[lastMod] = (deepenCount[lastMod] || 0) + 1; cumulative = deepenCount[lastMod] > 1; }
      if (cumulative) {
        tasks.push({ text: 'Cumulative review: mixed timed Quant on everything so far (10 Q, level 2–5)', link: T('section=quant&diff=2-5&count=10&minutes=18&title=Cumulative%20Quant%20review'), kind: 'quant' });
        tasks.push({ text: 'Error log: retry misses older than 3 days', link: '#/errors', kind: 'review' });
        tasks.push({ text: 'Formula sheet: cover the right column and recall each rule', link: '#/tools/formulas', kind: 'quant' });
      } else if (deepen) {
        var dq = QUANT_MODULES[lastMod];
        tasks.push({ text: 'Re-read "Common traps" in today\'s lessons: ' + dq.lessons.join(', '), link: L(dq.lessons[0]), kind: 'quant' });
        tasks.push({ text: 'Deepen (timed, level 3–5, 8 Q): ' + dq.t, link: T(dq.practice.replace(/&?title=[^&]*/, '') + '&diff=3-5&count=8&minutes=14&title=' + encodeURIComponent('Deepen: ' + dq.t)), kind: 'quant' });
        tasks.push({ text: 'Redo yesterday\'s misses without the timer', link: '#/errors', kind: 'review' });
      } else {
        mods.forEach(function (mi) {
          var q = QUANT_MODULES[mi];
          q.lessons.forEach(function (id) { tasks.push({ text: 'Quant lesson: ' + id, link: L(id), kind: 'quant' }); });
          tasks.push({ text: 'Quant practice (learning mode, ' + perSet + ' Q): ' + q.t, link: '#/practice?go=1&mode=learn&count=' + perSet + '&' + q.practice + (q.practice.indexOf('title=') < 0 ? '&title=' + encodeURIComponent(q.t) : ''), kind: 'quant' });
        });
      }
      vsteps.forEach(function (v) {
        tasks.push({ text: 'Verbal lesson: ' + v.t, link: L(v.lesson), kind: 'verbal' });
        tasks.push({ text: 'Verbal practice (6 Q): ' + v.t, link: '#/practice?go=1&mode=learn&count=6&' + v.practice + '&title=' + encodeURIComponent(v.t), kind: 'verbal' });
      });
      tasks.push(VOCAB);
      if (i % 3 === 2) tasks.push({ text: 'Nuance drill: one round of 10 sentence-fit items', link: '#/vocab/nuance', kind: 'vocab' });
      if (i % 4 === 1) tasks.push({ text: 'Mental math sprint: 3 minutes, no calculator', link: '#/tools/mental', kind: 'quant' });
      if (awaAt[i]) tasks.push({ text: awaAt[i].text, link: awaAt[i].link, kind: 'awa' });
      else if (N > 20 && i % 5 === 3 && extraAwa < AWA_EXTRA.length) { var pid = AWA_EXTRA[extraAwa++]; tasks.push({ text: 'AWA: outline ' + pid + ' in 10 minutes (position, nuance, counterargument, examples)', link: '#/awa/run?p=' + pid, kind: 'awa' }); }
      tasks.push({ text: 'Tag every miss with a reason before you stop', link: '#/errors', kind: 'review' });
      var title = cumulative ? 'Cumulative Quant review' : deepen ? 'Deepen: ' + QUANT_MODULES[lastMod].t : mods.map(function (mi) { return QUANT_MODULES[mi].t; }).join(' + ');
      day(wk, title + ' · ' + vsteps.map(function (v) { return v.t; }).join(' + '), 'study', tasks);
      if (weeks[wk - 1].days.length === 6 && wk < F) deload(wk, wk === 2 ? [{ text: 'ETS: Official Guide Quant practice — one topic set on arithmetic (calibration)', link: '#/resources', kind: 'ets', ets: true }] : null);
    });
    day(F, 'Foundations checkpoint: first exact-section timing', 'study', [
      { text: 'Exact section: Quant Section 1 (12 Q / 21 min)', link: '#/simulator/section/quant-1', kind: 'test' },
      { text: 'Exact section: Verbal Section 1 (12 Q / 18 min)', link: '#/simulator/section/verbal-1', kind: 'test' },
      { text: 'Read the results: time sinks, careless (fast + wrong), concept gaps (slow + wrong)', link: '#/dashboard', kind: 'review' },
      VOCAB,
      { text: 'Confusables: study the list, then one 10-item quiz', link: '#/vocab/confusables', kind: 'vocab' }
    ]);
    deload(F, [{ text: 'ETS: Official Verbal practice — one TC/SE topic set (calibration)', link: '#/resources', kind: 'ets', ets: true }]);

    // ---------- Hard drills ----------
    var HARD_TITLES = ['weaknesses, 12-question sections, daily RC', '15-question sections, arguments, nuance', 'speed under pressure, 2-minute rule', 'level 4–5 mixed and time sinks', 'full-length section stamina', 'polish: top mistake tags'];
    for (var h = 0; h < H; h++) {
      var wn = F + h + 1, size = (h === 0 && H > 1) ? 12 : 15;
      weeks[wn - 1].title = 'Hard drills ' + ROMAN[h] + ': ' + (H === 1 ? 'weaknesses, full 15-question sections, daily RC' : HARD_TITLES[h % HARD_TITLES.length]); weeks[wn - 1].phase = 'Hard drills';
      for (var kk = 0; kk < 6; kk++) {
        var hh = HARD[(kk + h) % HARD.length], tasks = [];
        tasks.push({ text: 'Fix my weaknesses: 10-question drill on subtopics under 80%', link: '#/practice', kind: 'quant' });
        tasks.push({ text: hh[0].t, link: hh[0].l, kind: 'quant' });
        tasks.push({ text: hh[1].t, link: hh[1].l, kind: 'verbal' });
        var sec = hh[2];
        if (!sec.ets && size === 15) sec = { t: sec.t.replace('Section 1 (12 Q / 21 min)', 'Section 2 (15 Q / 26 min)').replace('Section 1 (12 Q / 18 min)', 'Section 2 (15 Q / 23 min)'), l: sec.l.replace('-1', '-2') };
        tasks.push({ text: (sec.ets ? '' : 'Exact section: ') + sec.t, link: sec.ets ? '#/resources' : sec.l, kind: sec.ets ? 'ets' : 'test', ets: !!sec.ets });
        tasks.push(VOCAB);
        if (hh[3]) tasks.push({ text: hh[3].t, link: hh[3].l, kind: hh[3].k || 'study' });
        tasks.push({ text: '2-minute rule: in every timed set, flag and move on past 2:00', link: '#/progress', kind: 'review' });
        tasks.push({ text: 'Tag every miss; redo yesterday\'s misses', link: '#/errors', kind: 'review' });
        day(wn, 'Hard drills: ' + hh[0].t.replace(/ \(.*\)/, '') + ' · ' + hh[1].t.replace('Daily RC: ', 'RC '), 'study', tasks);
      }
      deload(wn);
    }

    // ---------- Mocks, review days and wind-down ----------
    var REVIEW_DAY = function (what) {
      return [
        { text: 'Review ' + what + ': tag every miss and every guess', link: '#/errors', kind: 'review' },
        { text: 'Redo every miss without the timer; write "the fix" for each', link: '#/errors', kind: 'review' },
        { text: 'Pacing: list the time sinks (over 2× benchmark) and decide a skip rule', link: '#/dashboard', kind: 'review' },
        { text: 'Targeted drill on the top mistake tag (Fix my weaknesses)', link: '#/practice', kind: 'quant' },
        VOCAB_REVIEW
      ];
    };
    var appN = 0, etsN = 0, mockN = 0;
    function mockDay(wk) {
      mockN++;
      if (mockN % 2 === 1) {
        appN++;
        day(wk, 'Full in-app simulation #' + appN, 'mock', [
          { text: 'Full simulation: AWA 30 min, then 4 sections in random order with adaptive Section 2 (about 2 h)', link: '#/simulator/full', kind: 'test' },
          { text: 'Self-grade the essay', link: '#/awa/essays', kind: 'awa' },
          VOCAB_REVIEW
        ], 'Simulate test conditions: one sitting, no phone, no breaks.');
        day(wk, 'Review day: simulation #' + appN, 'review', REVIEW_DAY('simulation #' + appN));
      } else {
        etsN++;
        var free = etsN <= 2;
        day(wk, (free ? 'POWERPREP Online mock #' + etsN : 'Official mock #' + etsN) + ' (ETS)', 'mock', [
          free ? { text: 'ETS: take free POWERPREP Online test ' + etsN + ' in one sitting', link: '#/resources', kind: 'ets', ets: true }
            : { text: 'ETS: a POWERPREP PLUS test (paid, optional) — or another full in-app simulation if you are not buying one', link: '#/resources', kind: 'ets', ets: true },
          { text: 'Enter the scores on the Test Simulator page', link: '#/simulator', kind: 'review' },
          VOCAB_REVIEW
        ], 'ETS = calibrate on exact phrasing and difficulty.');
        day(wk, 'Review day: ETS mock #' + etsN, 'review', REVIEW_DAY('ETS mock #' + etsN + ' (add each ETS miss under Error Log → "Log a miss from official ETS material")'));
      }
    }
    var drillToggle = 0;
    function drillDay(wk) {
      drillToggle++;
      if (drillToggle % 2) day(wk, 'Targeted drills + timed sections', 'study', [
        { text: 'Fix my weaknesses: 10-question drill', link: '#/practice', kind: 'quant' },
        { text: 'Exact section: Quant Section 2 (15 Q / 26 min)', link: '#/simulator/section/quant-2', kind: 'test' },
        { text: 'Exact section: Verbal Section 2 (15 Q / 23 min)', link: '#/simulator/section/verbal-2', kind: 'test' },
        VOCAB, { text: 'Nuance drill (10)', link: '#/vocab/nuance', kind: 'vocab' }
      ]);
      else day(wk, 'Drills + timed essay', 'study', [
        { text: 'Full timed AWA essay (30:00) on an official ETS Issue topic, then self-grade', link: '#/awa/write', kind: 'awa', ets: true },
        { text: 'Level 4–5 mixed drill (timed)', link: T('diff=4-5&count=12&minutes=21&title=Level%204-5%20mixed'), kind: 'test' },
        { text: 'Daily RC: argument passages', link: P('subtopic=rc-argument,rc-argument-advanced&title=Arguments'), kind: 'verbal' },
        VOCAB
      ]);
    }
    for (var mw = 0; mw < M; mw++) {
      var wk = F + H + mw + 1, last = mw === M - 1;
      weeks[wk - 1].title = last ? (M > 1 ? 'Mocks ' + ROMAN[mw] + ' and wind-down' : 'Mocks, review and wind-down') : 'Mocks ' + ROMAN[mw] + ': full simulations, POWERPREP, review days';
      weeks[wk - 1].phase = last ? 'Mocks & wind-down' : 'Mocks';
      if (!last) { mockDay(wk); drillDay(wk); mockDay(wk); drillDay(wk); deload(wk); }
      else {
        mockDay(wk); mockDay(wk);
        day(wk, 'Wind-down 1: light review', 'winddown', [
          { text: 'Error-log highlights: reread your fixes for the top 3 tags', link: '#/errors', kind: 'review' },
          { text: 'One short timed set (10 Q mixed)', link: T('count=10&minutes=16&title=Short%20timed%20set'), kind: 'test' },
          { text: 'Skim the formula sheet once', link: '#/tools/formulas', kind: 'quant' },
          VOCAB_REVIEW
        ]);
        day(wk, 'Wind-down 2: test-day checklist', 'winddown', [
          { text: 'Read the test-day checklist on the Help page (ID, arrival time, 30-min AWA first, no scheduled breaks)', link: '#/help', kind: 'review' },
          { text: 'Light vocab: due cards only', link: '#/vocab/study', kind: 'vocab' },
          { text: 'Reread the AWA 30-minute plan and your examples bank', link: '#/awa/guide', kind: 'awa' }
        ]);
        day(wk, 'Rest day before the test', 'deload', [
          { text: 'Rest. At most 20 minutes of light vocab. No mock, no new content.', link: '#/vocab/study', kind: 'vocab' },
          { text: 'Prepare ID and route; sleep early', link: '', kind: 'setup' }
        ], 'No full mock the day before the test.');
      }
    }
    var total = weeks.reduce(function (s, x) { return s + x.days.length; }, 0);
    return {
      title: nWeeks + '-week plan',
      weeksCount: nWeeks, totalDays: total,
      principle: 'App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty.',
      weeks: weeks
    };
  };
  GRE.plan = GRE.buildPlan(8); // default, replaced at runtime by the length chosen in Settings
})();
