/* errorlog.js — mistake tagging (1–2 clicks), Error Log page with filters, redo,
   "retry misses older than 3 days" queue, pattern insights and CSV/JSON export. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var EL = G.ErrorLog = {};

  EL.tagsFor = function (section) {
    var t = G.taxonomy.mistakeTags;
    return (section === 'verbal' ? t.verbal : section === 'quant' ? t.quant : t.quant.concat(t.verbal)).concat(t.both);
  };

  /* Inline tagger: click a chip = saved. */
  EL.renderTagger = function (slot, errorId) {
    var e = S.errorById(errorId); if (!slot || !e) return;
    var q = e.qid && G.Data.byId[e.qid];
    var suggested = (e.suggested || []).concat(q ? q.likelyMistakeTags : []);
    function draw() {
      slot.innerHTML = '<div class="card soft" style="margin-top:12px"><div class="row between"><b>' + (e.correct ? 'You guessed this one.' : 'Why did you miss it?') + '</b>' +
        (e.tags.length ? '<span class="pill good">Tagged ✓</span>' : '<span class="pill bad">Tag required</span>') + '</div>' +
        '<p class="small muted" style="margin:4px 0 8px">Click one or two reasons. Starred = likely for this question.</p>' +
        '<div class="row">' + EL.tagsFor(e.section).map(function (t) {
          return '<button type="button" class="chip" aria-pressed="' + (e.tags.indexOf(t) >= 0) + '" data-tag="' + U.esc(t) + '">' + (suggested.indexOf(t) >= 0 ? '★ ' : '') + U.esc(t) + '</button>';
        }).join('') + '</div>' +
        '<div class="grid grid-2" style="margin-top:10px"><div class="field"><label>Note (optional)</label><input type="text" class="t-note" value="' + U.esc(e.note) + '" placeholder="What exactly went wrong?"></div>' +
        '<div class="field"><label>What I\'ll do next time</label><input type="text" class="t-next" value="' + U.esc(e.nextTime) + '" placeholder="e.g. test x = 0 before answering"></div></div></div>';
      U.$$('[data-tag]', slot).forEach(function (b) {
        b.onclick = function () {
          var t = b.getAttribute('data-tag'), tags = e.tags.slice(), i = tags.indexOf(t);
          if (i >= 0) tags.splice(i, 1); else { tags.push(t); if (tags.length > 2) tags.shift(); }
          S.tagError(e.id, tags); draw();
        };
      });
      var save = function () { S.tagError(e.id, e.tags, U.$('.t-note', slot).value, U.$('.t-next', slot).value); };
      U.$('.t-note', slot).addEventListener('change', save); U.$('.t-next', slot).addEventListener('change', save);
    }
    draw();
  };

  /* Retry queue: misses older than 3 days with no correct redo since */
  EL.retryQueue = function () {
    var cutoff = Date.now() - 3 * 86400000, seen = {};
    return S.data.errors.filter(function (e) {
      if (e.source !== 'question' || !e.qid || !G.Data.byId[e.qid]) return false;
      if (new Date(e.date).getTime() > cutoff) return false;
      if ((e.redo || []).some(function (r) { return r.correct; })) return false;
      if (seen[e.qid]) return false; seen[e.qid] = 1; return true;
    });
  };

  EL.insights = function () {
    var tagged = S.data.errors.filter(function (e) { return e.tags.length; });
    return [10, 25, 50].map(function (n) {
      var t = S.topTags(n, tagged);
      return { n: n, total: t.total, top: t.list.slice(0, 3) };
    });
  };
  EL.headline = function () {
    var tagged = S.data.errors.filter(function (e) { return e.tags.length; }).slice(-10);
    if (tagged.length < 4) return '';
    var counts = U.sortedCounts(U.countBy(tagged, function (e) { return e.tags; })).slice(0, 2);
    var names = counts.map(function (c) { return c[0]; });
    var hit = tagged.filter(function (e) { return e.tags.some(function (t) { return names.indexOf(t) >= 0; }); }).length;
    return hit + ' of your last ' + tagged.length + ' tagged misses were "' + names.join('" or "') + '".';
  };

  function exportCSV() {
    var rows = [['date', 'source', 'question', 'section', 'subtopic', 'difficulty', 'my_answer', 'correct_answer', 'guessed', 'tags', 'time_sec', 'note', 'next_time', 'redone_correct']];
    S.data.errors.forEach(function (e) {
      rows.push([e.date, e.source, e.qid || e.ref || e.word, e.section, e.subtopic, e.difficulty, e.myAnswer, e.correctAnswer, e.guessed ? 'yes' : '', e.tags.join('; '), e.timeSec, e.note, e.nextTime, (e.redo || []).some(function (r) { return r.correct; }) ? 'yes' : '']);
    });
    U.download('gre-error-log-' + U.today() + '.csv', U.csv(rows), 'text/csv');
  }
  function exportJSON() { U.download('gre-error-log-' + U.today() + '.json', JSON.stringify(S.data.errors, null, 1), 'application/json'); }

  G.Views.errors = function (main, parts, query) {
    var errs = S.data.errors.slice().reverse();
    var untagged = errs.filter(function (e) { return !e.tags.length; }).length;
    var queue = EL.retryQueue();
    var ins = EL.insights(), fixes = G.taxonomy.fixes;
    var allTags = EL.tagsFor(null);
    var h = '<div class="page-head"><div><h1>Error Log</h1><p>Every miss and every guess, with the reason. Patterns beat counts.</p></div>' +
      '<div class="row"><button class="btn sm" id="xCsv">Export CSV</button><button class="btn sm" id="xJson">Export JSON</button></div></div>';
    h += '<div class="grid grid-4">' + G.statCard('Entries', errs.length) + G.statCard('Untagged', untagged, untagged ? 'tag them below' : 'all tagged ✓') +
      G.statCard('Retry queue', queue.length, 'misses older than 3 days') + G.statCard('Redone correctly', errs.filter(function (e) { return (e.redo || []).some(function (r) { return r.correct; }); }).length) + '</div>';
    // insights
    var headline = EL.headline();
    h += '<section class="card"><h2>Pattern insights</h2>' + (headline ? '<p class="callout warn"><b>' + U.esc(headline) + '</b></p>' : '<p class="muted">Tag at least 4 misses to see patterns.</p>') +
      '<div class="grid grid-3">' + ins.map(function (x) {
        return '<div><h3 class="small">Last ' + x.n + ' tagged misses <span class="muted">(' + x.total + ')</span></h3>' + (x.top.length ? '<ol class="small">' + x.top.map(function (t) {
          return '<li><b>' + U.esc(t[0]) + '</b> × ' + t[1] + '<br><span class="muted">Fix: ' + U.esc(fixes[t[0]] || '') + '</span></li>';
        }).join('') + '</ol>' : '<p class="small muted">No data yet.</p>') + '</div>';
      }).join('') + '</div></section>';
    // retry queue
    h += '<section class="card"><div class="row between"><h2 style="margin:0">Retry misses older than 3 days</h2>' +
      (queue.length ? '<a class="btn primary" href="#/practice?ids=' + queue.slice(0, 20).map(function (e) { return e.qid; }).join(',') + '&mode=learn&title=Retry%20queue">Retry ' + Math.min(20, queue.length) + ' now</a>' : '') + '</div>' +
      '<p class="small muted">Spaced review: a miss comes back after 3 days and leaves the queue once you redo it correctly.</p></section>';
    // manual entry for misses on official ETS material (PowerPrep, Official Guide)
    var tax = G.taxonomy.curriculum;
    var subOpts = function (sec) { var o = ''; Object.keys(tax[sec].domains).forEach(function (d) { var D = tax[sec].domains[d]; o += '<optgroup label="' + U.esc(D.label) + '">' + Object.keys(D.subtopics).map(function (k) { return '<option value="' + d + '|' + k + '">' + U.esc(D.subtopics[k]) + '</option>'; }).join('') + '</optgroup>'; }); return o; };
    h += '<details class="card" id="extBox"><summary><b>Log a miss from official ETS material or a book</b> <span class="small muted">(PowerPrep, Official Guide, ETS practice books, your prep books): same tags, same insights</span></summary>' +
      '<div class="form-grid" style="margin-top:10px"><label>Source <input type="text" id="xRef" placeholder="e.g. PowerPrep 1 · Quant S2 · Q7, or Manhattan 5 lb ch. 13 #12"></label>' +
      '<label>Section <select id="xSec"><option value="quant">Quant</option><option value="verbal">Verbal</option></select></label>' +
      '<label>Subtopic <select id="xSub">' + subOpts('quant') + '</select></label>' +
      '<label>My answer <input type="text" id="xMine"></label><label>Correct answer <input type="text" id="xRight"></label>' +
      '<label><input type="checkbox" id="xGuess"> I guessed (answer was right)</label></div>' +
      '<button class="btn primary" id="xAdd">Add and tag</button></details>';
    // filters + table
    h += '<section class="card"><h2>All entries</h2><div class="row" id="elFilters">' +
      '<select id="fS" aria-label="Section"><option value="">All sections</option><option value="quant">Quant</option><option value="verbal">Verbal</option></select>' +
      '<select id="fT" aria-label="Tag"><option value="">All tags</option><option value="__none">Untagged only</option>' + allTags.map(function (t) { return '<option>' + U.esc(t) + '</option>'; }).join('') + '</select>' +
      '<select id="fSrc" aria-label="Source"><option value="">Questions & vocab</option><option value="question">Questions</option><option value="vocab">Vocab</option><option value="external">Official ETS</option></select>' +
      '<input type="search" id="fQ" placeholder="Search subtopic, note, word…" aria-label="Search">' +
      '<label class="row small"><input type="checkbox" id="fOpen"> Not yet redone correctly</label></div>' +
      '<div style="overflow-x:auto;margin-top:10px"><table class="small"><thead><tr><th>Date</th><th>Question</th><th>Subtopic</th><th>My answer</th><th>Correct</th><th>Tags</th><th>Time</th><th>Note</th><th></th></tr></thead><tbody id="elBody"></tbody></table></div></section>';
    main.innerHTML = h;
    U.$('#xSec', main).onchange = function () { U.$('#xSub', main).innerHTML = subOpts(this.value); };
    U.$('#xAdd', main).onclick = function () {
      var ref = U.$('#xRef', main).value.trim(); if (!ref) { U.toast('Name the source first (e.g. PowerPrep 1 · Quant S2 · Q7).', 'warn'); return; }
      var ds = U.$('#xSub', main).value.split('|'), guess = U.$('#xGuess', main).checked;
      var e = { id: U.uid('err'), qid: null, ref: ref, date: new Date().toISOString(), source: 'external', section: U.$('#xSec', main).value, domain: ds[0], subtopic: ds[1], difficulty: null,
        myAnswer: U.$('#xMine', main).value, correctAnswer: U.$('#xRight', main).value, correct: guess, guessed: guess, tags: [], note: '', nextTime: '', timeSec: 0, redo: [] };
      S.data.errors.push(e); S.save();
      var slot = document.createElement('div');
      U.modal({ title: 'Tag: ' + ref, body: slot, wide: true, onClose: function () { G.rerender(); } });
      EL.renderTagger(slot, e.id);
    };
    U.$('#xCsv', main).onclick = exportCSV; U.$('#xJson', main).onclick = exportJSON;
    if (query.tag) U.$('#fT', main).value = query.tag;
    if (query.add) { var xb = U.$('#extBox', main); xb.open = true; setTimeout(function () { xb.scrollIntoView({ block: 'start' }); U.$('#xRef', main).focus(); }, 0); }
    function draw() {
      var fs = U.$('#fS', main).value, ft = U.$('#fT', main).value, fsrc = U.$('#fSrc', main).value, fq = U.$('#fQ', main).value.toLowerCase(), fo = U.$('#fOpen', main).checked;
      var rows = errs.filter(function (e) {
        if (fs && e.section !== fs) return false;
        if (ft === '__none' && e.tags.length) return false;
        if (ft && ft !== '__none' && e.tags.indexOf(ft) < 0) return false;
        if (fsrc && e.source !== fsrc) return false;
        if (fo && (e.redo || []).some(function (r) { return r.correct; })) return false;
        if (fq && (G.labelFor(e.subtopic) + ' ' + e.note + ' ' + (e.word || '') + ' ' + (e.qid || '') + ' ' + (e.ref || '')).toLowerCase().indexOf(fq) < 0) return false;
        return true;
      }).slice(0, 300);
      U.$('#elBody', main).innerHTML = rows.length ? rows.map(function (e) {
        var redone = (e.redo || []).some(function (r) { return r.correct; });
        return '<tr data-id="' + e.id + '"><td class="nowrap">' + U.niceDate(e.date) + '</td><td>' + U.esc(e.qid || (e.source === 'external' ? 'ETS: ' + e.ref : 'Vocab: ' + e.word)) + (e.guessed ? ' <span class="pill warn">guessed</span>' : '') + '</td><td>' + U.esc(G.labelFor(e.subtopic)) + '</td>' +
          '<td>' + U.esc(e.myAnswer) + '</td><td>' + U.esc(e.correctAnswer) + '</td><td>' + (e.tags.length ? e.tags.map(function (t) { return '<span class="pill info">' + U.esc(t) + '</span>'; }).join(' ') : '<button class="btn sm danger" data-tagit>Tag</button>') + '</td>' +
          '<td>' + U.fmtTime(e.timeSec) + '</td><td>' + U.esc(e.note) + (e.nextTime ? '<br><i>' + U.esc(e.nextTime) + '</i>' : '') + '</td>' +
          '<td class="nowrap">' + (e.qid ? '<a class="btn sm" href="#/practice?ids=' + e.qid + '&mode=learn&title=Redo">Redo</a>' : '') + (redone ? ' <span class="pill good">redone ✓</span>' : '') + (e.tags.length ? ' <button class="btn sm ghost" data-tagit>Edit</button>' : '') + '</td></tr>';
      }).join('') : '<tr><td colspan="9" class="muted">No entries match. Misses and "I guessed" questions appear here automatically.</td></tr>';
      U.$$('[data-tagit]', main).forEach(function (b) {
        b.onclick = function () {
          var id = b.closest('tr').getAttribute('data-id'), e = S.errorById(id);
          var box = document.createElement('div');
          var q = e.qid && G.Data.byId[e.qid];
          if (q) box.innerHTML = '<details><summary class="small">Show question & explanation</summary>' + G.Engine.render(q, { response: null, reveal: true, readonly: true }) + G.Engine.explanationHTML(q, null) + '</details>';
          var slot = document.createElement('div'); box.appendChild(slot);
          U.modal({ title: 'Tag: ' + (e.qid || e.ref || e.word), body: box, wide: true, onClose: function () { G.rerender(); } });
          EL.renderTagger(slot, id);
        };
      });
    }
    U.$$('#elFilters select, #elFilters input', main).forEach(function (x) { x.addEventListener('input', draw); x.addEventListener('change', draw); });
    draw();
  };
})(window.GRE);
