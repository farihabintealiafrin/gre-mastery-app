/* feedback.js — Feedback page: anyone using the app can leave a comment, suggestion or problem report.
   No backend: the form builds a prefilled GitHub "new issue" link (see data/feedback.js), plus a
   copy-text fallback for people without a GitHub account. Nothing is sent anywhere automatically. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U;
  var VERSION = '1.2';

  function repo() {
    // On GitHub Pages the app lives at https://<owner>.github.io/<repo>/: use that repository.
    var h = location.hostname, m = /^([a-z0-9-]+)\.github\.io$/i.exec(h), seg = location.pathname.split('/').filter(Boolean)[0];
    if (m && seg) return m[1] + '/' + seg;
    return (G.feedbackConfig || {}).repo || '';
  }
  G.Feedback = { repo: repo };

  G.Views.feedback = function (main, parts, query) {
    var cfg = G.feedbackConfig || { types: [] }, r = repo(), q = query.q && G.Data.byId[query.q] ? query.q : '';
    var from = query.from || (q ? 'Question ' + q : '');
    main.innerHTML = '<div class="page-head"><div><h1>Feedback</h1><p>Spotted a mistake, have an idea, or want more of something? Leave a note for the person who shared this app.</p></div></div>' +
      '<form class="card" id="fbForm"><div class="grid grid-2">' +
      '<div class="field"><label for="fbType">What kind of feedback?</label><select id="fbType">' + cfg.types.map(function (t) { return '<option value="' + t.id + '"' + (q && t.id === 'question-error' ? ' selected' : '') + '>' + U.esc(t.label) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="fbWhere">Where in the app (page or question ID)</label><input type="text" id="fbWhere" maxlength="80" value="' + U.esc(from) + '" placeholder="e.g. Plan page, or Q-ALG-0012"></div></div>' +
      '<div class="field"><label for="fbTitle">Short title</label><input type="text" id="fbTitle" maxlength="90" required placeholder="e.g. Add more 3-blank Text Completions"></div>' +
      '<div class="field"><label for="fbMsg">Details</label><textarea id="fbMsg" rows="6" maxlength="3000" required placeholder="What happened, or what would help you? For a wrong answer, say which choice you think is right and why."></textarea></div>' +
      '<p class="small muted">Feedback is posted as a <b>public</b> GitHub issue, so please leave out your email, phone number or anything private. Posting needs a free GitHub account; without one, use <b>Copy text</b> and send it to whoever shared the app with you.</p>' +
      '<div class="row"><button class="btn primary" type="submit"' + (r ? '' : ' disabled') + '>Open on GitHub ↗</button> <button class="btn" type="button" id="fbCopy">Copy text</button>' +
      (r ? ' <a class="small" href="https://github.com/' + U.esc(r) + '/issues" target="_blank" rel="noopener noreferrer">See existing feedback ↗</a>' : '') + '</div>' +
      '<div id="fbOut" aria-live="polite"></div></form>';
    var f = U.$('#fbForm', main);
    function body() {
      var t = cfg.types.find(function (x) { return x.id === U.$('#fbType', main).value; }) || {};
      return '**Type:** ' + (t.label || '') + '\n**Where in the app:** ' + (U.$('#fbWhere', main).value.trim() || 'not given') + '\n\n' + U.$('#fbMsg', main).value.trim() +
        '\n\n---\n_Sent from the app\'s Feedback page · app v' + VERSION + ' · ' + (navigator.userAgent.match(/(Firefox|Edg|Chrome|Safari)\/[\d.]+/) || ['browser'])[0] + ' · ' + (window.innerWidth < 700 ? 'phone' : 'desktop') + '_';
    }
    function title() { var t = U.$('#fbTitle', main).value.trim(); return '[Feedback] ' + (t || 'Untitled'); }
    G.Feedback.buildUrl = function (tl, bd) { return 'https://github.com/' + r + '/issues/new?title=' + encodeURIComponent(tl) + '&body=' + encodeURIComponent(bd) + '&labels=feedback'; };
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!U.$('#fbMsg', main).value.trim()) { U.toast('Write a few words first.', 'warn'); return; }
      var url = G.Feedback.buildUrl(title(), body());
      var w = window.open(url, '_blank', 'noopener');
      U.$('#fbOut', main).innerHTML = '<p class="callout good small">' + (w ? 'GitHub opened in a new tab: check the text and press <b>Submit new issue</b>.' : 'Pop-up blocked.') + ' If nothing opened, <a href="' + U.esc(url) + '" target="_blank" rel="noopener noreferrer">use this link</a>.</p>';
    };
    U.$('#fbCopy', main).onclick = function () {
      var txt = title() + '\n\n' + body();
      var done = function () { U.toast('Copied. Paste it in a message to whoever shared the app.', 'good'); };
      try { navigator.clipboard.writeText(txt).then(done, function () { fallback(txt); }); } catch (e) { fallback(txt); }
      function fallback(t) { U.$('#fbOut', main).innerHTML = '<textarea rows="6" aria-label="Feedback text">' + U.esc(t) + '</textarea>'; var ta = U.$('#fbOut textarea', main); ta.select(); try { document.execCommand('copy'); done(); } catch (e2) {} }
    };
  };
})(window.GRE);
