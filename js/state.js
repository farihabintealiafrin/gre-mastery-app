/* state.js — progress, XP, streaks, badges, versioned localStorage, export/import.
   Everything the learner produces lives in one object (GRE.State.data) saved under a
   versioned key. Export writes the whole object to a dated JSON file. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U;
  var KEY = 'greMastery.state.v1';
  var VERSION = 1;
  var S = G.State = { KEY: KEY, VERSION: VERSION, data: null };
  var listeners = {};

  function defaults() {
    return {
      app: 'gre-mastery', version: VERSION, createdAt: new Date().toISOString(),
      settings: {
        theme: 'auto', newPerDay: 30, twoMinOn: true, twoMinSec: 120, calcNudge: true,
        planStart: '', planWeeks: 8, testDate: '', dailyGoalMin: 105,
        displayName: '', targetQuant: '', targetVerbal: '', targetAwa: '', onboarded: false, books: [],
        reviewDay: '',      // weekly review weekday: '' = the plan's de-load day, or '0' (Sunday) to '6'
        quiz: { mode: 'choice', scope: 'today', size: 40 }
      },
      xp: 0,
      xpLog: [],          // [{date, amount, reason}] (last 300)
      attempts: [],       // see recordAttempt
      errors: [],         // error log entries
      sessions: [],       // finished practice/test sessions summary
      srs: {},            // word -> {ef, interval, reps, due, last, lapses, seen}
      srsNew: { date: '', count: 0 },
      vocabGames: [],     // [{date, game, score, total}]
      essays: [],         // AWA essays
      awaDraft: null,
      mocks: [],          // full simulation score history (app + PowerPrep entries)
      plan: { done: {} }, // task id -> date ticked
      lessonsRead: {},    // lesson id -> date
      streak: { count: 0, best: 0, last: null, freezes: [] }, // freezes: week keys where a freeze was used
      activity: {},       // date -> seconds studied (from timers)
      badges: {},         // badge id -> date earned
      checkpoints: [],    // saved weekly checkpoints [{id, date, label, ...}]
      saved: {},          // qid -> {date, note} (Tools → Saved questions)
      mental: [],         // mental-math sprint results [{date, correct, total}]
      myWords: {},        // your own imported words: word -> {def, group, added}
      wordNotes: {},      // word -> memory hook
      reviews: [],        // finished weekly mistake reviews (js/review.js)
      reviewSnooze: '',   // date key: hide the weekly-review banner until then
      lastExport: null,
      diagnosticDone: null
    };
  }

  function merge(base, extra) { // shallow-deep fill of missing keys
    Object.keys(base).forEach(function (k) {
      if (extra[k] === undefined) extra[k] = base[k];
      else if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && extra[k] && typeof extra[k] === 'object') merge(base[k], extra[k]);
    });
    return extra;
  }

  S.load = function () {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { console.warn('localStorage unavailable', e); }
    var d = null;
    if (raw) { try { d = JSON.parse(raw); } catch (e) { console.error('Saved state is corrupt; starting fresh (old copy kept under ' + KEY + '.corrupt)'); try { localStorage.setItem(KEY + '.corrupt', raw); } catch (e2) {} } }
    S.data = merge(defaults(), d || {});
    S.migrate();
    return S.data;
  };
  S.migrate = function () {
    // Place future schema migrations here, keyed on S.data.version.
    // Early builds shipped a fixed plan start (2026-12-07) that nobody chose: treat it as unset
    // so the first-run setup asks for a real start date.
    if (!Array.isArray(S.data.checkpoints)) S.data.checkpoints = Object.keys(S.data.checkpoints || {}).map(function (k) { return S.data.checkpoints[k]; }).filter(function (c) { return c && typeof c === 'object'; });
    if (S.data.settings.planStart === '2026-12-07' && !S.data.settings.onboarded) S.data.settings.planStart = '';
    if (!Array.isArray(S.data.settings.books)) S.data.settings.books = [];
    S.data.version = VERSION;
  };
  var saveTimer = null;
  S.save = function (now) {
    clearTimeout(saveTimer);
    var write = function () {
      try { localStorage.setItem(KEY, JSON.stringify(S.data)); }
      catch (e) { console.error('Could not save progress', e); U.toast('Could not save progress (storage full or blocked). Export a backup now.', 'bad', 6000); }
    };
    if (now) write(); else saveTimer = setTimeout(write, 150);
  };
  window.addEventListener('beforeunload', function () { if (S.data) { try { localStorage.setItem(KEY, JSON.stringify(S.data)); } catch (e) {} } });

  S.on = function (evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); };
  S.emit = function (evt, payload) { (listeners[evt] || []).forEach(function (fn) { try { fn(payload); } catch (e) { console.error(e); } }); };

  /* ---------- XP, levels, streak ---------- */
  S.level = function (xp) {
    xp = xp == null ? S.data.xp : xp;
    var lvl = Math.floor(Math.sqrt(xp / 120)) + 1;
    var cur = 120 * Math.pow(lvl - 1, 2), next = 120 * Math.pow(lvl, 2);
    return { level: lvl, into: xp - cur, need: next - cur, next: next };
  };
  S.addXP = function (amount, reason) {
    if (!amount) return;
    var before = S.level().level;
    S.data.xp += amount;
    S.data.xpLog.push({ date: new Date().toISOString(), amount: amount, reason: reason || '' });
    if (S.data.xpLog.length > 300) S.data.xpLog = S.data.xpLog.slice(-300);
    var after = S.level().level;
    if (after > before) U.toast('Level up! You are now level ' + after + '.', 'good');
    S.touchStreak();
    S.save(); S.emit('change');
  };
  S.touchStreak = function () {
    var st = S.data.streak, today = U.today();
    if (st.last === today) return;
    if (!st.last) { st.count = 1; }
    else {
      var gap = U.daysBetween(st.last, today);
      if (gap === 1) st.count += 1;
      else if (gap === 2) {
        // one missed day: use this week's rest-day freeze if available
        var wk = U.weekKey(U.addDays(st.last, 1));
        if (st.freezes.indexOf(wk) === -1) { st.freezes.push(wk); st.count += 1; U.toast('Rest-day freeze used: streak kept.', 'good'); }
        else st.count = 1;
      } else if (gap > 2) st.count = 1;
    }
    st.last = today; st.best = Math.max(st.best, st.count);
  };
  S.streakAlive = function () {
    var st = S.data.streak; if (!st.last) return 0;
    var gap = U.daysBetween(st.last, U.today());
    if (gap <= 1) return st.count;
    if (gap === 2 && st.freezes.indexOf(U.weekKey(U.addDays(st.last, 1))) === -1) return st.count; // freeze still available
    return 0;
  };
  S.freezeAvailable = function () { return S.data.streak.freezes.indexOf(U.weekKey()) === -1; };
  S.logTime = function (sec) {
    if (!sec) return; var k = U.today();
    S.data.activity[k] = (S.data.activity[k] || 0) + sec; S.save();
  };

  /* ---------- Attempts ---------- */
  // att: {qid, correct, response, timeSec, guessed, calcOpens, prompted, movedOn, mode, sessionId}
  S.recordAttempt = function (q, att) {
    var a = {
      id: U.uid('att'), qid: q.id, date: new Date().toISOString(), day: U.today(),
      section: q.section, domain: q.domain, subtopic: q.subtopic, format: q.format, difficulty: q.difficulty,
      trap: !!q.trap, correct: !!att.correct, response: att.response, timeSec: Math.round(att.timeSec || 0),
      target: att.target || q.targetTimeSec || 0, guessed: !!att.guessed, calcOpens: att.calcOpens || 0,
      prompted: !!att.prompted, movedOn: att.movedOn == null ? null : !!att.movedOn,
      mode: att.mode || 'learn', sessionId: att.sessionId || null
    };
    S.data.attempts.push(a);
    // XP: harder = more; bonus under target time
    var xp = 0;
    if (a.correct) { xp += 4 + 3 * (q.difficulty || 3); if (a.target && a.timeSec <= a.target) xp += 4; }
    else xp += 1;
    S.addXP(xp, (a.correct ? 'Correct ' : 'Attempt ') + q.id);
    // error log entry for misses and guesses (tag later)
    if (!a.correct || a.guessed) {
      var err = {
        id: U.uid('err'), qid: q.id, attemptId: a.id, date: a.date, source: 'question',
        section: q.section, domain: q.domain, subtopic: q.subtopic, difficulty: q.difficulty,
        myAnswer: G.Engine ? G.Engine.responseText(q, att.response) : String(att.response),
        correctAnswer: G.Engine ? G.Engine.answerText(q) : '',
        correct: a.correct, guessed: a.guessed, tags: [], note: '', nextTime: '', timeSec: a.timeSec, redo: []
      };
      if (G.ErrorLog && G.ErrorLog.suggest) { var sg = G.ErrorLog.suggest(q, a); err.suggested = sg.tags; err.evidence = sg.why; }
      S.data.errors.push(err);
      a.errorId = err.id;
    }
    // mark redo of earlier errors for the same question
    S.data.errors.forEach(function (e) {
      if (e.qid === q.id && e.attemptId !== a.id && e.source === 'question') e.redo.push({ date: a.date, correct: a.correct });
    });
    S.checkBadges();
    S.save(); S.emit('attempt', a);
    return a;
  };
  S.attemptsFor = function (qid) { return S.data.attempts.filter(function (a) { return a.qid === qid; }); };
  S.errorById = function (id) { return S.data.errors.find(function (e) { return e.id === id; }); };
  S.tagError = function (id, tags, note, nextTime) {
    var e = S.errorById(id); if (!e) return;
    var wasUntagged = !e.tags.length;
    e.tags = tags; if (note != null) e.note = note; if (nextTime != null) e.nextTime = nextTime;
    if (wasUntagged && tags.length) S.addXP(3, 'Tagged a miss');
    S.checkBadges(); S.save(); S.emit('change');
  };
  S.addVocabError = function (word, tag, detail) {
    S.data.errors.push({
      id: U.uid('err'), qid: null, word: word, date: new Date().toISOString(), source: 'vocab',
      section: 'verbal', domain: 'vocab', subtopic: 'vocabulary', difficulty: null,
      myAnswer: detail && detail.mine || '', correctAnswer: detail && detail.right || word,
      correct: false, guessed: false, tags: tag ? [tag] : [], note: detail && detail.note || '', nextTime: '', timeSec: 0, redo: []
    });
    S.save();
  };

  /* ---------- Stats used by dashboard, badges, study log ---------- */
  S.statsBy = function (attempts, keyFn) {
    var out = {};
    attempts.forEach(function (a) {
      var k = keyFn(a); if (k == null) return;
      var o = out[k] = out[k] || { n: 0, c: 0, time: 0, target: 0 };
      o.n++; if (a.correct) o.c++; o.time += a.timeSec || 0; o.target += a.target || 0;
    });
    Object.keys(out).forEach(function (k) { var o = out[k]; o.acc = o.n ? o.c / o.n : 0; o.avg = o.n ? o.time / o.n : 0; o.avgTarget = o.n ? o.target / o.n : 0; });
    return out;
  };
  S.weakSubtopics = function () {
    var by = S.statsBy(S.data.attempts, function (a) { return a.subtopic; });
    return Object.keys(by).filter(function (k) { return by[k].n >= 5 && by[k].acc < 0.8; })
      .map(function (k) { return { subtopic: k, n: by[k].n, acc: by[k].acc }; })
      .sort(function (a, b) { return a.acc - b.acc; });
  };
  // Tagged misses on questions. Flashcard misses stay out: a few dozen a week would bury the real patterns.
  S.patternErrors = function (section) {
    return S.data.errors.filter(function (e) { return e.tags.length && e.source !== 'vocab' && (!section || e.section === section); });
  };
  S.topTags = function (n, errors) {
    errors = errors || S.patternErrors();
    var recent = errors.slice(-n);
    return { total: recent.length, list: U.sortedCounts(U.countBy(recent, function (e) { return e.tags; })) };
  };

  S.checkBadges = function () {
    if (!G.badges) return;
    var d = S.data, newly = [];
    var c = {
      correct: d.attempts.filter(function (a) { return a.correct; }).length,
      trapCorrect: d.attempts.filter(function (a) { return a.correct && a.trap; }).length,
      hardCorrect: d.attempts.filter(function (a) { return a.correct && a.difficulty >= 4; }).length,
      fastCorrect: d.attempts.filter(function (a) { return a.correct && a.target && a.timeSec <= a.target; }).length,
      streak: d.streak.best,
      tagged: d.errors.filter(function (e) { return e.tags.length; }).length,
      words: Object.keys(d.srs).filter(function (w) { return d.srs[w].interval >= 21; }).length,
      wordsSeen: Object.keys(d.srs).length,
      essays: d.essays.length,
      mocks: d.mocks.filter(function (m) { return m.source === 'app'; }).length,
      lessons: Object.keys(d.lessonsRead).length,
      sections: d.sessions.filter(function (s) { return s.kind === 'section'; }).length,
      xp: d.xp,
      nuance: d.vocabGames.filter(function (g) { return g.game === 'nuance' || g.game === 'confusables'; }).reduce(function (s, g) { return s + g.score; }, 0),
      diagnostic: d.diagnosticDone ? 1 : 0,
      redo: d.errors.filter(function (e) { return e.redo && e.redo.some(function (r) { return r.correct; }); }).length
    };
    G.badges.forEach(function (b) {
      if (d.badges[b.id]) return;
      if ((c[b.metric] || 0) >= b.count) { d.badges[b.id] = new Date().toISOString(); newly.push(b); }
    });
    newly.forEach(function (b) { U.toast('Badge earned: ' + b.icon + ' ' + b.name, 'good', 4500); });
    return c;
  };

  /* ---------- Export / import ---------- */
  S.exportJSON = function () {
    S.data.lastExport = new Date().toISOString();
    S.save(true);
    var payload = JSON.stringify(S.data, null, 1);
    U.download('gre-mastery-backup-' + U.today() + '.json', payload, 'application/json');
    S.emit('change');
  };
  S.validateBackup = function (obj) {
    var errs = [];
    if (!obj || typeof obj !== 'object') return ['Not a JSON object.'];
    if (obj.app !== 'gre-mastery') errs.push('Missing app marker "gre-mastery" (is this a GRE Mastery backup?).');
    if (typeof obj.version !== 'number') errs.push('Missing numeric "version".');
    if (obj.version > VERSION) errs.push('Backup is from a newer app version (' + obj.version + ').');
    ['attempts', 'errors', 'essays', 'mocks', 'reviews'].forEach(function (k) { if (obj[k] !== undefined && !Array.isArray(obj[k])) errs.push('"' + k + '" must be an array.'); });
    ['srs', 'settings', 'plan', 'myWords', 'wordNotes'].forEach(function (k) { if (obj[k] !== undefined && (typeof obj[k] !== 'object' || Array.isArray(obj[k]))) errs.push('"' + k + '" must be an object.'); });
    return errs;
  };
  function unionById(a, b) {
    var seen = {}; var out = [];
    a.concat(b).forEach(function (x) { var k = x && (x.id || JSON.stringify(x)); if (!seen[k]) { seen[k] = 1; out.push(x); } });
    return out.sort(function (x, y) { return String(x.date || '').localeCompare(String(y.date || '')); });
  }
  S.importData = function (obj, mode) {
    var errs = S.validateBackup(obj);
    if (errs.length) return errs;
    if (mode === 'replace') {
      S.data = merge(defaults(), JSON.parse(JSON.stringify(obj)));
    } else {
      var d = S.data, o = merge(defaults(), JSON.parse(JSON.stringify(obj)));
      if (!Array.isArray(o.checkpoints)) o.checkpoints = [];
      ['attempts', 'errors', 'essays', 'mocks', 'sessions', 'vocabGames', 'xpLog', 'checkpoints', 'reviews'].forEach(function (k) { d[k] = unionById(d[k] || [], o[k] || []); });
      var seenM = {}; d.mental = (d.mental || []).concat(o.mental || []).filter(function (m) { var k = m.date + '|' + m.correct; if (seenM[k]) return false; seenM[k] = 1; return true; });
      Object.keys(o.srs).forEach(function (w) {
        var mine = d.srs[w], theirs = o.srs[w];
        if (!mine || String(theirs.last || '') > String(mine.last || '')) d.srs[w] = theirs;
      });
      ['lessonsRead', 'badges', 'saved', 'myWords', 'wordNotes'].forEach(function (k) { Object.keys(o[k]).forEach(function (x) { if (!d[k][x]) d[k][x] = o[k][x]; }); });
      Object.keys(o.plan.done).forEach(function (t) { if (!d.plan.done[t]) d.plan.done[t] = o.plan.done[t]; });
      Object.keys(o.activity).forEach(function (day) { d.activity[day] = Math.max(d.activity[day] || 0, o.activity[day]); });
      d.xp = Math.max(d.xp, o.xp);
      if (o.streak.best > d.streak.best) d.streak.best = o.streak.best;
      if (!d.streak.last || (o.streak.last && o.streak.last > d.streak.last)) { d.streak.last = o.streak.last; d.streak.count = o.streak.count; }
      d.streak.freezes = Array.from(new Set(d.streak.freezes.concat(o.streak.freezes)));
      if (!d.diagnosticDone) d.diagnosticDone = o.diagnosticDone;
      if (!d.awaDraft) d.awaDraft = o.awaDraft;
    }
    S.migrate(); S.save(true); S.emit('change');
    return [];
  };
  S.reset = function () { S.data = defaults(); S.save(true); S.emit('change'); };
  S.daysSinceExport = function () {
    if (!S.data.lastExport) return Infinity;
    return Math.floor((Date.now() - new Date(S.data.lastExport).getTime()) / 86400000);
  };

  /* ---------- Study log entry (Markdown) ---------- */
  S.studyLogEntry = function () {
    var d = S.data, today = U.today(), start = U.addDays(today, -6);
    var inWeek = function (iso) { var k = (iso || '').slice(0, 10); return k >= start && k <= today; };
    var att = d.attempts.filter(function (a) { return inWeek(a.date); });
    var q = att.filter(function (a) { return a.section === 'quant'; }), v = att.filter(function (a) { return a.section === 'verbal'; });
    var secs = 0; Object.keys(d.activity).forEach(function (k) { if (k >= start && k <= today) secs += d.activity[k]; });
    var avgT = att.length ? att.reduce(function (s, a) { return s + a.timeSec; }, 0) / att.length : 0;
    var mocks = d.mocks.filter(function (m) { return inWeek(m.date); }).map(function (m) { return (m.source === 'app' ? 'App' : 'PowerPrep') + ' V' + m.verbal + '/Q' + m.quant; });
    var errs = d.errors.filter(function (e) { return inWeek(e.date) && e.tags.length && e.source !== 'vocab'; });
    var tags = U.sortedCounts(U.countBy(errs, function (e) { return e.tags; })).slice(0, 3).map(function (t) { return t[0] + ' (' + t[1] + ')'; });
    var weak = S.weakSubtopics().slice(0, 4).map(function (w) { return G.labelFor ? G.labelFor(w.subtopic) : w.subtopic; });
    var week = G.Plan && G.Plan.currentWeek ? G.Plan.currentWeek() : '?';
    var row = '| ' + [week, (secs / 3600).toFixed(1), q.length ? U.pct(q.filter(function (a) { return a.correct; }).length, q.length) + '% (' + q.length + ')' : '–',
      v.length ? U.pct(v.filter(function (a) { return a.correct; }).length, v.length) + '% (' + v.length + ')' : '–',
      avgT ? U.fmtTime(avgT) : '–', mocks.join('; ') || '–', tags.join(', ') || '–', weak.join(', ') || '–', '(fill in)'].join(' | ') + ' |';
    return '<!-- Generated by GRE Mastery on ' + today + ' for ' + start + ' to ' + today + ' -->\n' +
      '| Week | Hours | Quant acc | Verbal acc | Avg time/Q | Mock scores (app / PowerPrep) | Top 3 mistake tags | Weak topics | Next-week focus |\n' +
      '|---|---|---|---|---|---|---|---|---|\n' + row + '\n';
  };
})(window.GRE);
