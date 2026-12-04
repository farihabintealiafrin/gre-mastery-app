/* utils.js — small shared helpers: DOM, formatting, math notation, modals, toasts.
   No content lives here. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U = {};
  G.Views = G.Views || {};

  U.LETTERS = 'ABCDEFGHIJKLMNOP'.split('');

  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  U.h = function (html) {
    var t = document.createElement('template');
    t.innerHTML = String(html).trim();
    return t.content.firstElementChild;
  };
  U.on = function (root, evt, sel, fn) {
    root.addEventListener(evt, function (e) {
      var t = e.target.closest(sel);
      if (t && root.contains(t)) fn(e, t);
    });
  };

  U.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  U.fmtTime = function (sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ':' + U.pad(m) : m) + ':' + U.pad(s);
  };
  U.dateKey = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate());
  };
  U.today = function () { return U.dateKey(new Date()); };
  U.parseDate = function (key) {
    var p = String(key).split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  };
  U.addDays = function (key, n) {
    var d = U.parseDate(key); d.setDate(d.getDate() + n); return U.dateKey(d);
  };
  U.daysBetween = function (a, b) { // b - a in whole days
    return Math.round((U.parseDate(b) - U.parseDate(a)) / 86400000);
  };
  U.weekKey = function (key) { // ISO-ish week id: Monday date
    var d = U.parseDate(key || U.today());
    var day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day);
    return U.dateKey(d);
  };
  U.niceDate = function (iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return String(iso);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };
  U.pct = function (n, d) { return d ? Math.round(100 * n / d) : 0; };
  U.uid = function (prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  };
  U.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  U.sample = function (arr, n) { return U.shuffle(arr).slice(0, n); };
  U.groupBy = function (arr, fn) {
    var out = {};
    arr.forEach(function (x) { var k = fn(x); (out[k] = out[k] || []).push(x); });
    return out;
  };
  U.countBy = function (arr, fn) {
    var out = {};
    arr.forEach(function (x) { var ks = fn(x); [].concat(ks).forEach(function (k) { if (k != null) out[k] = (out[k] || 0) + 1; }); });
    return out;
  };
  U.sortedCounts = function (obj) {
    return Object.keys(obj).map(function (k) { return [k, obj[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
  };
  U.parseQuery = function (q) {
    var out = {};
    (q || '').replace(/^\?/, '').split('&').forEach(function (p) {
      if (!p) return; var kv = p.split('=');
      out[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
    });
    return out;
  };
  U.qs = function (obj) {
    return Object.keys(obj).filter(function (k) { return obj[k] !== '' && obj[k] != null; })
      .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(obj[k]); }).join('&');
  };

  /* ---------- Math / rich-text formatter ----------
     Content may use:  ^{..} or ^2   _{..}   \frac{a}{b}   \sqrt{x}   **bold**   *italic*
     \pi \le \ge \ne \times \div \deg \angle \triangle \cdot \pm \infty \approx \rarr
     Blank lines -> paragraphs; single newlines -> <br>.                                  */
  var SYMBOLS = {
    pi: 'π', le: '≤', ge: '≥', ne: '≠', times: '×', div: '÷', deg: '°', angle: '∠', triangle: '△',
    cdot: '·', pm: '±', infty: '∞', approx: '≈', rarr: '→', larr: '←', theta: 'θ', degree: '°', perp: '⊥', parallel: '∥'
  };
  function readGroup(s, i) { // s[i] === '{' ; returns [content, nextIndex]
    var depth = 0, start = i + 1;
    for (var j = i; j < s.length; j++) {
      if (s[j] === '{') depth++;
      else if (s[j] === '}') { depth--; if (depth === 0) return [s.slice(start, j), j + 1]; }
    }
    return [s.slice(start), s.length];
  }
  function inline(s) {
    var out = '', i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === '\\') {
        var m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
        if (m) {
          var name = m[1]; var j = i + m[0].length;
          if (name === 'frac' && s[j] === '{') {
            var g1 = readGroup(s, j); var g2 = s[g1[1]] === '{' ? readGroup(s, g1[1]) : ['', g1[1]];
            out += '<span class="frac"><span class="num">' + inline(g1[0]) + '</span><span class="den">' + inline(g2[0]) + '</span></span>';
            i = g2[1]; continue;
          }
          if (name === 'sqrt' && s[j] === '{') {
            var g = readGroup(s, j);
            out += '<span class="sqrt">√<span class="rad">' + inline(g[0]) + '</span></span>';
            i = g[1]; continue;
          }
          if (SYMBOLS[name]) { out += SYMBOLS[name]; i = j; continue; }
        }
        out += c; i++; continue;
      }
      if ((c === '^' || c === '_') && i + 1 < s.length) {
        var tag = c === '^' ? 'sup' : 'sub';
        if (s[i + 1] === '{') {
          var gg = readGroup(s, i + 1);
          out += '<' + tag + '>' + inline(gg[0]) + '</' + tag + '>'; i = gg[1]; continue;
        }
        var mm = /^-?(\d+|[a-zA-Z])/.exec(s.slice(i + 1));
        if (mm) { out += '<' + tag + '>' + mm[0] + '</' + tag + '>'; i += 1 + mm[0].length; continue; }
      }
      if (c === '*' && s[i + 1] === '*') {
        var end = s.indexOf('**', i + 2);
        if (end > -1) { out += '<b>' + inline(s.slice(i + 2, end)) + '</b>'; i = end + 2; continue; }
      }
      if (c === '*' && s[i + 1] !== ' ' && s[i + 1] !== '*') {
        var e2 = s.indexOf('*', i + 1);
        if (e2 > i + 1 && s[e2 - 1] !== ' ') { out += '<i>' + inline(s.slice(i + 1, e2)) + '</i>'; i = e2 + 1; continue; }
      }
      out += c; i++;
    }
    return out;
  }
  U.fmt = function (text) {
    if (text == null) return '';
    var s = U.esc(String(text));
    return inline(s).replace(/\n/g, '<br>');
  };
  U.fmtBlock = function (text) {
    if (text == null) return '';
    if (Array.isArray(text)) return '<ol>' + text.map(function (t) { return '<li>' + U.fmt(t) + '</li>'; }).join('') + '</ol>';
    return String(text).split(/\n\s*\n/).map(function (p) { return '<p>' + U.fmt(p) + '</p>'; }).join('');
  };
  U.plain = function (text) { // strip notation to plain text (CSV export etc.)
    var d = document.createElement('div'); d.innerHTML = U.fmt(text); return d.textContent;
  };

  /* ---------- Files ---------- */
  U.download = function (filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  U.csv = function (rows) {
    return rows.map(function (r) {
      return r.map(function (v) {
        v = v == null ? '' : String(v);
        return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      }).join(',');
    }).join('\n');
  };

  /* ---------- Toasts & modals ---------- */
  U.toast = function (msg, kind, ms) {
    var host = document.getElementById('toastHost'); if (!host) return;
    var t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.textContent = msg;
    host.appendChild(t);
    setTimeout(function () { t.remove(); }, ms || 3200);
  };
  U.modal = function (opts) {
    var back = document.createElement('div'); back.className = 'modal-back';
    var m = document.createElement('div'); m.className = 'modal' + (opts.wide ? ' wide' : '');
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    var tid = U.uid('mt'); m.setAttribute('aria-labelledby', tid);
    m.innerHTML = '<h2 id="' + tid + '">' + U.esc(opts.title || '') + '</h2><div class="modal-body"></div><div class="modal-actions"></div>';
    var body = m.querySelector('.modal-body');
    if (typeof opts.body === 'string') body.innerHTML = opts.body; else if (opts.body) body.appendChild(opts.body);
    var actions = m.querySelector('.modal-actions');
    var prevFocus = document.activeElement;
    function close() { back.remove(); document.removeEventListener('keydown', onKey, true); if (prevFocus && prevFocus.focus) prevFocus.focus(); if (opts.onClose) opts.onClose(); }
    (opts.actions || [{ label: 'Close' }]).forEach(function (a) {
      var b = document.createElement('button'); b.className = 'btn ' + (a.cls || (a.primary ? 'primary' : ''));
      b.textContent = a.label;
      b.addEventListener('click', function () { var keep = a.onClick ? a.onClick(m) : false; if (keep !== true) close(); });
      actions.appendChild(b);
    });
    function onKey(e) { if (e.key === 'Escape' && opts.dismissable !== false) { e.stopPropagation(); close(); } }
    document.addEventListener('keydown', onKey, true);
    back.addEventListener('click', function (e) { if (e.target === back && opts.dismissable !== false) close(); });
    back.appendChild(m); document.body.appendChild(back);
    var f = m.querySelector('input, textarea, select, .modal-actions .btn.primary, .modal-actions .btn');
    if (f) f.focus();
    return { el: m, close: close };
  };
  U.confirm = function (title, text, onYes, yesLabel) {
    return U.modal({ title: title, body: '<p>' + U.esc(text) + '</p>', actions: [
      { label: 'Cancel' }, { label: yesLabel || 'OK', primary: true, onClick: function () { onYes(); } }
    ] });
  };

  /* ---------- Tiny SVG charts ---------- */
  U.barChart = function (opts) {
    // opts: {values:[{label, value, color?, ref?}], max?, height?, unit?, refLabel?}
    var vals = opts.values || []; var W = Math.max(320, vals.length * 34 + 50), H = opts.height || 180, pad = 30, bottom = 22;
    var max = opts.max || Math.max.apply(null, vals.map(function (v) { return Math.max(v.value, v.ref || 0); }).concat([1]));
    var bw = (W - pad - 10) / Math.max(1, vals.length);
    var y = function (v) { return H - bottom - (v / max) * (H - bottom - 10); };
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(opts.label || 'bar chart') + '">';
    [0, .5, 1].forEach(function (f) {
      var yy = y(max * f); svg += '<line class="grid-line" x1="' + pad + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text x="' + (pad - 4) + '" y="' + (yy + 4) + '" text-anchor="end">' + Math.round(max * f) + '</text>';
    });
    vals.forEach(function (v, i) {
      var x = pad + i * bw + bw * .15, w = bw * .7;
      svg += '<rect x="' + x + '" y="' + y(v.value) + '" width="' + w + '" height="' + Math.max(0, H - bottom - y(v.value)) + '" fill="' + (v.color || 'var(--chart-1)') + '" rx="2"><title>' + U.esc(v.label + ': ' + v.value + (opts.unit || '')) + '</title></rect>';
      if (v.ref != null) svg += '<line x1="' + (x - 3) + '" x2="' + (x + w + 3) + '" y1="' + y(v.ref) + '" y2="' + y(v.ref) + '" stroke="var(--text)" stroke-width="2" stroke-dasharray="3 2"/>';
      svg += '<text x="' + (x + w / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + U.esc(v.label) + '</text>';
    });
    svg += '<line class="axis" x1="' + pad + '" x2="' + W + '" y1="' + (H - bottom) + '" y2="' + (H - bottom) + '"/></svg>';
    return '<div class="chart">' + svg + '</div>';
  };
  U.lineChart = function (opts) {
    // opts: {series:[{name,color,points:[number|null]}], labels:[...], min, max}
    var labels = opts.labels || []; var W = 520, H = opts.height || 200, pad = 34, bottom = 24;
    var all = []; opts.series.forEach(function (s) { s.points.forEach(function (p) { if (p != null) all.push(p); }); });
    var min = opts.min != null ? opts.min : Math.min.apply(null, all.concat([0]));
    var max = opts.max != null ? opts.max : Math.max.apply(null, all.concat([1]));
    if (max === min) max = min + 1;
    var n = Math.max(2, labels.length);
    var x = function (i) { return pad + i * (W - pad - 14) / (n - 1); };
    var y = function (v) { return H - bottom - (v - min) / (max - min) * (H - bottom - 12); };
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(opts.label || 'line chart') + '">';
    [0, .5, 1].forEach(function (f) {
      var v = min + (max - min) * f, yy = y(v);
      svg += '<line class="grid-line" x1="' + pad + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '"/><text x="' + (pad - 4) + '" y="' + (yy + 4) + '" text-anchor="end">' + Math.round(v) + '</text>';
    });
    labels.forEach(function (l, i) { svg += '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + U.esc(l) + '</text>'; });
    opts.series.forEach(function (s) {
      var d = '', started = false;
      s.points.forEach(function (p, i) { if (p == null) return; d += (started ? 'L' : 'M') + x(i) + ' ' + y(p) + ' '; started = true; });
      svg += '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.5"/>';
      s.points.forEach(function (p, i) { if (p != null) svg += '<circle cx="' + x(i) + '" cy="' + y(p) + '" r="3.5" fill="' + s.color + '"><title>' + U.esc(s.name + ' ' + labels[i] + ': ' + p) + '</title></circle>'; });
    });
    svg += '</svg>';
    var legend = '<div class="legend">' + opts.series.map(function (s) { return '<span><i style="background:' + s.color + '"></i>' + U.esc(s.name) + '</span>'; }).join('') + '</div>';
    return '<div class="chart">' + svg + legend + '</div>';
  };
})(window.GRE);
