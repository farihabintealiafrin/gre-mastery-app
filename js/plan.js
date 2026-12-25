/* plan.js — study-plan page (1- to 6-month plan built by GRE.buildPlan) (calendar with tick boxes linking into modules), today's tasks
   for the dashboard, the baseline diagnostic runner and the weekly checkpoint
   (this week vs last: accuracy, pacing, top mistake tags, suggested adjustment). */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var Plan = G.Plan = {};

  var cache = { n: null, plan: null };
  function plan() {
    var n = (S.data && S.data.settings.planWeeks) || 8;
    var books = ((S.data && S.data.settings.books) || []).slice().sort();
    if (!G.buildPlan) return G.plan || { weeks: [] };
    var key = n + '|' + books.join(',');
    if (cache.n !== key) { cache.n = key; cache.plan = G.buildPlan(n, { books: books }); }
    return cache.plan;
  }
  Plan.plan = plan;
  Plan.totalDays = function () { return plan().weeks.reduce(function (s, w) { return s + w.days.length; }, 0); };
  Plan.weeksCount = function () { return plan().weeks.length; };
  function allDays() { var out = []; plan().weeks.forEach(function (w) { w.days.forEach(function (d) { out.push(Object.assign({ week: w.n }, d)); }); }); return out; }
  Plan.start = function () { return (S.data && S.data.settings.planStart) || U.today(); };
  Plan.endDate = function () { return Plan.dateFor(Plan.totalDays()); };
  Plan.dateFor = function (dayNum) { return U.addDays(Plan.start(), dayNum - 1); };
  Plan.dayNum = function (dateKey) { return U.daysBetween(Plan.start(), dateKey || U.today()) + 1; };
  Plan.currentWeek = function () { var n = Plan.dayNum(); if (n < 1) return 0; return Math.min(Plan.weeksCount(), Math.ceil(n / 7)); };
  Plan.today = function () { var n = Plan.dayNum(); return allDays().find(function (d) { return d.day === n; }) || null; };
  function fmtKey(key, opts) { return U.parseDate(key).toLocaleDateString(undefined, opts || { weekday: 'short', month: 'short', day: 'numeric' }); }
  function isDone(t) { return !!S.data.plan.done[t.id]; }
  function lessonTitle(id) { var l = (G.Data.lessons || []).find(function (x) { return x.id === id; }); return l ? l.title : id; }
  function taskText(t) { return U.esc(t.text).replace(/L-[A-Z]+-\d+/g, function (id) { return U.esc(lessonTitle(id)); }); }
  var TYPE = { diagnostic: ['Diagnostic', ''], study: ['Study', ''], deload: ['Review / de-load', 'good'], mock: ['Mock', 'warn'], review: ['Mock review', 'warn'], winddown: ['Wind-down', 'good'] };

  function taskList(d, compact) {
    return '<ul class="task-list">' + d.tasks.map(function (t) {
      return '<li class="task' + (isDone(t) ? ' done' : '') + '"><label><input type="checkbox" data-task="' + t.id + '"' + (isDone(t) ? ' checked' : '') + '> <span>' + taskText(t) + '</span></label>' +
        (t.ets ? ' <span class="pill ets" title="Official ETS material">ETS</span>' : '') +
        (t.kind === 'book' ? ' <span class="pill book" title="From a book you own (Settings → My books). Log misses in the Error Log.">Book</span>' : '') +
        (t.link ? ' <a class="small" href="' + U.esc(t.link) + '">' + (compact ? 'Go' : 'Open') + ' →</a>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function bindTasks(root) {
    U.$$('[data-task]', root).forEach(function (cb) {
      cb.onchange = function () {
        var id = cb.getAttribute('data-task');
        if (cb.checked) { if (!S.data.plan.done[id]) { S.data.plan.done[id] = new Date().toISOString(); S.addXP(2, 'Plan task'); } }
        else delete S.data.plan.done[id];
        cb.closest('.task').classList.toggle('done', cb.checked);
        S.save();
        var dayEl = cb.closest('[data-day]'); if (dayEl) updateDayMeta(dayEl);
      };
    });
  }
  function updateDayMeta(el) {
    var d = allDays().find(function (x) { return x.id === el.getAttribute('data-day'); }); if (!d) return;
    var n = d.tasks.filter(isDone).length, m = U.$('.day-meta', el); if (m) m.textContent = n + '/' + d.tasks.length;
  }

  /* For the dashboard: {html, bind} */
  Plan.todayInfo = function () {
    var n = Plan.dayNum(), d = Plan.today();
    if (n < 1) {
      var first = allDays()[0];
      return { html: '<p>Your plan starts <b>' + fmtKey(Plan.start(), { weekday: 'long', month: 'long', day: 'numeric' }) + '</b> (in ' + (1 - n) + ' day' + (1 - n === 1 ? '' : 's') + '). Day 1 preview:</p>' + (first ? '<p class="small"><b>' + U.esc(first.title) + '</b></p>' + taskList(first, true) : '') + '<p class="small"><a href="#/plan">Change the start date or open the calendar →</a></p>', bind: bindTasks };
    }
    if (!d) return { html: '<p>The plan is complete. Keep vocab reviews and the error-log retry queue going until test day.</p><p><a href="#/plan">Open the plan</a></p>', bind: function () {} };
    return { html: '<p class="small muted">Week ' + d.week + ' · Day ' + d.day + ' of ' + Plan.totalDays() + ' · <span class="pill ' + (TYPE[d.type] || TYPE.study)[1] + '">' + (TYPE[d.type] || TYPE.study)[0] + '</span></p><p><b>' + U.esc(d.title) + '</b></p>' + (d.note ? '<p class="small muted">' + U.esc(d.note) + '</p>' : '') + '<div data-day="' + d.id + '">' + taskList(d, true) + '</div><p class="small"><a href="#/plan">Full plan →</a></p>', bind: bindTasks };
  };

  /* ---------- Weekly checkpoint ---------- */
  Plan.weekRange = function (k) { // plan week k (1-based) as [from, to] date keys
    var from = U.addDays(Plan.start(), (k - 1) * 7); return [from, U.addDays(from, 6)];
  };
  function rangeFor(offset) { // offset 0 = this week, -1 = last week
    var cw = Plan.currentWeek();
    if (cw >= 1 && Plan.dayNum() <= Plan.totalDays()) { var k = cw + offset; if (k < 1) return null; var r = Plan.weekRange(k); r.label = 'Week ' + k; return r; }
    var to = U.addDays(U.today(), offset * 7), from = U.addDays(to, -6); var rr = [from, to]; rr.label = offset === 0 ? 'Last 7 days' : 'Previous 7 days'; return rr;
  }
  Plan.weekStats = function (range) {
    if (!range) return null;
    var inR = function (iso) { var k = String(iso).slice(0, 10); k = /T/.test(iso) ? U.dateKey(new Date(iso)) : k; return k >= range[0] && k <= range[1]; };
    var att = S.data.attempts.filter(function (a) { return inR(a.date); });
    var errs = S.data.errors.filter(function (e) { return inR(e.date) && e.tags.length && e.source !== 'vocab'; });
    function acc(sec) { var x = att.filter(function (a) { return a.section === sec; }); return x.length ? { acc: x.filter(function (a) { return a.correct; }).length / x.length, n: x.length } : null; }
    var timed = att.filter(function (a) { return a.target; });
    var pace = timed.length ? timed.reduce(function (s, a) { return s + a.timeSec; }, 0) / timed.reduce(function (s, a) { return s + a.target; }, 0) : null;
    var avgT = att.length ? att.reduce(function (s, a) { return s + a.timeSec; }, 0) / att.length : null;
    var tags = U.sortedCounts(U.countBy(errs, function (e) { return e.tags; })).slice(0, 3);
    var mins = Object.keys(S.data.activity).filter(function (k) { return k >= range[0] && k <= range[1]; }).reduce(function (s, k) { return s + S.data.activity[k]; }, 0) / 60;
    return { label: range.label, from: range[0], to: range[1], n: att.length, quant: acc('quant'), verbal: acc('verbal'), pace: pace, avgT: avgT, tags: tags, minutes: Math.round(mins) };
  };
  Plan.adjustments = function (cur, prev) {
    var out = [], fixes = G.taxonomy.fixes || {};
    if (!cur || cur.n < 30) out.push('Volume is low (' + (cur ? cur.n : 0) + ' questions). Aim for 60+ questions a week alongside lessons.');
    ['quant', 'verbal'].forEach(function (s) {
      var c = cur && cur[s], p = prev && prev[s], label = s === 'quant' ? 'Quant' : 'Verbal';
      if (c && p && c.acc < p.acc - 0.05) out.push(label + ' accuracy fell from ' + Math.round(p.acc * 100) + '% to ' + Math.round(c.acc * 100) + '%. Next week: one extra learning-mode set a day on your weakest ' + label + ' subtopic before any timed work.');
      else if (c && c.acc < 0.7) out.push(label + ' accuracy is ' + Math.round(c.acc * 100) + '%. Slow down: untimed learning-mode sets until it passes 75%, then time them.');
    });
    if (cur && cur.pace) {
      if (cur.pace > 1.15) out.push('You average ' + Math.round(cur.pace * 100) + '% of benchmark time. Run timed sets with the 2-minute rule on and practise flagging and moving on.');
      else if (cur.pace < 0.8 && cur.quant && cur.quant.acc < 0.8) out.push('You are fast (' + Math.round(cur.pace * 100) + '% of benchmark) but missing questions: use the spare time to re-read constraints before answering.');
    }
    if (cur && cur.tags.length) out.push('Top mistake tag: "' + cur.tags[0][0] + '". Fix: ' + (fixes[cur.tags[0][0]] || 'review the matching lesson.'));
    if (prev && prev.tags.length && cur && cur.tags.length && prev.tags[0][0] === cur.tags[0][0]) out.push('"' + cur.tags[0][0] + '" was also last week\'s top tag: make its fix a written checklist item on every question this week.');
    if (!out.length) out.push('On track. Keep the plan as written.');
    return out;
  };
  function cell(v, fmt) { return v == null ? '–' : fmt(v); }
  function checkpointHTML() {
    var cur = Plan.weekStats(rangeFor(0)), prev = Plan.weekStats(rangeFor(-1));
    var pctf = function (x) { return Math.round(x.acc * 100) + '% (' + x.n + ')'; };
    var rows = [['Questions answered', cur, prev, function (s) { return s.n; }], ['Study time (min)', cur, prev, function (s) { return s.minutes; }], ['Quant accuracy', cur, prev, function (s) { return cell(s.quant, pctf); }], ['Verbal accuracy', cur, prev, function (s) { return cell(s.verbal, pctf); }],
      ['Avg time / question', cur, prev, function (s) { return cell(s.avgT, U.fmtTime); }], ['Time vs benchmark', cur, prev, function (s) { return cell(s.pace, function (p) { return Math.round(p * 100) + '%'; }); }],
      ['Top mistake tags', cur, prev, function (s) { return s.tags.map(function (t) { return U.esc(t[0]) + ' ×' + t[1]; }).join(', ') || '–'; }]];
    return '<table><thead><tr><th></th><th>' + (cur ? U.esc(cur.label) + ' <span class="tiny muted">' + fmtKey(cur.from) + '–' + fmtKey(cur.to) + '</span>' : 'This week') + '</th><th>' + (prev ? U.esc(prev.label) : 'Last week') + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + (r[1] ? r[3](r[1]) : '–') + '</td><td>' + (r[2] ? r[3](r[2]) : '–') + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<h3>Suggested adjustment</h3><ul>' + Plan.adjustments(cur, prev).map(function (a) { return '<li>' + U.esc(a) + '</li>'; }).join('') + '</ul>' +
      '<div class="row"><button class="btn primary" id="saveCp">Save this checkpoint</button><a class="btn" href="#/progress">Generate study-log entry</a></div>' +
      (S.data.checkpoints.length ? '<h3>Saved checkpoints</h3><table class="small"><thead><tr><th>Saved</th><th>Week</th><th>Q acc</th><th>V acc</th><th>Pace</th><th>Top tag</th></tr></thead><tbody>' + S.data.checkpoints.slice().reverse().map(function (c) {
        return '<tr><td>' + U.niceDate(c.date) + '</td><td>' + U.esc(c.label) + '</td><td>' + cell(c.quant, pctf) + '</td><td>' + cell(c.verbal, pctf) + '</td><td>' + cell(c.pace, function (p) { return Math.round(p * 100) + '%'; }) + '</td><td>' + U.esc(c.tags[0] ? c.tags[0][0] : '–') + '</td></tr>';
      }).join('') + '</tbody></table>' : '');
  }
  function bindCheckpoint(root) {
    var b = U.$('#saveCp', root); if (!b) return;
    b.onclick = function () { var cur = Plan.weekStats(rangeFor(0)); cur.date = new Date().toISOString(); S.data.checkpoints.push(Object.assign({ id: U.uid('cp') }, cur)); S.save(); U.toast('Checkpoint saved.', 'good'); G.rerender(); };
  }

  /* ---------- Diagnostic ---------- */
  function diagnosticView(main) {
    var qs = G.Data.diagnostic || [], meta = G.diagnostic || {};
    if (!qs.length) { main.innerHTML = '<div class="card"><p>Diagnostic data not loaded.</p></div>'; return; }
    var nq = qs.filter(function (q) { return q.section === 'quant'; }).length;
    main.innerHTML = '<div class="page-head"><div><h1>Baseline diagnostic</h1><p>' + qs.length + ' questions (' + nq + ' Quant, ' + (qs.length - nq) + ' Verbal) · ' + (meta.minutes || 34) + ' minutes · Test Mode</p></div></div>' +
      (S.data.diagnosticDone ? '<div class="callout">You finished the diagnostic on ' + U.niceDate(S.data.diagnosticDone) + '. Retaking it is fine, but the first result is your baseline.</div>' : '') +
      '<div class="card"><ul><li>Work at your natural pace; the timer measures your baseline time per question.</li><li>No feedback until you submit; then tag every miss and guess.</li><li>The calculator is available, as on the Quant sections.</li><li>Results seed the weakness tracker and the pacing chart on the Dashboard.</li></ul><button class="btn primary" id="goDiag">Start the diagnostic</button></div>';
    U.$('#goDiag', main).onclick = function () {
      main.innerHTML = ''; var holder = document.createElement('div'); main.appendChild(holder);
      new G.Session({ container: holder, title: 'Baseline diagnostic', questions: qs, mode: 'test', timeLimit: (meta.minutes || 34) * 60, kind: 'diagnostic',
        onFinish: function () { if (!S.data.diagnosticDone) S.data.diagnosticDone = new Date().toISOString(); S.addXP(30, 'Diagnostic'); S.checkBadges(); S.save(); } });
    };
  }

  /* ---------- Plan page ---------- */
  G.Views.plan = function (main, parts) {
    if (parts[0] === 'diagnostic') return diagnosticView(main);
    var P = plan(), cw = Plan.currentWeek(), n = Plan.dayNum();
    var showWeek = parts[0] === 'checkpoint' ? null : (parseInt(parts[0], 10) || Math.max(1, Math.min(P.weeks.length, cw || 1)));
    if (showWeek && showWeek > P.weeks.length) showWeek = P.weeks.length;
    var days = allDays(), doneN = days.reduce(function (s, d) { return s + d.tasks.filter(isDone).length; }, 0), totalN = days.reduce(function (s, d) { return s + d.tasks.length; }, 0);
    var total = Plan.totalDays();
    var h = '<div class="page-head"><div><h1>' + U.esc(lengthLabel()) + ' study plan</h1><p>' + doneN + '/' + totalN + ' tasks done · ' + fmtKey(Plan.start()) + ' – ' + fmtKey(Plan.endDate()) + ' · ' +
      (n < 1 ? 'starts in ' + (1 - n) + ' day' + (1 - n === 1 ? '' : 's') : n > total ? 'finished' : 'today is Day ' + n + ' (Week ' + cw + ')') + '</p></div>' +
      '<div class="row"><label for="plen" class="small">Plan length</label><select id="plen">' + (G.planLengths || []).map(function (o) { return '<option value="' + o.weeks + '"' + (o.weeks === P.weeks.length ? ' selected' : '') + '>' + U.esc(o.label) + '</option>'; }).join('') + '</select>' +
      '<label for="pstart" class="small">Start date</label><input type="date" id="pstart" value="' + Plan.start() + '"></div></div>' +
      (G.Review ? G.Review.banner() : '') + testDateNote() +
      '<div class="callout ets small"><b>' + U.esc(P.principle || '') + '</b> Tasks marked <span class="pill ets">ETS</span> use official material (PowerPrep Online, the Official Guide and official practice books). ' +
        ((S.data.settings.books || []).length ? 'Tasks marked <span class="pill book">Book</span> name a chapter in a book you own; log those misses in the Error Log.' : 'Own prep books? Tick them in <a href="#/progress">Progress → Settings → My books</a> and the plan names the chapter to do each day.') + '</div>' +
      '<div class="tabs" role="tablist">' + P.weeks.map(function (w) { return '<a role="tab" class="tab' + (w.n === showWeek ? ' active' : '') + '" aria-selected="' + (w.n === showWeek) + '" href="#/plan/' + w.n + '">W' + w.n + (w.n === cw ? ' •' : '') + '</a>'; }).join('') +
      '<a role="tab" class="tab' + (showWeek === null ? ' active' : '') + '" href="#/plan/checkpoint">Weekly checkpoint</a></div>';
    if (showWeek === null) {
      h += '<section class="card"><h2>Weekly checkpoint</h2><p class="small muted">This week vs last on accuracy, pacing and mistake tags, with a suggested adjustment. Best done on the de-load day.</p>' + checkpointHTML() + '</section>';
      main.innerHTML = h; bindCheckpoint(main); bindStart(main); return;
    }
    var w = P.weeks[showWeek - 1];
    var wDone = w.days.reduce(function (s, d) { return s + d.tasks.filter(isDone).length; }, 0), wTot = w.days.reduce(function (s, d) { return s + d.tasks.length; }, 0);
    h += '<section class="card"><div class="row between"><div><h2 style="margin:0">Week ' + w.n + ': ' + U.esc(w.title || '') + '</h2><p class="small muted" style="margin:0">' + U.esc(w.phase || '') + ' · ' + fmtKey(Plan.dateFor(w.days[0].day)) + ' – ' + fmtKey(Plan.dateFor(w.days[w.days.length - 1].day)) + '</p></div><div style="min-width:160px"><div class="bar"><span style="width:' + U.pct(wDone, wTot) + '%"></span></div><span class="tiny">' + wDone + '/' + wTot + ' tasks</span></div></div></section>';
    h += '<div class="plan-days">' + w.days.map(function (d) {
      var dk = Plan.dateFor(d.day), isToday = d.day === n, ty = TYPE[d.type] || TYPE.study;
      return '<section class="card plan-day' + (isToday ? ' today' : '') + (d.type === 'deload' ? ' deload' : '') + '" data-day="' + d.id + '"' + (isToday ? ' aria-current="date"' : '') + '>' +
        '<div class="row between"><div><span class="small muted">Day ' + d.day + ' · ' + fmtKey(dk) + (isToday ? ' · <b>today</b>' : '') + '</span><h3 style="margin:2px 0">' + U.esc(d.title) + '</h3></div><div><span class="pill ' + ty[1] + '">' + ty[0] + '</span> <span class="small day-meta">' + d.tasks.filter(isDone).length + '/' + d.tasks.length + '</span></div></div>' +
        (d.note ? '<p class="small muted">' + U.esc(d.note) + '</p>' : '') + taskList(d) + '</section>';
    }).join('') + '</div>';
    main.innerHTML = h; bindTasks(main); bindStart(main);
    var t = U.$('.plan-day.today', main); if (t && showWeek === cw) setTimeout(function () { t.scrollIntoView({ block: 'center' }); }, 50);
  };
  function lengthLabel() { var o = (G.planLengths || []).find(function (x) { return x.weeks === Plan.weeksCount(); }); return o ? o.label.replace(/ \(.*\)/, '') : Plan.weeksCount() + '-week'; }
  Plan.lengthLabel = lengthLabel;
  // Suggest the plan length that ends closest to (but not after) the test date.
  Plan.suggestWeeks = function (start, testDate) {
    if (!testDate || !start) return null;
    var days = U.daysBetween(start, testDate); // the plan's last day should be the day before the test
    var fit = (G.planLengths || []).filter(function (o) { return o.weeks * 7 <= days; });
    return fit.length ? fit[fit.length - 1].weeks : (G.planLengths || [])[0] ? G.planLengths[0].weeks : null;
  };
  function testDateNote() {
    var td = S.data.settings.testDate; if (!td) return '';
    var end = Plan.endDate(), gap = U.daysBetween(end, td);
    if (gap === 1) return '<div class="callout good small">Your plan ends the day before your test (' + fmtKey(td) + ').</div>';
    if (gap < 1) return '<div class="callout warn small">This plan ends on ' + fmtKey(end) + ', after your test date (' + fmtKey(td) + '). Pick a shorter plan or an earlier start date.</div>';
    return '<div class="callout small">Your plan ends ' + fmtKey(end) + ', ' + (gap - 1) + ' day' + (gap === 2 ? '' : 's') + ' before your test (' + fmtKey(td) + '). Keep vocab and error-log reviews going in the gap, or move the start date later.</div>';
  }
  function bindStart(main) {
    var sel = U.$('#plen', main);
    if (sel) sel.onchange = function () { S.data.settings.planWeeks = parseInt(sel.value, 10) || 8; S.save(); U.toast('Plan length: ' + lengthLabel() + '. Ticked tasks are kept by day number.', 'good'); location.hash = '#/plan'; G.rerender(); };
    var inp = U.$('#pstart', main); if (!inp) return;
    inp.onchange = function () { if (!/^\d{4}-\d{2}-\d{2}$/.test(inp.value)) return; S.data.settings.planStart = inp.value; S.save(); U.toast('Plan start set to ' + fmtKey(inp.value) + '.', 'good'); G.rerender(); };
  }
})(window.GRE);
