/* review.js — mistake patterns and the guided weekly review.
   Patterns: which reasons repeat, where they happen, and how many misses were avoidable.
   Weekly review: comes due by itself once a week; tag → spot the pattern → redo → set one rule.
   Tag texts (help, fixes, review questions) live in data/taxonomy.js. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State;
  var R = G.Review = {};
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function dayKey(iso) { return U.dateKey(new Date(iso)); }
  function redone(e) { return (e.redo || []).some(function (r) { return r.correct; }); }

  /* ---------- Patterns ---------- */
  R.drillLink = function (tag, section) {
    return '#/practice?' + U.qs({ go: 1, mode: tag === 'Time trap' || tag === 'Time pressure' ? 'test' : 'learn', section: section, tags: tag, count: 8, title: 'Drill: ' + tag });
  };
  // Tag + subtopic pairs that repeat: "Algebra slip in Inequalities ×3"
  R.hotspots = function (errors) {
    var c = U.countBy(errors, function (e) { return e.tags.map(function (t) { return t + '|' + e.subtopic; }); });
    return U.sortedCounts(c).filter(function (x) { return x[1] >= 2; }).slice(0, 4).map(function (x) { var p = x[0].split('|'); return { tag: p[0], subtopic: p[1], n: x[1] }; });
  };
  // An avoidable miss has only process/timing tags: nothing new to learn, only habits to fix.
  R.avoidable = function (e) {
    var k = G.taxonomy.tagKinds;
    return !e.correct && e.tags.length > 0 && e.tags.every(function (t) { return k[t] === 'process' || k[t] === 'timing'; });
  };
  // Accuracy now, and what it would be without the avoidable misses (last n attempts of the section).
  R.ceiling = function (section, n) {
    var att = S.data.attempts.filter(function (a) { return a.section === section; }).slice(-n);
    if (!att.length) return null;
    var byAtt = {}; S.data.errors.forEach(function (e) { if (e.attemptId) byAtt[e.attemptId] = e; });
    var right = 0, avoid = 0, untagged = 0;
    att.forEach(function (a) {
      if (a.correct) { right++; return; }
      var e = byAtt[a.id];
      if (!e || !e.tags.length) untagged++; else if (R.avoidable(e)) avoid++;
    });
    return { n: att.length, right: right, wrong: att.length - right, avoidable: avoid, untagged: untagged, now: U.pct(right, att.length), could: U.pct(right + avoid, att.length) };
  };
  R.tagBars = function (list, before, section) {
    if (!list.length) return '<p class="small muted">No tagged misses yet.</p>';
    var max = list[0][1];
    return list.map(function (t) {
      var trend = '';
      if (before) { var d = t[1] - (before[t[0]] || 0); trend = d > 0 ? ' <span class="pill bad">+' + d + '</span>' : d < 0 ? ' <span class="pill good">−' + (-d) + '</span>' : ' <span class="pill">same</span>'; }
      return '<div class="mastery-row tag-row"><a href="' + R.drillLink(t[0], section) + '" title="' + U.esc((G.taxonomy.tagHelp || {})[t[0]] || '') + '">' + U.esc(t[0]) + '</a><div class="bar warn" role="img" aria-label="' + t[1] + ' misses"><span style="width:' + Math.round(100 * t[1] / max) + '%"></span></div><span class="small right">' + t[1] + trend + '</span></div>';
    }).join('');
  };
  R.patternsHTML = function (section) {
    var errs = S.patternErrors(section).slice(-50), label = section === 'quant' ? 'Quant' : 'Verbal';
    var list = U.sortedCounts(U.countBy(errs, function (e) { return e.tags; })), hot = R.hotspots(errs), c = R.ceiling(section, 100);
    var h = '<section class="card" id="patterns"><div class="row between"><h2 style="margin:0">Mistake patterns</h2><div class="row">' + ['quant', 'verbal'].map(function (s) {
      return '<a class="btn sm' + (s === section ? ' primary' : '') + '" href="#/errors?sec=' + s + '">' + (s === 'quant' ? 'Quant' : 'Verbal') + '</a>';
    }).join('') + '</div></div>';
    if (!errs.length) return h + '<p class="muted">Tag a few ' + label + ' misses and the pattern shows up here. Flashcard misses are left out so they do not drown it.</p></section>';
    var hl = G.ErrorLog.headline(section);
    if (hl) h += '<p class="callout warn"><b>' + U.esc(hl) + '</b></p>';
    h += '<div class="grid grid-2"><div><h3 class="small">Why you miss (last ' + errs.length + ' tagged)</h3>' + R.tagBars(list.slice(0, 8), null, section) + '<p class="tiny muted">Click a reason to drill it.</p></div><div>';
    if (c && c.avoidable) h += '<div class="callout"><b>' + c.avoidable + ' of your ' + c.wrong + ' ' + label + ' misses were avoidable.</b> You are at ' + c.now + '% over the last ' + c.n + ' questions. Without those habits you would be at ' + c.could + '%.' + (c.untagged ? ' <span class="small muted">(' + c.untagged + ' still untagged)</span>' : '') + '</div>';
    if (hot.length) h += '<h3 class="small">Where it happens</h3><ul class="small">' + hot.map(function (x) {
      return '<li><b>' + U.esc(x.tag) + '</b> in ' + U.esc(G.labelFor(x.subtopic)) + ' × ' + x.n + ' · <a href="#/practice?go=1&mode=learn&count=8&subtopic=' + encodeURIComponent(x.subtopic) + '&title=' + encodeURIComponent(G.labelFor(x.subtopic)) + '">practise</a></li>';
    }).join('') + '</ul>';
    h += '<h3 class="small">Fix first</h3><p class="small">' + U.esc(G.taxonomy.fixes[list[0][0]] || '') + '</p></div></div></section>';
    return h;
  };

  /* ---------- When is the weekly review due? ---------- */
  R.reviewDay = function () { // 0-6
    var s = S.data.settings;
    if (s.reviewDay !== '' && s.reviewDay != null) return +s.reviewDay;
    return s.planStart ? U.parseDate(U.addDays(s.planStart, 6)).getDay() : 0; // day 7 of every plan week is the de-load day
  };
  R.last = function () { return S.data.reviews.length ? S.data.reviews[S.data.reviews.length - 1] : null; };
  // Question misses and guesses since the last finished review
  R.pending = function () {
    var l = R.last();
    return S.data.errors.filter(function (e) { return e.source !== 'vocab' && (!l || e.date > l.date); });
  };
  R.isDue = function () {
    if (!S.data) return false;
    var p = R.pending(), today = U.today(); if (!p.length) return false;
    var back = (new Date().getDay() - R.reviewDay() + 7) % 7, occ = U.addDays(today, -back), l = R.last();
    if (!l) return U.daysBetween(dayKey(p[0].date), today) >= 3 && dayKey(p[0].date) <= occ;
    return dayKey(p[0].date) <= occ && U.daysBetween(dayKey(l.date), occ) > 3; // reviewed up to 3 days early counts
  };
  R.banner = function () {
    if (!R.isDue() || U.today() < S.data.reviewSnooze) return '';
    var p = R.pending(), un = p.filter(function (e) { return !e.tags.length; }).length;
    return '<div class="banner" role="status" id="reviewBanner"><span>⚑ <b>Weekly mistake review is due.</b> ' + p.length + ' new entr' + (p.length === 1 ? 'y' : 'ies') + ' since ' + (R.last() ? 'your last review' : 'you started') + (un ? ', ' + un + ' untagged' : '') + '. About 15 minutes.</span>' +
      '<span class="row"><a class="btn sm primary" href="#/errors/review">Start review</a><button class="btn sm ghost" data-action="snooze-review">Tomorrow</button></span></div>';
  };
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-action="snooze-review"]')) return;
    S.data.reviewSnooze = U.addDays(U.today(), 1); S.save(); U.$$('#reviewBanner').forEach(function (b) { b.remove(); });
  });

  /* ---------- Rule of the week ---------- */
  R.rule = function () { var l = R.last(); return l && l.rule && U.daysBetween(dayKey(l.date), U.today()) <= 10 ? l : null; };
  R.ruleCard = function () { var l = R.rule(); return l ? '<div class="callout" id="ruleCard"><b>This week\'s rule:</b> ' + U.esc(l.rule) + '</div>' : ''; };

  /* ---------- Calendar reminder (.ics) ---------- */
  R.ics = function (now) {
    var d = now || new Date(), start = new Date(d.getFullYear(), d.getMonth(), d.getDate() + ((R.reviewDay() - d.getDay() + 7) % 7), 19, 0, 0);
    var f = function (x) { return x.getFullYear() + U.pad(x.getMonth() + 1) + U.pad(x.getDate()) + 'T' + U.pad(x.getHours()) + U.pad(x.getMinutes()) + '00'; };
    var td = S.data.settings.testDate, end = new Date(start.getTime() + 20 * 60000);
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GRE Mastery//Weekly review//EN', 'BEGIN:VEVENT', 'UID:' + U.uid('review') + '@gre-mastery', 'DTSTAMP:' + d.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART:' + f(start), 'DTEND:' + f(end),
      'RRULE:FREQ=WEEKLY' + (td && td > U.dateKey(start) ? ';UNTIL=' + td.replace(/-/g, '') + 'T235959' : ''), 'SUMMARY:GRE weekly mistake review', 'DESCRIPTION:Open the Error Log and run the weekly review.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:GRE weekly mistake review', 'TRIGGER:-PT10M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  };

  /* ---------- Card on the Error Log page ---------- */
  R.statusCard = function () {
    var l = R.last(), due = R.isDue(), p = R.pending().length;
    return '<section class="card" id="reviewCard"><div class="row between"><div><h2 style="margin:0">Weekly review ' + (due ? '<span class="pill warn">due</span>' : '') + '</h2><p class="small muted" style="margin:4px 0 0">' +
      (l ? 'Last review: ' + U.niceDate(l.date) + '. ' : 'No review yet. ') + p + ' new entr' + (p === 1 ? 'y' : 'ies') + ' waiting. The app prompts you every ' + DAYS[R.reviewDay()] + '.</p></div>' +
      '<a class="btn' + (due ? ' primary' : '') + '" href="#/errors/review">' + (due ? 'Start review' : 'Review now') + '</a></div>' +
      '<div class="row small" style="margin-top:10px"><label for="revDay">Review day</label><select id="revDay"><option value="">Plan review day</option>' + DAYS.map(function (d, i) { return '<option value="' + i + '"' + (String(S.data.settings.reviewDay) === String(i) ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select>' +
      '<button class="btn sm" id="revIcs" title="Downloads a calendar file that repeats weekly at 7 pm">Add to my calendar</button></div>' + R.ruleCard() + '</section>';
  };
  R.bindStatus = function (main) {
    U.$('#revDay', main).onchange = function () { S.data.settings.reviewDay = this.value; S.save(); G.rerender(); };
    U.$('#revIcs', main).onclick = function () { U.download('gre-weekly-review.ics', R.ics(), 'text/calendar'); U.toast('Open the file to add the weekly reminder.', 'good'); };
  };

  /* ---------- Guided review page: #/errors/review ---------- */
  R.view = function (main) {
    var l = R.last(), errs = R.pending();
    var head = '<div class="page-head"><div><h1>Weekly mistake review</h1><p>Tag, find the pattern, redo, set one rule.</p></div><a class="btn" href="#/errors">Back to Error Log</a></div>';
    if (!errs.length) { main.innerHTML = head + '<div class="card"><p>Nothing to review: no misses or guesses since ' + (l ? U.niceDate(l.date) : 'you started') + '.</p><a class="btn primary" href="#/practice">Practice</a></div>' + history(); return; }
    main.innerHTML = head + '<section class="card" id="rv1"></section><section class="card" id="rv2"></section><section class="card" id="rv3"></section><section class="card" id="rv4"></section>' + history();
    var ruleEdited = false;

    function step1() {
      var un = errs.filter(function (e) { return !e.tags.length; });
      U.$('#rv1', main).innerHTML = '<h2>1. Tag what is left ' + (un.length ? '<span class="pill bad">' + un.length + '</span>' : '<span class="pill good">done ✓</span>') + '</h2><div id="rvTag"></div>';
      if (!un.length) return;
      var e = un[0], q = e.qid && G.Data.byId[e.qid], host = U.$('#rvTag', main);
      host.innerHTML = '<p class="small"><b>' + U.esc(e.qid || e.ref || '') + '</b> · ' + U.esc(G.labelFor(e.subtopic)) + ' · your answer: ' + U.esc(e.myAnswer || '–') + ' · correct: ' + U.esc(e.correctAnswer || '–') + '</p>' +
        (q ? '<details><summary class="small">Show question and explanation</summary>' + G.Engine.render(q, { response: null, reveal: true, readonly: true }) + G.Engine.explanationHTML(q, null) + '</details>' : '') + '<div class="slot"></div><button class="btn primary" id="rvNext">Next</button>';
      G.ErrorLog.renderTagger(U.$('.slot', host), e.id);
      U.$('#rvNext', host).onclick = function () { if (!e.tags.length) { U.toast('Pick a reason first.', 'warn'); return; } refresh(); };
    }
    function counts() { return U.sortedCounts(U.countBy(errs.filter(function (e) { return e.tags.length; }), function (e) { return e.tags; })); }
    function step2() {
      var list = counts(), top = list[0], before = l ? fromPairs(l.tags) : null, tagged = errs.filter(function (e) { return e.tags.length; }), hot = R.hotspots(tagged);
      var av = tagged.filter(R.avoidable).length;
      U.$('#rv2', main).innerHTML = '<h2>2. Spot the pattern</h2>' + (top ? R.tagBars(list.slice(0, 6), before, '') + (before ? '<p class="tiny muted">Change since your last review.</p>' : '') +
        (av ? '<p><b>' + av + ' of ' + tagged.length + '</b> were avoidable: you already know enough to get them right.</p>' : '') +
        (hot.length ? '<p class="small">Hot spot: <b>' + U.esc(hot[0].tag) + '</b> in ' + U.esc(G.labelFor(hot[0].subtopic)) + ' (× ' + hot[0].n + ').</p>' : '') +
        (l && l.rule ? '<div class="callout small"><b>Last rule:</b> ' + U.esc(l.rule) + '<br>' + (l.topTag ? '"' + U.esc(l.topTag) + '" went from ' + (before[l.topTag] || 0) + ' to ' + (fromPairs(list)[l.topTag] || 0) + '.' : '') + '</div>' : '') +
        '<div class="callout warn"><b>Ask yourself:</b> ' + U.esc((G.taxonomy.reviewPrompts || {})[top[0]] || 'What do these misses have in common?') + '</div>' : '<p class="muted">Tag your misses first.</p>');
    }
    function step3() {
      var seen = {}, qs = errs.filter(function (e) { if (!e.qid || !G.Data.byId[e.qid] || e.correct || seen[e.qid]) return false; seen[e.qid] = 1; return true; });
      var left = qs.filter(function (e) { return !errs.some(function (x) { return x.qid === e.qid && redone(x); }); });
      var ids = left.slice(0, 10).map(function (e) { return e.qid; }).join(',');
      U.$('#rv3', main).innerHTML = '<h2>3. Redo the misses ' + (left.length ? '' : '<span class="pill good">done ✓</span>') + '</h2>' + (qs.length ? '<p>' + (qs.length - left.length) + ' of ' + qs.length + ' redone correctly.' + (left.length ? ' Cover the old answer and solve from scratch. Come back to this page afterwards.' : '') + '</p>' : '<p class="small muted">No in-app misses to redo. Redo book, ETS or GregMat misses on paper.</p>') +
        (left.length ? '<a class="btn primary" href="#/practice?ids=' + ids + '&mode=learn&title=Weekly%20redo">Redo ' + Math.min(10, left.length) + ' now</a>' : '');
    }
    function step4() {
      var top = counts()[0], box = U.$('#rv4', main);
      if (ruleEdited) return;
      box.innerHTML = '<h2>4. Set one rule for next week</h2><p class="small muted">One specific action. It stays on your dashboard and appears when you start a practice set.</p>' +
        '<div class="field"><label for="rvRule">My rule</label><textarea id="rvRule" rows="3" maxlength="300">' + U.esc(top ? G.taxonomy.fixes[top[0]] || '' : '') + '</textarea></div><button class="btn primary" id="rvDone">Finish review</button>';
      U.$('#rvRule', box).oninput = function () { ruleEdited = true; };
      U.$('#rvDone', box).onclick = function () {
        var un = errs.filter(function (e) { return !e.tags.length; }).length, rule = U.$('#rvRule', box).value.trim();
        if (un) { U.toast(un + ' still untagged. Finish step 1 first.', 'warn'); U.$('#rv1', main).scrollIntoView({ block: 'start' }); return; }
        if (!rule) { U.toast('Write one rule first.', 'warn'); return; }
        var list = counts();
        S.data.reviews.push({ id: U.uid('rev'), date: new Date().toISOString(), misses: errs.length, avoidable: errs.filter(R.avoidable).length, tags: list, topTag: list.length ? list[0][0] : '', rule: rule });
        S.data.reviewSnooze = ''; S.addXP(20, 'Weekly review'); S.save(true);
        U.toast('Review done. One rule, one week.', 'good'); G.navigate('#/errors');
      };
    }
    function refresh() { step1(); step2(); step3(); step4(); }
    function history() {
      var rs = S.data.reviews.slice().reverse(); if (!rs.length) return '';
      return '<section class="card"><h2>Past reviews</h2><div style="overflow-x:auto"><table class="small"><thead><tr><th>Date</th><th>Misses</th><th>Avoidable</th><th>Top reason</th><th>Rule</th></tr></thead><tbody>' + rs.map(function (r) {
        return '<tr><td class="nowrap">' + U.niceDate(r.date) + '</td><td>' + U.esc(r.misses) + '</td><td>' + U.esc(r.avoidable) + '</td><td>' + U.esc(r.topTag) + '</td><td>' + U.esc(r.rule) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
    }
    refresh();
  };
  function fromPairs(p) { var o = {}; (p || []).forEach(function (x) { o[x[0]] = x[1]; }); return o; }
})(window.GRE);
