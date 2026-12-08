/* tools.js — Free resources page and the Tools page: formula sheet, mental-math sprint,
   search (lessons, vocab, questions) and saved questions. Content comes from data/resources.js
   and data/formulas.js; mental-math items are generated, not stored. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var T = G.Tools = {};

  /* ---------- Free resources ---------- */
  G.Views.resources = function (main) {
    main.innerHTML = '<div class="page-head"><div><h1>Free official resources</h1><p>Legitimate free material to use alongside this app. Links checked ' + U.esc(G.resourcesChecked || '') + '.</p></div></div>' +
      '<div class="callout ets small"><b>App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty.</b><ul>' + (G.resourceNotes || []).map(function (n) { return '<li>' + U.esc(n) + '</li>'; }).join('') + '</ul></div>' +
      (G.resources || []).map(function (g) {
        return '<section class="card"><h2>' + U.esc(g.group) + '</h2><div class="res-list">' + g.items.map(function (r) {
          return '<div class="res-item"><div class="row between"><a href="' + U.esc(r.url) + '" target="_blank" rel="noopener noreferrer"><b>' + U.esc(r.name) + '</b> ↗</a><span class="pill ' + (/^Free/.test(r.cost) ? 'good' : 'warn') + '">' + U.esc(r.cost) + '</span></div>' +
            '<p class="small" style="margin:4px 0">' + U.esc(r.what) + '</p>' + (r.when ? '<p class="tiny muted" style="margin:0">When: ' + U.esc(r.when) + '</p>' : '') + '</div>';
        }).join('') + '</div></section>';
      }).join('') +
      '<p class="small muted">Links open in a new tab and need an internet connection; everything else in the app works offline.</p>';
  };

  /* ---------- Tools page ---------- */
  var TABS = [['formulas', 'Formula sheet'], ['mental', 'Mental math sprint'], ['search', 'Search'], ['saved', 'Saved questions']];
  G.Views.tools = function (main, parts, query) {
    var tab = parts[0] || 'formulas';
    var h = '<div class="page-head"><div><h1>Tools</h1><p>Quick references and drills.</p></div></div><div class="tabs" role="tablist">' +
      TABS.map(function (t) { return '<a role="tab" class="tab' + (t[0] === tab ? ' active' : '') + '" aria-selected="' + (t[0] === tab) + '" href="#/tools/' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div><div id="toolBody"></div>';
    main.innerHTML = h;
    var body = U.$('#toolBody', main);
    if (tab === 'mental') mental(body); else if (tab === 'search') search(body, query.q || ''); else if (tab === 'saved') saved(body); else formulas(body);
  };

  function formulas(body) {
    body.innerHTML = '<div class="row between no-print"><p class="small muted">Cover the right column and recall each rule. Print it (Ctrl/Cmd + P) for a one-page review.</p><label class="row small"><input type="checkbox" id="fHide"> Hide notes (self-test)</label></div>' +
      '<div class="formula-grid">' + (G.formulas || []).map(function (sec) {
        return '<section class="card formula-card"><h2>' + U.esc(sec.title) + '</h2><table class="formula-table"><tbody>' + sec.rows.map(function (r) {
          return '<tr><td>' + U.esc(r[0]) + '</td><td class="muted small fnote">' + U.esc(r[1] || '') + '</td></tr>';
        }).join('') + '</tbody></table></section>';
      }).join('') + '</div>';
    U.$('#fHide', body).onchange = function () { body.classList.toggle('hide-notes', this.checked); };
  }

  /* ---------- Mental math sprint ---------- */
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  var FRAC = [[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [1, 8, 12.5], [3, 8, 37.5], [5, 8, 62.5], [7, 8, 87.5], [1, 20, 5], [1, 25, 4], [1, 10, 10], [3, 20, 15], [7, 20, 35], [1, 40, 2.5], [9, 10, 90]];
  var GEN = [
    function () { var f = pick(FRAC); return { q: f[0] + '/' + f[1] + ' as a percent', a: f[2], unit: '%' }; },
    function () { var p = pick([5, 10, 15, 20, 25, 30, 40, 75, 12.5]), n = pick([40, 60, 80, 120, 160, 240, 360, 400]); return { q: p + '% of ' + n, a: Math.round(p * n) / 100 }; },
    function () { var n = rnd(11, 25); return { q: n + '²', a: n * n }; },
    function () { var b = pick([2, 3, 5]), e = b === 2 ? rnd(5, 10) : b === 3 ? rnd(2, 5) : rnd(2, 4); return { q: b + '^' + e, a: Math.pow(b, e) }; },
    function () { var a = rnd(12, 98); return { q: a + ' × 11', a: a * 11 }; },
    function () { var a = rnd(12, 96) * 2; return { q: a + ' × 5', a: a * 5 }; },
    function () { var a = rnd(3, 39) * 4; return { q: a + ' × 25', a: a * 25 }; },
    function () { var a = rnd(13, 49), b = rnd(3, 9); return { q: a + ' × ' + b, a: a * b }; },
    function () { var b = rnd(6, 15), a = b * rnd(6, 15); return { q: a + ' ÷ ' + b, a: a / b }; },
    function () { var a = rnd(101, 499), b = rnd(57, 299); return { q: a + ' − ' + b, a: a - b }; },
    function () { var x = pick([0.2, 0.25, 0.4, 0.5, 0.75, 1.5, 2.5]), n = pick([12, 16, 24, 36, 48]); return { q: x + ' × ' + n, a: Math.round(x * n * 100) / 100 }; },
    function () { var n = pick([16, 25, 36, 49, 64, 81, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625]); return { q: '√' + n, a: Math.round(Math.sqrt(n)) }; },
    function () { var old = pick([40, 50, 80, 120, 200, 250]), pct = pick([10, 20, 25, 50, 60]), up = Math.random() < 0.5, nw = up ? old * (1 + pct / 100) : old * (1 - pct / 100); return { q: (up ? 'Up' : 'Down') + ' from ' + old + ' to ' + nw + ': percent change (number only)', a: pct }; }
  ];
  function mental(body) {
    var hist = S.data.mental || [], best = hist.reduce(function (m, x) { return Math.max(m, x.correct); }, 0);
    body.innerHTML = '<section class="card"><h2>Mental math sprint</h2><p>Three minutes, no calculator: fraction↔percent, percents of numbers, squares, powers, quick products and roots. Builds the "could I do this by hand faster?" habit that keeps Quant pacing near 1:45.</p>' +
      '<p class="small muted">Best: ' + best + ' correct · runs: ' + hist.length + (hist.length ? ' · last: ' + hist[hist.length - 1].correct + '/' + hist[hist.length - 1].total : '') + '</p><button class="btn primary" id="mmGo">Start (3:00)</button></section><div id="mmArea"></div>';
    U.$('#mmGo', body).onclick = function () { run(U.$('#mmArea', body), 180); };
  }
  function run(area, secs) {
    var left = secs, correct = 0, total = 0, item = null, misses = [];
    area.innerHTML = '<section class="card mm"><div class="row between"><b id="mmTime" aria-live="off"></b><span id="mmScore" class="small"></span></div>' +
      '<p class="mm-q" id="mmQ" aria-live="polite"></p><form id="mmF" class="row"><label class="sr-only" for="mmA">Answer</label><input id="mmA" inputmode="decimal" autocomplete="off" style="max-width:160px"><button class="btn primary">Enter</button><button type="button" class="btn ghost" id="mmSkip">Skip</button></form><p id="mmFb" class="small" aria-live="polite"></p></section>';
    var inp = U.$('#mmA', area);
    function next() { item = pick(GEN)(); U.$('#mmQ', area).textContent = item.q + ' = ?'; inp.value = ''; inp.focus(); }
    function score() { U.$('#mmScore', area).textContent = correct + ' / ' + total + ' correct'; }
    function tick() { U.$('#mmTime', area).textContent = '⏱ ' + U.fmtTime(left); }
    U.$('#mmF', area).onsubmit = function (e) {
      e.preventDefault(); if (!item) return;
      var v = parseFloat(String(inp.value).replace(/[%,\s]/g, '')); total++;
      var ok = Math.abs(v - item.a) < 1e-9;
      if (ok) correct++; else misses.push(item.q + ' = ' + item.a);
      U.$('#mmFb', area).innerHTML = ok ? '<span class="good-text">✓</span>' : '<span class="bad-text">✗ ' + U.esc(item.q) + ' = ' + item.a + '</span>';
      score(); next();
    };
    U.$('#mmSkip', area).onclick = function () { total++; misses.push(item.q + ' = ' + item.a); score(); next(); };
    var timer = setInterval(function () {
      if (!document.body.contains(area)) { clearInterval(timer); return; }
      left--; tick();
      if (left <= 0) {
        clearInterval(timer);
        S.data.mental = (S.data.mental || []).concat([{ date: new Date().toISOString(), correct: correct, total: total }]).slice(-100);
        S.addXP(Math.min(30, correct), 'Mental math sprint'); S.save();
        area.innerHTML = '<section class="card"><h2>Time! ' + correct + ' / ' + total + ' correct</h2>' + (total ? '<p>Accuracy ' + U.pct(correct, total) + '%. ' + (correct >= 25 ? 'Fast and accurate: keep it up twice a week.' : correct >= 15 ? 'Solid. Aim for 25+ by drilling the items you missed.' : 'Do this daily for a week; most gains come from memorising the fraction↔percent table and squares.') + '</p>' : '') +
          (misses.length ? '<h3>Review</h3><ul class="small">' + misses.slice(0, 20).map(function (m) { return '<li>' + U.esc(m) + '</li>'; }).join('') + '</ul>' : '') + '<a class="btn primary" href="#/tools/mental">Go again</a> <a class="btn" href="#/tools/formulas">Formula sheet</a></section>';
      }
    }, 1000);
    score(); tick(); next();
  }

  /* ---------- Search ---------- */
  function plain(x) { return String(x || '').replace(/\*\*|\{\d\}|`/g, ''); }
  function search(body, q0) {
    body.innerHTML = '<section class="card"><label for="sQ" style="display:block;margin-bottom:6px"><b>Search lessons, vocabulary and questions</b></label><input type="search" id="sQ" placeholder="e.g. remainder, standard deviation, laconic, boldface" value="' + U.esc(q0) + '"><div id="sOut" aria-live="polite"></div></section>';
    var inp = U.$('#sQ', body), out = U.$('#sOut', body), t = null;
    function go() {
      var q = inp.value.trim().toLowerCase();
      if (q.length < 2) { out.innerHTML = '<p class="small muted">Type at least 2 letters.</p>'; return; }
      var has = function (s) { return plain(s).toLowerCase().indexOf(q) >= 0; };
      var lessons = (G.Data.lessons || []).filter(function (l) { return has(l.title) || has(l.definition) || has(l.explanation) || (l.rules || []).some(has); }).slice(0, 12);
      var words = (G.Data.words || []).filter(function (w) { return w.word.toLowerCase().indexOf(q) === 0 || has(w.def || w.definition); }).slice(0, 15);
      var qs = (G.Data.questions || []).filter(function (x) { return has(x.stem) || has(G.labelFor(x.subtopic)); }).slice(0, 15);
      out.innerHTML = '<h3>Lessons (' + lessons.length + ')</h3>' + (lessons.length ? '<ul>' + lessons.map(function (l) { return '<li><a href="#/learn/' + l.id + '">' + U.esc(l.title) + '</a></li>'; }).join('') + '</ul>' : '<p class="small muted">None.</p>') +
        '<h3>Vocabulary (' + words.length + ')</h3>' + (words.length ? '<ul class="small">' + words.map(function (w) { return '<li><b>' + U.esc(w.word) + '</b> <span class="muted">(' + U.esc(w.pos || '') + ')</span> ' + U.esc(w.def || w.definition || '') + '</li>'; }).join('') + '</ul>' : '<p class="small muted">None.</p>') +
        '<h3>Questions (' + qs.length + ')</h3>' + (qs.length ? '<ul class="small">' + qs.map(function (x) { return '<li><a href="#/practice?ids=' + x.id + '&mode=learn&title=' + encodeURIComponent(x.id) + '">' + U.esc(x.id) + '</a> · ' + U.esc(G.labelFor(x.subtopic)) + ' · ' + U.esc(plain(x.stem).slice(0, 110)) + (plain(x.stem).length > 110 ? '…' : '') + '</li>'; }).join('') + '</ul>' : '<p class="small muted">None.</p>');
    }
    inp.oninput = function () { clearTimeout(t); t = setTimeout(go, 150); };
    inp.focus(); if (q0) go();
  }

  /* ---------- Saved questions ---------- */
  T.isSaved = function (qid) { return !!(S.data.saved && S.data.saved[qid]); };
  T.toggleSave = function (qid) {
    S.data.saved = S.data.saved || {};
    if (S.data.saved[qid]) delete S.data.saved[qid]; else S.data.saved[qid] = { date: new Date().toISOString(), note: '' };
    S.save(); return !!S.data.saved[qid];
  };
  T.saveButton = function (qid) { var on = T.isSaved(qid); return '<button type="button" class="btn sm ghost" data-save-q="' + qid + '" aria-pressed="' + on + '">' + (on ? '★ Saved' : '☆ Save for later') + '</button>'; };
  T.bindSave = function (root) {
    U.$$('[data-save-q]', root).forEach(function (b) {
      b.onclick = function () { var on = T.toggleSave(b.getAttribute('data-save-q')); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '★ Saved' : '☆ Save for later'; U.toast(on ? 'Saved. Find it under Tools → Saved questions.' : 'Removed from saved.'); };
    });
  };
  function saved(body) {
    var map = S.data.saved || {}, ids = Object.keys(map).filter(function (id) { return G.Data.byId[id]; });
    if (!ids.length) { body.innerHTML = '<section class="card"><p>No saved questions yet. In learning mode, press <b>☆ Save for later</b> under an explanation to keep a question you want to revisit (a clever method, a trap you fell for, a passage to re-read).</p></section>'; return; }
    body.innerHTML = '<section class="card"><div class="row between"><h2 style="margin:0">' + ids.length + ' saved</h2><a class="btn primary sm" href="#/practice?ids=' + ids.join(',') + '&mode=learn&title=Saved%20questions">Practise all</a></div><table><thead><tr><th>Question</th><th>Topic</th><th>Your note</th><th></th></tr></thead><tbody>' +
      ids.map(function (id) { var x = G.Data.byId[id]; return '<tr><td><a href="#/practice?ids=' + id + '&mode=learn&title=' + id + '">' + id + '</a><div class="tiny muted">' + U.esc(plain(x.stem).slice(0, 80)) + '…</div></td><td class="small">' + U.esc(G.labelFor(x.subtopic)) + '</td><td><input type="text" data-note="' + id + '" value="' + U.esc(map[id].note || '') + '" placeholder="Why it matters" aria-label="Note for ' + id + '"></td><td><button class="btn sm ghost" data-unsave="' + id + '">Remove</button></td></tr>'; }).join('') + '</tbody></table></section>';
    U.$$('[data-note]', body).forEach(function (i) { i.onchange = function () { map[i.getAttribute('data-note')].note = i.value.slice(0, 300); S.save(); }; });
    U.$$('[data-unsave]', body).forEach(function (b) { b.onclick = function () { delete map[b.getAttribute('data-unsave')]; S.save(); saved(body); }; });
  }
})(window.GRE);
