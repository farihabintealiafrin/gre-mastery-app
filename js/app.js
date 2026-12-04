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
  function applyTheme() {
    var t = S.data.settings.theme;
    if (t === 'auto') t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  }

  /* ---------- Top bar ---------- */
  function renderTopStats() {
    var el = document.getElementById('topbarStats'); if (!el) return;
    var lv = S.level();
    var due = G.Vocab && G.Vocab.dueCount ? G.Vocab.dueCount() : 0;
    el.innerHTML = '<span title="Daily streak">🔥 ' + S.streakAlive() + '</span>' +
      '<span title="Level and XP">⭐ Lv ' + lv.level + ' · ' + S.data.xp + ' XP</span>' +
      '<span class="opt" title="Vocab cards due">🃏 ' + due + ' due</span>';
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
      '<section class="card"><h2>Settings</h2><div class="grid grid-3">' +
      '<div class="field"><label for="setTheme">Theme</label><select id="setTheme"><option value="auto">Follow system</option><option value="light">Light</option><option value="dark">Dark</option></select></div>' +
      '<div class="field"><label for="setStart">Plan start date</label><input type="date" id="setStart" value="' + U.esc(d.settings.planStart) + '"></div>' +
      '<div class="field"><label for="setTest">Test date (optional)</label><input type="date" id="setTest" value="' + U.esc(d.settings.testDate) + '"></div>' +
      '<div class="field"><label for="setNew">New vocab words per day</label><input type="number" min="0" max="100" id="setNew" value="' + d.settings.newPerDay + '"></div>' +
      '<div class="field"><label for="setTwo">"2-minute rule" prompt after (seconds)</label><input type="number" min="45" max="600" id="setTwo" value="' + d.settings.twoMinSec + '"></div>' +
      '<div class="field"><label class="row"><input type="checkbox" id="setTwoOn" ' + (d.settings.twoMinOn ? 'checked' : '') + '> Show the 2-minute prompt</label>' +
      '<label class="row"><input type="checkbox" id="setNudge" ' + (d.settings.calcNudge ? 'checked' : '') + '> Calculator "manual-first" nudge</label></div>' +
      '</div><button class="btn primary" id="btnSaveSet">Save settings</button></section>' +
      '<section class="card"><h2>Danger zone</h2><p>Clear all progress in this browser. Export first!</p><button class="btn danger" id="btnReset">Clear all progress</button></section>';
    U.$('#setTheme', main).value = d.settings.theme;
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
    U.$('#btnSaveSet', main).onclick = function () {
      var s = d.settings;
      s.theme = U.$('#setTheme', main).value; s.planStart = U.$('#setStart', main).value || s.planStart; s.testDate = U.$('#setTest', main).value;
      s.newPerDay = Math.max(0, Math.min(100, parseInt(U.$('#setNew', main).value, 10) || 0));
      s.twoMinSec = Math.max(45, Math.min(600, parseInt(U.$('#setTwo', main).value, 10) || 120));
      s.twoMinOn = U.$('#setTwoOn', main).checked; s.calcNudge = U.$('#setNudge', main).checked;
      S.save(true); applyTheme(); U.toast('Settings saved.', 'good');
    };
    U.$('#btnReset', main).onclick = function () {
      U.confirm('Clear all progress?', 'This deletes every answer, error-log entry, SRS card, essay and mock score in this browser. It cannot be undone unless you have a backup.', function () { S.reset(); applyTheme(); G.rerender(); U.toast('All progress cleared.'); }, 'Clear everything');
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
      (h.sections || []).map(function (s) { return '<section class="card"><h2>' + U.esc(s.title) + '</h2>' + U.fmtBlock(s.body) + (s.list ? '<ul>' + s.list.map(function (x) { return '<li>' + U.fmt(x) + '</li>'; }).join('') + '</ul>' : '') + '</section>'; }).join('');
  };

  /* ---------- Boot ---------- */
  function boot() {
    S.load();
    applyTheme();
    if (window.matchMedia) { var mq = window.matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', applyTheme); }
    buildRegistry();
    document.getElementById('themeToggle').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      S.data.settings.theme = cur === 'dark' ? 'light' : 'dark'; S.save(); applyTheme();
    });
    document.getElementById('navToggle').addEventListener('click', function () {
      var nav = document.getElementById('sidenav'); var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open); this.setAttribute('aria-expanded', String(open));
    });
    S.on('change', renderTopStats); S.on('attempt', renderTopStats);
    window.addEventListener('hashchange', route);
    if (!location.hash) history.replaceState(null, '', '#/dashboard');
    lastHash = location.hash;
    route();
  }
  G.boot = boot;
  G.rebuildData = buildRegistry;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.GRE);
