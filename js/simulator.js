/* simulator.js — exact section mode (12Q/21min, 12Q/18min, 15Q/26min, 15Q/23min) and the
   full simulation: AWA 30 min, then Verbal and Quant sections in random order (Section 1 of a
   measure always before its Section 2), with section-level adaptive Section 2: 65%+ on
   Section 1 draws the harder pool. Also PowerPrep score entry and mock history. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var Sim = G.Simulator = {};
  function secs() { return G.taxonomy.sections; }
  function threshold() { return G.taxonomy.adaptiveThreshold || 0.65; }

  /* ---------- Question selection ---------- */
  function seenMap() { var m = {}; S.data.attempts.forEach(function (a) { m[a.qid] = (m[a.qid] || 0) + 1; }); return m; }
  // route: 'medium' (Section 1), 'hard' or 'easy' (Section 2)
  function poolFor(measure, route, exclude) {
    var all = G.Data.questions.filter(function (q) { return q.section === measure && !exclude[q.id]; });
    var ok = route === 'hard' ? function (q) { return q.difficulty >= 3; } : route === 'easy' ? function (q) { return q.difficulty <= 3; } : function () { return true; };
    return { main: all.filter(ok), all: all };
  }
  // prefer unseen, then least seen; weight hard route toward 4-5 and easy toward 1-2
  function rank(list, route) {
    var seen = seenMap();
    return U.shuffle(list.slice()).sort(function (a, b) {
      var sa = seen[a.id] || 0, sb = seen[b.id] || 0; if (sa !== sb) return sa - sb;
      if (route === 'hard') return b.difficulty - a.difficulty;
      if (route === 'easy') return a.difficulty - b.difficulty;
      return Math.abs(a.difficulty - 3) - Math.abs(b.difficulty - 3);
    });
  }
  function take(list, n, route, out, used) {
    rank(list, route).forEach(function (q) { if (out.length < n && !used[q.id]) { out.push(q); used[q.id] = 1; } });
  }
  // RC: take whole passage groups (in passage order) until the RC quota is filled
  function takeRC(list, n, route, used) {
    var groups = U.groupBy(list.filter(function (q) { return !used[q.id]; }), function (q) { return q.passageId; });
    var seen = seenMap();
    // keep the hardest passages out of Section 1 (average difficulty 4 or more) while others are unseen
    var misfit = function (g) { return route === 'medium' && g.reduce(function (s, q) { return s + q.difficulty; }, 0) / g.length >= 4 ? 1 : 0; };
    var keys = U.shuffle(Object.keys(groups)).sort(function (a, b) {
      var fa = groups[a].filter(function (q) { return seen[q.id]; }).length / groups[a].length, fb = groups[b].filter(function (q) { return seen[q.id]; }).length / groups[b].length;
      return fa - fb || misfit(groups[a]) - misfit(groups[b]);
    });
    var out = [];
    keys.forEach(function (k) {
      var g = groups[k]; if (out.length >= n) return;
      if (out.length + g.length > n) g = g.slice(0, n - out.length);
      g.forEach(function (q) { used[q.id] = 1; }); out = out.concat(g);
    });
    return out;
  }
  // Data Interpretation: questions about one chart, as on the real test (the least-seen chart first)
  function takeDI(list, n, route, used) {
    var groups = U.groupBy(list.filter(function (q) { return !used[q.id]; }), function (q) { return q.chartId; }), seen = seenMap();
    var share = function (k) { return groups[k].filter(function (q) { return seen[q.id]; }).length / groups[k].length; };
    var out = [];
    U.shuffle(Object.keys(groups)).filter(function (k) { return groups[k].length >= n; }).sort(function (a, b) { return share(a) - share(b); })
      .slice(0, 1).forEach(function (k) { take(groups[k], n, route, out, used); });
    return out;
  }
  Sim.buildSection = function (key, route, exclude) {
    var def = secs()[key], n = def.count, measure = def.measure, used = Object.assign({}, exclude || {});
    var P = poolFor(measure, route, used), out = [];
    if (measure === 'quant') {
      var qcN = Math.round(n * 0.35), diN = n >= 15 ? 3 : 2;
      var qc = [], rest = [];
      take(P.main.filter(function (q) { return q.format === 'qc' && !q.chartId; }), qcN, route, qc, used);
      var di = takeDI(P.main.filter(function (q) { return q.chartId && q.format !== 'qc'; }), diN, route, used);
      take(P.main.filter(function (q) { return q.format !== 'qc' && !q.chartId; }), n - qcN - di.length, route, rest, used);
      out = qc.concat(rest, di); // DI sets usually come late in a section
      if (out.length < n) take(P.all, n, route, out, used);
    } else {
      var tcN = n >= 15 ? 5 : 4, seN = n >= 15 ? 3 : 3, rcN = n - tcN - seN;
      var tc = [], se = [];
      take(P.main.filter(function (q) { return q.domain === 'tc'; }), tcN, route, tc, used);
      take(P.main.filter(function (q) { return q.domain === 'se'; }), seN, route, se, used);
      var rc = takeRC(P.main.filter(function (q) { return q.domain === 'rc'; }), rcN, route, used);
      if (rc.length < rcN) rc = rc.concat(takeRC(P.all.filter(function (q) { return q.domain === 'rc'; }), rcN - rc.length, route, used));
      // real sections interleave: TC, then a passage, SE, remaining passages
      var firstRC = rc.length ? rc.filter(function (q) { return q.passageId === rc[0].passageId; }) : [];
      out = tc.concat(firstRC, se, rc.slice(firstRC.length));
      if (out.length < n) take(P.all.filter(function (q) { return q.domain !== 'rc'; }), n, route, out, used);
    }
    return out.slice(0, n);
  };

  /* ---------- Score estimate ---------- */
  // Rough model: Section 1 questions weigh 1.0; Section 2 weighs 1.2 on the harder route, 0.8 on the easier.
  // Full marks on the harder route = 170; full marks on the easier route ≈ 162. A guide, not an ETS score.
  Sim.estimate = function (s1, s2, route) {
    var w2 = route === 'hard' ? 1.2 : 0.8, max = s1.n + s2.n * 1.2;
    var raw = (s1.c + s2.c * w2) / max;
    return Math.max(130, Math.min(170, Math.round(130 + 40 * raw)));
  };
  function tally(res) { return { n: res.items.length, c: res.items.filter(function (i) { return i.correct; }).length, time: res.elapsed }; }

  /* ---------- Running a section ---------- */
  function runSection(holder, key, qs, onDone, opts) {
    var def = secs()[key];
    return new G.Session({ container: holder, title: def.label.replace(' — ', ': ') + (opts && opts.suffix ? ' ' + opts.suffix : ''), questions: qs, mode: 'test', timeLimit: def.minutes * 60, kind: 'section', showResults: !!(opts && opts.showResults), onFinish: onDone });
  }

  /* ---------- Views ---------- */
  G.Views.simulator = function (main, parts, query) {
    if (parts[0] === 'section' && secs()[parts[1]]) return sectionView(main, parts[1], query);
    if (parts[0] === 'full') return fullView(main);
    landing(main);
  };

  function landing(main) {
    var mocks = S.data.mocks.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var card = function (key, extra) { var d = secs()[key]; return '<div class="card flat" style="margin:0"><h3>' + U.esc(d.label.replace(' — ', ': ')) + '</h3><p class="small muted">' + d.count + ' questions · ' + d.minutes + ' minutes · about ' + U.fmtTime(Math.round(d.minutes * 60 / d.count)) + ' per question</p>' + extra + '</div>'; };
    main.innerHTML = '<div class="page-head"><div><h1>Test Simulator</h1><p>Exact section timing and full mocks with section-level adaptive Section 2.</p></div><a class="btn" href="#/practice">Custom timed drill →</a></div>' +
      '<section class="card"><h2>Full simulation (about 1 h 58 min)</h2><p>Analytical Writing (30 min) first, then Verbal and Quant sections in random order: 12 Q/18 min and 15 Q/23 min for Verbal, 12 Q/21 min and 15 Q/26 min for Quant. Section 2 of each measure is harder if you score about ' + Math.round(threshold() * 100) + '%+ on its Section 1, easier otherwise. No scheduled breaks, as on the real test.</p>' +
      '<a class="btn primary" href="#/simulator/full">Start full simulation</a> <span class="small muted">Do it in one sitting, with scratch paper and no phone.</span></section>' +
      '<section class="card"><h2>Exact section mode</h2><div class="grid grid-2">' +
      card('quant-1', '<a class="btn primary sm" href="#/simulator/section/quant-1">Start</a>') +
      card('verbal-1', '<a class="btn primary sm" href="#/simulator/section/verbal-1">Start</a>') +
      card('quant-2', '<div class="row"><a class="btn primary sm" href="#/simulator/section/quant-2?route=hard">Harder route</a><a class="btn sm" href="#/simulator/section/quant-2?route=easy">Easier route</a></div>') +
      card('verbal-2', '<div class="row"><a class="btn primary sm" href="#/simulator/section/verbal-2?route=hard">Harder route</a><a class="btn sm" href="#/simulator/section/verbal-2?route=easy">Easier route</a></div>') +
      '</div><p class="small muted">Questions you have not seen are used first. Mark, Review, Back/Next, Hide Time, Help and the Calculator (Quant) behave as on the test; explanations appear only after you submit.</p></section>' +
      '<div class="grid grid-2"><section class="card"><h2>Mock score history</h2>' + (mocks.length ? U.lineChart({ labels: mocks.map(function (m) { return (m.source === 'app' ? 'App ' : 'PP ') + m.date.slice(5, 10); }), min: 130, max: 170,
        series: [{ name: 'Verbal', color: 'var(--chart-1)', points: mocks.map(function (m) { return m.verbal || null; }) }, { name: 'Quant', color: 'var(--chart-2)', points: mocks.map(function (m) { return m.quant || null; }) }] }) +
        '<table class="small"><thead><tr><th>Date</th><th>Source</th><th>V</th><th>Q</th><th>Total</th><th>AWA</th><th>Route (V/Q)</th><th></th></tr></thead><tbody>' + mocks.slice().reverse().map(function (m) {
          return '<tr><td>' + U.niceDate(m.date) + '</td><td>' + (m.source === 'app' ? 'App' : 'PowerPrep') + '</td><td>' + (m.verbal || '–') + '</td><td>' + (m.quant || '–') + '</td><td><b>' + ((m.verbal && m.quant) ? m.verbal + m.quant : '–') + '</b></td><td>' + (m.awa || (m.essayId ? '<a href="#/awa/grade/' + m.essayId + '">grade</a>' : '–')) + '</td><td>' + (m.route ? m.route.verbal + '/' + m.route.quant : '') + '</td><td><button class="btn small ghost" data-del="' + m.id + '">Delete</button></td></tr>';
        }).join('') + '</tbody></table>' : '<p class="muted small">No mocks yet.</p>') + '</section>' +
      '<section class="card"><h2>Add a PowerPrep score</h2><p class="small">Official ETS PowerPrep tests are the real calibration. Log each one here so the dashboard compares them with the app.</p>' +
      '<div class="form-grid"><label>Date <input type="date" id="ppDate" value="' + U.today() + '"></label><label>Verbal (130–170) <input type="number" id="ppV" min="130" max="170"></label><label>Quant (130–170) <input type="number" id="ppQ" min="130" max="170"></label><label>AWA (0–6) <input type="number" id="ppA" min="0" max="6" step="0.5"></label><label>Note <input type="text" id="ppN" placeholder="e.g. PowerPrep Test 1"></label></div>' +
      '<button class="btn primary" id="ppSave">Save PowerPrep score</button></section></div>';
    U.$('#ppSave', main).onclick = function () {
      var v = +U.$('#ppV', main).value, q = +U.$('#ppQ', main).value, a = U.$('#ppA', main).value;
      if (!(v >= 130 && v <= 170 && q >= 130 && q <= 170)) { U.toast('Enter Verbal and Quant scores between 130 and 170.', 'warn'); return; }
      if (a !== '' && !(+a >= 0 && +a <= 6)) { U.toast('AWA must be between 0 and 6.', 'warn'); return; }
      var d = U.$('#ppDate', main).value || U.today();
      S.data.mocks.push({ id: U.uid('mk'), date: d + 'T12:00:00.000Z', source: 'powerprep', verbal: v, quant: q, awa: a === '' ? null : +a, note: U.$('#ppN', main).value });
      S.save(); U.toast('PowerPrep score saved.', 'good'); G.rerender();
    };
    U.$$('[data-del]', main).forEach(function (b) { b.onclick = function () { U.confirm('Delete this mock score?', 'It will be removed from your history.', function () { S.data.mocks = S.data.mocks.filter(function (m) { return m.id !== b.getAttribute('data-del'); }); S.save(); G.rerender(); }, 'Delete'); }; });
  }

  function sectionView(main, key, query) {
    var route = /-2$/.test(key) ? (query.route === 'easy' ? 'easy' : 'hard') : 'medium';
    var qs = Sim.buildSection(key, route, {});
    if (!qs.length) { main.innerHTML = '<div class="card"><p>Not enough questions for this section.</p></div>'; return; }
    main.innerHTML = ''; var holder = document.createElement('div'); main.appendChild(holder);
    runSection(holder, key, qs, null, { showResults: true, suffix: route === 'medium' ? '' : '(' + (route === 'hard' ? 'harder' : 'easier') + ' route)' });
  }

  /* ---------- Full simulation ---------- */
  Sim.order = function () {
    // random order of the four sections with Section 1 of each measure before its Section 2
    var o; do { o = U.shuffle(['verbal-1', 'verbal-2', 'quant-1', 'quant-2']); } while (o.indexOf('verbal-1') > o.indexOf('verbal-2') || o.indexOf('quant-1') > o.indexOf('quant-2'));
    return o;
  };
  function fullView(main) {
    var run = { id: U.uid('mk'), order: Sim.order(), results: {}, route: {}, used: {}, essay: null, step: -1 };
    Sim.current = run;
    main.innerHTML = '<div class="page-head"><div><h1>Full simulation</h1><p>AWA, then ' + run.order.map(function (k) { return secs()[k].label.replace(/ Reasoning — /, ' ').replace('Quantitative', 'Quant'); }).join(' → ') + '</p></div></div>' +
      '<div class="card"><ul><li>Total time about 1 h 58 min. There are no scheduled breaks.</li><li>Section 2 of each measure is chosen by your Section 1 score (' + Math.round(threshold() * 100) + '%+ → harder).</li><li>Leaving the page ends the simulation.</li><li>Results, explanations and estimated scores appear at the end.</li></ul><button class="btn primary" id="simGo">Begin with Analytical Writing</button></div><div id="simHost"></div>';
    U.$('#simGo', main).onclick = function () { next(main, run); };
  }
  function interstitial(main, run, text, onGo) {
    main.innerHTML = '<div class="card" style="max-width:640px;margin:40px auto;text-align:center"><h2>' + U.esc(text) + '</h2><p class="muted">The next section starts when you click Continue. The real test has no scheduled breaks.</p><button class="btn primary" id="simNext">Continue</button></div>';
    G.activeSession = { guard: true, abort: function () {} };
    U.$('#simNext', main).onclick = function () { G.activeSession = null; onGo(); };
  }
  function next(main, run) {
    run.step++;
    main.innerHTML = ''; var holder = document.createElement('div'); main.appendChild(holder);
    if (run.step === 0) {
      var ps = G.awaPrompts || [], done = S.data.essays.map(function (e) { return e.promptId; });
      var fresh = ps.filter(function (p) { return done.indexOf(p.id) < 0; });
      var p = U.sample(fresh.length ? fresh : ps, 1)[0];
      G.AWA.runTimed({ container: holder, prompt: p, outline: false, mode: 'mock', exit: false, title: 'Analytical Writing (mock)',
        onSubmit: function (e) { run.essay = e; interstitial(main, run, 'Analytical Writing complete. Next: ' + secs()[run.order[0]].label, function () { next(main, run); }); } });
      return;
    }
    var key = run.order[run.step - 1];
    if (!key) return finish(main, run);
    var measure = secs()[key].measure, route = 'medium';
    if (/-2$/.test(key)) {
      var s1 = tally(run.results[measure + '-1']);
      route = s1.n && s1.c / s1.n >= threshold() ? 'hard' : 'easy';
      run.route[measure] = route;
    }
    var qs = Sim.buildSection(key, route, run.used);
    qs.forEach(function (q) { run.used[q.id] = 1; });
    runSection(holder, key, qs, function (res) {
      run.results[key] = res;
      var nk = run.order[run.step];
      setTimeout(function () {
        if (nk) interstitial(main, run, secs()[key].label + ' complete. Next: ' + secs()[nk].label, function () { next(main, run); });
        else next(main, run);
      }, 0);
    }, { showResults: false });
  }
  Sim.finishRun = function (run) {
    var sc = {};
    ['verbal', 'quant'].forEach(function (m) { var a = run.results[m + '-1'], b = run.results[m + '-2']; if (a && b) sc[m] = Sim.estimate(tally(a), tally(b), run.route[m]); });
    var mock = { id: run.id, date: new Date().toISOString(), source: 'app', verbal: sc.verbal || null, quant: sc.quant || null, awa: null, essayId: run.essay ? run.essay.id : null, route: { verbal: run.route.verbal || '-', quant: run.route.quant || '-' }, order: run.order,
      sections: run.order.map(function (k) { var t = run.results[k] ? tally(run.results[k]) : { n: 0, c: 0, time: 0 }; return { key: k, n: t.n, correct: t.c, time: t.time }; }) };
    S.data.mocks.push(mock); S.addXP(60, 'Full simulation'); S.checkBadges(); S.save();
    return mock;
  };
  function finish(main, run) {
    var mock = Sim.finishRun(run);
    var h = '<div class="page-head"><div><h1>Simulation results</h1><p>Estimated scores (rough guide, not an ETS score). Calibrate with PowerPrep Online.</p></div></div>' +
      '<div class="grid grid-4">' + G.statCard('Verbal (est.)', mock.verbal || '–', 'Section 2: ' + (mock.route.verbal === 'hard' ? 'harder' : 'easier') + ' route') + G.statCard('Quant (est.)', mock.quant || '–', 'Section 2: ' + (mock.route.quant === 'hard' ? 'harder' : 'easier') + ' route') +
      G.statCard('Total (est.)', (mock.verbal && mock.quant) ? mock.verbal + mock.quant : '–', (G.targetsText && G.targetsText() ? 'target ' + U.esc(G.targetsText()) : '')) + G.statCard('AWA', run.essay ? run.essay.words + ' words' : '–', run.essay ? '<a href="#/awa/grade/' + run.essay.id + '">Self-grade the essay →</a>' : '') + '</div>' +
      '<section class="card"><h2>Sections</h2><table><thead><tr><th>Order</th><th>Section</th><th>Correct</th><th>Time used</th></tr></thead><tbody>' + mock.sections.map(function (s, i) { return '<tr><td>' + (i + 1) + '</td><td>' + U.esc(secs()[s.key].label) + '</td><td>' + s.correct + ' / ' + s.n + '</td><td>' + U.fmtTime(s.time) + ' of ' + secs()[s.key].minutes + ':00</td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="tabs" role="tablist">' + run.order.map(function (k, i) { return '<button class="tab' + (i === 0 ? ' active' : '') + '" data-sec="' + k + '">' + U.esc(secs()[k].label.replace(' Reasoning — ', ' ')) + '</button>'; }).join('') + '</div><div id="secRes"></div></section>' +
      '<p><a class="btn" href="#/simulator">Back to the simulator</a> <a class="btn" href="#/errors">Tag misses in the error log</a></p>';
    main.innerHTML = h;
    function show(k) { U.$$('[data-sec]', main).forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-sec') === k); b.setAttribute('aria-selected', String(b.getAttribute('data-sec') === k)); }); G.Results.render(U.$('#secRes', main), run.results[k]); }
    U.$$('[data-sec]', main).forEach(function (b) { b.onclick = function () { show(b.getAttribute('data-sec')); }; });
    show(run.order[0]);
  }
})(window.GRE);
