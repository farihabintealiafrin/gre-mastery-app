/* quizzer.js — the keyboard-driven vocab quizzer (three modes on one spaced-repetition deck)
   and "My words": your own word groups, pasted or uploaded, stored only in this browser.
   Scheduling (SM-2) and word lookup live in js/vocab.js. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State, V = G.Vocab;
  var Q = G.Quizzer = {};
  var MODES = [['choice', 'Pick the meaning', 'fastest'], ['recall', 'Flip and grade', 'honest self-check'], ['type', 'Type the word', 'hardest']];
  var LEECH = 4;          // lapses before a word counts as a trouble word
  var SLOW_MS = 8000;     // a right answer slower than this is graded "Hard"

  /* ---------- Queue ---------- */
  function groups() { return U.groupBy(Object.keys(S.data.myWords), function (w) { return S.data.myWords[w].group; }); }
  Q.groups = groups;
  Q.trouble = function () { return Object.keys(S.data.srs).filter(function (w) { return (S.data.srs[w].lapses || 0) >= LEECH && V.info(w); }); };
  function isDue(w) { var c = S.data.srs[w]; return !!c && c.due <= U.today(); }
  // Mix one new word after every three reviews so a session never starts with a wall of new cards
  function weave(due, fresh) {
    var out = [], d = due.slice(), f = fresh.slice();
    while (d.length || f.length) { out = out.concat(d.splice(0, 3)); if (f.length) out.push(f.shift()); }
    return out;
  }
  Q.build = function (scope, size) {
    var list, m;
    if (scope === 'due') list = V.dueList();
    else if (scope === 'trouble') list = U.shuffle(Q.trouble());
    else if ((m = /^group:(\d+)$/.exec(scope))) list = U.shuffle((groups()[m[1]] || []).slice());
    else if ((m = /^deck:(.+)$/.exec(scope))) {
      var inDeck = G.Data.words.filter(function (w) { return w.cluster === m[1]; }).map(function (w) { return w.word; });
      list = weave(inDeck.filter(isDue), inDeck.filter(function (w) { return !S.data.srs[w]; }).slice(0, V.newLeft()));
      if (!list.length) list = U.shuffle(inDeck);
    } else {
      // Reviews come first, but a quarter of the session stays open for new words even on a heavy day
      var due = V.dueList(), fresh = Math.min(V.newLeft(), size ? Math.max(size - due.length, Math.ceil(size / 4)) : Infinity);
      list = weave(size ? due.slice(0, size - fresh) : due, V.newWords(fresh));
    }
    list = list.filter(function (w) { return V.info(w).def; });
    return size ? list.slice(0, size) : list;
  };

  /* ---------- Answer options and typing ---------- */
  var STOP = ' a an the of or and to in on by with for from that is as very not be who which something someone person quality state being having '.split(' ');
  function keyWords(s) { return s.toLowerCase().split(/[^a-z]+/).filter(function (x) { return x.length > 3 && STOP.indexOf(x) < 0; }).map(function (x) { return x.slice(0, 5); }); }
  // Three wrong meanings that are plausible (same part of speech when known) but never a near-synonym
  Q.options = function (word) {
    var me = V.info(word), mine = keyWords(me.def), syn = me.app ? me.app.synonyms : [], out = [me.def], near = [];
    var pool = U.shuffle(G.Data.words.filter(function (w) {
      if (w.word === word || (me.app && w.cluster === me.app.cluster) || syn.indexOf(w.word) >= 0 || w.synonyms.indexOf(word) >= 0) return false;
      if (w.synonyms.some(function (x) { return syn.indexOf(x) >= 0; })) return false;
      return !keyWords(w.def + ' ' + w.synonyms.join(' ')).some(function (k) { return mine.indexOf(k) >= 0; });
    }));
    if (me.pos) near = pool.filter(function (w) { return w.pos === me.pos; });
    near.concat(pool).forEach(function (w) { if (out.length < 4 && out.indexOf(w.def) < 0) out.push(w.def); });
    return U.shuffle(out);
  };
  Q.distance = function (a, b) { // edit distance, for forgiving one typo
    var prev = [], i, j; for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) { var cur = [i]; for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[b.length];
  };
  function mask(def, word) { return def.replace(new RegExp('\\b' + word.slice(0, Math.max(4, word.length - 3)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*', 'gi'), '____'); }

  function backHTML(word) {
    var x = V.info(word), note = S.data.wordNotes[word], h = '';
    if (x.app) h = V.wordBack(x.app);
    if (x.mine && x.mine.def && (!x.app || x.mine.def !== x.app.def)) h = '<div class="back"><p style="font-size:1.1rem"><b>' + U.esc(x.mine.def) + '</b> <span class="pill info">Group ' + x.group + '</span></p></div>' + h;
    if (!note && S.data.srs[word] && S.data.srs[word].lapses >= LEECH) h += '<p class="back small muted">You keep losing this one. Press <kbd>E</kbd> and give it a memory hook.</p>';
    return h + (note ? '<p class="back small">💡 ' + U.esc(note) + '</p>' : '');
  }

  /* ---------- Quizzer view ---------- */
  V.quizView = function (body, query) {
    var pref = S.data.settings.quiz, my = groups(), gkeys = Object.keys(my).sort(function (a, b) { return a - b; });
    var clusters = Array.from(new Set(G.Data.words.map(function (w) { return w.cluster; }))).sort();
    if (query.deck) query.scope = 'deck:' + query.deck;
    var valid = ['today', 'due', 'trouble'].concat(gkeys.map(function (g) { return 'group:' + g; }), clusters.map(function (c) { return 'deck:' + c; }));
    var scope = valid.indexOf(query.scope) >= 0 ? query.scope : valid.indexOf(pref.scope) >= 0 ? pref.scope : 'today';
    var due = V.dueList().length, srs = S.data.srs, learned = Object.keys(srs).length, mature = Object.keys(srs).filter(function (w) { return srs[w].interval >= 21; }).length, tr = Q.trouble().length;
    var opt = function (v, l) { return '<option value="' + U.esc(v) + '"' + (v === scope ? ' selected' : '') + '>' + U.esc(l) + '</option>'; };
    body.innerHTML = '<div class="grid grid-4">' + G.statCard('Due now', due) + G.statCard('New left today', V.newLeft(), 'limit ' + S.data.settings.newPerDay + '/day (Settings)') + G.statCard('Started', learned, mature + ' solid (21+ days)') +
      G.statCard('Trouble words', tr, tr ? 'forgotten ' + LEECH + '+ times' : 'none yet') + '</div>' +
      '<section class="card" id="qzSetup"><div class="row" role="group" aria-label="Quiz mode">' + MODES.map(function (m, i) {
        return '<button type="button" class="chip" data-mode="' + m[0] + '" aria-pressed="' + (m[0] === pref.mode) + '"><kbd>' + (i + 1) + '</kbd> ' + m[1] + ' <span class="tiny">' + m[2] + '</span></button>';
      }).join('') + '</div><div class="row" style="margin:14px 0"><label for="qzScope">Words</label><select id="qzScope">' + opt('today', 'Today: due + new words') + opt('due', 'Due reviews only') + (tr ? opt('trouble', 'Trouble words (' + tr + ')') : '') +
      (gkeys.length ? '<optgroup label="My groups">' + gkeys.map(function (g) { return opt('group:' + g, 'Group ' + g + ' (' + my[g].length + ' words)'); }).join('') + '</optgroup>' : '') +
      '<optgroup label="App decks">' + clusters.map(function (c) { return opt('deck:' + c, c); }).join('') + '</optgroup></select>' +
      '<label for="qzSize">Cards</label><select id="qzSize">' + [20, 40, 80, 0].map(function (n) { return '<option value="' + n + '"' + (n === pref.size ? ' selected' : '') + '>' + (n || 'All') + '</option>'; }).join('') + '</select>' +
      '<button class="btn primary" id="qzGo">Start <kbd>Enter</kbd></button></div>' +
      '<p class="small muted">Hands stay on the keyboard: <kbd>1</kbd>–<kbd>4</kbd> answer or grade, <kbd>Space</kbd> flip or continue, <kbd>U</kbd> undo, <kbd>E</kbd> add a memory hook, <kbd>Esc</kbd> finish.' +
      (gkeys.length ? '' : ' Studying a GregMat or other list? <a href="#/vocab/mywords">Add its groups</a> and they come before the app\'s own words.') + '</p></section><div id="cardHost" tabindex="-1"></div>';
    var run = null;
    function save() { pref.scope = /^(today|due)$/.test(U.$('#qzScope', body).value) ? U.$('#qzScope', body).value : 'today'; pref.size = +U.$('#qzSize', body).value; S.save(); }
    function setMode(m) { pref.mode = m; S.save(); U.$$('[data-mode]', body).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); }); }
    U.$$('[data-mode]', body).forEach(function (b) { b.onclick = function () { setMode(b.getAttribute('data-mode')); }; });
    U.$('#qzScope', body).onchange = save; U.$('#qzSize', body).onchange = save;
    function start(words) {
      var sc = U.$('#qzScope', body).value, list = words || Q.build(sc, pref.size);
      if (!list.length) { U.toast(sc === 'today' || sc === 'due' ? 'Nothing due. Pick a deck, or raise the daily new-word limit in Settings.' : 'No words with meanings here yet.', 'warn'); return; }
      U.$('#qzSetup', body).hidden = true; U.$('.grid', body).hidden = true;
      run = new Q.Run(U.$('#cardHost', body), list, pref.mode, function (again) { run = null; if (again) start(again); else G.rerender(); });
    }
    U.$('#qzGo', body).onclick = function () { start(); };
    function onKey(e) {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.modal-back')) return;
      if (run) { run.key(e); return; }
      var t = e.target, tag = t && t.tagName;
      if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') { e.preventDefault(); start(); }
      else if (/^[1-3]$/.test(e.key)) setMode(MODES[+e.key - 1][0]);
    }
    document.addEventListener('keydown', onKey);
    // No leave-guard needed: every answer is saved as you go. The router calls abort() on the way out.
    G.activeSession = { guard: false, abort: function () { document.removeEventListener('keydown', onKey); if (run) run.stop(); } };
    Q.current = function () { return run; }; // QA hook
  };

  /* ---------- One quiz run ---------- */
  Q.Run = function (host, words, mode, onEnd) {
    var self = this, queue = words.map(function (w) { return { w: w }; }), i = 0, stage = '', shownAt = 0, t0 = Date.now(), ended = false;
    var undo = [], missed = {}, right = 0, total = 0, times = [], opts = [], nextGrade = null, autoTimer = null;
    function item() { return queue[i]; }
    function head() {
      return '<div class="row between small muted qz-head"><span>' + (i + 1) + ' / ' + queue.length + (S.data.srs[item().w] ? '' : ' <span class="pill info">new</span>') + '</span>' +
        '<span><button class="btn sm ghost" data-k="u"' + (undo.length ? '' : ' disabled') + '>Undo</button> <button class="btn sm ghost" data-k="Escape">Finish</button></span></div><div class="bar" style="margin-bottom:12px"><span style="width:' + U.pct(i, queue.length) + '%"></span></div>';
    }
    function paint(html) {
      host.innerHTML = '<div class="qz">' + html + '</div>';
      U.$$('[data-k]', host).forEach(function (b) { b.onclick = function () { act(b.getAttribute('data-k')); }; });
      host.focus({ preventScroll: true });
    }
    function show() {
      clearTimeout(autoTimer); nextGrade = null;
      if (i >= queue.length) { summary(); return; }
      var it = item(), x = V.info(it.w); shownAt = Date.now();
      if (mode !== 'recall' && !S.data.srs[it.w] && !it.taught) { // meet a new word once before being tested on it
        stage = 'teach';
        paint(head() + '<div class="flashcard" aria-live="polite"><div class="word">' + U.esc(it.w) + '</div>' + backHTML(it.w) + '</div><p class="center"><button class="btn primary" data-k=" ">Got it, test me soon <kbd>Space</kbd></button></p>');
        return;
      }
      if (mode === 'choice') {
        stage = 'choice'; opts = Q.options(it.w);
        paint(head() + '<div class="flashcard qz-card"><div class="word">' + U.esc(it.w) + '</div></div><div class="choices qz-choices">' + opts.map(function (o, k) {
          return '<button class="choice" data-k="' + (k + 1) + '"><span class="mark box">' + (k + 1) + '</span><span class="ctext">' + U.esc(o) + '</span></button>';
        }).join('') + '</div><p class="center small"><button class="btn sm ghost" data-k=" ">I don\'t know <kbd>Space</kbd></button></p>');
      } else if (mode === 'type') {
        stage = 'type';
        paint(head() + '<div class="flashcard qz-card"><p style="font-size:1.15rem"><b>' + U.esc(mask(x.def, it.w)) + '</b></p><p class="muted small">Starts with <b>' + U.esc(it.w[0]) + '</b>, ' + it.w.length + ' letters</p>' +
          '<input type="text" id="qzType" aria-label="Type the word" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="tiny muted"><kbd>Enter</kbd> to check. Leave it empty if you don\'t know.</p></div>');
        U.$('#qzType', host).focus();
      } else {
        stage = 'front';
        paint(head() + '<div class="flashcard" aria-live="polite"><div class="word">' + U.esc(it.w) + '</div><p class="small muted">Say the meaning first.</p></div><p class="center"><button class="btn primary" data-k=" ">Show answer <kbd>Space</kbd></button></p>');
      }
    }
    function flip() {
      stage = 'back'; var w = item().w, card = S.data.srs[w];
      times.push(Math.min(60000, Date.now() - shownAt));
      paint(head() + '<div class="flashcard" aria-live="polite"><div class="word">' + U.esc(w) + '</div>' + backHTML(w) + '</div><div class="srs-btns">' + ['again', 'hard', 'good', 'easy'].map(function (g, k) {
        return '<button class="btn ' + (g === 'again' ? 'danger' : g === 'good' ? 'primary' : '') + '" data-k="' + (k + 1) + '">' + g[0].toUpperCase() + g.slice(1) + ' <small>' + (k + 1) + ' · ' + (k && card && card.due > U.today() ? 'no change' : V.preview(card, g, w)) + '</small></button>';
      }).join('') + '</div>');
    }
    // After an answer in choice/type mode: right answers move on by themselves, wrong ones wait
    function verdict(ok, grade, note) {
      times.push(Math.min(60000, Date.now() - shownAt)); stage = 'verdict'; nextGrade = grade;
      var w = item().w;
      paint(head() + '<div class="flashcard" aria-live="polite"><div class="word">' + U.esc(w) + '</div><p><span class="pill ' + (ok ? 'good' : 'bad') + '">' + (ok ? 'Right' : 'Not yet') + '</span> ' + U.esc(note || '') + '</p>' + backHTML(w) + '</div><p class="center"><button class="btn primary" data-k=" ">Continue <kbd>Space</kbd></button></p>');
      if (ok) autoTimer = setTimeout(function () { if (!document.querySelector('.modal-back')) go(); }, 900);
    }
    function go() { clearTimeout(autoTimer); if (nextGrade) { var g = nextGrade; nextGrade = null; grade(g); } }
    function snap() {
      var w = item().w;
      undo.push({ queue: queue.slice(), i: i, w: w, card: S.data.srs[w] ? Object.assign({}, S.data.srs[w]) : null, n: Object.assign({}, S.data.srsNew), errs: S.data.errors.length, right: right, total: total, missed: Object.assign({}, missed), xp: S.data.xp, times: times.length - 1 });
      if (undo.length > 30) undo.shift();
    }
    function grade(g) {
      snap();
      var it = item(), w = it.w, card = S.data.srs[w], ok = g !== 'again', early = card && card.due > U.today();
      if (!card) { var n = S.data.srsNew; if (n.date !== U.today()) { n.date = U.today(); n.count = 0; } n.count++; }
      // Drilling a word before it is due must not stretch its interval; forgetting it still resets it.
      if (!(ok && early)) S.data.srs[w] = V.schedule(card, g, V.salt(w));
      total++; if (ok) right++;
      if (!ok) {
        if (card) { if (!it.again) V.logMiss(w, 'Vocab unknown', { note: 'Quizzer: forgot the meaning' }); missed[w] = 1; }
        queue = queue.slice(); queue.splice(Math.min(queue.length, i + 5), 0, { w: w, again: true, taught: true });
      }
      S.addXP(1, 'Vocab review'); S.checkBadges(); S.save(); i++; show();
    }
    function back() {
      var u = undo.pop(); if (!u) return;
      queue = u.queue; i = u.i; right = u.right; total = u.total; missed = u.missed; times.length = Math.max(0, u.times);
      if (u.card) S.data.srs[u.w] = u.card; else delete S.data.srs[u.w];
      S.data.srsNew = u.n; S.data.errors.length = Math.min(S.data.errors.length, u.errs); if (S.data.xp > u.xp) { S.data.xp = u.xp; S.data.xpLog.pop(); }
      S.save(); G.refreshChrome(); show();
    }
    function edit() {
      clearTimeout(autoTimer);
      var w = item().w, x = V.info(w);
      var md = U.modal({ title: w, body: '<div class="field"><label for="qzHook">Memory hook</label><input type="text" id="qzHook" maxlength="200" value="' + U.esc(S.data.wordNotes[w] || '') + '" placeholder="e.g. laconic = lacks words"></div>' +
        (x.mine ? '<div class="field"><label for="qzDef">My meaning</label><input type="text" id="qzDef" maxlength="300" value="' + U.esc(x.mine.def) + '"></div>' : ''),
        actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: function (m) {
          var h = U.$('#qzHook', m).value.trim(); if (h) S.data.wordNotes[w] = h; else delete S.data.wordNotes[w];
          if (x.mine) { var d = U.$('#qzDef', m).value.trim(); if (d || x.app) x.mine.def = d; }
          S.save();
        } }], onClose: function () { if (!ended && stage === 'teach') show(); else host.focus({ preventScroll: true }); } });
      md.el.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.tagName === 'INPUT') { ev.preventDefault(); ev.stopPropagation(); U.$('.modal-actions .primary', md.el).click(); } });
    }
    function summary() {
      self.stop(); stage = 'done';
      var ms = Object.keys(missed), avg = times.length ? times.reduce(function (a, b) { return a + b; }, 0) / times.length / 1000 : 0;
      paint('<div class="flashcard"><div class="word">' + (total ? U.pct(right, total) + '% right' : 'Stopped') + '</div><p>' + total + ' answers' + (avg ? ' · ' + avg.toFixed(1) + ' s each' : '') + ' · ' + V.dueCount() + ' still due today</p>' +
        (ms.length ? '<p class="small">Missed: ' + ms.map(function (w) { return '<b>' + U.esc(w) + '</b>'; }).join(', ') + '</p>' : '') + '</div><p class="center">' +
        (ms.length ? '<button class="btn" data-k="r">Drill the misses <kbd>R</kbd></button> ' : '') + '<button class="btn primary" data-k="Enter">Back <kbd>Enter</kbd></button> <a class="btn" href="#/vocab/nuance">Nuance drill</a></p>');
      G.refreshChrome();
    }
    function act(k) {
      if (stage === 'done') { if (k === 'r' && Object.keys(missed).length) onEnd(Object.keys(missed)); else if (k === 'Enter' || k === 'Escape') onEnd(); return true; }
      if (k === 'Escape') { if (nextGrade) { clearTimeout(autoTimer); queue = queue.slice(0, i + 1); go(); if (stage !== 'done') summary(); } else summary(); return true; }
      if (k === 'u') { clearTimeout(autoTimer); if (nextGrade) { nextGrade = null; times.pop(); show(); } else back(); return true; }
      if (k === 'e') { if (stage === 'teach' || stage === 'back' || stage === 'verdict') edit(); return true; }
      var fwd = k === ' ' || k === 'Enter', n = /^[1-4]$/.test(k) ? +k : 0;
      if (stage === 'teach' && fwd) { var it = queue[i]; queue = queue.slice(); queue.splice(i, 1); queue.splice(Math.min(queue.length, i + 4), 0, { w: it.w, taught: true }); show(); }
      else if (stage === 'front' && fwd) flip();
      else if (stage === 'back' && n) grade(['again', 'hard', 'good', 'easy'][n - 1]);
      else if (stage === 'choice' && (n || fwd)) {
        if (n && !opts[n - 1]) return true;
        var ok = !!n && opts[n - 1] === V.info(item().w).def, slow = Date.now() - shownAt > SLOW_MS;
        verdict(ok, ok ? (slow ? 'hard' : 'good') : 'again', ok ? (slow ? 'Slow, so it comes back sooner.' : '') : n ? 'You picked: ' + opts[n - 1] : '');
      } else if (stage === 'verdict' && fwd) go();
      else return false;
      return true;
    }
    self.key = function (e) {
      if (e.repeat) return;
      if (e.target && e.target.id === 'qzType' && stage === 'type') {
        if (e.key === 'Escape') { act('Escape'); return; }
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var typed = e.target.value.trim().toLowerCase(), w = item().w, exact = typed === w, close = !exact && w.length > 4 && Q.distance(typed, w) === 1;
        verdict(exact || close, exact ? (Date.now() - shownAt > 2 * SLOW_MS ? 'good' : 'easy') : close ? 'hard' : 'again', close ? 'Check the spelling: you typed ' + typed : exact || !typed ? '' : 'You typed: ' + typed);
        return;
      }
      if (e.target && e.target.tagName === 'A') return;
      if (act(e.key.length === 1 ? e.key.toLowerCase() : e.key)) e.preventDefault();
    };
    self.stop = function () { if (ended) return; ended = true; clearTimeout(autoTimer); S.logTime(Math.min(3600, Math.round((Date.now() - t0) / 1000))); };
    self.info = function () { return { stage: stage, word: item() && item().w, i: i, n: queue.length, opts: opts.slice() }; };
    show();
  };

  /* ---------- My words: import ---------- */
  function splitCSV(line) {
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) { var c = line[i]; if (q) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; } else if (c === '"' && !cur.trim()) { q = true; cur = ''; } else if (c === ',') { out.push(cur); cur = ''; } else cur += c; }
    return out.concat(cur).map(function (x) { return x.trim(); });
  }
  function clean(w) {
    w = String(w || '').replace(/^[\s"'•*·\-–—]+|[\s"'.,;:*]+$/g, '').replace(/^\d+[.)]\s*/, '').replace(/\s*\((?:n|v|adj|adv|noun|verb|adjective|adverb)\.?\)$/i, '').replace(/\s+/g, ' ').toLowerCase();
    return w && w.length <= 40 && /^[a-zà-ÿ][a-zà-ÿ' \-]*$/.test(w) && w.split(' ').length <= 4 && !(w in Object.prototype) ? w : '';
  }
  var HEAD = /^\s*(?:vocab(?:ulary)?\s+)?(?:group|set|list)\s*#?\s*(\d{1,3})\b\s*[:.\-–]?\s*$/i;
  /* Accepts "word - meaning", "word: meaning", tabs, CSV, bare words, comma lists, "Group 3" headings,
     and a sheet whose columns are groups. Without headings, words fill groups of `per` from `start`. */
  Q.parse = function (text, start, per) {
    var out = [], skipped = [], seen = {}, group = start || 1, count = 0, headed = false; per = per || 30;
    function add(raw, def, g) {
      var w = clean(raw); if (!w) { if (String(raw || '').trim()) skipped.push(String(raw).trim().slice(0, 60)); return; }
      def = String(def || '').trim().slice(0, 300);
      if (seen[w]) { if (def && !seen[w].def) seen[w].def = def; return; }
      if (g == null) { if (!headed && count && count % per === 0) group++; count++; g = group; }
      out.push(seen[w] = { word: w, def: def, group: g });
    }
    var lines = String(text || '').replace(/^\uFEFF/, '').split(/\r\n|\r|\n/), first = lines.findIndex(function (l) { return l.trim(); });
    if (first < 0) return { words: [], skipped: [] };
    var cells = function (l) { return l.indexOf('\t') >= 0 ? l.split('\t') : splitCSV(l); };
    var cols = cells(lines[first]).map(function (c) { var m = HEAD.exec(c); return m ? +m[1] : null; });
    if (cols.filter(function (c) { return c != null; }).length >= 2) { // columns are groups; an unlabelled column holds the meanings for the one before it
      lines.slice(first + 1).forEach(function (l) { var c = cells(l); cols.forEach(function (g, k) { if (g != null && (c[k] || '').trim()) add(c[k], cols[k + 1] === null ? c[k + 1] : '', g); }); });
      return { words: out, skipped: skipped };
    }
    var order = null, hdr = cells(lines[first]).map(function (c) { return c.trim().toLowerCase(); });
    if (hdr.indexOf('word') >= 0 && hdr.length > 1) { order = { w: hdr.indexOf('word'), d: hdr.findIndex(function (c) { return /^(definition|meaning|def)s?$/.test(c); }), g: hdr.indexOf('group') }; lines = lines.slice(first + 1); }
    lines.forEach(function (l) {
      if (!l.trim()) return;
      if (order) { var c = cells(l), gn = order.g >= 0 ? parseInt(String(c[order.g]).replace(/\D/g, ''), 10) : NaN; add(c[order.w], order.d >= 0 ? c[order.d] : '', isNaN(gn) ? null : gn); return; }
      var m = HEAD.exec(l); if (m) { group = +m[1]; headed = true; return; }
      if (l.indexOf('\t') >= 0) { var t = l.split('\t').map(function (x) { return x.trim(); }).filter(Boolean); if (/^\d+$/.test(t[0]) && t.length > 1) t.shift(); add(t[0], t.slice(1).join('; ')); return; }
      m = /^(.{1,45}?)(?:\s+[-–—=]+\s+|\s*[:–—]\s+)(.+)$/.exec(l); if (m && clean(m[1])) { add(m[1], m[2]); return; }
      if (l.indexOf(',') >= 0) {
        var p = splitCSV(l).filter(Boolean);
        if (p.length > 2 && p.every(function (x) { return clean(x) && x.split(' ').length === 1; })) p.forEach(function (x) { add(x, ''); });
        else add(p[0], p.slice(1).join(', '));
        return;
      }
      add(l, '');
    });
    return { words: out, skipped: skipped };
  };
  Q.importWords = function (list) {
    var added = 0, my = S.data.myWords;
    list.forEach(function (x) {
      var old = my[x.word];
      if (old) { if (x.def) old.def = x.def; }
      else { my[x.word] = { def: x.def, group: x.group, added: U.today() }; added++; }
    });
    S.save(true); G.refreshChrome(); return added;
  };
  // "I know these already": start them as learned cards, spread over the next 10 days so they get one check each
  Q.markKnown = function (words) {
    words.forEach(function (w, k) { if (!S.data.srs[w]) S.data.srs[w] = { ef: 2.5, interval: 6, reps: 2, lapses: 0, last: U.today(), due: U.addDays(U.today(), 1 + k % 10) }; });
    S.save(true); G.refreshChrome();
  };

  V.myWordsView = function (body) {
    var my = groups(), keys = Object.keys(my).sort(function (a, b) { return a - b; }), srs = S.data.srs, all = Object.keys(S.data.myWords);
    var nextG = keys.length ? +keys[keys.length - 1] + 1 : 1, noDef = all.filter(function (w) { return !V.info(w).def; });
    var h = '<section class="card"><h2>Add words</h2><p>Paste a group from GregMat or any other list. The quizzer teaches your groups first, in order, then carries on with the app\'s ' + G.Data.words.length + ' words. Your lists stay in this browser and your backup file.</p>' +
      '<div class="field"><label for="mwText">Words</label><textarea id="mwText" rows="7" placeholder="Group 1&#10;laconic - using very few words&#10;mercurial - changing mood quickly&#10;austere"></textarea></div>' +
      '<p class="small muted">Works with "word - meaning", bare words, CSV, or cells copied from a spreadsheet. If the app knows a word, it fills in the meaning, example and synonyms.</p>' +
      '<div class="row"><label for="mwStart">First group number</label><input type="number" id="mwStart" min="1" max="999" value="' + nextG + '" style="width:80px"><span class="small muted">used when there are no "Group" headings, 30 words per group</span></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" id="mwAdd">Add words</button><label class="btn">Upload .csv or .txt<input type="file" id="mwFile" accept=".csv,.txt,.tsv,text/plain,text/csv" class="sr-only"></label></div><div id="mwMsg" aria-live="polite"></div></section>';
    if (noDef.length) h += '<details class="card" open id="mwFill"><summary><b>' + noDef.length + ' word' + (noDef.length === 1 ? ' needs' : 's need') + ' a meaning</b> <span class="small muted">(not quizzed until then; Enter jumps to the next)</span></summary><div class="grid grid-2" style="margin-top:10px">' + noDef.slice(0, 40).map(function (w) {
      return '<div class="field"><label>' + U.esc(w) + ' <span class="tiny muted">Group ' + S.data.myWords[w].group + '</span><input type="text" maxlength="300" data-def="' + U.esc(w) + '"></label></div>';
    }).join('') + '</div>' + (noDef.length > 40 ? '<p class="small muted">Showing the first 40.</p>' : '') + '</details>';
    if (keys.length) h += '<section class="card"><h2>My groups</h2><div style="overflow-x:auto"><table class="small"><thead><tr><th>Group</th><th>Words</th><th>Started</th><th>Solid (21+ days)</th><th>Due</th><th></th></tr></thead><tbody>' + keys.map(function (g) {
      var ws = my[g], st = ws.filter(function (w) { return srs[w]; });
      return '<tr><td><b>' + g + '</b></td><td>' + ws.length + '</td><td style="min-width:110px"><div class="bar"><span style="width:' + U.pct(st.length, ws.length) + '%"></span></div><span class="tiny">' + st.length + '/' + ws.length + '</span></td><td>' + st.filter(function (w) { return srs[w].interval >= 21; }).length + '</td><td>' + st.filter(isDue).length + '</td>' +
        '<td class="nowrap"><a class="btn sm primary" href="#/vocab/quiz?scope=group:' + g + '">Quiz</a> ' + (st.length < ws.length ? '<button class="btn sm" data-known="' + g + '" title="Skip learning; just check each word once over the next 10 days">I know these</button> ' : '') + '<button class="btn sm ghost" data-del="' + g + '">Remove</button></td></tr>';
    }).join('') + '</tbody></table></div></section>';
    body.innerHTML = h;
    function add(text) {
      var r = Q.parse(text, Math.max(1, parseInt(U.$('#mwStart', body).value, 10) || 1));
      if (!r.words.length) { U.$('#mwMsg', body).innerHTML = '<p class="callout warn">No words found. Put one word per line, for example "laconic - using very few words".</p>'; return; }
      var n = Q.importWords(r.words), miss = r.words.filter(function (x) { return !V.info(x.word).def; }).length;
      V.myWordsView(body);
      U.$('#mwMsg', body).innerHTML = '<div class="callout good">' + n + ' new word' + (n === 1 ? '' : 's') + ' added' + (r.words.length > n ? ', ' + (r.words.length - n) + ' already in your list' : '') + '.' + (miss ? ' ' + miss + ' still need a meaning (below).' : '') + (r.skipped.length ? '<br><span class="small">Skipped: ' + U.esc(r.skipped.slice(0, 6).join(' · ')) + (r.skipped.length > 6 ? ' and ' + (r.skipped.length - 6) + ' more' : '') + '</span>' : '') + ' <a href="#/vocab/quiz">Start quizzing</a></div>';
    }
    U.$('#mwAdd', body).onclick = function () { add(U.$('#mwText', body).value); };
    U.$('#mwFile', body).onchange = function () { var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { add(rd.result); }; rd.readAsText(f); };
    U.$$('[data-def]', body).forEach(function (inp, k, arr) {
      inp.onchange = function () { S.data.myWords[inp.getAttribute('data-def')].def = inp.value.trim(); S.save(); };
      inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); if (arr[k + 1]) arr[k + 1].focus(); else inp.blur(); } };
    });
    U.$$('[data-known]', body).forEach(function (b) { b.onclick = function () { var ws = my[b.getAttribute('data-known')]; Q.markKnown(ws.filter(function (w) { return V.info(w).def; })); U.toast('Marked as known. Each comes back once in the next 10 days as a check.', 'good'); G.rerender(); }; });
    U.$$('[data-del]', body).forEach(function (b) {
      var g = b.getAttribute('data-del');
      b.onclick = function () { U.confirm('Remove group ' + g + '?', 'Its ' + my[g].length + ' words leave your list. Review history is kept, so adding them again picks up where you left off.', function () { my[g].forEach(function (w) { delete S.data.myWords[w]; }); S.save(true); G.rerender(); }, 'Remove'); };
    });
  };
})(window.GRE);
