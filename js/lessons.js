/* lessons.js — Learn page: lesson index (Quant / Verbal / AWA) and the lesson renderer:
   Definition → Explanation → Key rules → Worked examples → Common traps → Practice → Takeaway. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;

  function lessonsFor(section) { return G.Data.lessons.filter(function (l) { return l.section === section; }); }

  function indexView(main, section) {
    var tax = G.taxonomy.curriculum;
    section = section || 'quant';
    var h = '<div class="page-head"><div><h1>Learn</h1><p>' + G.Data.lessons.length + ' lessons. Each ends with a practice set and a takeaway card.</p></div></div>' +
      '<div class="tabs" role="tablist">' + ['quant', 'verbal', 'awa'].map(function (s) {
        return '<a class="tab" role="tab" aria-selected="' + (s === section) + '" href="#/learn?s=' + s + '">' + tax[s].label + '</a>';
      }).join('') + '</div>';
    var ls = lessonsFor(section);
    var read = S.data.lessonsRead;
    h += '<div class="grid grid-2">' + Object.keys(tax[section].domains).map(function (d) {
      var dl = ls.filter(function (l) { return l.domain === d; });
      if (!dl.length) return '';
      var done = dl.filter(function (l) { return read[l.id]; }).length;
      return '<section class="card"><div class="row between"><h2 style="margin:0">' + U.esc(tax[section].domains[d].label) + '</h2><span class="small muted">' + done + '/' + dl.length + ' read</span></div><div class="lesson-list" style="margin-top:8px">' +
        dl.map(function (l) { return '<a href="#/learn/' + l.id + '"><span class="done-dot' + (read[l.id] ? ' on' : '') + '" aria-hidden="true"></span>' + U.esc(l.title) + (read[l.id] ? '<span class="sr-only"> (read)</span>' : '') + '</a>'; }).join('') + '</div></section>';
    }).join('') + '</div>';
    if (section === 'awa') h += '<p><a class="btn primary" href="#/awa">Open the AWA writing module →</a></p>';
    main.innerHTML = h;
  }

  function lessonView(main, l) {
    var all = G.Data.lessons, i = all.indexOf(l), prev = all[i - 1], next = all[i + 1];
    var practiceHref = l.practice ? '#/practice?' + l.practice :
      (G.Data.questions.some(function (q) { return q.subtopic === l.subtopic; }) ? '#/practice?go=1&mode=learn&subtopic=' + l.subtopic + '&count=8&title=' + encodeURIComponent(l.title) :
        l.section === 'awa' ? '#/awa' : '#/practice?go=1&mode=learn&domain=' + l.domain + '&count=8');
    var h = '<nav class="small" aria-label="Breadcrumb"><a href="#/learn?s=' + l.section + '">Learn</a> › ' + U.esc(G.domainLabel(l.section, l.domain)) + '</nav>' +
      '<article class="lesson card"><h1>' + U.esc(l.title) + '</h1>' +
      '<section><h2>Definition</h2><p class="def">' + U.fmt(l.definition) + '</p></section>' +
      '<section><h2>Explanation</h2>' + U.fmtBlock(l.explanation) + '</section>' +
      '<section><h2>Key rules & formulas</h2><ul>' + l.rules.map(function (r) { return '<li>' + U.fmt(r) + '</li>'; }).join('') + '</ul></section>' +
      (l.figure ? '<div class="figure">' + l.figure + '</div>' : '') +
      '<section><h2>Worked examples</h2>' + l.examples.map(function (x, k) {
        return '<div class="worked"><p><b>Example ' + (k + 1) + '.</b> ' + U.fmt(x.problem) + '</p>' +
          '<details class="solution"><summary>Show step-by-step solution</summary>' + U.fmtBlock(x.steps) + '<div class="fast"><b>Fastest method:</b> ' + U.fmt(x.fast) + '</div></details></div>';
      }).join('') + '</section>' +
      '<section><h2>Common traps</h2><ul>' + l.traps.map(function (t) { return '<li>' + U.fmt(t) + '</li>'; }).join('') + '</ul></section>' +
      (l.ets ? '<div class="callout ets small"><b>Official ETS calibration:</b> ' + U.fmt(l.ets) + '</div>' : '') +
      '<section><h2>Practice</h2><p><a class="btn primary" href="' + practiceHref + '">Practice this topic →</a></p></section>' +
      '<div class="takeaway">Takeaway: ' + U.fmt(l.takeaway) + '</div>' +
      '<div class="row between" style="margin-top:16px"><span>' + (prev ? '<a href="#/learn/' + prev.id + '">← ' + U.esc(prev.title) + '</a>' : '') + '</span>' +
      '<button class="btn ' + (S.data.lessonsRead[l.id] ? '' : 'good') + '" id="markRead">' + (S.data.lessonsRead[l.id] ? '✓ Read' : 'Mark as read (+5 XP)') + '</button>' +
      '<span>' + (next ? '<a href="#/learn/' + next.id + '">' + U.esc(next.title) + ' →</a>' : '') + '</span></div></article>';
    main.innerHTML = h;
    U.$('#markRead', main).onclick = function () {
      if (S.data.lessonsRead[l.id]) return;
      S.data.lessonsRead[l.id] = new Date().toISOString(); S.addXP(5, 'Lesson ' + l.id); S.checkBadges(); S.save();
      this.textContent = '✓ Read'; this.classList.remove('good');
    };
  }

  G.Views.learn = function (main, parts, query) {
    if (parts[0]) {
      var l = G.Data.lessons.find(function (x) { return x.id === parts[0]; });
      if (l) return lessonView(main, l);
    }
    indexView(main, query.s);
  };
})(window.GRE);
