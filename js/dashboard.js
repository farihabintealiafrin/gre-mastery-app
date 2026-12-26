/* dashboard.js — today's plan, streak/XP/badges, mastery bars, weakness tracker,
   accuracy by domain, pacing vs benchmark, top mistake tags, mock score history. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var D = G.Dashboard = {};

  D.masteryHTML = function (section) {
    var tax = G.taxonomy.curriculum[section];
    var by = S.statsBy(S.data.attempts, function (a) { return a.subtopic; });
    var counts = U.countBy(G.Data.questions, function (q) { return q.subtopic; });
    return Object.keys(tax.domains).map(function (d) {
      var subs = Object.keys(tax.domains[d].subtopics).filter(function (s) { return counts[s]; });
      if (!subs.length) return '';
      return '<h4 class="small muted" style="margin:12px 0 4px">' + U.esc(tax.domains[d].label) + '</h4>' + subs.map(function (s) {
        var o = by[s], acc = o ? Math.round(o.acc * 100) : 0;
        var cls = !o ? '' : o.n >= 5 && o.acc < 0.8 ? 'bad' : o.acc >= 0.8 ? 'good' : 'warn';
        return '<div class="mastery-row"><a href="#/practice?go=1&mode=learn&subtopic=' + s + '&count=10&title=' + encodeURIComponent(tax.domains[d].subtopics[s]) + '">' + U.esc(tax.domains[d].subtopics[s]) + '</a>' +
          '<div class="bar ' + cls + '" role="img" aria-label="' + acc + '% accuracy"><span style="width:' + (o ? Math.max(3, acc) : 0) + '%"></span></div><span class="small muted right">' + (o ? acc + '% · ' + o.n : '—') + '</span></div>';
      }).join('');
    }).join('');
  };

  G.Views.dashboard = function (main) {
    var d = S.data, lv = S.level();
    var att = d.attempts;
    var q = att.filter(function (a) { return a.section === 'quant'; }), v = att.filter(function (a) { return a.section === 'verbal'; });
    var accStr = function (arr) { return arr.length ? U.pct(arr.filter(function (a) { return a.correct; }).length, arr.length) + '%' : '—'; };
    var due = G.Vocab && G.Vocab.dueCount ? G.Vocab.dueCount() : 0;
    var newLeft = G.Vocab && G.Vocab.newLeft ? G.Vocab.newLeft() : 0;
    var h = '<div class="page-head"><div><h1>Dashboard</h1><p>' + greeting() + '</p></div>' +
      '<div class="row"><a class="btn primary" href="#/plan">Today\'s plan</a><a class="btn" href="#/practice">Practice</a></div></div>' + G.backupBanner() + G.Review.banner() + G.Review.ruleCard();
    if (!d.diagnosticDone) h += '<div class="callout"><b>Start here:</b> take the 20-question baseline diagnostic (Plan → Day 1). It seeds the weakness tracker and measures your natural pace. <a href="#/plan/diagnostic">Start the diagnostic →</a></div>';
    h += '<div class="grid grid-4">' +
      G.statCard('Streak', '🔥 ' + S.streakAlive() + ' days', 'best ' + d.streak.best + ' · rest-day freeze ' + (S.freezeAvailable() ? 'available' : 'used this week')) +
      G.statCard('Level ' + lv.level, d.xp + ' XP', '<div class="bar" style="margin-top:6px"><span style="width:' + U.pct(lv.into, lv.need) + '%"></span></div><span class="tiny">' + (lv.need - lv.into) + ' XP to level ' + (lv.level + 1) + '</span>') +
      G.statCard('Quant / Verbal accuracy', accStr(q) + ' / ' + accStr(v), q.length + ' / ' + v.length + ' questions') +
      G.statCard('Vocab due', due + ' cards', newLeft + ' new words left today · <a href="#/vocab/quiz">quiz me</a>') + '</div>';
    // today's plan
    var today = G.Plan && G.Plan.todayInfo ? G.Plan.todayInfo() : null;
    h += '<div class="grid grid-2"><section class="card"><h2>Today\'s plan</h2>' + (today ? today.html : '<p class="muted">Plan not loaded.</p>') + '</section>';
    // weakness tracker
    var weak = S.weakSubtopics();
    var tags = S.topTags(25).list.slice(0, 3);
    h += '<section class="card"><h2>Weakness tracker</h2>' + (weak.length ? '<ul class="small">' + weak.slice(0, 6).map(function (w) {
      return '<li><b>' + U.esc(G.labelFor(w.subtopic)) + '</b>: ' + Math.round(w.acc * 100) + '% over ' + w.n + ' attempts</li>';
    }).join('') + '</ul>' : '<p class="small muted">No weak subtopics yet (flagged when accuracy &lt; 80% with 5+ attempts).</p>') +
      '<h3 class="small">Top mistake tags (last 25)</h3>' + (tags.length ? '<ol class="small">' + tags.map(function (t) { return '<li><a href="#/errors?tag=' + encodeURIComponent(t[0]) + '">' + U.esc(t[0]) + '</a> × ' + t[1] + ' — <span class="muted">' + U.esc(G.taxonomy.fixes[t[0]] || '') + '</span></li>'; }).join('') + '</ol>' : '<p class="small muted">Tag your misses to see patterns.</p>') +
      ((weak.length || tags.length) ? '<a class="btn primary sm" href="#/practice">Fix my weaknesses →</a>' : '') + '</section></div>';
    // accuracy by domain + pacing
    var byDom = S.statsBy(att, function (a) { return a.section + '|' + a.domain; });
    var domRows = Object.keys(byDom).sort().map(function (k) {
      var o = byDom[k], p = k.split('|');
      return '<div class="mastery-row"><span>' + U.esc(G.domainLabel(p[0], p[1])) + '</span><div class="bar ' + (o.acc >= .8 ? 'good' : o.acc >= .6 ? 'warn' : 'bad') + '"><span style="width:' + Math.round(o.acc * 100) + '%"></span></div><span class="small muted right">' + Math.round(o.acc * 100) + '% · ' + o.n + '</span></div>';
    }).join('');
    var byFmt = S.statsBy(att, function (a) { return a.format; });
    var paceVals = Object.keys(byFmt).map(function (f) { return { label: f.replace('numeric-fraction', 'frac').replace('rc-select-sentence', 'rc-sel'), value: Math.round(byFmt[f].avg), ref: Math.round(byFmt[f].avgTarget) }; });
    h += '<div class="grid grid-2"><section class="card"><h2>Accuracy by domain</h2>' + (domRows || '<p class="muted small">Answer some questions to see this.</p>') + '</section>' +
      '<section class="card"><h2>Pacing vs benchmark</h2>' + (paceVals.length ? U.barChart({ values: paceVals, unit: 's', label: 'Average seconds per question by format' }) + '<p class="small muted">Bars = your average seconds per question by format; dashed line = benchmark.</p>' + calcOveruse() : '<p class="muted small">Your time per question appears here after a few sets.</p>') + '</section></div>';
    // mocks + badges (above topic mastery)
    h += goalGap();
    var mocks = d.mocks.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    h += '<div class="grid grid-2"><section class="card"><h2>Mock score history</h2>' + (mocks.length ? U.lineChart({
      labels: mocks.map(function (m) { return (m.source === 'app' ? 'App ' : 'PP ') + m.date.slice(5, 10); }), min: 130, max: 170,
      series: [{ name: 'Verbal', color: 'var(--chart-1)', points: mocks.map(function (m) { return m.verbal || null; }) }, { name: 'Quant', color: 'var(--chart-2)', points: mocks.map(function (m) { return m.quant || null; }) }]
    }) : '<p class="muted small">Take a full simulation or log a PowerPrep score on the <a href="#/simulator">Simulator</a> page.</p>') + '</section>' +
      '<section class="card"><h2>Badges</h2><div class="row">' + G.badges.map(function (b) {
        var got = d.badges[b.id];
        return '<span class="pill ' + (got ? 'good' : '') + '" title="' + U.esc(b.desc) + '" style="' + (got ? '' : 'opacity:.55') + '">' + b.icon + ' ' + U.esc(b.name) + '</span>';
      }).join('') + '</div><p class="small muted" style="margin-top:8px">Hover a badge for how to earn it. XP: more for harder questions, +4 when correct under target time, +3 for tagging each miss.</p></section></div>';
    // mastery
    h += '<section class="card"><div class="row between"><h2 style="margin:0">Topic mastery</h2><span class="small muted">accuracy · attempts (red = weak: &lt; 80% with 5+ attempts)</span></div><div class="grid grid-2"><div>' + D.masteryHTML('quant') + '</div><div>' + D.masteryHTML('verbal') + '</div></div></section>';
    main.innerHTML = h;
    if (today && today.bind) today.bind(main);
  };
  function calcOveruse() {
    var q = S.data.attempts.filter(function (a) { return a.section === 'quant'; });
    if (!q.length) return '';
    var opened = q.filter(function (a) { return a.calcOpens > 0; }).length, heavy = q.filter(function (a) { return a.calcOpens >= 2; }).length;
    var rate = U.pct(opened, q.length);
    return '<p class="small">Calculator opened on ' + rate + '% of Quant questions' + (heavy ? ' (' + heavy + ' with 2+ opens)' : '') + '. ' +
      (rate > 40 ? '<span class="pill bad">Calculator overuse</span> Most GRE Quant is faster by estimation or factoring.' : '<span class="pill good">healthy</span>') + '</p>';
  }
  function greeting() {
    var hr = new Date().getHours(), st = S.data.settings, d = st.testDate;
    var nm = st.displayName ? ', ' + U.esc(st.displayName) : '';
    var s = (hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening') + nm + '.';
    if (d) { var days = U.daysBetween(U.today(), d); if (days >= 0) s += ' ' + days + ' days to test day.'; }
    var t = G.targetsText ? G.targetsText() : '';
    return s + (t ? ' Target: ' + U.esc(t) + '.' : ' <a href="#/progress">Set your target scores</a>.');
  }
  // Latest mock vs the user's own targets
  function goalGap() {
    var st = S.data.settings; if (!st.targetQuant && !st.targetVerbal) return '';
    var mocks = S.data.mocks.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var last = mocks[mocks.length - 1];
    function row(label, target, got) {
      if (!target) return '';
      var gap = got ? got - target : null;
      return '<div class="mastery-row"><span>' + label + '</span><div class="bar ' + (gap == null ? '' : gap >= 0 ? 'good' : gap >= -3 ? 'warn' : 'bad') + '"><span style="width:' + (got ? Math.max(3, Math.min(100, (got - 130) / 40 * 100)) : 0) + '%"></span></div><span class="small muted right">' + (got ? got : '–') + ' / ' + target + (gap == null ? '' : ' (' + (gap >= 0 ? '+' : '') + gap + ')') + '</span></div>';
    }
    return '<section class="card"><h2>Goal tracker</h2>' + (last ? '<p class="small muted">Latest mock (' + (last.source === 'app' ? 'in-app' : 'official') + ', ' + U.niceDate(last.date) + ') vs your targets.</p>' : '<p class="small muted">Take a full simulation or log an official practice-test score to see your gap.</p>') +
      row('Quant', st.targetQuant, last && last.quant) + row('Verbal', st.targetVerbal, last && last.verbal) +
      '<p class="small"><a href="#/progress">Change targets</a> · <a href="#/simulator">Simulator</a></p></section>';
  }
})(window.GRE);
