/* vocab.js — SRS flashcards (SM-2 with Again/Hard/Good/Easy), deck browser, roots,
   synonym games (match pairs, odd-one-out, sprint, pick-2), nuance drills
   (sentence-fit) and confusable pairs. Misses feed the error log. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var V = G.Vocab = {};

  /* ---------- SRS (SM-2 variant) ---------- */
  var GRADES = { again: 0, hard: 3, good: 4, easy: 5 };
  V.schedule = function (card, grade) {
    var q = GRADES[grade], c = Object.assign({ ef: 2.5, interval: 0, reps: 0, lapses: 0 }, card || {});
    if (q < 3) { c.reps = 0; c.interval = 0; c.lapses++; }
    else {
      if (c.reps === 0) c.interval = q === 5 ? 3 : 1;
      else if (c.reps === 1) c.interval = q === 3 ? 3 : q === 5 ? 8 : 6;
      else c.interval = Math.round(c.interval * (q === 3 ? 1.2 : q === 5 ? c.ef * 1.3 : c.ef));
      c.interval = Math.max(1, c.interval);
      c.reps++;
    }
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    c.last = U.today();
    c.due = U.addDays(c.last, c.interval);
    return c;
  };
  V.preview = function (card, grade) { var c = V.schedule(card, grade); return c.interval === 0 ? '<1d' : c.interval + 'd'; };
  V.dueList = function () {
    var srs = S.data.srs, t = U.today();
    return Object.keys(srs).filter(function (w) { return srs[w].due <= t && G.Data.wordMap[w]; }).sort(function (a, b) { return srs[a].due < srs[b].due ? -1 : 1; });
  };
  V.dueCount = function () { return S.data ? V.dueList().length : 0; };
  V.newLeft = function () {
    var n = S.data.srsNew, t = U.today();
    return Math.max(0, S.data.settings.newPerDay - (n.date === t ? n.count : 0));
  };
  function newWords(deck, n) {
    var srs = S.data.srs;
    return (deck ? G.Data.words : mixedOrder()).filter(function (w) { return !srs[w.word] && (!deck || w.cluster === deck); }).slice(0, n).map(function (w) { return w.word; });
  }
  // "All decks": interleave clusters round-robin so a day's new words span many themes
  var _mixed = null;
  function mixedOrder() {
    if (_mixed && _mixed.n === G.Data.words.length) return _mixed.list;
    var by = U.groupBy(G.Data.words, function (w) { return w.cluster; }), keys = Object.keys(by), list = [], i = 0, more = true;
    while (more) { more = false; keys.forEach(function (k) { if (by[k][i]) { list.push(by[k][i]); more = true; } }); i++; }
    _mixed = { n: G.Data.words.length, list: list };
    return list;
  }
  function logVocabMiss(word, tag, detail) {
    var t = U.today();
    var dup = S.data.errors.some(function (e) { return e.source === 'vocab' && e.word === word && e.date.slice(0, 10) === t && e.tags[0] === tag; });
    if (!dup) S.addVocabError(word, tag, detail);
  }

  function wordBack(w) {
    return '<div class="back"><p><i>' + U.esc(w.pos) + '</i> · <span class="pill ' + (w.connotation === 'positive' ? 'good' : w.connotation === 'negative' ? 'bad' : '') + '">' + w.connotation + '</span> <span class="pill">' + U.esc(w.cluster) + '</span></p>' +
      '<p style="font-size:1.1rem"><b>' + U.esc(w.def) + '</b></p>' +
      (w.intensity ? '<p class="small">Intensity: ' + U.esc(w.intensity) + '</p>' : '') +
      '<p><i>“' + U.esc(w.example) + '”</i></p>' +
      '<p class="small"><b>Synonyms:</b> ' + U.esc(w.synonyms.join(', ')) + (w.antonyms.length ? ' · <b>Antonyms:</b> ' + U.esc(w.antonyms.join(', ')) : '') + '</p>' +
      (w.roots ? '<p class="small"><b>Root:</b> ' + U.esc(w.roots) + '</p>' : '') + '</div>';
  }
  V.wordBack = wordBack;

  /* ---------- Views ---------- */
  var TABS = [['study', 'Flashcards'], ['browse', 'Word decks'], ['roots', 'Roots'], ['games', 'Games'], ['nuance', 'Nuance drill'], ['confusables', 'Confusables']];
  G.Views.vocab = function (main, parts, query) {
    var tab = parts[0] || 'study';
    main.innerHTML = '<div class="page-head"><div><h1>Vocabulary</h1><p>' + G.Data.words.length + ' words · ' + (G.roots || []).length + ' roots · ' + (G.sentenceFit || []).length + ' nuance items · ' + (G.confusables || []).length + ' confusable pairs</p></div></div>' +
      '<div class="tabs" role="tablist">' + TABS.map(function (t) { return '<a class="tab" role="tab" aria-selected="' + (t[0] === tab) + '" href="#/vocab/' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div><div id="vbody"></div>';
    var body = U.$('#vbody', main);
    ({ study: study, browse: browse, roots: roots, games: games, nuance: nuance, confusables: confusables }[tab] || study)(body, query);
  };

  /* ----- Flashcards ----- */
  function study(body, query) {
    var deck = query.deck || '';
    var clusters = Array.from(new Set(G.Data.words.map(function (w) { return w.cluster; }))).sort();
    var due = V.dueList();
    var fresh = newWords(deck, V.newLeft());
    var queue = due.map(function (w) { return { w: w, isNew: false }; }).concat(fresh.map(function (w) { return { w: w, isNew: true }; }));
    var learned = Object.keys(S.data.srs).length, mature = Object.keys(S.data.srs).filter(function (w) { return S.data.srs[w].interval >= 21; }).length;
    body.innerHTML = '<div class="grid grid-4">' + G.statCard('Due now', due.length) + G.statCard('New today', fresh.length, 'limit ' + S.data.settings.newPerDay + '/day (Settings)') +
      G.statCard('Started', learned + ' / ' + G.Data.words.length) + G.statCard('Mature (21d+)', mature) + '</div>' +
      '<div class="row" style="margin-bottom:12px"><label for="deckSel">New words from deck:</label><select id="deckSel"><option value="">All decks (in order)</option>' + clusters.map(function (c) { return '<option' + (c === deck ? ' selected' : '') + '>' + U.esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<div id="cardHost"></div>';
    U.$('#deckSel', body).onchange = function () { G.navigate('#/vocab/study?deck=' + encodeURIComponent(this.value)); };
    var host = U.$('#cardHost', body), i = 0, done = 0, t0 = Date.now();
    function next() {
      if (i >= queue.length) {
        S.logTime(Math.round((Date.now() - t0) / 1000));
        host.innerHTML = '<div class="flashcard"><div class="word">All done 🎉</div><p>You reviewed ' + done + ' card(s). Come back tomorrow, or play a game to reinforce today\'s words.</p><p><a class="btn" href="#/vocab/games">Games</a> <a class="btn" href="#/vocab/nuance">Nuance drill</a></p></div>';
        G.refreshChrome(); return;
      }
      var item = queue[i], w = G.Data.wordMap[item.w], card = S.data.srs[item.w];
      host.innerHTML = '<p class="small muted center">Card ' + (i + 1) + ' of ' + queue.length + (item.isNew ? ' · <span class="pill info">new</span>' : '') + '</p>' +
        '<div class="flashcard" aria-live="polite"><div class="word">' + U.esc(w.word) + '</div><div class="muted">' + U.esc(w.pos) + '</div>' +
        '<p class="small muted">Say the meaning out loud, then reveal.</p><button class="btn primary" id="reveal">Show answer (space)</button></div><div id="grades"></div>';
      var reveal = function () {
        U.$('.flashcard', host).innerHTML = '<div class="word">' + U.esc(w.word) + '</div>' + wordBack(w);
        U.$('#grades', host).innerHTML = '<div class="srs-btns">' + ['again', 'hard', 'good', 'easy'].map(function (g, k) {
          return '<button class="btn ' + (g === 'again' ? 'danger' : g === 'good' ? 'primary' : '') + '" data-g="' + g + '">' + g[0].toUpperCase() + g.slice(1) + ' <small>' + (k + 1) + ' · ' + V.preview(card, g) + '</small></button>';
        }).join('') + '</div>';
        U.$$('[data-g]', host).forEach(function (b) { b.onclick = function () { grade(b.getAttribute('data-g')); }; });
      };
      var grade = function (g) {
        if (item.isNew && !S.data.srs[item.w]) {
          var n = S.data.srsNew; if (n.date !== U.today()) { n.date = U.today(); n.count = 0; } n.count++;
        }
        S.data.srs[item.w] = V.schedule(card, g);
        if (g === 'again') {
          queue.push({ w: item.w, isNew: false });
          if (!item.isNew) logVocabMiss(item.w, 'Vocab unknown', { note: 'Flashcard: forgot the meaning' });
        }
        S.addXP(1, 'Vocab review'); done++; i++; S.checkBadges(); S.save(); next();
      };
      U.$('#reveal', host).onclick = reveal;
      host.onkeydown = null;
      document.onkeydown = function (e) {
        if (!U.$('#cardHost')) { document.onkeydown = null; return; }
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
        if (e.key === ' ' && U.$('#reveal', host)) { e.preventDefault(); reveal(); }
        else if (/^[1-4]$/.test(e.key) && U.$('[data-g]', host)) grade(['again', 'hard', 'good', 'easy'][+e.key - 1]);
      };
    }
    if (!queue.length) host.innerHTML = '<div class="flashcard"><div class="word">Nothing due</div><p>No reviews are due and today\'s new-word limit is used up. Raise the limit in Progress/Backup → Settings, or play a game.</p></div>';
    else next();
  }

  /* ----- Browse decks ----- */
  function browse(body, query) {
    var clusters = Array.from(new Set(G.Data.words.map(function (w) { return w.cluster; }))).sort();
    body.innerHTML = '<div class="row" style="margin-bottom:12px"><input type="search" id="vq" placeholder="Search words or definitions" aria-label="Search words">' +
      '<select id="vc" aria-label="Deck"><option value="">All decks</option>' + clusters.map(function (c) { return '<option>' + U.esc(c) + '</option>'; }).join('') + '</select>' +
      '<select id="vk" aria-label="Connotation"><option value="">Any connotation</option><option>positive</option><option>negative</option><option>neutral</option></select>' +
      '<span class="small muted" id="vn"></span></div><div class="word-grid" id="vgrid"></div>';
    if (query.deck) U.$('#vc', body).value = query.deck;
    function draw() {
      var q = U.$('#vq', body).value.toLowerCase(), c = U.$('#vc', body).value, k = U.$('#vk', body).value;
      var list = G.Data.words.filter(function (w) {
        return (!c || w.cluster === c) && (!k || w.connotation === k) && (!q || (w.word + ' ' + w.def + ' ' + w.synonyms.join(' ')).toLowerCase().indexOf(q) >= 0);
      });
      U.$('#vn', body).textContent = list.length + ' words';
      U.$('#vgrid', body).innerHTML = list.slice(0, 240).map(function (w) {
        var st = S.data.srs[w.word];
        return '<div class="word-card"><div class="row between"><b>' + U.esc(w.word) + '</b><span class="tiny muted">' + U.esc(w.pos) + (st ? ' · next ' + st.due.slice(5) : '') + '</span></div>' +
          '<div>' + U.esc(w.def) + '</div><div class="tiny muted" style="margin-top:4px"><i>' + U.esc(w.example) + '</i></div>' +
          '<div class="tiny" style="margin-top:4px">≈ ' + U.esc(w.synonyms.slice(0, 3).join(', ')) + (w.antonyms.length ? ' · ≠ ' + U.esc(w.antonyms.slice(0, 2).join(', ')) : '') + '</div>' +
          (st ? '' : '<button class="btn sm" data-add="' + U.esc(w.word) + '" style="margin-top:6px">+ Add to today\'s cards</button>') + '</div>';
      }).join('') + (list.length > 240 ? '<p class="muted">Showing 240 of ' + list.length + '. Narrow the search.</p>' : '');
      U.$$('[data-add]', body).forEach(function (b) {
        b.onclick = function () { var w = b.getAttribute('data-add'); S.data.srs[w] = { ef: 2.5, interval: 0, reps: 0, lapses: 0, due: U.today(), last: null }; S.save(); b.replaceWith(U.h('<span class="pill good">added</span>')); G.refreshChrome(); };
      });
    }
    ['#vq', '#vc', '#vk'].forEach(function (s) { U.$(s, body).addEventListener('input', draw); });
    draw();
  }

  /* ----- Roots ----- */
  function roots(body) {
    var rs = G.roots || [];
    body.innerHTML = '<div class="row between"><p class="muted">Roots, prefixes and suffixes help you guess unknown words. Quiz yourself below.</p><button class="btn primary" id="rootQuiz">Root quiz (10)</button></div><div id="rq"></div>' +
      '<table class="small"><thead><tr><th>Root</th><th>Type</th><th>Meaning</th><th>Examples</th></tr></thead><tbody>' + rs.map(function (r) {
        return '<tr><td><b>' + U.esc(r.root) + '</b></td><td>' + U.esc(r.type || 'root') + '</td><td>' + U.esc(r.meaning) + '</td><td>' + U.esc(r.examples.join(', ')) + '</td></tr>';
      }).join('') + '</tbody></table>';
    U.$('#rootQuiz', body).onclick = function () {
      var items = U.sample(rs, 10), k = 0, score = 0, host = U.$('#rq', body);
      (function ask() {
        if (k >= items.length) { host.innerHTML = '<div class="callout good">Root quiz: ' + score + ' / ' + items.length + '</div>'; S.data.vocabGames.push({ id: U.uid('vg'), date: new Date().toISOString(), game: 'roots', score: score, total: items.length }); S.addXP(score, 'Root quiz'); return; }
        var r = items[k], opts = U.shuffle([r.meaning].concat(U.sample(rs.filter(function (x) { return x !== r; }), 3).map(function (x) { return x.meaning; })));
        host.innerHTML = '<div class="card"><p>' + (k + 1) + '/10 · What does <b>' + U.esc(r.root) + '</b> mean? <span class="muted small">(as in ' + U.esc(r.examples.slice(0, 2).join(', ')) + ')</span></p><div class="choices">' + opts.map(function (o) { return '<button class="choice" data-o="' + U.esc(o) + '"><span class="ctext">' + U.esc(o) + '</span></button>'; }).join('') + '</div></div>';
        U.$$('[data-o]', host).forEach(function (b) { b.onclick = function () { var ok = b.getAttribute('data-o') === r.meaning; if (ok) score++; b.classList.add(ok ? 'correct' : 'wrong'); setTimeout(function () { k++; ask(); }, ok ? 350 : 900); }; });
      })();
    };
  }

  /* ----- Games ----- */
  function games(body) {
    body.innerHTML = '<div class="grid grid-2">' +
      gameCard('match', 'Match pairs', 'Match 6 words to their synonyms against the clock.') +
      gameCard('odd', 'Odd one out', 'Three words share a meaning; find the one that does not.') +
      gameCard('sprint', 'Synonym sprint (60 s)', 'Pick the synonym as fast as you can.') +
      gameCard('pick2', 'SE-style: pick the 2', 'Pick the two words that fit the definition, like Sentence Equivalence.') +
      '</div><div id="gameHost"></div>';
    U.$$('[data-game]', body).forEach(function (b) { b.onclick = function () { var host = U.$('#gameHost', body); ({ match: gMatch, odd: gOdd, sprint: gSprint, pick2: gPick2 })[b.getAttribute('data-game')](host); host.scrollIntoView({ behavior: 'smooth' }); }; });
  }
  function gameCard(id, t, d) { return '<div class="card"><h3>' + t + '</h3><p class="small muted">' + d + '</p><button class="btn primary" data-game="' + id + '">Play</button></div>'; }
  function pool() { // prefer words already started in SRS so games reinforce them
    var started = G.Data.words.filter(function (w) { return S.data.srs[w.word]; });
    return started.length >= 40 ? started : G.Data.words;
  }
  function finishGame(host, game, score, total, extra) {
    S.data.vocabGames.push({ id: U.uid('vg'), date: new Date().toISOString(), game: game, score: score, total: total });
    S.addXP(Math.max(1, Math.round(score / 2)), 'Vocab game');
    host.innerHTML = '<div class="card callout good"><h3>Score: ' + score + ' / ' + total + '</h3>' + (extra || '') + '</div>';
  }
  function gMatch(host) {
    var words = [], cand = U.shuffle(pool().slice()); cand.forEach(function (w) { if (words.length < 6 && !words.some(function (x) { return x.synonyms[0] === w.synonyms[0] || x.synonyms.indexOf(w.word) >= 0 || w.synonyms.indexOf(x.word) >= 0 || x.cluster === w.cluster; })) words.push(w); }); var t0 = Date.now(), sel = null, matched = 0, misses = 0;
    var tiles = U.shuffle(words.map(function (w) { return { k: w.word, label: w.word, side: 'w' }; }).concat(words.map(function (w) { return { k: w.word, label: w.synonyms[0], side: 's' }; })));
    host.innerHTML = '<div class="card"><h3>Match pairs</h3><p class="small muted">Click a word, then its synonym.</p><div class="game-grid">' + tiles.map(function (t, i) { return '<button class="game-tile" data-i="' + i + '">' + U.esc(t.label) + '</button>'; }).join('') + '</div></div>';
    U.$$('.game-tile', host).forEach(function (b) {
      b.onclick = function () {
        var t = tiles[+b.getAttribute('data-i')]; if (b.classList.contains('ok')) return;
        if (!sel) { sel = { b: b, t: t }; b.classList.add('sel'); return; }
        if (sel.b === b) { b.classList.remove('sel'); sel = null; return; }
        if (sel.t.k === t.k && sel.t.side !== t.side) { b.classList.add('ok'); sel.b.classList.add('ok'); sel.b.classList.remove('sel'); matched++; }
        else { misses++; var a = sel.b; a.classList.add('no'); b.classList.add('no'); setTimeout(function () { a.classList.remove('no', 'sel'); b.classList.remove('no'); }, 500); logVocabMiss(sel.t.side === 'w' ? sel.t.k : t.k, 'Vocab unknown', { note: 'Match pairs miss' }); }
        sel = null;
        if (matched === 6) finishGame(host, 'match', Math.max(0, 6 - misses), 6, '<p>Time: ' + Math.round((Date.now() - t0) / 1000) + ' s · misses: ' + misses + '</p><button class="btn" onclick="GRE.rerender()">Play again</button>');
      };
    });
  }
  function gOdd(host) {
    var byC = U.groupBy(G.Data.words, function (w) { return w.cluster; });
    var ok = Object.keys(byC).filter(function (c) { return byC[c].length >= 3; });
    var rounds = 8, k = 0, score = 0;
    (function round() {
      if (k >= rounds) return finishGame(host, 'odd', score, rounds, '<button class="btn" onclick="GRE.rerender()">Play again</button>');
      var c = U.sample(ok, 1)[0], three = U.sample(byC[c], 3), oddW = U.sample(G.Data.words.filter(function (w) { return w.cluster !== c; }), 1)[0];
      var opts = U.shuffle(three.concat([oddW]));
      host.innerHTML = '<div class="card"><h3>Odd one out ' + (k + 1) + '/' + rounds + '</h3><div class="game-grid">' + opts.map(function (w) { return '<button class="game-tile" data-w="' + U.esc(w.word) + '">' + U.esc(w.word) + '</button>'; }).join('') + '</div><div id="oddFb"></div></div>';
      U.$$('[data-w]', host).forEach(function (b) {
        b.onclick = function () {
          var right = b.getAttribute('data-w') === oddW.word; if (right) score++; else logVocabMiss(b.getAttribute('data-w'), 'Vocab nuance', { note: 'Odd-one-out' });
          U.$('#oddFb', host).innerHTML = '<p class="callout ' + (right ? 'good' : 'bad') + '">' + (right ? 'Yes. ' : 'No. ') + 'The group is <b>' + U.esc(c) + '</b> (' + three.map(function (w) { return U.esc(w.word) + ' = ' + U.esc(w.def); }).join('; ') + '). <b>' + U.esc(oddW.word) + '</b> = ' + U.esc(oddW.def) + '.</p><button class="btn primary" id="oddNext">Next</button>';
          U.$$('[data-w]', host).forEach(function (x) { x.disabled = true; });
          U.$('#oddNext', host).onclick = function () { k++; round(); };
        };
      });
    })();
  }
  function gSprint(host) {
    var P = pool(), left = 60, score = 0, total = 0, timer;
    function q() {
      var w = U.sample(P, 1)[0], right = w.synonyms[0];
      var dist = U.sample(G.Data.words.filter(function (x) { return x.cluster !== w.cluster; }), 3).map(function (x) { return x.synonyms[0]; });
      var opts = U.shuffle([right].concat(dist));
      host.innerHTML = '<div class="card"><div class="row between"><h3>Synonym sprint</h3><b>⏱ ' + left + 's · ' + score + ' right</b></div><p style="font-size:1.4rem"><b>' + U.esc(w.word) + '</b></p><div class="game-grid">' + opts.map(function (o) { return '<button class="game-tile" data-o="' + U.esc(o) + '">' + U.esc(o) + '</button>'; }).join('') + '</div></div>';
      U.$$('[data-o]', host).forEach(function (b) { b.onclick = function () { total++; if (b.getAttribute('data-o') === right) score++; else logVocabMiss(w.word, 'Vocab unknown', { note: 'Sprint miss', right: right, mine: b.getAttribute('data-o') }); q(); }; });
    }
    q();
    timer = setInterval(function () {
      if (!document.body.contains(host)) return clearInterval(timer);
      left--; var hb = host.querySelector('.row b'); if (hb) hb.textContent = '⏱ ' + left + 's · ' + score + ' right';
      if (left <= 0) { clearInterval(timer); finishGame(host, 'sprint', score, total, '<button class="btn" onclick="GRE.rerender()">Play again</button>'); }
    }, 1000);
  }
  function gPick2(host) {
    var rounds = 6, k = 0, score = 0;
    (function round() {
      if (k >= rounds) return finishGame(host, 'pick2', score, rounds, '<button class="btn" onclick="GRE.rerender()">Play again</button>');
      var w = U.sample(pool(), 1)[0];
      var partner = w.synonyms.find(function (s) { return !G.Data.wordMap[s] || G.Data.wordMap[s].cluster === w.cluster; }) || w.synonyms[0];
      var dist = U.sample(G.Data.words.filter(function (x) { return x.cluster !== w.cluster && x.word !== partner; }), 4).map(function (x) { return x.word; });
      var opts = U.shuffle([w.word, partner].concat(dist)), picked = [];
      host.innerHTML = '<div class="card"><h3>Pick the 2 ' + (k + 1) + '/' + rounds + '</h3><p>Select the <b>two</b> words that mean: <b>' + U.esc(w.def) + '</b></p><div class="game-grid">' +
        opts.map(function (o) { return '<button class="game-tile" data-o="' + U.esc(o) + '">' + U.esc(o) + '</button>'; }).join('') + '</div><div id="p2fb"></div></div>';
      U.$$('[data-o]', host).forEach(function (b) {
        b.onclick = function () {
          if (picked.length >= 2) return;
          var o = b.getAttribute('data-o'); if (picked.indexOf(o) >= 0) return; picked.push(o); b.classList.add('sel');
          if (picked.length === 2) {
            var ok = picked.indexOf(w.word) >= 0 && picked.indexOf(partner) >= 0; if (ok) score++; else logVocabMiss(w.word, 'Vocab nuance', { note: 'Pick-2 miss' });
            U.$$('[data-o]', host).forEach(function (x) { var v = x.getAttribute('data-o'); if (v === w.word || v === partner) x.classList.add('ok'); else if (picked.indexOf(v) >= 0) x.classList.add('no'); x.disabled = true; });
            U.$('#p2fb', host).innerHTML = '<p class="callout ' + (ok ? 'good' : 'bad') + '">' + U.esc(w.word) + ' ≈ ' + U.esc(partner) + '. ' + U.esc(w.example) + '</p><button class="btn primary" id="p2n">Next</button>';
            U.$('#p2n', host).onclick = function () { k++; round(); };
          }
        };
      });
    })();
  }

  /* ----- Nuance drill (sentence-fit) ----- */
  function nuance(body) {
    var items = G.sentenceFit || [];
    body.innerHTML = '<p class="muted">Two close words; only one fits the sentence\'s tone, intensity or contrast. Rounds of 10, drawn from ' + items.length + ' items.</p><div id="nf"></div>';
    var host = U.$('#nf', body), set = U.sample(items, 10), k = 0, score = 0;
    (function ask() {
      if (k >= set.length) {
        S.data.vocabGames.push({ id: U.uid('vg'), date: new Date().toISOString(), game: 'nuance', score: score, total: set.length });
        S.addXP(score, 'Nuance drill'); S.checkBadges();
        host.innerHTML = '<div class="card callout good"><h3>Nuance drill: ' + score + ' / ' + set.length + '</h3><button class="btn" onclick="GRE.rerender()">Another round</button></div>'; return;
      }
      var it = set[k], opts = U.shuffle(it.options.slice());
      host.innerHTML = '<div class="card"><p class="small muted">' + (k + 1) + ' / ' + set.length + '</p><p style="font-size:1.1rem">' + U.esc(it.sentence).replace('___', '<span class="blank-gap">&nbsp;</span>') + '</p>' +
        '<div class="row">' + opts.map(function (o) { return '<button class="btn" data-o="' + U.esc(o) + '">' + U.esc(o) + '</button>'; }).join('') + '</div><div id="nfb"></div></div>';
      U.$$('[data-o]', host).forEach(function (b) {
        b.onclick = function () {
          var o = b.getAttribute('data-o'), ok = o === it.answer; if (ok) score++; else logVocabMiss(it.answer, 'Vocab nuance', { note: 'Sentence-fit: chose "' + o + '"', right: it.answer, mine: o });
          U.$$('[data-o]', host).forEach(function (x) { x.disabled = true; x.classList.add(x.getAttribute('data-o') === it.answer ? 'good' : 'ghost'); });
          U.$('#nfb', host).innerHTML = '<div class="callout ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Right.' : 'Not quite.') + '</b> ' + U.esc(it.why) + '</div><button class="btn primary" id="nfn">Next</button>';
          U.$('#nfn', host).onclick = function () { k++; ask(); };
        };
      });
    })();
  }

  /* ----- Confusables ----- */
  function confusables(body) {
    var cs = G.confusables || [];
    body.innerHTML = '<div class="row between"><p class="muted">Words that look, sound or sit near each other. Learn the hook, then quiz.</p><button class="btn primary" id="cq">Quiz me (10)</button></div><div id="cqh"></div>' +
      '<div class="grid grid-2">' + cs.map(function (c) {
        return '<div class="word-card"><b>' + U.esc(c.pair[0]) + '</b> vs <b>' + U.esc(c.pair[1]) + '</b><ul class="small" style="margin:6px 0"><li><b>' + U.esc(c.pair[0]) + '</b>: ' + U.esc(c.defs[0]) + '</li><li><b>' + U.esc(c.pair[1]) + '</b>: ' + U.esc(c.defs[1]) + '</li></ul><div class="tiny">💡 ' + U.esc(c.hook) + '</div></div>';
      }).join('') + '</div>';
    U.$('#cq', body).onclick = function () {
      var set = U.sample(cs, 10), k = 0, score = 0, host = U.$('#cqh', body);
      (function ask() {
        if (k >= set.length) {
          S.data.vocabGames.push({ id: U.uid('vg'), date: new Date().toISOString(), game: 'confusables', score: score, total: set.length });
          S.addXP(score, 'Confusables quiz'); S.checkBadges();
          host.innerHTML = '<div class="card callout good"><h3>Confusables: ' + score + ' / ' + set.length + '</h3></div>'; return;
        }
        var c = set[k];
        host.innerHTML = '<div class="card"><p class="small muted">' + (k + 1) + ' / 10</p><p style="font-size:1.1rem">' + U.esc(c.quiz.sentence).replace('___', '<span class="blank-gap">&nbsp;</span>') + '</p><div class="row">' +
          c.pair.map(function (o) { return '<button class="btn" data-o="' + U.esc(o) + '">' + U.esc(o) + '</button>'; }).join('') + '</div><div id="cqf"></div></div>';
        U.$$('[data-o]', host).forEach(function (b) {
          b.onclick = function () {
            var o = b.getAttribute('data-o'), ok = o === c.quiz.answer; if (ok) score++; else logVocabMiss(c.quiz.answer, 'Vocab nuance', { note: 'Confusable: ' + c.pair.join(' vs '), right: c.quiz.answer, mine: o });
            U.$$('[data-o]', host).forEach(function (x) { x.disabled = true; });
            U.$('#cqf', host).innerHTML = '<div class="callout ' + (ok ? 'good' : 'bad') + '"><b>' + U.esc(c.quiz.answer) + '</b>. ' + U.esc(c.pair[0]) + ': ' + U.esc(c.defs[0]) + ' · ' + U.esc(c.pair[1]) + ': ' + U.esc(c.defs[1]) + '<br>💡 ' + U.esc(c.hook) + '</div><button class="btn primary" id="cqn">Next</button>';
            U.$('#cqn', host).onclick = function () { k++; ask(); };
          };
        });
      })();
    };
  }
})(window.GRE);
