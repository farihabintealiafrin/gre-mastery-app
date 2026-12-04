/* awa.js — Analytical Writing (Analyze an Issue): 30-minute timed editor (spellcheck off,
   live word count, autosave, Cut/Paste/Undo/Redo like the test), Outline Builder, self-grading
   checklist mapped to a band via data/awa/rubric.js, essay library with txt/md export.
   G.AWA.runTimed() is reused by the full test simulator. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var A = G.AWA = {};
  var LIMIT = 30 * 60;
  var OUTLINE = [
    ['position', 'Position (one-sentence qualified thesis)', 'X is largely true, but only when ...'],
    ['nuance', 'Nuance / exception', 'Where does the claim break? What two things does it lump together?'],
    ['counter', 'Strongest counterargument', 'Admittedly, critics could argue that ...'],
    ['rebuttal', 'Rebuttal', 'This has merit, however ... therefore ...'],
    ['exPersonal', 'Example: personal', 'Your studies, job, family business ...'],
    ['exHistorical', 'Example: historical', 'A specific event, reform, invention ...'],
    ['exCurrent', 'Example: current', 'A recent policy, technology, trend ...'],
    ['exBusiness', 'Example: business / finance', 'A firm, market, decision ...']
  ];

  A.prompts = function () { return G.awaPrompts || []; };
  A.promptById = function (id) { return A.prompts().find(function (p) { return p.id === id; }); };
  A.wordCount = function (t) { var m = (t || '').trim().match(/\S+/g); return m ? m.length : 0; };
  A.band = function (checks) {
    var R = G.awaRubric, pts = R.checklist.reduce(function (s, c) { return s + (checks && checks[c.id] ? c.weight : 0); }, 0);
    var b = R.bands.find(function (x) { return pts >= x.min; }) || R.bands[R.bands.length - 1];
    return { points: pts, max: R.checklist.reduce(function (s, c) { return s + c.weight; }, 0), score: b.score, label: b.label, note: b.note };
  };
  // numeric midpoint of a band string such as "4.0–4.5" (used for history charts)
  A.bandValue = function (score) { var n = String(score || '').match(/\d(\.\d)?/g); if (!n) return null; n = n.map(Number); return n.reduce(function (a, b) { return a + b; }, 0) / n.length; };

  function promptBlock(p) {
    return '<div class="card"><p class="small muted">' + U.esc(p.id + ' · ' + p.theme) + '</p><p style="font-size:1.05rem"><b>' + U.esc(p.prompt) + '</b></p><p class="small">' + U.esc(p.instructions) + '</p></div>';
  }
  function editorHTML(p, opts) {
    return '<div class="testwrap" role="region" aria-label="Analytical Writing">' +
      '<div class="testbar"><span class="t-title">' + U.esc(opts.title || 'Analytical Writing: Analyze an Issue') + '</span><span class="t-spacer"></span>' +
      '<span class="t-time" aria-live="off"></span><button class="tbtn" data-b="toggletime">Hide Time</button>' +
      (opts.exit === false ? '' : '<button class="tbtn" data-b="exit">Exit</button>') + '<button class="tbtn" data-b="help">Help</button><button class="tbtn next" data-b="submit">Submit essay</button></div>' +
      '<div class="testbody"><div class="awa-layout"><div>' + promptBlock(p) +
      (opts.outline ? '<details class="card" open><summary><b>Outline Builder</b> <span class="small muted">(plan for 5 minutes)</span></summary>' +
        OUTLINE.map(function (o) { return '<label class="small" for="ol-' + o[0] + '"><b>' + o[1] + '</b></label><textarea id="ol-' + o[0] + '" data-ol="' + o[0] + '" rows="2" spellcheck="false" placeholder="' + U.esc(o[2]) + '" style="width:100%;margin-bottom:6px"></textarea>'; }).join('') + '</details>' :
        '<div class="card"><label class="small" for="scratch"><b>Scratch notes</b> (not graded)</label><textarea id="scratch" rows="8" spellcheck="false" style="width:100%"></textarea></div>') +
      '</div><div><div class="awa-tools" role="toolbar" aria-label="Editing tools"><button class="btn small" data-e="cut">Cut</button><button class="btn small" data-e="paste">Paste</button><button class="btn small" data-e="undo">Undo</button><button class="btn small" data-e="redo">Redo</button><span class="t-spacer"></span><span class="small muted" id="wc" aria-live="polite">0 words</span> <span class="small muted" id="saved"></span></div>' +
      '<label for="essay" class="sr-only">Your response</label><textarea id="essay" class="awa-editor" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea>' +
      '<p class="tiny muted">Spellcheck is off, as on the test. Plan 5 · write 22 · proofread 3.</p></div></div></div></div>';
  }

  /* Runs a timed essay. opts: {container, prompt, title, outline(bool), draft, onSubmit(essay), onAbort, guard, exit} */
  A.runTimed = function (opts) {
    var p = opts.prompt, root = opts.container, draft = opts.draft || {};
    root.innerHTML = editorHTML(p, opts);
    var ta = U.$('#essay', root), timeEl = U.$('.t-time', root), wc = U.$('#wc', root), savedEl = U.$('#saved', root);
    var elapsed = draft.elapsed || 0, showTime = true, done = false, warned5 = false, warned1 = false, clip = '', last = Date.now(), saveT = null;
    ta.value = draft.text || '';
    if (opts.outline) U.$$('[data-ol]', root).forEach(function (t) { t.value = (draft.outline || {})[t.getAttribute('data-ol')] || ''; t.addEventListener('input', schedSave); });
    else if (U.$('#scratch', root)) U.$('#scratch', root).value = draft.scratch || '';
    function outline() { var o = {}; U.$$('[data-ol]', root).forEach(function (t) { o[t.getAttribute('data-ol')] = t.value; }); return o; }
    function snapshot() { return { promptId: p.id, text: ta.value, outline: opts.outline ? outline() : null, scratch: U.$('#scratch', root) ? U.$('#scratch', root).value : '', elapsed: Math.round(elapsed), mode: opts.mode || 'practice', saved: new Date().toISOString() }; }
    function save() { if (opts.mode === 'mock') return; S.data.awaDraft = snapshot(); S.save(); savedEl.textContent = '· saved'; }
    function schedSave() { savedEl.textContent = ''; clearTimeout(saveT); saveT = setTimeout(save, 600); }
    function count() { wc.textContent = A.wordCount(ta.value) + ' words'; }
    ta.addEventListener('input', function () { count(); schedSave(); });
    count();
    function tick() {
      var now = Date.now(); elapsed += (now - last) / 1000; last = now;
      var left = Math.max(0, LIMIT - elapsed);
      timeEl.textContent = showTime ? U.fmtTime(left) : '';
      timeEl.classList.toggle('low', left <= 300);
      if (!warned5 && left <= 300 && left > 60) { warned5 = true; U.toast('5 minutes left: finish your last paragraph, then proofread.', 'warn', 5000); }
      if (!warned1 && left <= 60) { warned1 = true; U.toast('1 minute left.', 'warn', 4000); }
      if (left <= 0) { U.toast('Time is up. Your essay was submitted.', 'warn', 4000); finish(true); }
    }
    var timer = setInterval(tick, 500); tick();
    function stop() { clearInterval(timer); clearTimeout(saveT); }
    function finish(auto) {
      if (done) return; done = true; stop();
      if (G.activeSession === ctl) G.activeSession = null;
      var essay = { id: U.uid('es'), promptId: p.id, prompt: p.prompt, theme: p.theme, date: new Date().toISOString(), text: ta.value, words: A.wordCount(ta.value),
        outline: opts.outline ? outline() : null, timeSec: Math.round(Math.min(elapsed, LIMIT)), timed: true, autoSubmitted: !!auto, mode: opts.mode || 'practice', checks: null, selfScore: null, notes: '' };
      S.data.essays.push(essay);
      if (opts.mode !== 'mock') S.data.awaDraft = null;
      S.logTime(essay.timeSec); S.addXP(essay.words >= 300 ? 25 : 10, 'AWA essay'); S.checkBadges(); S.save();
      if (opts.onSubmit) opts.onSubmit(essay);
    }
    U.$$('[data-e]', root).forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); }); // keep the selection in the editor
      b.onclick = function () {
        var k = b.getAttribute('data-e'); ta.focus();
        if (k === 'cut') { var s = ta.value.slice(ta.selectionStart, ta.selectionEnd); if (!s) return; clip = s; insert(''); }
        else if (k === 'paste') { if (clip) insert(clip); }
        else { try { document.execCommand(k); } catch (e) {} }
        count(); schedSave();
      };
    });
    function insert(str) {
      var ok = false; try { ok = document.execCommand('insertText', false, str); } catch (e) {}
      if (!ok) { ta.setRangeText(str, ta.selectionStart, ta.selectionEnd, 'end'); }
    }
    U.$$('[data-b]', root).forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-b');
        if (k === 'toggletime') { showTime = !showTime; b.textContent = showTime ? 'Hide Time' : 'Show Time'; tick(); }
        else if (k === 'help') U.modal({ title: 'AWA help', body: '<ul>' + G.awaRubric.timePlan.map(function (t) { return '<li><b>' + t.label + ' (' + t.min + ' min):</b> ' + U.esc(t.text) + '</li>'; }).join('') + '</ul><p class="small">Cut and Paste use the editor\'s own clipboard, as on the test. Your draft autosaves in practice mode.</p>' });
        else if (k === 'submit') U.confirm('Submit your essay?', 'You cannot edit it after submitting. ' + A.wordCount(ta.value) + ' words.', function () { finish(false); }, 'Submit');
        else if (k === 'exit') U.confirm('Exit the essay?', 'Your draft stays saved and you can resume it from the AWA page (the timer resumes where it stopped).', function () { save(); stop(); done = true; G.activeSession = null; if (opts.onAbort) opts.onAbort(); }, 'Exit');
      };
    });
    var ctl = { guard: opts.guard !== false, abort: function () { if (!done) { save(); stop(); done = true; } }, finish: finish, setElapsed: function (s) { elapsed = s; last = Date.now(); tick(); }, textarea: ta };
    G.activeSession = ctl;
    ta.focus();
    return ctl;
  };

  /* Self-grading form for a saved essay */
  function gradeHTML(e) {
    var R = G.awaRubric, b = A.band(e.checks || {});
    return '<div class="card"><h2>Self-grade: ' + U.esc(e.promptId) + '</h2><p class="small muted">' + U.niceDate(e.date) + ' · ' + e.words + ' words · ' + U.fmtTime(e.timeSec) + (e.autoSubmitted ? ' · auto-submitted at 0:00' : '') + '</p>' +
      '<p class="small">Be strict: tick an item only if a grader would clearly agree.</p><div class="grade-list">' +
      R.checklist.map(function (c) { return '<label class="row" style="align-items:flex-start;gap:8px;margin:6px 0"><input type="checkbox" data-c="' + c.id + '"' + (e.checks && e.checks[c.id] ? ' checked' : '') + '><span><b>' + U.esc(c.label) + '</b> <span class="pill">' + c.weight + ' pt</span><br><span class="small muted">' + U.esc(c.hint) + '</span></span></label>'; }).join('') +
      '</div><div id="bandOut" class="callout" aria-live="polite">' + bandHTML(b) + '</div>' +
      '<label for="gnotes"><b>One fix for next time</b></label><textarea id="gnotes" rows="2" style="width:100%">' + U.esc(e.notes || '') + '</textarea>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" id="gsave">Save self-score</button><a class="btn" href="#/awa/essays">Essay library</a></div></div>' +
      '<details class="card"><summary><b>Your essay</b></summary><div class="essay-text">' + U.esc(e.text).replace(/\n/g, '<br>') + '</div></details>';
  }
  function bandHTML(b) { return '<b>Estimated band: ' + b.score + ' (' + b.label + ')</b> · ' + b.points + '/' + b.max + ' checklist points<br><span class="small">' + U.esc(b.note) + '</span><br><span class="tiny muted">' + U.esc(G.awaRubric.lengthNote) + '</span>'; }
  function bindGrade(host, e, after) {
    function checks() { var c = {}; U.$$('[data-c]', host).forEach(function (x) { c[x.getAttribute('data-c')] = x.checked; }); return c; }
    U.$$('[data-c]', host).forEach(function (x) { x.onchange = function () { U.$('#bandOut', host).innerHTML = bandHTML(A.band(checks())); }; });
    U.$('#gsave', host).onclick = function () {
      var first = !e.selfScore; e.checks = checks(); var b = A.band(e.checks); e.selfScore = b.score; e.selfPoints = b.points; e.notes = U.$('#gnotes', host).value;
      if (first) S.addXP(5, 'AWA self-grade'); S.save(); U.toast('Self-score saved: ' + b.score + '.', 'good'); if (after) after();
    };
  }
  A.gradeHTML = gradeHTML; A.bindGrade = bindGrade;

  function essayMD(e) {
    return '# ' + e.promptId + ' — ' + U.niceDate(e.date) + '\n\n**Prompt:** ' + e.prompt + '\n\n**Words:** ' + e.words + ' · **Time:** ' + U.fmtTime(e.timeSec) + ' · **Self-score:** ' + (e.selfScore || 'not graded') + '\n\n' +
      (e.notes ? '**Fix for next time:** ' + e.notes + '\n\n' : '') +
      (e.outline ? '## Outline\n\n' + OUTLINE.filter(function (o) { return e.outline[o[0]]; }).map(function (o) { return '- **' + o[1] + ':** ' + e.outline[o[0]]; }).join('\n') + '\n\n' : '') + '## Essay\n\n' + e.text + '\n';
  }
  function essayTXT(e) { return e.promptId + ' (' + U.niceDate(e.date) + ')\nPrompt: ' + e.prompt + '\nWords: ' + e.words + '  Self-score: ' + (e.selfScore || 'not graded') + '\n\n' + e.text + '\n'; }
  A.essayMD = essayMD;

  /* ---------- Views ---------- */
  var TABS = [['write', 'Write'], ['prompts', 'Prompts & model outlines'], ['essays', 'My essays'], ['guide', 'Scoring guide']];
  G.Views.awa = function (main, parts, query) {
    var tab = parts[0] || 'write';
    if (tab === 'grade') return gradeView(main, parts[1]);
    if (tab === 'run') return runView(main, query);
    main.innerHTML = '<div class="page-head"><div><h1>Analytical Writing</h1><p>One "Analyze an Issue" task, 30 minutes, always first on test day. ' + A.prompts().length + ' annotated prompts · ' + S.data.essays.length + ' essays written.</p></div></div>' +
      '<div class="tabs" role="tablist">' + TABS.map(function (t) { return '<a role="tab" class="tab' + (t[0] === tab ? ' active' : '') + '" aria-selected="' + (t[0] === tab) + '" href="#/awa/' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</div><div id="awaBody"></div>';
    var body = U.$('#awaBody', main);
    ({ write: writeTab, prompts: promptsTab, essays: essaysTab, guide: guideTab }[tab] || writeTab)(body, query);
  };

  function writeTab(body) {
    var d = S.data.awaDraft, ps = A.prompts(), done = S.data.essays.map(function (e) { return e.promptId; });
    var fresh = ps.filter(function (p) { return done.indexOf(p.id) < 0; });
    body.innerHTML = (d && d.text !== undefined && A.promptById(d.promptId) ? '<div class="callout warn"><b>Unfinished draft</b> on ' + U.esc(d.promptId) + ' (' + A.wordCount(d.text) + ' words, ' + U.fmtTime(d.elapsed) + ' used). <a class="btn small primary" href="#/awa/run?resume=1">Resume</a> <button class="btn small" id="discard">Discard</button></div>' : '') +
      '<div class="grid grid-2"><div class="card"><h3>Timed essay (30:00)</h3><p class="small">Exact test conditions: prompt + instructions, spellcheck off, Cut / Paste / Undo / Redo. The Outline Builder sits beside the editor.</p>' +
      '<label for="psel">Prompt</label><select id="psel"><option value="">Random unwritten prompt (' + fresh.length + ' left)</option>' + ps.map(function (p) { return '<option value="' + p.id + '">' + U.esc(p.id + ' · ' + p.theme + (done.indexOf(p.id) >= 0 ? ' (written)' : '')) + '</option>'; }).join('') + '</select>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" id="startAwa">Start 30-minute essay</button></div></div>' +
      '<div class="card"><h3>The 30-minute plan</h3><ol>' + G.awaRubric.timePlan.map(function (t) { return '<li><b>' + t.label + ' · ' + t.min + ' min.</b> <span class="small">' + U.esc(t.text) + '</span></li>'; }).join('') + '</ol><p class="small"><a href="#/learn?s=awa">AWA lessons →</a></p></div></div>' +
      '<div class="callout ets small"><b>Calibrate with ETS:</b> the official Issue topic pool and scored sample essays with rater commentary are the real benchmark. Write at least two essays on official topics in weeks 5-8.</div>';
    U.$('#startAwa', body).onclick = function () {
      var id = U.$('#psel', body).value || (U.sample(fresh.length ? fresh : ps, 1)[0] || {}).id;
      if (d && d.text) U.confirm('Replace your unfinished draft?', 'Starting a new essay discards the saved draft on ' + d.promptId + '.', function () { S.data.awaDraft = null; G.navigate('#/awa/run?p=' + id); }, 'Start new');
      else G.navigate('#/awa/run?p=' + id);
    };
    var disc = U.$('#discard', body); if (disc) disc.onclick = function () { U.confirm('Discard draft?', 'The unfinished essay will be deleted.', function () { S.data.awaDraft = null; S.save(); G.rerender(); }, 'Discard'); };
  }

  function runView(main, query) {
    var d = S.data.awaDraft, p = query.resume && d ? A.promptById(d.promptId) : A.promptById(query.p);
    if (!p) { main.innerHTML = '<div class="card"><p>Prompt not found. <a href="#/awa">Back to AWA</a></p></div>'; return; }
    A.runTimed({ container: main, prompt: p, outline: true, draft: query.resume ? d : null, mode: 'practice',
      onSubmit: function (e) { location.hash = '#/awa/grade/' + e.id; },
      onAbort: function () { location.hash = '#/awa/write'; } });
  }

  function gradeView(main, id) {
    var e = S.data.essays.find(function (x) { return x.id === id; });
    if (!e) { main.innerHTML = '<div class="card"><p>Essay not found. <a href="#/awa/essays">Essay library</a></p></div>'; return; }
    var p = A.promptById(e.promptId);
    main.innerHTML = '<div class="page-head"><div><h1>Self-grade your essay</h1></div></div><div class="awa-layout"><div>' + (p ? promptBlock(p) + '<details class="card"><summary><b>Model outline for this prompt</b></summary>' + modelOutline(p) + '</details>' : '') + '</div><div id="gh"></div></div>';
    var gh = U.$('#gh', main); gh.innerHTML = gradeHTML(e); bindGrade(gh, e, function () { G.navigate('#/awa/essays'); });
  }

  function modelOutline(p) {
    var o = p.outline;
    return '<p><b>Position:</b> ' + U.esc(o.position) + '</p><p><b>Reasons:</b></p><ol>' + o.reasons.map(function (r) { return '<li>' + U.esc(r) + '</li>'; }).join('') + '</ol>' +
      '<p><b>Counterargument:</b> ' + U.esc(o.counter) + '</p><p><b>Rebuttal:</b> ' + U.esc(o.rebuttal) + '</p>' +
      '<p><b>Examples bank:</b></p><ul class="small">' + ['personal', 'historical', 'current', 'business'].map(function (k) { return o.examples[k] ? '<li><b>' + k + ':</b> ' + U.esc(o.examples[k]) + '</li>' : ''; }).join('') + '</ul>' +
      '<div class="callout small"><b>Nuance:</b> ' + U.esc(p.nuance) + '<br><b>Counterargument tip:</b> ' + U.esc(p.counter) + '</div>' +
      '<table class="small"><thead><tr><th>Score</th><th>What it looks like on this prompt</th></tr></thead><tbody>' + ['4', '5', '6'].map(function (k) { return '<tr><td><b>' + k + '</b></td><td>' + U.esc(p.scoring[k]) + '</td></tr>'; }).join('') + '</tbody></table>';
  }

  function promptsTab(body) {
    body.innerHTML = '<p class="muted">Try your own outline first, then open the model. Outlines show one strong route, not the only one.</p>' + A.prompts().map(function (p) {
      return '<div class="card">' + '<p class="small muted">' + U.esc(p.id + ' · ' + p.theme) + '</p><p><b>' + U.esc(p.prompt) + '</b></p><p class="small">' + U.esc(p.instructions) + '</p>' +
        '<details><summary>Model outline, nuance and 4 / 5 / 6 notes</summary>' + modelOutline(p) + '</details><p style="margin-top:8px"><a class="btn small primary" href="#/awa/run?p=' + p.id + '">Write on this prompt (30:00)</a></p></div>';
    }).join('');
  }

  function essaysTab(body) {
    var es = S.data.essays.slice().reverse();
    if (!es.length) { body.innerHTML = '<div class="card"><p>No essays yet. <a href="#/awa/write">Write your first timed essay →</a></p></div>'; return; }
    var graded = es.filter(function (e) { return e.selfScore; });
    var avgW = Math.round(es.reduce(function (s, e) { return s + e.words; }, 0) / es.length);
    body.innerHTML = '<div class="grid grid-4">' + G.statCard('Essays', es.length) + G.statCard('Self-graded', graded.length) + G.statCard('Avg words', avgW) + G.statCard('Latest self-score', graded.length ? graded[0].selfScore : '—') + '</div>' +
      (graded.length > 1 ? '<div class="card"><h3>Self-score trend</h3>' + U.lineChart({ series: [{ name: 'Self-score', points: graded.slice().reverse().map(function (e) { return A.bandValue(e.selfScore); }) }], labels: graded.slice().reverse().map(function (e) { return U.niceDate(e.date); }), min: 0, max: 6 }) + '</div>' : '') +
      '<div class="row" style="margin:10px 0"><button class="btn" id="expAll">Export all as Markdown</button></div>' +
      '<table><thead><tr><th>Date</th><th>Prompt</th><th>Words</th><th>Time</th><th>Self-score</th><th>Fix noted</th><th></th></tr></thead><tbody>' + es.map(function (e) {
        return '<tr><td>' + U.niceDate(e.date) + '</td><td>' + U.esc(e.promptId) + (e.mode === 'mock' ? ' <span class="pill">mock</span>' : '') + '</td><td>' + e.words + '</td><td>' + U.fmtTime(e.timeSec) + '</td><td>' + (e.selfScore ? '<b>' + e.selfScore + '</b>' : '<a href="#/awa/grade/' + e.id + '">Grade now</a>') + '</td><td class="small">' + U.esc(e.notes || '') + '</td>' +
          '<td class="row"><button class="btn small" data-v="' + e.id + '">View</button><a class="btn small" href="#/awa/grade/' + e.id + '">Grade</a><button class="btn small" data-t="' + e.id + '">.txt</button><button class="btn small" data-m="' + e.id + '">.md</button><button class="btn small ghost" data-d="' + e.id + '" aria-label="Delete essay">Delete</button></td></tr>';
      }).join('') + '</tbody></table>';
    function find(id) { return S.data.essays.find(function (e) { return e.id === id; }); }
    U.$$('[data-v]', body).forEach(function (b) { b.onclick = function () { var e = find(b.getAttribute('data-v')); U.modal({ title: e.promptId + ' · ' + e.words + ' words', wide: true, body: '<p><b>' + U.esc(e.prompt) + '</b></p><div class="essay-text">' + U.esc(e.text).replace(/\n/g, '<br>') + '</div>' }); }; });
    U.$$('[data-t]', body).forEach(function (b) { b.onclick = function () { var e = find(b.getAttribute('data-t')); U.download('essay-' + e.promptId + '-' + e.date.slice(0, 10) + '.txt', essayTXT(e)); }; });
    U.$$('[data-m]', body).forEach(function (b) { b.onclick = function () { var e = find(b.getAttribute('data-m')); U.download('essay-' + e.promptId + '-' + e.date.slice(0, 10) + '.md', essayMD(e), 'text/markdown'); }; });
    U.$$('[data-d]', body).forEach(function (b) { b.onclick = function () { U.confirm('Delete this essay?', 'This cannot be undone unless you have a backup.', function () { S.data.essays = S.data.essays.filter(function (e) { return e.id !== b.getAttribute('data-d'); }); S.save(); G.rerender(); }, 'Delete'); }; });
    U.$('#expAll', body).onclick = function () { U.download('gre-essays-' + U.today() + '.md', S.data.essays.map(essayMD).join('\n---\n\n'), 'text/markdown'); };
  }

  function guideTab(body) {
    var R = G.awaRubric;
    body.innerHTML = '<div class="card"><h3>What each score looks like</h3><table><tbody>' + ['6', '5', '4', '3'].map(function (k) { return '<tr><td><b>' + k + '</b></td><td>' + U.esc(R.scoreGuide[k]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="card"><h3>Self-grading checklist → band</h3><ul>' + R.checklist.map(function (c) { return '<li><b>' + U.esc(c.label) + '</b> (' + c.weight + ' pt): <span class="small">' + U.esc(c.hint) + '</span></li>'; }).join('') + '</ul>' +
      '<table class="small"><thead><tr><th>Points</th><th>Band</th><th>What to fix next</th></tr></thead><tbody>' + R.bands.map(function (b) { return '<tr><td>' + b.min + '+</td><td><b>' + b.score + '</b> ' + b.label + '</td><td>' + U.esc(b.note) + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<p class="tiny muted">This estimate is for self-review only. Official scores come from trained raters plus an automated engine.</p></div>' +
      '<div class="card"><h3>Lessons</h3><ul>' + G.Data.lessons.filter(function (l) { return l.section === 'awa'; }).map(function (l) { return '<li><a href="#/learn/' + l.id + '">' + U.esc(l.title) + '</a></li>'; }).join('') + '</ul></div>';
  }
})(window.GRE);
