/* app.js — boot, data registry, router, navigation, theme, Progress/Backup and Help pages. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  G.Views = G.Views || {};
  G.Data = G.Data || {};

  /* ---------- Data registry (validated at load) ---------- */
  function buildRegistry() {
    var tax = G.taxonomy;
    G.passages = G.passages || [];
    G.questions = G.questions || [];
    var pmap = {};
    G.passages.forEach(function (p) {
      var errs = G.Schema.validatePassage(p);
      if (errs.length) console.warn('[GRE data] malformed passage ' + p.id + ': ' + errs.join('; '));
      pmap[p.id] = p;
    });
    var good = [], ids = {};
    var all = G.questions.concat((G.diagnostic && G.diagnostic.questions) || []);
    all.forEach(function (q) {
      var errs = G.Schema.validateQuestion(q, { taxonomy: tax, passages: pmap });
      if (ids[q.id]) errs.push('duplicate id');
      ids[q.id] = 1;
      if (errs.length) { console.warn('[GRE data] malformed question ' + (q && q.id) + ' skipped: ' + errs.join('; ')); return; }
      good.push(q);
    });
    G.Data.passages = pmap;
    G.Data.allQuestions = good;
    G.Data.byId = {}; good.forEach(function (q) { G.Data.byId[q.id] = q; });
    var diagIds = {}; ((G.diagnostic && G.diagnostic.questions) || []).forEach(function (q) { diagIds[q.id] = 1; });
    G.Data.questions = good.filter(function (q) { return !diagIds[q.id]; }); // practice bank
    G.Data.diagnostic = good.filter(function (q) { return diagIds[q.id]; });
    G.Data.lessons = (G.lessons || []).filter(function (l) {
      var errs = G.Schema.validateLesson(l);
      if (errs.length) console.warn('[GRE data] malformed lesson ' + l.id + ': ' + errs.join('; '));
      return !errs.length;
    });
    G.Data.words = [];
    var wseen = {};
    (G.vocab || []).forEach(function (w) {
      var errs = G.Schema.validateWord(w);
      if (wseen[w.word]) errs.push('duplicate word');
      wseen[w.word] = 1;
      if (errs.length) console.warn('[GRE data] malformed word ' + w.word + ': ' + errs.join('; '));
      else G.Data.words.push(w);
    });
    G.Data.wordMap = {}; G.Data.words.forEach(function (w) { G.Data.wordMap[w.word] = w; });
  }

  G.labelFor = function (sub) {
    var c = G.taxonomy.curriculum;
    for (var sec in c) for (var d in c[sec].domains) { var st = c[sec].domains[d].subtopics; if (st[sub]) return st[sub]; if (d === sub) return c[sec].domains[d].label; }
    return sub;
  };
  G.domainLabel = function (sec, dom) {
    var s = G.taxonomy.curriculum[sec]; return s && s.domains[dom] ? s.domains[dom].label : dom;
  };
  G.subtopicSection = function (sub) {
    var c = G.taxonomy.curriculum;
    for (var sec in c) for (var d in c[sec].domains) if (c[sec].domains[d].subtopics[sub]) return { section: sec, domain: d };
    return null;
  };

  /* ---------- Theme ---------- */
  // Colour themes live in css/styles.css as [data-theme="id"]; tone picks the light or dark base.
  G.themes = [
    { id: 'auto', label: 'Follow system', tone: null, dots: ['#f6f7f9', '#2f5d8a', '#12161c'] },
    { id: 'light', label: 'Light', tone: 'light', dots: ['#f6f7f9', '#2f5d8a', '#6b4fa0'] },
    { id: 'dark', label: 'Dark', tone: 'dark', dots: ['#12161c', '#7fb0e0', '#b59ae0'] },
    { id: 'sepia', label: 'Sepia', tone: 'light', dots: ['#f4ecdf', '#8a4b1f', '#2f6d7a'] },
    { id: 'ocean', label: 'Ocean', tone: 'light', dots: ['#eef6f7', '#0f6e7a', '#2b5fa8'] },
    { id: 'forest', label: 'Forest', tone: 'light', dots: ['#f1f5ee', '#2f6b34', '#7a5a1e'] },
    { id: 'lavender', label: 'Lavender', tone: 'light', dots: ['#f5f3fa', '#5b3fa0', '#a0407a'] },
    { id: 'midnight', label: 'Midnight', tone: 'dark', dots: ['#0b1020', '#8ab4ff', '#c4a6ff'] },
    { id: 'plum', label: 'Plum', tone: 'dark', dots: ['#1a1220', '#e0a3ff', '#ffb38a'] },
    { id: 'contrast', label: 'High contrast', tone: 'dark', dots: ['#000000', '#ffd400', '#66e0ff'] }
  ];
  function themeById(id) { return G.themes.find(function (t) { return t.id === id; }) || G.themes[0]; }
  function applyTheme() {
    var t = themeById(S.data.settings.theme), id = t.id, tone = t.tone;
    if (id === 'auto') { tone = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; id = tone; }
    document.documentElement.setAttribute('data-theme', id);
    document.documentElement.setAttribute('data-tone', tone);
  }
  G.applyTheme = applyTheme;
  G.themePicker = function (current) {
    return '<div class="theme-swatches" role="group" aria-label="Colour theme">' + G.themes.map(function (t) {
      return '<button type="button" class="theme-swatch" data-theme-pick="' + t.id + '" aria-pressed="' + (t.id === current) + '"><span class="dots" aria-hidden="true">' + t.dots.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>' + U.esc(t.label) + '</button>';
    }).join('') + '</div>';
  };
  G.bindThemePicker = function (root, onPick) {
    U.$$('[data-theme-pick]', root).forEach(function (b) {
      b.onclick = function () {
        S.data.settings.theme = b.getAttribute('data-theme-pick'); S.save(); applyTheme();
        U.$$('[data-theme-pick]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (onPick) onPick();
      };
    });
  };

  /* ---------- Top bar ---------- */
  function renderTopStats() {
    var el = document.getElementById('topbarStats'); if (!el) return;
    var lv = S.level();
    var due = G.Vocab && G.Vocab.dueCount ? G.Vocab.dueCount() : 0;
    el.innerHTML = '<span title="Daily streak">🔥 ' + S.streakAlive() + '</span>' +
      '<span title="Level and XP">⭐ Lv ' + lv.level + ' · ' + S.data.xp + ' XP</span>' +
      '<span class="opt" title="Vocab cards due">🃏 ' + due + ' due</span>' +
      (G.Review && G.Review.isDue() ? '<a class="pill warn" href="#/errors/review" title="Weekly mistake review">Review due</a>' : '');
  }
  G.refreshChrome = renderTopStats;

  /* ---------- Router ---------- */
  var current = { name: null };
  G.activeSession = null; // set by session runners to guard navigation

  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var qIdx = h.indexOf('?');
    var path = qIdx >= 0 ? h.slice(0, qIdx) : h, query = qIdx >= 0 ? U.parseQuery(h.slice(qIdx + 1)) : {};
    var parts = path.split('/').filter(Boolean);
    return { name: parts[0] || 'dashboard', parts: parts.slice(1), query: query, raw: h };
  }
  var lastHash = location.hash;
  function route() {
    var r = parseHash();
    if (G.activeSession && G.activeSession.guard && location.hash !== lastHash) {
      var target = location.hash;
      history.replaceState(null, '', lastHash);
      U.confirm('Leave this section?', 'Your current set is in progress. Leaving now ends it without saving answers.', function () {
        try { G.activeSession.abort(); } catch (e) {}
        G.activeSession = null; location.hash = target;
      }, 'Leave');
      return;
    }
    if (G.activeSession && G.activeSession.abort) { try { G.activeSession.abort(); } catch (e) {} G.activeSession = null; }
    lastHash = location.hash;
    var main = document.getElementById('main');
    var view = G.Views[r.name];
    U.$$('.sidenav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === r.name); a.removeAttribute('aria-current'); if (a.getAttribute('data-nav') === r.name) a.setAttribute('aria-current', 'page'); });
    document.getElementById('sidenav').classList.remove('open');
    document.getElementById('navToggle').setAttribute('aria-expanded', 'false');
    main.innerHTML = '';
    if (!view) { main.innerHTML = '<div class="card"><h1>Page not found</h1><p><a href="#/dashboard">Back to the dashboard</a></p></div>'; return; }
    current = r;
    try { view(main, r.parts, r.query); }
    catch (e) { console.error(e); main.innerHTML = '<div class="card callout bad"><h2>Something went wrong</h2><p>' + U.esc(e.message) + '</p></div>'; }
    if (!r.query.keepScroll) window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    renderTopStats();
  }
  G.navigate = function (hash) { if (location.hash === hash) route(); else location.hash = hash; };
  G.rerender = function () { route(); };

  /* ---------- Backup banner ---------- */
  G.backupBanner = function () {
    var days = S.daysSinceExport();
    var hasData = S.data.attempts.length || S.data.essays.length || Object.keys(S.data.srs).length;
    if (!hasData || days <= 7) return '';
    return '<div class="banner" role="status"><span>💾 ' + (days === Infinity ? 'You have never exported a backup.' : 'Last backup was ' + days + ' days ago.') +
      ' Browser storage can be wiped when site data is cleared. Export a backup now.</span><button class="btn sm primary" data-action="export">Export progress</button></div>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-action="export"]'); if (b) { S.exportJSON(); U.toast('Backup downloaded.', 'good'); G.rerender(); }
  });

  /* ---------- Progress / Backup page ---------- */
  G.Views.progress = function (main) {
    var d = S.data;
    var counts = { attempts: d.attempts.length, errors: d.errors.length, words: Object.keys(d.srs).length, essays: d.essays.length, mocks: d.mocks.length };
    main.innerHTML =
      '<div class="page-head"><div><h1>Progress & Backup</h1><p>Your data lives only in this browser. Export weekly; import on any device.</p></div></div>' +
      G.backupBanner() +
      '<div class="grid grid-4">' +
      stat('Questions answered', counts.attempts) + stat('Error-log entries', counts.errors) + stat('Vocab words started', counts.words) + stat('Essays / mocks', counts.essays + ' / ' + counts.mocks) +
      '</div>' +
      '<div class="grid grid-2">' +
      '<section class="card"><h2>Export progress</h2><p>Downloads <code>gre-mastery-backup-YYYY-MM-DD.json</code> with everything: answers, error log, SRS state, essays, mock scores, plan ticks and settings.</p>' +
      '<p class="small muted">Last export: ' + (d.lastExport ? U.niceDate(d.lastExport) : 'never') + '</p>' +
      '<button class="btn primary" id="btnExport">⬇ Export progress</button></section>' +
      '<section class="card"><h2>Import progress</h2><p>Restore from a backup file. <b>Merge</b> keeps everything here and adds what the file has; <b>Replace</b> overwrites this browser with the file.</p>' +
      '<div class="field"><label for="importFile">Backup file (.json)</label><input type="file" id="importFile" accept=".json,application/json"></div>' +
      '<fieldset class="row" style="border:0;padding:0"><legend class="sr-only">Import mode</legend><label class="row"><input type="radio" name="impmode" value="merge" checked> Merge</label><label class="row"><input type="radio" name="impmode" value="replace"> Replace</label></fieldset>' +
      '<p><button class="btn" id="btnImport">⬆ Import</button></p><div id="importMsg" aria-live="polite"></div></section>' +
      '</div>' +
      '<section class="card"><h2>Study log entry</h2><p>Generates a Markdown row for the last 7 days (hours, accuracy, average time, mock scores, top 3 mistake tags, weak topics). Paste it into <code>STUDY_LOG.md</code>.</p>' +
      '<button class="btn" id="btnLog">Generate study log entry</button><div id="logOut"></div></section>' +
      '<section class="card"><h2>Study-buddy summary</h2><p>A short, share-safe text of this week (no name, no targets) to post in a study group and keep each other accountable.</p><button class="btn" id="btnBuddy">Copy this week\'s summary</button><pre id="buddyOut" class="small" style="white-space:pre-wrap"></pre></section>' +
      '<section class="card"><h2>Settings</h2>' +
      '<h3>Theme</h3>' + G.themePicker(d.settings.theme) +
      '<h3>Your goals and plan</h3><div class="grid grid-3">' +
      '<div class="field"><label for="setName">Display name (optional, stays in this browser)</label><input type="text" id="setName" maxlength="40" value="' + U.esc(d.settings.displayName) + '"></div>' +
      '<div class="field"><label for="setTQ">Target Quant (130–170)</label><input type="number" min="130" max="170" id="setTQ" value="' + U.esc(d.settings.targetQuant) + '"></div>' +
      '<div class="field"><label for="setTV">Target Verbal (130–170)</label><input type="number" min="130" max="170" id="setTV" value="' + U.esc(d.settings.targetVerbal) + '"></div>' +
      '<div class="field"><label for="setTA">Target AWA (0–6)</label><input type="number" min="0" max="6" step="0.5" id="setTA" value="' + U.esc(d.settings.targetAwa) + '"></div>' +
      '<div class="field"><label for="setWeeks">Plan length</label><select id="setWeeks">' + (G.planLengths || []).map(function (o) { return '<option value="' + o.weeks + '"' + (o.weeks === d.settings.planWeeks ? ' selected' : '') + '>' + U.esc(o.label) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="setStart">Plan start date</label><input type="date" id="setStart" value="' + U.esc(d.settings.planStart) + '"></div>' +
      '<div class="field"><label for="setTest">Test date (optional)</label><input type="date" id="setTest" value="' + U.esc(d.settings.testDate) + '"></div>' +
      '<div class="field"><label for="setGoal">Daily study goal (minutes)</label><input type="number" min="15" max="480" id="setGoal" value="' + d.settings.dailyGoalMin + '"></div>' +
      '</div><h3>My books</h3>' + G.booksPicker(d.settings.books) +
      '<h3>Practice</h3><div class="grid grid-3">' +
      '<div class="field"><label for="setNew">New vocab words per day</label><input type="number" min="0" max="100" id="setNew" value="' + d.settings.newPerDay + '"></div>' +
      '<div class="field"><label for="setTwo">"2-minute rule" prompt after (seconds)</label><input type="number" min="45" max="600" id="setTwo" value="' + d.settings.twoMinSec + '"></div>' +
      '<div class="field"><label class="row"><input type="checkbox" id="setTwoOn" ' + (d.settings.twoMinOn ? 'checked' : '') + '> Show the 2-minute prompt</label>' +
      '<label class="row"><input type="checkbox" id="setNudge" ' + (d.settings.calcNudge ? 'checked' : '') + '> Calculator "manual-first" nudge</label></div>' +
      '</div><div class="row"><button class="btn primary" id="btnSaveSet">Save settings</button><a class="btn" href="#/welcome">Run first-time setup again</a></div></section>' +
      '<section class="card"><h2>Danger zone</h2><p>Clear all progress in this browser. Export first!</p><button class="btn danger" id="btnReset">Clear all progress</button></section>';
    G.bindThemePicker(main);
    U.$('#btnExport', main).onclick = function () { S.exportJSON(); U.toast('Backup downloaded.', 'good'); G.rerender(); };
    U.$('#btnImport', main).onclick = function () {
      var f = U.$('#importFile', main).files[0]; var msg = U.$('#importMsg', main);
      if (!f) { msg.innerHTML = '<p class="callout warn">Choose a backup file first.</p>'; return; }
      var mode = U.$('input[name=impmode]:checked', main).value;
      var rd = new FileReader();
      rd.onload = function () {
        var obj; try { obj = JSON.parse(rd.result); } catch (e) { msg.innerHTML = '<p class="callout bad">That file is not valid JSON.</p>'; return; }
        var go = function () {
          var errs = S.importData(obj, mode);
          if (errs.length) msg.innerHTML = '<div class="callout bad"><b>Import refused:</b><ul>' + errs.map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') + '</ul></div>';
          else { applyTheme(); U.toast('Progress imported (' + mode + ').', 'good'); G.rerender(); }
        };
        if (mode === 'replace') U.confirm('Replace all progress?', 'Everything in this browser will be overwritten by the backup file.', go, 'Replace'); else go();
      };
      rd.readAsText(f);
    };
    U.$('#btnLog', main).onclick = function () {
      var md = S.studyLogEntry();
      U.$('#logOut', main).innerHTML = '<textarea id="logText" rows="6" style="font-family:var(--font-mono);font-size:.8rem" aria-label="Study log Markdown">' + U.esc(md) + '</textarea><p><button class="btn sm" id="btnCopyLog">Copy</button> <button class="btn sm" id="btnDlLog">Download .md</button></p>';
      U.$('#btnCopyLog', main).onclick = function () { var t = U.$('#logText', main); t.select(); try { navigator.clipboard.writeText(t.value).then(function () { U.toast('Copied.', 'good'); }, function () { document.execCommand('copy'); U.toast('Copied.', 'good'); }); } catch (e) { document.execCommand('copy'); } };
      U.$('#btnDlLog', main).onclick = function () { U.download('study-log-' + U.today() + '.md', md, 'text/markdown'); };
    };
    U.$('#btnBuddy', main).onclick = function () {
      var today = U.today(), from = U.addDays(today, -6), inW = function (iso) { var k = String(iso || '').slice(0, 10); return k >= from && k <= today; };
      var att = d.attempts.filter(function (a) { return inW(a.date); }), acc = function (sec) { var x = att.filter(function (a) { return a.section === sec; }); return x.length ? U.pct(x.filter(function (a) { return a.correct; }).length, x.length) + '% (' + x.length + ' Q)' : '–'; };
      var mins = 0; Object.keys(d.activity).forEach(function (k) { if (k >= from && k <= today) mins += d.activity[k] / 60; });
      var lastMock = d.mocks.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).pop();
      var day = G.Plan ? G.Plan.dayNum() : 0;
      var txt = 'GRE prep, last 7 days\n' + (day >= 1 ? '• Plan: day ' + Math.min(day, G.Plan.totalDays()) + ' of ' + G.Plan.totalDays() + '\n' : '') + '• Study time: ' + Math.round(mins) + ' min\n• Quant: ' + acc('quant') + ' · Verbal: ' + acc('verbal') + '\n• Streak: ' + S.streakAlive() + ' days · words in review: ' + Object.keys(d.srs).length + '\n' + (lastMock ? '• Latest mock: V' + lastMock.verbal + ' Q' + lastMock.quant + '\n' : '') + '• Top mistake to fix: ' + ((S.topTags(25).list[0] || ['none yet'])[0]);
      U.$('#buddyOut', main).textContent = txt;
      try { navigator.clipboard.writeText(txt).then(function () { U.toast('Copied.', 'good'); }, function () {}); } catch (e) {}
    };
    U.$('#btnSaveSet', main).onclick = function () {
      var s = d.settings;
      s.planStart = U.$('#setStart', main).value || s.planStart; s.testDate = U.$('#setTest', main).value;
      s.displayName = U.$('#setName', main).value.trim().slice(0, 40);
      s.targetQuant = clampScore(U.$('#setTQ', main).value, 130, 170); s.targetVerbal = clampScore(U.$('#setTV', main).value, 130, 170); s.targetAwa = clampScore(U.$('#setTA', main).value, 0, 6);
      s.planWeeks = parseInt(U.$('#setWeeks', main).value, 10) || 8;
      s.books = G.readBooks(main);
      s.dailyGoalMin = Math.max(15, Math.min(480, parseInt(U.$('#setGoal', main).value, 10) || 105));
      s.newPerDay = Math.max(0, Math.min(100, parseInt(U.$('#setNew', main).value, 10) || 0));
      s.twoMinSec = Math.max(45, Math.min(600, parseInt(U.$('#setTwo', main).value, 10) || 120));
      s.twoMinOn = U.$('#setTwoOn', main).checked; s.calcNudge = U.$('#setNudge', main).checked;
      S.save(true); applyTheme(); U.toast('Settings saved.', 'good');
    };
    U.$('#btnReset', main).onclick = function () {
      U.confirm('Clear all progress?', 'This deletes every answer, error-log entry, SRS card, essay and mock score in this browser. It cannot be undone unless you have a backup.', function () { S.reset(); applyTheme(); G.rerender(); U.toast('All progress cleared.'); }, 'Clear everything');
    };
  };
  function clampScore(v, lo, hi) { var n = parseFloat(v); if (isNaN(n)) return ''; return String(Math.max(lo, Math.min(hi, n))); }
  G.clampScore = clampScore;
  G.targetsText = function () {
    var s = S.data.settings, parts = [];
    if (s.targetQuant) parts.push('Quant ' + s.targetQuant);
    if (s.targetVerbal) parts.push('Verbal ' + s.targetVerbal);
    if (s.targetAwa) parts.push('AWA ' + s.targetAwa);
    var tot = s.targetQuant && s.targetVerbal ? (+s.targetQuant + +s.targetVerbal) : null;
    return parts.length ? (tot ? tot + ' (' + parts.join(' · ') + ')' : parts.join(' · ')) : '';
  };

  /* ---------- "My books": tick owned prep books; the plan adds chapter tasks for them ---------- */
  G.booksPicker = function (sel) {
    sel = sel || []; var groups = {};
    (G.books || []).forEach(function (b) { (groups[b.group] = groups[b.group] || []).push(b); });
    return '<p class="small muted">Tick the books you own. The plan then adds a "Book" task on the right days that names the chapter to do. Nothing from the books is copied into the app.</p><div class="books-picker">' +
      Object.keys(groups).map(function (g) {
        return '<fieldset class="books-group"><legend>' + U.esc(g) + '</legend>' + groups[g].map(function (b) {
          return '<label class="book-opt"><input type="checkbox" name="mybook" value="' + b.id + '"' + (sel.indexOf(b.id) >= 0 ? ' checked' : '') + '> <span><b>' + U.esc(b.title) + '</b><br><span class="tiny muted">' + U.esc(b.role) + '</span>' +
            (b.warn ? '<br><span class="tiny warn-text">⚠ ' + U.esc(b.warn) + '</span>' : '') + '</span></label>';
        }).join('') + '</fieldset>';
      }).join('') + '</div>';
  };
  G.readBooks = function (root) { return Array.prototype.map.call(root.querySelectorAll('input[name=mybook]:checked'), function (c) { return c.value; }); };

  /* ---------- First-run setup ---------- */
  G.Views.welcome = function (main) {
    var s = S.data.settings, tomorrow = U.addDays(U.today(), 1);
    main.innerHTML = '<div class="page-head"><div><h1>Welcome to GRE Mastery</h1><p>Two minutes of setup. Everything stays in this browser; change any of it later in Progress → Settings.</p></div></div>' +
      '<form id="wf" class="card"><h2>1. How long do you have?</h2><div class="choice-cards">' + (G.planLengths || []).map(function (o) {
        return '<label class="choice-card"><input type="radio" name="wlen" value="' + o.weeks + '"' + (o.weeks === (s.planWeeks || 8) ? ' checked' : '') + '><b>' + U.esc(o.label) + '</b><br><span class="small muted">' + U.esc(o.blurb) + ' About ' + o.minutes + ' min/day.</span></label>';
      }).join('') + '</div>' +
      '<h2>2. Dates</h2><div class="grid grid-3"><div class="field"><label for="wStart">Start studying on</label><input type="date" id="wStart" value="' + U.esc(s.planStart || tomorrow) + '" required></div>' +
      '<div class="field"><label for="wTest">Test date (optional)</label><input type="date" id="wTest" value="' + U.esc(s.testDate) + '"></div><div id="wHint" class="small muted" aria-live="polite"></div></div>' +
      '<h2>3. Targets (optional)</h2><p class="small muted">Used on the dashboard to show the gap between your latest mock and your goal. Check the score ranges your programmes ask for.</p><div class="grid grid-4">' +
      '<div class="field"><label for="wTQ">Quant (130–170)</label><input type="number" min="130" max="170" id="wTQ" value="' + U.esc(s.targetQuant) + '"></div>' +
      '<div class="field"><label for="wTV">Verbal (130–170)</label><input type="number" min="130" max="170" id="wTV" value="' + U.esc(s.targetVerbal) + '"></div>' +
      '<div class="field"><label for="wTA">AWA (0–6)</label><input type="number" min="0" max="6" step="0.5" id="wTA" value="' + U.esc(s.targetAwa) + '"></div>' +
      '<div class="field"><label for="wName">Name for greetings (optional)</label><input type="text" id="wName" maxlength="40" value="' + U.esc(s.displayName) + '"></div></div>' +
      '<h2>4. Books you own (optional)</h2>' + G.booksPicker(s.books) +
      '<h2>5. Pick a look</h2>' + G.themePicker(s.theme) +
      '<p style="margin-top:16px"><button class="btn primary" type="submit">Build my plan →</button></p></form>';
    var f = U.$('#wf', main);
    G.bindThemePicker(main);
    function hint() {
      var st = U.$('#wStart', main).value, td = U.$('#wTest', main).value, el = U.$('#wHint', main);
      if (!td || !st) { el.textContent = ''; return; }
      var days = U.daysBetween(st, td), sug = G.Plan.suggestWeeks(st, td);
      if (days < 1) { el.textContent = 'The test date is before the start date.'; return; }
      var o = (G.planLengths || []).find(function (x) { return x.weeks === sug; });
      el.innerHTML = days + ' days until the test. ' + (o ? 'Suggested: <b>' + U.esc(o.label) + '</b>' + (sug * 7 > days ? ' (still longer than your runway: start now and skip ahead where you are strong).' : '.') : '');
      if (sug) { var r = U.$('input[name=wlen][value="' + sug + '"]', main); if (r) r.checked = true; }
    }
    U.$('#wStart', main).onchange = hint; U.$('#wTest', main).onchange = hint; hint();
    f.onsubmit = function (e) {
      e.preventDefault();
      s.planWeeks = parseInt((U.$('input[name=wlen]:checked', main) || {}).value, 10) || 8;
      s.planStart = U.$('#wStart', main).value || tomorrow; s.testDate = U.$('#wTest', main).value;
      s.targetQuant = clampScore(U.$('#wTQ', main).value, 130, 170); s.targetVerbal = clampScore(U.$('#wTV', main).value, 130, 170); s.targetAwa = clampScore(U.$('#wTA', main).value, 0, 6);
      s.displayName = U.$('#wName', main).value.trim().slice(0, 40);
      s.books = G.readBooks(main);
      s.onboarded = true; S.save(true);
      U.toast('Plan ready: ' + G.Plan.lengthLabel() + ' starting ' + U.parseDate(s.planStart).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + '.', 'good');
      G.navigate('#/plan');
    };
  };

  function stat(label, value, sub) {
    return '<div class="stat"><div class="label">' + U.esc(label) + '</div><div class="value">' + U.esc(value) + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>';
  }
  G.statCard = stat;

  /* ---------- Help page ---------- */
  G.Views.help = function (main) {
    var h = G.helpContent || {};
    main.innerHTML = '<div class="page-head"><div><h1>Help</h1><p>How the app and the GRE work.</p></div></div>' +
      (h.sections || []).map(function (s) { return '<section class="card"><h2>' + U.esc(s.title) + '</h2>' + U.fmtBlock(s.body) + (s.list ? '<ul>' + s.list.map(function (x) { return '<li>' + U.fmt(x).replace(/&lt;(\/?kbd)&gt;/g, '<$1>') + '</li>'; }).join('') + '</ul>' : '') + '</section>'; }).join('');
  };

  /* ---------- Boot ---------- */
  function boot() {
    S.load();
    applyTheme();
    if (window.matchMedia) { var mq = window.matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', applyTheme); }
    buildRegistry();
    document.getElementById('themeToggle').addEventListener('click', function () {
      // cycle through the colour themes (skipping "Follow system")
      var list = G.themes.filter(function (t) { return t.id !== 'auto'; });
      var cur = document.documentElement.getAttribute('data-theme');
      var i = list.findIndex(function (t) { return t.id === cur; });
      var next = list[(i + 1) % list.length];
      S.data.settings.theme = next.id; S.save(); applyTheme(); U.toast('Theme: ' + next.label + ' (all themes: Progress → Settings)');
      U.$$('[data-theme-pick]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-theme-pick') === next.id)); });
    });
    document.getElementById('navToggle').addEventListener('click', function () {
      var nav = document.getElementById('sidenav'); var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open); this.setAttribute('aria-expanded', String(open));
    });
    S.on('change', renderTopStats); S.on('attempt', renderTopStats);
    window.addEventListener('hashchange', route);
    if (!location.hash) history.replaceState(null, '', '#/dashboard');
    if (!S.data.settings.onboarded && !/^#\/(welcome|help|advice|resources|feedback)/.test(location.hash)) history.replaceState(null, '', '#/welcome');
    lastHash = location.hash;
    route();
  }
  G.boot = boot;
  G.rebuildData = buildRegistry;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.GRE);
