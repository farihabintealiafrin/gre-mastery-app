/* advice.js — Advice page: next steps picked from the learner's own progress, then general advice.
   All text lives in data/advice.js. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var A = G.Advice = {};
  var TESTS = {
    noDiagnostic: function (d) { return !d.diagnosticDone; },
    reviewDue: function () { return G.Review.isDue(); },
    untagged: function (d) { return d.errors.filter(function (e) { return !e.tags.length; }).length >= 3; },
    retry: function () { return G.ErrorLog.retryQueue().length >= 3; },
    vocabDue: function () { return G.Vocab.dueCount() >= 60; },
    officialMock: function (d) {
      var td = d.settings.testDate; if (!td) return false;
      var left = U.daysBetween(U.today(), td);
      return left > 3 && left <= 35 && !d.mocks.some(function (m) { return m.source !== 'app'; });
    },
    noTiming: function (d) { return d.attempts.length >= 60 && !d.sessions.some(function (s) { return s.mode === 'test' && s.kind !== 'diagnostic'; }); },
    noEssay: function (d) { return d.attempts.length >= 100 && !d.essays.length; },
    noTestDate: function (d) { return !d.settings.testDate; },
    always: function () { return true; }
  };
  // Up to three next steps; "on track" shows only when nothing else applies
  A.next = function () {
    var hit = G.advice.next.filter(function (n) { return TESTS[n.when] && TESTS[n.when](S.data); });
    return hit.length > 1 ? hit.filter(function (n) { return n.when !== 'always'; }).slice(0, 3) : hit;
  };
  A.TESTS = TESTS;
  function ext(url, label) { return '<a href="' + U.esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>'; }

  G.Views.advice = function (main) {
    var a = G.advice, t = a.together;
    main.innerHTML = '<div class="page-head"><div><h1>Advice</h1><p>What helps on the GRE, what does not, and where to study with others.</p></div><a class="btn" href="#/advice" id="toTogether">Study with others</a></div>' +
      '<section class="card" id="nextSteps"><h2>Your next steps</h2><p class="small muted">Picked from your progress in this browser.</p><ol class="next-steps">' + A.next().map(function (n) { return '<li><span>' + U.esc(n.text) + '</span> <a class="btn sm" href="' + U.esc(n.link) + '">' + U.esc(n.label) + '</a></li>'; }).join('') + '</ol></section>' +
      a.groups.map(function (g) {
        return '<section class="card advice ' + g.kind + '"><h2>' + U.esc(g.title) + '</h2><div class="grid grid-2">' + g.items.map(function (x) {
          return '<div class="advice-item"><h3>' + U.esc(x.t) + '</h3><p class="small">' + U.esc(x.d) + (x.link ? ' <a href="' + U.esc(x.link) + '">' + U.esc(x.label) + '</a>' : '') + (x.url ? ' ' + ext(x.url, U.esc(x.src)) : '') + '</p></div>';
        }).join('') + '</div></section>';
      }).join('') +
      '<section class="card" id="together" tabindex="-1"><h2>' + U.esc(t.title) + '</h2><p>' + U.esc(t.intro) + '</p><div class="res-list">' + t.places.map(function (p) {
        return '<div class="res-item"><div class="row between"><b>' + ext(p.url, U.esc(p.name)) + '</b><span><span class="pill info">' + U.esc(p.video) + '</span> <span class="pill">' + U.esc(p.cost) + '</span></span></div><p class="small" style="margin:4px 0 0">' + U.esc(p.d) + '</p></div>';
      }).join('') + '</div><h3>' + U.esc(t.recipeTitle) + '</h3><ol class="small">' + t.recipe.map(function (r) { return '<li>' + U.esc(r) + '</li>'; }).join('') + '</ol><p class="small muted">' + U.esc(t.note) + ' Links and prices checked ' + U.esc(a.checked) + '; they can change.</p></section>';
    U.$('#toTogether', main).onclick = function (e) { e.preventDefault(); var s = U.$('#together', main); s.scrollIntoView({ block: 'start' }); s.focus({ preventScroll: true }); };
  };
})(window.GRE);
