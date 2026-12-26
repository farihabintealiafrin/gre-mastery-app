/* practice.js — question engine for every format, the Test Mode session runner
   (timer, mark & review, calculator, pacing / 2-minute rule), set results
   (pacing chart, time sinks, accuracy vs time) and the Practice page. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U, S = G.State, L = U.LETTERS;

  /* =========================================================
     ENGINE: render / score / describe a question
     ========================================================= */
  var E = G.Engine = {};
  E.FORMAT_LABELS = {
    'qc': 'Quantitative Comparison', 'mc-single': 'Multiple choice — one answer', 'mc-multi': 'Multiple choice — select all that apply',
    'numeric': 'Numeric entry', 'numeric-fraction': 'Numeric entry — fraction', 'tc-1': 'Text Completion — 1 blank', 'tc-2': 'Text Completion — 2 blanks',
    'tc-3': 'Text Completion — 3 blanks', 'se': 'Sentence Equivalence', 'rc-single': 'Reading Comprehension — one answer',
    'rc-multi': 'Reading Comprehension — select all that apply', 'rc-select-sentence': 'Reading Comprehension — select in passage'
  };
  E.QC_CHOICES = ['Quantity A is greater.', 'Quantity B is greater.', 'The two quantities are equal.', 'The relationship cannot be determined from the information given.'];
  E.DIRECTIONS = {
    'qc': 'Compare Quantity A and Quantity B, using additional information centered above the two quantities if such information is given. Select one of the four answer choices.',
    'mc-single': 'Select one answer choice.',
    'mc-multi': 'Select all the answer choices that apply.',
    'numeric': 'Enter your answer as an integer or a decimal in the box.',
    'numeric-fraction': 'Enter your answer as a fraction. Fractions do not need to be reduced.',
    'tc-1': 'For the blank, select one entry from the column of choices. Fill the blank in the way that best completes the text.',
    'tc-2': 'For each blank select one entry from the corresponding column of choices. Fill all blanks in the way that best completes the text.',
    'tc-3': 'For each blank select one entry from the corresponding column of choices. Fill all blanks in the way that best completes the text.',
    'se': 'Select the two answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole and produce completed sentences that are alike in meaning.',
    'rc-single': 'Select one answer choice.',
    'rc-multi': 'Consider each of the choices separately and select all that apply.',
    'rc-select-sentence': 'Click on the sentence in the passage that answers the question.'
  };
  var ROMAN = ['i', 'ii', 'iii'];

  E.benchmark = function (q) {
    if (q.targetTimeSec) return q.targetTimeSec;
    var b = G.taxonomy.benchmarks; return b.byFormat[q.format] || b[q.section] || 105;
  };
  E.isMulti = function (q) { return q.format === 'mc-multi' || q.format === 'rc-multi' || q.format === 'se'; };
  E.passage = function (q) { return q.passageId ? G.Data.passages[q.passageId] : null; };

  E.status = function (q, r) {
    var f = q.format;
    if (r == null || r === '') return 'none';
    if (E.isMulti(q)) {
      if (!r.length) return 'none';
      var need = f === 'se' ? 2 : q.selectCount;
      if (need && r.length !== need) return 'incomplete';
      return 'answered';
    }
    if (f === 'tc-2' || f === 'tc-3') {
      var filled = r.filter(function (x) { return x; }).length;
      return filled === 0 ? 'none' : filled < r.length ? 'incomplete' : 'answered';
    }
    if (f === 'numeric-fraction') {
      var a = String(r.num || '').trim(), b = String(r.den || '').trim();
      return !a && !b ? 'none' : (!a || !b) ? 'incomplete' : 'answered';
    }
    if (f === 'numeric') return String(r).trim() ? 'answered' : 'none';
    return 'answered';
  };

  function parseNum(s) {
    s = String(s == null ? '' : s).replace(/,/g, '').replace(/−/g, '-').trim();
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return parseFloat(s);
  }
  E.parseNum = parseNum;
  E.score = function (q, r) {
    if (r == null) return false;
    var f = q.format;
    if (E.isMulti(q)) {
      var a = (r || []).slice().sort().join(','), b = q.answer.slice().sort().join(',');
      return a === b; // no partial credit
    }
    if (f === 'tc-2' || f === 'tc-3') return q.answer.every(function (x, i) { return r[i] === x; });
    if (f === 'numeric') {
      var v = parseNum(r); if (isNaN(v)) return false;
      var tol = q.tolerance || 1e-9; return Math.abs(v - q.answer) <= tol;
    }
    if (f === 'numeric-fraction') {
      var n = parseNum(r.num), d = parseNum(r.den);
      if (isNaN(n) || isNaN(d) || d === 0 || Math.round(n) !== n || Math.round(d) !== d) return false;
      return n * q.answer.den === q.answer.num * d;
    }
    return r === q.answer;
  };

  function choiceText(q, letter) {
    if (q.format === 'qc') return E.QC_CHOICES[L.indexOf(letter)];
    if (q.format === 'tc-2' || q.format === 'tc-3') { var i = L.indexOf(letter); return q.choices[Math.floor(i / 3)][i % 3]; }
    return (q.choices || [])[L.indexOf(letter)];
  }
  E.choiceText = choiceText;
  E.responseText = function (q, r) {
    if (r == null || E.status(q, r) === 'none') return '(no answer)';
    var f = q.format;
    if (E.isMulti(q)) return r.slice().sort().map(function (l) { return l + ' (' + U.plain(choiceText(q, l)) + ')'; }).join('; ');
    if (f === 'tc-2' || f === 'tc-3') return r.map(function (l, i) { return '(' + ROMAN[i] + ') ' + (l ? U.plain(choiceText(q, l)) : '—'); }).join('; ');
    if (f === 'numeric') return String(r);
    if (f === 'numeric-fraction') return (r.num || '?') + '/' + (r.den || '?');
    if (f === 'rc-select-sentence') { var s = G.Schema.sentenceList(E.passage(q))[r]; return 'Sentence ' + (r + 1) + ': "' + U.plain(s || '') + '"'; }
    return r + ' (' + U.plain(choiceText(q, r) || '') + ')';
  };
  E.answerText = function (q) { return E.responseText(q, q.format === 'numeric' ? String(q.answer) : q.format === 'numeric-fraction' ? { num: q.answer.num, den: q.answer.den } : q.answer); };

  /* ---------- Charts & figures for Data Interpretation ---------- */
  E.renderChart = function (c) {
    if (!c) return '';
    if (c.parts) return '<div class="figure"><b>' + U.esc(c.title || '') + '</b>' + c.parts.map(E.renderChart).join('') + '</div>';
    var colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];
    var html = '<div class="figure"><div class="small"><b>' + U.esc(c.title || '') + '</b></div>';
    if (c.type === 'table') {
      html += '<table class="chart-table"><thead><tr>' + c.headers.map(function (h) { return '<th>' + U.fmt(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        c.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + U.fmt(String(x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    } else if (c.type === 'bar' || c.type === 'line') {
      var W = 520, H = 250, pl = 46, pb = 40, pt = 12, pr = 10;
      var max = c.yMax, min = c.yMin || 0, step = c.yStep;
      var n = c.categories.length, gw = (W - pl - pr) / n;
      var y = function (v) { return H - pb - (v - min) / (max - min) * (H - pb - pt); };
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(c.title) + '" class="chart">';
      for (var v = min; v <= max + 1e-9; v += step) svg += '<line class="grid-line" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="' + (pl - 5) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + (+v.toFixed(2)) + '</text>';
      c.categories.forEach(function (cat, i) { svg += '<text x="' + (pl + gw * i + gw / 2) + '" y="' + (H - pb + 15) + '" text-anchor="middle">' + U.esc(cat) + '</text>'; });
      if (c.type === 'bar') {
        var k = c.series.length, bw = gw * 0.7 / k;
        c.series.forEach(function (s, si) {
          s.values.forEach(function (val, i) {
            var x = pl + gw * i + gw * 0.15 + bw * si;
            svg += '<rect x="' + x + '" y="' + y(val) + '" width="' + (bw - 2) + '" height="' + (y(min) - y(val)) + '" fill="' + colors[si] + '"><title>' + U.esc(s.name + ', ' + c.categories[i] + ': ' + val) + '</title></rect>';
          });
        });
      } else {
        c.series.forEach(function (s, si) {
          var d = s.values.map(function (val, i) { return (i ? 'L' : 'M') + (pl + gw * i + gw / 2) + ' ' + y(val); }).join(' ');
          svg += '<path d="' + d + '" fill="none" stroke="' + colors[si] + '" stroke-width="2.5"/>';
          s.values.forEach(function (val, i) { svg += '<circle cx="' + (pl + gw * i + gw / 2) + '" cy="' + y(val) + '" r="3.5" fill="' + colors[si] + '"><title>' + U.esc(s.name + ', ' + c.categories[i] + ': ' + val) + '</title></circle>'; });
        });
      }
      svg += '<line class="axis" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(min) + '" y2="' + y(min) + '" stroke="currentColor"/>';
      if (c.yLabel) svg += '<text x="12" y="' + (H / 2) + '" transform="rotate(-90 12 ' + (H / 2) + ')" text-anchor="middle">' + U.esc(c.yLabel) + '</text>';
      svg += '</svg>';
      html += svg + '<div class="legend" style="justify-content:center">' + c.series.map(function (s, si) { return '<span><i style="background:' + colors[si] + '"></i>' + U.esc(s.name) + '</span>'; }).join('') + '</div>';
    } else if (c.type === 'pie') {
      var total = c.slices.reduce(function (s, x) { return s + x.value; }, 0), ang = -Math.PI / 2, cx = 120, cy = 120, R = 100;
      var svg2 = '<svg viewBox="0 0 400 240" role="img" aria-label="' + U.esc(c.title) + '" class="chart">';
      c.slices.forEach(function (s, i) {
        var a2 = ang + 2 * Math.PI * s.value / total, large = a2 - ang > Math.PI ? 1 : 0;
        var x1 = cx + R * Math.cos(ang), y1 = cy + R * Math.sin(ang), x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
        svg2 += '<path d="M' + cx + ' ' + cy + ' L' + x1 + ' ' + y1 + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + x2 + ' ' + y2 + ' Z" fill="' + colors[i % 5] + '" stroke="var(--surface)" stroke-width="2"><title>' + U.esc(s.label + ': ' + s.value + (c.unit || '')) + '</title></path>';
        svg2 += '<rect x="250" y="' + (30 + i * 26) + '" width="14" height="14" fill="' + colors[i % 5] + '"/><text x="270" y="' + (42 + i * 26) + '">' + U.esc(s.label + ' ' + s.value + (c.unit || '')) + '</text>';
        ang = a2;
      });
      html += svg2 + '</svg>';
    }
    if (c.note) html += '<div class="caption">' + U.fmt(c.note) + '</div>';
    return html + '</div>';
  };
  function figureHTML(q) {
    var out = '';
    if (q.chartId) {
      var c = (G.charts || []).find(function (x) { return x.id === q.chartId; });
      if (c) out += E.renderChart(c); else console.warn('[GRE data] chart not found: ' + q.chartId);
    }
    if (q.figure) out += '<div class="figure">' + q.figure + (q.figureNote ? '<div class="caption">' + U.fmt(q.figureNote) + '</div>' : '') + '</div>';
    return out;
  }
  E.figureHTML = figureHTML;

  /* ---------- Passage ---------- */
  E.passageHTML = function (p, q, opts) {
    opts = opts || {};
    var idx = 0, sel = q && q.format === 'rc-select-sentence';
    var rng = sel ? (q.sentenceRange || [0, 1e9]) : null;
    var paras = p.paragraphs.map(function (para) {
      return '<p>' + para.map(function (s) {
        var i = idx++; var cls = 'sent';
        if (sel && i >= rng[0] && i <= rng[1] && !opts.readonly) cls += ' selectable';
        if (sel && opts.response === i) cls += ' selected';
        if (sel && opts.reveal && q.answer === i) cls += ' correct-sent';
        if (q && q.highlight === i) cls += ' selected';
        var attrs = sel && !opts.readonly && i >= rng[0] && i <= rng[1] ? ' role="button" tabindex="0" data-si="' + i + '" aria-pressed="' + (opts.response === i) + '"' : '';
        return '<span class="' + cls + '"' + attrs + '>' + U.fmt(s) + '</span> ';
      }).join('') + '</p>';
    }).join('');
    return '<div class="rc-passage" aria-label="Passage"><div class="pline">' + U.esc(p.title || '') + (p.type === 'argument' ? ' · argument' : '') + '</div>' + paras + '</div>';
  };

  /* ---------- Question body ---------- */
  // opts: {response, reveal, readonly}
  E.render = function (q, opts) {
    opts = opts || {};
    var r = opts.response, f = q.format, rev = opts.reveal;
    var dir = E.DIRECTIONS[f];
    if (f === 'mc-multi' && q.selectCount) dir = 'Select ' + ['', 'one', 'two', 'three', 'four'][q.selectCount] + ' answer choices.';
    var h = '<div class="q-direction">' + U.esc(dir) + '</div>';
    var stem = q.stem || '';
    if (f === 'tc-1' || f === 'tc-2' || f === 'tc-3') {
      stem = U.fmt(stem).replace(/\{(\d)\}/g, function (m, n) { return '<span class="blank-gap">' + (f === 'tc-1' ? '&nbsp;' : '(' + ROMAN[n - 1] + ')') + '</span>'; });
      h += '<div class="q-stem">' + stem + '</div>';
    } else if (stem) h += '<div class="q-stem">' + U.fmtBlock(stem) + '</div>';
    h += figureHTML(q);
    if (f === 'qc') {
      h += '<div class="qc-grid"><div class="qc-box"><h4>Quantity A</h4><div>' + U.fmt(q.quantityA) + '</div></div><div class="qc-box"><h4>Quantity B</h4><div>' + U.fmt(q.quantityB) + '</div></div></div>';
    }
    var picked = function (l) { return E.isMulti(q) ? (r || []).indexOf(l) >= 0 : r === l; };
    var isRight = function (l) { return E.isMulti(q) ? q.answer.indexOf(l) >= 0 : q.answer === l; };
    if (f === 'qc' || f === 'mc-single' || f === 'mc-multi' || f === 'tc-1' || f === 'se' || f === 'rc-single' || f === 'rc-multi') {
      var list = f === 'qc' ? E.QC_CHOICES : q.choices;
      var multi = E.isMulti(q);
      h += '<div class="choices" role="' + (multi ? 'group' : 'radiogroup') + '" aria-label="Answer choices">' + list.map(function (c, i) {
        var l = L[i], cls = 'choice';
        if (rev) { if (isRight(l)) cls += ' correct'; else if (picked(l)) cls += ' wrong'; }
        return '<button type="button" class="' + cls + '" role="' + (multi ? 'checkbox' : 'radio') + '" aria-checked="' + picked(l) + '" data-letter="' + l + '"' + (opts.readonly ? ' disabled' : '') + '>' +
          '<span class="mark ' + (multi ? 'box' : 'oval') + '">' + (multi ? (picked(l) ? '✓' : '') : l) + '</span><span class="ctext">' + U.fmt(c) + '</span></button>';
      }).join('') + '</div>';
    } else if (f === 'tc-2' || f === 'tc-3') {
      h += '<div class="blanks">' + q.choices.map(function (col, bi) {
        return '<div class="blank-col" role="radiogroup" aria-label="Blank (' + ROMAN[bi] + ')"><h4>Blank (' + ROMAN[bi] + ')</h4>' + col.map(function (c, ci) {
          var l = L[bi * 3 + ci], on = r && r[bi] === l, cls = 'blank-opt';
          if (rev) { if (q.answer[bi] === l) cls += ' correct'; else if (on) cls += ' wrong'; }
          return '<button type="button" class="' + cls + '" role="radio" aria-checked="' + !!on + '" data-blank="' + bi + '" data-letter="' + l + '"' + (opts.readonly ? ' disabled' : '') + '>' + U.fmt(c) + '</button>';
        }).join('') + '</div>';
      }).join('') + '</div>';
    } else if (f === 'numeric') {
      h += '<div class="numeric-entry">' + (q.unitBefore ? '<span>' + U.esc(q.unitBefore) + '</span>' : '') +
        '<input type="text" inputmode="decimal" class="num-input" aria-label="Your answer" autocomplete="off" value="' + U.esc(r || '') + '"' + (opts.readonly ? ' disabled' : '') + '>' +
        (q.unitAfter ? '<span>' + U.esc(q.unitAfter) + '</span>' : '') + (rev ? ' <span class="pill ' + (E.score(q, r) ? 'good' : 'bad') + '">Correct answer: ' + U.esc(String(q.answer)) + '</span>' : '') + '</div>';
    } else if (f === 'numeric-fraction') {
      r = r || {};
      h += '<div class="numeric-entry"><div class="frac-entry"><input type="text" inputmode="numeric" class="num-n" aria-label="Numerator" autocomplete="off" value="' + U.esc(r.num || '') + '"' + (opts.readonly ? ' disabled' : '') + '><div class="fline"></div>' +
        '<input type="text" inputmode="numeric" class="num-d" aria-label="Denominator" autocomplete="off" value="' + U.esc(r.den || '') + '"' + (opts.readonly ? ' disabled' : '') + '></div>' +
        (rev ? ' <span class="pill ' + (E.score(q, r) ? 'good' : 'bad') + '">Correct answer: ' + q.answer.num + '/' + q.answer.den + ' (or any equivalent fraction)</span>' : '') + '</div>';
    } else if (f === 'rc-select-sentence') {
      h += '<p class="small muted">' + (r != null ? 'Selected: sentence ' + (r + 1) : 'No sentence selected yet.') + '</p>';
    }
    return h;
  };

  // Wire up input handlers inside a rendered question. onChange(newResponse)
  E.bind = function (root, q, getR, onChange) {
    var f = q.format;
    U.$$('.choice', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-letter'), r = getR();
        if (E.isMulti(q)) {
          r = (r || []).slice(); var i = r.indexOf(l);
          if (i >= 0) r.splice(i, 1); else r.push(l);
          onChange(r.sort());
        } else onChange(l);
      });
    });
    U.$$('.blank-opt', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var bi = +b.getAttribute('data-blank'), l = b.getAttribute('data-letter');
        var r = (getR() || q.choices.map(function () { return null; })).slice(); r[bi] = r[bi] === l ? null : l; onChange(r);
      });
    });
    var ni = U.$('.num-input', root);
    if (ni) ni.addEventListener('input', function () { onChange(ni.value, true); });
    var nn = U.$('.num-n', root), nd = U.$('.num-d', root);
    if (nn) { var upd = function () { onChange({ num: nn.value, den: nd.value }, true); }; nn.addEventListener('input', upd); nd.addEventListener('input', upd); }
    U.$$('[data-si]', root.closest('.testbody') || root).forEach(function (s) {
      var act = function () { var i = +s.getAttribute('data-si'); onChange(getR() === i ? null : i); };
      s.addEventListener('click', act);
      s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    });
  };

  /* ---------- Explanation block ---------- */
  E.explanationHTML = function (q, r) {
    var ex = q.explanation, ce = q.choiceExplanations || {};
    var correct = E.score(q, r);
    var h = '<div class="explain">';
    h += '<div class="callout ' + (correct ? 'good' : 'bad') + '"><b>' + (correct ? '✓ Correct.' : (E.status(q, r) === 'none' ? '○ Not answered.' : '✗ Incorrect.')) + '</b> Correct answer: ' + U.fmt(E.answerText(q)) +
      (correct ? '' : '<br><span class="small">Your answer: ' + U.fmt(E.responseText(q, r)) + '</span>') + '</div>';
    h += '<h4>Step by step</h4><div class="steps">' + U.fmtBlock(ex.steps) + '</div>';
    h += '<h4>Fastest test-day method</h4><div>' + U.fmtBlock(ex.fastMethod) + '</div>';
    if (q.plugTable) h += '<h4>Plug-in table</h4>' + plugTableHTML(q.plugTable);
    h += '<h4>Why each choice is right or wrong</h4>';
    var f = q.format;
    if (f === 'numeric' || f === 'numeric-fraction') {
      h += '<ul class="choice-exp">' + (ce.correct ? '<li class="is-right">' + U.fmt(ce.correct) + '</li>' : '') + '<li>' + U.fmt(ce.commonWrong) + '</li></ul>';
    } else if (f === 'rc-select-sentence') {
      var sents = G.Schema.sentenceList(E.passage(q));
      h += '<ul class="choice-exp">' + Object.keys(ce).map(function (k) {
        var i = parseInt(k.slice(1), 10) - 1;
        return '<li class="' + (i === q.answer ? 'is-right' : (r === i ? 'is-picked' : '')) + '"><b>Sentence ' + (i + 1) + '</b> ("' + U.fmt(String(sents[i] || '').slice(0, 70)) + '…"): ' + U.fmt(ce[k]) + '</li>';
      }).join('') + '</ul>';
    } else {
      var letters = G.Schema.choiceLetters(q);
      var isRight = function (l) { return f === 'tc-2' || f === 'tc-3' || E.isMulti(q) ? q.answer.indexOf(l) >= 0 : q.answer === l; };
      var picked = function (l) { if (r == null) return false; return (f === 'tc-2' || f === 'tc-3' || E.isMulti(q)) ? r.indexOf(l) >= 0 : r === l; };
      h += '<ul class="choice-exp">' + letters.map(function (l) {
        return '<li class="' + (isRight(l) ? 'is-right' : picked(l) ? 'is-picked' : '') + '"><b>' + l + '. ' + U.fmt(choiceText(q, l)) + '</b> ' + (isRight(l) ? '<span class="pill good">correct</span>' : picked(l) ? '<span class="pill bad">your pick</span>' : '') + '<br>' + U.fmt(ce[l]) + '</li>';
      }).join('') + '</ul>';
    }
    h += '<div class="takeaway" style="margin-top:12px">Takeaway: ' + U.fmt(ex.takeaway) + '</div>';
    h += '<p class="small muted" style="margin-top:8px">Likely mistake tags: ' + q.likelyMistakeTags.map(U.esc).join(', ') + ' · Target time ' + U.fmtTime(E.benchmark(q)) + '</p>';
    var lesson = (G.Data.lessons || []).find(function (l) { return l.subtopic === q.subtopic; });
    if (lesson) h += '<p class="small"><a href="#/learn/' + lesson.id + '">Review the lesson: ' + U.esc(lesson.title) + '</a></p>';
    return h + '</div>';
  };
  function plugTableHTML(t) {
    // t: {headers:[...], rows:[[...]], breaks:'text'}
    return '<table class="chart-table"><thead><tr>' + t.headers.map(function (x) { return '<th>' + U.fmt(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      t.rows.map(function (row) { return '<tr>' + row.map(function (x) { return '<td>' + U.fmt(String(x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
      (t.breaks ? '<p class="callout warn small">' + U.fmt(t.breaks) + '</p>' : '');
  }

  /* =========================================================
     SESSION RUNNER — Test Mode chrome, timing, review screen
     ========================================================= */
  // opts: {container, title, questions, mode:'test'|'learn', timeLimit(sec)|null, kind, onFinish(result), showResults(default true), guard}
  G.Session = function (opts) {
    var self = this;
    var qs = opts.questions, n = qs.length;
    var mode = opts.mode || 'learn';
    var sid = U.uid('ses');
    var st = qs.map(function () { return { r: null, time: 0, marked: false, guessed: false, calc: 0, prompted: false, movedOn: null, promptAt: 0, checked: false, visited: false }; });
    var idx = 0, elapsed = 0, showTime = true, onReview = false, finished = false, timer = null, warned5 = false, warned1 = false;
    var root = opts.container;
    var isQuantSet = qs.some(function (q) { return q.section === 'quant'; });
    var settings = S.data.settings;

    root.innerHTML = '<div class="testwrap" role="region" aria-label="' + U.esc(opts.title) + '">' +
      '<div class="testbar">' +
      '<span class="t-title">' + U.esc(opts.title) + '</span><span class="t-count" aria-live="polite"></span><span class="t-spacer"></span>' +
      '<span class="t-time" aria-live="off"></span>' + (opts.timeLimit ? '<button class="tbtn" data-b="toggletime">Hide Time</button>' : '') +
      '<button class="tbtn" data-b="exit">' + (mode === 'test' ? 'Exit Section' : 'End Set') + '</button>' +
      '<button class="tbtn" data-b="mark" aria-pressed="false" title="Mark (M)">Mark</button>' +
      '<button class="tbtn" data-b="review" title="Review (R)">Review</button>' +
      '<button class="tbtn" data-b="help">Help</button>' +
      (isQuantSet ? '<button class="tbtn" data-b="calc">Calculator</button>' : '') +
      '<button class="tbtn" data-b="back" title="Back (B)">Back</button>' +
      '<button class="tbtn next" data-b="next" title="Next (N)">Next</button>' +
      '</div><div class="testbody"></div><div class="testfoot"></div></div>';
    var body = U.$('.testbody', root), foot = U.$('.testfoot', root), bar = U.$('.testbar', root);

    function q() { return qs[idx]; }
    function cur() { return st[idx]; }

    function renderCount() {
      U.$('.t-count', root).textContent = onReview ? 'Review' : 'Question ' + (idx + 1) + ' of ' + n;
      var mk = U.$('[data-b="mark"]', root); mk.setAttribute('aria-pressed', String(!onReview && cur().marked)); mk.textContent = !onReview && cur().marked ? 'Unmark' : 'Mark'; mk.disabled = onReview;
      U.$('[data-b="back"]', root).disabled = onReview || idx === 0;
      U.$('[data-b="next"]', root).textContent = onReview ? 'Return' : (idx === n - 1 ? (mode === 'test' ? 'Next ▸ Review' : 'Finish') : 'Next');
      var cb = U.$('[data-b="calc"]', root); if (cb) cb.disabled = onReview || q().section !== 'quant';
    }
    function renderTime() {
      var t = U.$('.t-time', root);
      if (opts.timeLimit) {
        var left = opts.timeLimit - elapsed;
        t.textContent = showTime ? U.fmtTime(left) : '';
        t.classList.toggle('low', left <= 300);
      } else t.textContent = mode === 'learn' ? '⏱ ' + U.fmtTime(cur() ? cur().time : 0) : '';
    }

    function renderQuestion() {
      onReview = false;
      var qq = q(), s = cur(); s.visited = true;
      var showFb = mode === 'learn' && s.checked;
      var p = E.passage(qq);
      var meta = '<div class="q-meta"><span class="pill">' + U.esc(E.FORMAT_LABELS[qq.format]) + '</span>' +
        (mode === 'learn' ? '<span class="pill info">' + U.esc(G.labelFor(qq.subtopic)) + '</span><span class="pill">Difficulty ' + qq.difficulty + '</span>' + (qq.trap ? '<span class="pill warn">trap</span>' : '') : '') + '</div>';
      var qhtml = '<div class="qpane">' + meta + '<div class="twomin-slot"></div>' + E.render(qq, { response: s.r, reveal: showFb, readonly: showFb }) +
        '<div class="row" style="margin-top:12px"><label class="guess-toggle"><input type="checkbox" class="guess"' + (s.guessed ? ' checked' : '') + (showFb ? ' disabled' : '') + '> I guessed</label>' +
        (mode === 'learn' && !s.checked ? '<button class="btn primary sm" data-b="check">Check answer</button>' : '') + '</div>' +
        (showFb ? '<div class="feedback">' + E.explanationHTML(qq, s.r) + '<div class="tagslot"></div>' + (G.Tools ? '<p>' + G.Tools.saveButton(qq.id) + ' <a class="small" href="#/feedback?q=' + qq.id + '">Report a problem with this question</a></p>' : '') + '</div>' : '') + '</div>';
      body.innerHTML = p ? '<div class="rc-layout">' + E.passageHTML(p, qq, { response: s.r, reveal: showFb, readonly: showFb }) + qhtml + '</div>' : qhtml;
      E.bind(body, qq, function () { return cur().r; }, function (r, typing) {
        cur().r = r;
        if (!typing) renderQuestion();
      });
      var g = U.$('.guess', body); if (g) g.addEventListener('change', function () { cur().guessed = g.checked; });
      var chk = U.$('[data-b="check"]', body); if (chk) chk.addEventListener('click', check);
      if (showFb && s.errorId && G.ErrorLog) G.ErrorLog.renderTagger(U.$('.tagslot', body), s.errorId);
      if (showFb && G.Tools) G.Tools.bindSave(body);
      if (G.Calculator.isOpen()) G.Calculator.configure(calcCfg());
      maybePrompt(true);
      renderCount(); renderTime();
    }

    function check() {
      var s = cur(), qq = q();
      if (E.status(qq, s.r) === 'none') { U.toast('Choose or enter an answer first (or tick "I guessed" and pick your best guess).', 'warn'); return; }
      s.checked = true;
      var ok = E.score(qq, s.r);
      var a = S.recordAttempt(qq, { correct: ok, response: s.r, timeSec: s.time, guessed: s.guessed, calcOpens: s.calc, prompted: s.prompted, movedOn: s.movedOn, mode: 'learn', sessionId: sid, target: E.benchmark(qq) });
      s.errorId = a.errorId; s.attemptId = a.id;
      renderQuestion();
      var fb = U.$('.feedback', body); if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function leaveQuestion() {
      var s = cur();
      if (s && s.prompted && s.movedOn == null) s.movedOn = (s.time - s.promptAt) < 30;
    }
    function go(i) {
      if (i < 0 || i >= n) return;
      leaveQuestion(); idx = i; renderQuestion(); body.scrollTop = 0;
    }
    function next() {
      if (onReview) { renderQuestion(); return; }
      if (idx < n - 1) go(idx + 1);
      else if (mode === 'test') { leaveQuestion(); showReview(); }
      else finishLearn();
    }
    function back() { if (!onReview && idx > 0) go(idx - 1); }
    function toggleMark() { if (onReview) return; cur().marked = !cur().marked; renderCount(); }

    /* ---- 2-minute rule ---- */
    function maybePrompt(rerender) {
      var s = cur(); if (!s || onReview || !settings.twoMinOn || (mode === 'learn' && s.checked)) return;
      var slot = U.$('.twomin-slot', body); if (!slot) return;
      if (s.time >= settings.twoMinSec && (s.prompted ? (s.movedOn == null && rerender) : true)) {
        if (!s.prompted) { s.prompted = true; s.promptAt = s.time; }
        if (s.movedOn === false) return;
        slot.innerHTML = '<div class="twomin" role="status"><span>⏳ ' + U.fmtTime(s.time) + ' on this question. Flag it and move on?</span>' +
          '<button class="btn sm" data-tm="move">Mark &amp; move on</button><button class="btn sm ghost" data-tm="stay">Keep working</button></div>';
        U.$('[data-tm="move"]', slot).onclick = function () { s.marked = true; s.movedOn = true; if (idx < n - 1) go(idx + 1); else if (mode === 'test') showReview(); else finishLearn(); };
        U.$('[data-tm="stay"]', slot).onclick = function () { s.movedOn = false; slot.innerHTML = ''; };
      }
    }

    /* ---- Review screen ---- */
    function showReview() {
      onReview = true;
      var rows = qs.map(function (qq, i) {
        var s = st[i], status = E.status(qq, s.r);
        var label = status === 'answered' ? 'Answered' : status === 'incomplete' ? 'Incomplete' : 'Not answered';
        return '<tr class="clickable' + (i === idx ? ' current' : '') + '" data-go="' + i + '" tabindex="0"><td>' + (i + 1) + '</td><td>' + U.esc(E.FORMAT_LABELS[qq.format]) + '</td><td>' +
          '<span class="pill ' + (status === 'answered' ? 'good' : status === 'incomplete' ? 'warn' : 'bad') + '">' + label + '</span></td><td>' + (s.marked ? '<span class="pill warn">⚑ Marked</span>' : '') + '</td></tr>';
      }).join('');
      var unanswered = qs.filter(function (qq, i) { return E.status(qq, st[i].r) !== 'answered'; }).length;
      var marked = st.filter(function (s) { return s.marked; }).length;
      body.innerHTML = '<h2>Review</h2><p>Click a question to go to it. <b>' + unanswered + '</b> not answered or incomplete · <b>' + marked + '</b> marked.</p>' +
        '<table class="review-table"><thead><tr><th>#</th><th>Type</th><th>Status</th><th>Marked</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<div class="row" style="margin-top:14px"><button class="btn" data-r="ret">Return to question ' + (idx + 1) + '</button>' +
        (mode === 'test' ? '<button class="btn primary" data-r="submit">Submit section</button>' : '') + '</div>';
      U.$$('[data-go]', body).forEach(function (tr) {
        var f = function () { idx = +tr.getAttribute('data-go'); renderQuestion(); };
        tr.addEventListener('click', f); tr.addEventListener('keydown', function (e) { if (e.key === 'Enter') f(); });
      });
      U.$('[data-r="ret"]', body).onclick = function () { renderQuestion(); };
      var sb = U.$('[data-r="submit"]', body);
      if (sb) sb.onclick = function () {
        U.confirm('Submit this section?', unanswered ? 'You have ' + unanswered + ' unanswered or incomplete question(s). Once submitted you cannot return.' : 'Once submitted you cannot return to this section.', function () { finishTest('submitted'); }, 'Submit');
      };
      renderCount(); renderTime();
    }

    /* ---- Calculator ---- */
    function calcCfg() {
      var qq = q();
      return {
        transfer: qq.format === 'numeric',
        nudge: settings.calcNudge && !!qq.mentalMath,
        onTransfer: function (v) { if (q().format !== 'numeric') return; cur().r = v; var inp = U.$('.num-input', body); if (inp) inp.value = v; U.toast('Transferred ' + v + ' to the answer box.'); }
      };
    }
    function openCalc() {
      if (onReview || q().section !== 'quant') return;
      cur().calc++;
      var cfg = calcCfg(); G.Calculator.open(cfg);
    }

    /* ---- Timer ---- */
    function tick() {
      if (finished || document.hidden || document.querySelector('.modal-back')) return;
      elapsed++;
      if (!onReview && !(mode === 'learn' && cur().checked)) { cur().time++; maybePrompt(false); }
      if (opts.timeLimit) {
        var left = opts.timeLimit - elapsed;
        if (left <= 300 && !warned5 && opts.timeLimit > 300) { warned5 = true; U.toast('5 minutes remaining in this section.', 'warn', 5000); }
        if (left <= 60 && !warned1) { warned1 = true; U.toast('1 minute remaining.', 'warn', 5000); }
        if (left <= 0) { leaveQuestion(); finishTest('time'); return; }
      }
      renderTime();
    }
    timer = setInterval(tick, 1000);

    /* ---- Keys ---- */
    function onKey(e) {
      if (finished || e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if (document.querySelector('.modal-back')) return;
      if (G.Calculator.isOpen() && document.activeElement && document.activeElement.closest && document.activeElement.closest('.calc')) return;
      var k = e.key.toLowerCase();
      if (k === 'n') { e.preventDefault(); next(); }
      else if (k === 'b') { e.preventDefault(); back(); }
      else if (k === 'm') { e.preventDefault(); toggleMark(); }
      else if (k === 'r') { e.preventDefault(); onReview ? renderQuestion() : showReview(); }
    }
    document.addEventListener('keydown', onKey);

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-b]'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-b');
      if (a === 'next') next();
      else if (a === 'back') back();
      else if (a === 'mark') toggleMark();
      else if (a === 'review') { if (onReview) renderQuestion(); else { leaveQuestion(); showReview(); } }
      else if (a === 'calc') openCalc();
      else if (a === 'toggletime') { showTime = !showTime; b.textContent = showTime ? 'Hide Time' : 'Show Time'; renderTime(); }
      else if (a === 'help') helpModal();
      else if (a === 'exit') {
        if (mode === 'test') U.confirm('Exit this section?', 'Your answers so far will be submitted and scored. Unanswered questions count as wrong.', function () { leaveQuestion(); finishTest('exit'); }, 'Exit and submit');
        else U.confirm('End this set?', 'Questions you checked are saved. Unchecked questions are not recorded.', function () { finishLearn(); }, 'End set');
      }
    });
    function helpModal() {
      U.modal({ title: 'Help', body: '<p><b>' + U.esc(E.FORMAT_LABELS[q().format]) + ':</b> ' + U.esc(E.DIRECTIONS[q().format]) + '</p>' +
        '<ul><li><kbd>N</kbd> Next, <kbd>B</kbd> Back, <kbd>M</kbd> Mark, <kbd>R</kbd> Review.</li><li>Mark questions to revisit; the Review screen lists every question with its status.</li>' +
        (opts.timeLimit ? '<li>The section ends automatically at 0:00. Warnings appear at 5:00 and 1:00.</li>' : '') +
        (mode === 'test' ? '<li>No feedback is shown until you submit the section.</li>' : '<li>Learning mode: press "Check answer" for instant feedback and the full explanation.</li>') +
        '<li>Tick <b>I guessed</b> whenever you are not sure. Guesses go to your error log even when correct.</li></ul>' });
    }

    function cleanup() {
      finished = true; clearInterval(timer); document.removeEventListener('keydown', onKey); G.Calculator.close();
      if (G.activeSession === self) G.activeSession = null;
      S.logTime(elapsed);
    }

    function buildResult(reason) {
      return {
        id: sid, title: opts.title, kind: opts.kind || 'practice', mode: mode, reason: reason, date: new Date().toISOString(),
        timeLimit: opts.timeLimit || null, elapsed: elapsed,
        items: qs.map(function (qq, i) {
          var s = st[i];
          return { qid: qq.id, q: qq, response: s.r, correct: E.score(qq, s.r), time: s.time, target: E.benchmark(qq), marked: s.marked, guessed: s.guessed, calc: s.calc, prompted: s.prompted, movedOn: s.movedOn, status: E.status(qq, s.r), checked: s.checked, errorId: s.errorId, attemptId: s.attemptId };
        })
      };
    }
    function finishTest(reason) {
      if (finished) return;
      cleanup();
      if (reason === 'time') U.toast('Time is up. Section submitted.', 'warn', 5000);
      var res = buildResult(reason);
      res.items.forEach(function (it) {
        var a = S.recordAttempt(it.q, { correct: it.correct, response: it.response, timeSec: it.time, guessed: it.guessed, calcOpens: it.calc, prompted: it.prompted, movedOn: it.movedOn, mode: 'test', sessionId: sid, target: it.target });
        it.errorId = a.errorId; it.attemptId = a.id;
        if (a.errorId && reason === 'time' && it.status === 'none') { var er = S.errorById(a.errorId); if (er) er.suggested = (er.suggested || []).concat(['Time pressure']); }
      });
      saveSession(res);
      if (opts.onFinish) opts.onFinish(res);
      if (opts.showResults !== false) G.Results.render(root, res);
    }
    function finishLearn() {
      if (finished) return;
      cleanup();
      var res = buildResult('done');
      res.items = res.items.filter(function (it) { return it.checked; });
      if (res.items.length) saveSession(res);
      if (opts.onFinish) opts.onFinish(res);
      if (opts.showResults !== false) G.Results.render(root, res);
    }
    function saveSession(res) {
      var c = res.items.filter(function (i) { return i.correct; }).length;
      S.data.sessions.push({ id: res.id, date: res.date, title: res.title, kind: res.kind, mode: res.mode, n: res.items.length, correct: c, elapsed: res.elapsed,
        avgTime: res.items.length ? Math.round(res.items.reduce(function (s, i) { return s + i.time; }, 0) / res.items.length) : 0 });
      if (res.kind === 'section') S.addXP(20, 'Finished a timed section');
      S.checkBadges(); S.save();
    }

    this.abort = function () { cleanup(); };
    this.guard = opts.guard !== false;
    this.finish = function () { if (mode === 'test') finishTest('exit'); else finishLearn(); };
    this.state = st; this.questions = qs;
    // QA hooks
    this.goTo = go; this.showReview = showReview; this.setElapsed = function (s) { elapsed = s; };
    G.activeSession = this;
    renderQuestion();
  };

  /* =========================================================
     RESULTS — score, pacing chart, time sinks, accuracy vs time
     ========================================================= */
  G.Results = {};
  G.Results.analyze = function (items) {
    var quad = { fastRight: [], fastWrong: [], slowRight: [], slowWrong: [] };
    items.forEach(function (it, i) {
      var fast = it.time <= it.target;
      quad[(fast ? 'fast' : 'slow') + (it.correct ? 'Right' : 'Wrong')].push(i + 1);
    });
    var sinks = items.map(function (it, i) { return { n: i + 1, it: it }; }).filter(function (x) { return x.it.time > 2 * x.it.target; });
    var totalT = items.reduce(function (s, i) { return s + i.time; }, 0), totalB = items.reduce(function (s, i) { return s + i.target; }, 0);
    return { quad: quad, sinks: sinks, totalT: totalT, totalB: totalB };
  };
  G.Results.render = function (root, res, opts) {
    opts = opts || {};
    var items = res.items, n = items.length, c = items.filter(function (i) { return i.correct; }).length;
    if (!n) { root.innerHTML = '<div class="card"><h2>Set ended</h2><p>No questions were checked, so nothing was recorded.</p><a class="btn" href="#/practice">Back to Practice</a></div>'; return; }
    var an = G.Results.analyze(items);
    var bars = items.map(function (it, i) {
      var col = it.time > 2 * it.target ? 'var(--bad)' : it.time > it.target ? 'var(--warn)' : 'var(--good)';
      return { label: String(i + 1), value: it.time, ref: it.target, color: col };
    });
    var untagged = items.filter(function (it) { var e = it.errorId && S.errorById(it.errorId); return e && !e.tags.length; }).length;
    var prompted = items.filter(function (i) { return i.prompted; }), moved = prompted.filter(function (i) { return i.movedOn; }).length;
    var calcTotal = items.reduce(function (s, i) { return s + i.calc; }, 0);
    var h = '<div class="card"><div class="row between"><div><h2 style="margin:0">' + U.esc(res.title) + ' — results</h2><p class="muted small" style="margin:0">' + (res.reason === 'time' ? 'Auto-submitted at 0:00 · ' : '') + 'Total time ' + U.fmtTime(an.totalT) + ' vs benchmark ' + U.fmtTime(an.totalB) + '</p></div>' +
      '<div class="row">' + (opts.actionsHTML || '<a class="btn" href="#/practice">New set</a><a class="btn" href="#/errors">Error log</a>') + '</div></div>' +
      '<div class="grid grid-4" style="margin-top:12px">' + G.statCard('Score', c + ' / ' + n, U.pct(c, n) + '% correct') +
      G.statCard('Avg time / question', U.fmtTime(an.totalT / n), 'benchmark ' + U.fmtTime(an.totalB / n)) +
      G.statCard('Time sinks', an.sinks.length, '> 2× benchmark') +
      G.statCard('Guessed / marked', items.filter(function (i) { return i.guessed; }).length + ' / ' + items.filter(function (i) { return i.marked; }).length, calcTotal ? 'calculator opened ' + calcTotal + '×' : '') + '</div>' +
      (untagged ? '<div class="callout warn">You have <b>' + untagged + '</b> untagged miss(es)/guess(es) below. Tag each one (+3 XP): the error log can only find patterns in tagged misses.</div>' : '') +
      '</div>';
    h += '<div class="grid grid-2"><section class="card"><h3>Pacing: time per question vs benchmark</h3>' + U.barChart({ values: bars, unit: 's', label: 'Seconds per question; dashed line = benchmark' }) +
      '<p class="small muted">Green ≤ benchmark · amber over · red over 2× (time sink). Dashed line = benchmark.</p>' +
      (prompted.length ? '<p class="small">2-minute rule: prompted on ' + prompted.length + ' question(s); you moved on ' + moved + ' time(s).</p>' : '') +
      (an.sinks.length ? '<p class="small"><b>Time sinks:</b> ' + an.sinks.map(function (s) { return 'Q' + s.n + ' (' + U.fmtTime(s.it.time) + ', ' + (s.it.correct ? 'right' : 'wrong') + ')'; }).join(', ') + '</p>' : '') + '</section>' +
      '<section class="card"><h3>Accuracy vs time</h3><div class="quad">' +
      quadBox('Fast & right', an.quad.fastRight, 'Ideal. Keep it up.') + quadBox('Fast & wrong', an.quad.fastWrong, 'Carelessness: slow down on the final check.') +
      quadBox('Slow & right', an.quad.slowRight, 'Knows it, needs speed: drill this type timed.') + quadBox('Slow & wrong', an.quad.slowWrong, 'Concept gap: reopen the lesson.') +
      '</div></section></div>';
    h += '<section class="card"><h3>Question review</h3><div class="rlist">' + items.map(function (it, i) {
      return '<details class="worked" data-i="' + i + '"><summary><b>Q' + (i + 1) + '</b> ' + (it.correct ? '<span class="pill good">✓</span>' : '<span class="pill bad">✗</span>') + ' ' +
        (it.guessed ? '<span class="pill warn">guessed</span> ' : '') + (it.marked ? '<span class="pill">⚑</span> ' : '') +
        '<span class="small">' + U.esc(G.labelFor(it.q.subtopic)) + ' · ' + U.fmtTime(it.time) + ' / ' + U.fmtTime(it.target) + '</span>' +
        (it.errorId && S.errorById(it.errorId) && !S.errorById(it.errorId).tags.length ? ' <span class="pill bad">tag me</span>' : '') + '</summary><div class="rbody"></div></details>';
    }).join('') + '</div></section>';
    root.innerHTML = h;
    U.$$('details[data-i]', root).forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open || d.dataset.done) return; d.dataset.done = 1;
        var it = items[+d.getAttribute('data-i')], qq = it.q, p = E.passage(qq);
        var b = U.$('.rbody', d);
        b.innerHTML = (p ? '<details><summary class="small">Show passage</summary>' + E.passageHTML(p, qq, { response: it.response, reveal: true, readonly: true }) + '</details>' : '') +
          E.render(qq, { response: it.response, reveal: true, readonly: true }) + E.explanationHTML(qq, it.response) + '<div class="tagslot"></div>' +
          '<p><a class="btn sm" href="#/practice?ids=' + qq.id + '&mode=learn">Redo this question</a></p>';
        if (it.errorId && G.ErrorLog) G.ErrorLog.renderTagger(U.$('.tagslot', b), it.errorId);
      });
    });
    // open the first untagged miss automatically
    var firstMiss = U.$$('details[data-i]', root).find(function (d) { var it = items[+d.getAttribute('data-i')]; return it.errorId; });
    if (firstMiss) firstMiss.open = true;
    G.refreshChrome && G.refreshChrome();
  };
  function quadBox(title, list, hint) {
    return '<div><div class="small muted">' + title + '</div><div class="n">' + list.length + '</div><div class="tiny">' + (list.length ? 'Q' + list.join(', Q') : '–') + '</div><div class="tiny muted">' + hint + '</div></div>';
  }

  /* =========================================================
     PRACTICE PAGE — filters, quick drills, launching sets
     ========================================================= */
  var P = G.Practice = {};
  P.filter = function (f) {
    var pool = G.Data.questions.slice();
    if (f.ids) { var ids = f.ids.split(','); return ids.map(function (id) { return G.Data.byId[id]; }).filter(Boolean); }
    if (f.section) pool = pool.filter(function (q) { return q.section === f.section; });
    if (f.domain) { var dm = f.domain.split(','); pool = pool.filter(function (q) { return dm.indexOf(q.domain) >= 0; }); }
    if (f.subtopic) { var subs = f.subtopic.split(','); pool = pool.filter(function (q) { return subs.indexOf(q.subtopic) >= 0; }); }
    if (f.format) { var fm = f.format.split(','); pool = pool.filter(function (q) { return fm.indexOf(q.format) >= 0; }); }
    if (f.diff) { var d = f.diff.split('-').map(Number); pool = pool.filter(function (q) { return q.difficulty >= d[0] && q.difficulty <= (d[1] || d[0]); }); }
    if (f.trap === '1') pool = pool.filter(function (q) { return q.trap; });
    if (f.chart === '1') pool = pool.filter(function (q) { return !!q.chartId; });
    if (f.unseen === '1') { var seen = {}; S.data.attempts.forEach(function (a) { seen[a.qid] = 1; }); pool = pool.filter(function (q) { return !seen[q.id]; }); }
    if (f.tags) { var tg = f.tags.split('|'); pool = pool.filter(function (q) { return P.matchesTag(q, tg); }); }
    return pool;
  };
  // Does a question train any of these mistake tags? (its own tags, or the pool in taxonomy.tagPools)
  P.matchesTag = function (q, tags) {
    return tags.some(function (t) {
      if (q.likelyMistakeTags.indexOf(t) >= 0) return true;
      var p = (G.taxonomy.tagPools || {})[t]; if (!p) return false;
      return (!p.section || q.section === p.section) && (!p.domains || p.domains.indexOf(q.domain) >= 0) &&
        (!p.subtopics || p.subtopics.indexOf(q.subtopic) >= 0) && (!p.minDifficulty || q.difficulty >= p.minDifficulty) && (!p.mentalMath || !!q.mentalMath);
    });
  };
  // pick count questions, keeping RC passage groups together and in order
  P.pick = function (pool, count, opts) {
    opts = opts || {};
    var groups = U.groupBy(pool, function (q) { return q.passageId || q.id; });
    var keys = opts.ordered ? Object.keys(groups) : U.shuffle(Object.keys(groups));
    var out = [];
    keys.forEach(function (k) {
      if (out.length >= count) return;
      var g = groups[k];
      if (out.length + g.length > count) g = g.slice(0, count - out.length);
      out = out.concat(g);
    });
    return out;
  };
  P.weaknessPool = function () {
    var weak = S.weakSubtopics().map(function (w) { return w.subtopic; });
    var tags = S.topTags(25).list.slice(0, 3).map(function (t) { return t[0]; });
    var pool = G.Data.questions.filter(function (q) { return weak.indexOf(q.subtopic) >= 0 || P.matchesTag(q, tags); });
    return { pool: pool, weak: weak, tags: tags };
  };
  P.start = function (main, questions, o) {
    if (!questions.length) { U.toast('No questions match those filters.', 'warn'); return; }
    main.innerHTML = '';
    var holder = document.createElement('div'); main.appendChild(holder);
    new G.Session({ container: holder, title: o.title || 'Practice set', questions: questions, mode: o.mode || 'learn', timeLimit: o.timeLimit || null, kind: o.kind || 'practice' });
    var rule = G.Review && G.Review.rule(); if (rule) U.toast('Your rule this week: ' + rule.rule, '', 6000);
  };

  G.Views.practice = function (main, parts, query) {
    if (query.go === '1' || query.ids) {
      var pool = P.filter(query);
      var count = parseInt(query.count, 10) || (query.ids ? pool.length : 10);
      var qs = query.ids ? pool : P.pick(pool, count);
      var mode = query.mode === 'test' ? 'test' : 'learn';
      var tl = mode === 'test' ? (parseInt(query.minutes, 10) || Math.ceil(qs.length * 1.6)) * 60 : null;
      P.start(main, qs, { mode: mode, timeLimit: tl, title: query.title || (mode === 'test' ? 'Timed drill' : 'Learning set') });
      return;
    }
    var tax = G.taxonomy.curriculum;
    var countFor = function (f) { return P.filter(f).length; };
    var weak = P.weaknessPool();
    var quick = [
      { t: 'QC trap set', d: 'Classic plug-in traps: 0, negatives, fractions, large numbers.', q: { trap: '1', format: 'qc', count: 15 } },
      { t: 'Data Interpretation', d: 'Questions built on chart and table sets.', q: { chart: '1', count: 10 } },
      { t: 'Level 4–5 drill', d: 'Hard questions only.', q: { diff: '4-5', count: 10 } },
      { t: 'Quant mixed', d: '10 Quant questions from all domains.', q: { section: 'quant', count: 10 } },
      { t: 'Verbal mixed', d: 'TC, SE and RC mixed.', q: { section: 'verbal', count: 10 } },
      { t: 'Argument passages', d: 'Strengthen, weaken, assumption, boldface, paradox.', q: { subtopic: 'rc-argument,rc-argument-advanced', count: 10 } },
      { t: 'Unseen questions', d: 'Only questions you have never attempted.', q: { unseen: '1', count: 10 } }
    ];
    var h = '<div class="page-head"><div><h1>Practice</h1><p>Learning mode gives instant feedback; timed drills behave like Test Mode.</p></div><a class="btn" href="#/simulator">Exact section mode →</a></div>' + G.backupBanner() + G.Review.banner();
    h += '<section class="card"><h2>Fix my weaknesses</h2>' + (weak.weak.length || weak.tags.length ?
      '<p>Weak subtopics (&lt; 80% with 5+ attempts): ' + (weak.weak.map(function (w) { return '<span class="pill bad">' + U.esc(G.labelFor(w)) + '</span>'; }).join(' ') || 'none yet') + '<br>Top mistake tags: ' + (weak.tags.map(function (t) { return '<span class="pill warn">' + U.esc(t) + '</span>'; }).join(' ') || 'none tagged yet') + '</p>' +
      '<a class="btn primary" href="#/practice?go=1&subtopic=' + encodeURIComponent(weak.weak.join(',')) + (weak.weak.length ? '' : '&tags=' + encodeURIComponent(weak.tags.join('|'))) + '&count=10&title=Fix%20my%20weaknesses">Start a 10-question weakness drill</a>'
      : '<p class="muted">After 5+ attempts in a subtopic, anything under 80% shows up here with a targeted drill. Start with the diagnostic on the Plan page.</p>') + '</section>';
    h += '<section class="card"><h2>Quick drills</h2><div class="grid grid-3">' + quick.map(function (x) {
      var n = countFor(x.q);
      return '<div class="card flat" style="margin:0"><h3>' + x.t + '</h3><p class="small muted">' + x.d + ' (' + n + ' available)</p><div class="row">' +
        '<a class="btn sm primary" href="#/practice?' + U.qs(Object.assign({ go: 1, mode: 'learn', title: x.t }, x.q)) + '">Learn</a>' +
        '<a class="btn sm" href="#/practice?' + U.qs(Object.assign({ go: 1, mode: 'test', title: x.t + ' (timed)' }, x.q)) + '">Timed</a></div></div>';
    }).join('') + '</div></section>';
    // custom builder
    var domOpts = '<option value="">All domains</option>';
    ['quant', 'verbal'].forEach(function (s) { Object.keys(tax[s].domains).forEach(function (d) { if (d !== 'strategy') domOpts += '<option value="' + d + '" data-sec="' + s + '">' + U.esc(tax[s].label.split(' ')[0] + ' · ' + tax[s].domains[d].label) + '</option>'; }); });
    h += '<section class="card"><h2>Custom set</h2><form id="customForm" class="grid grid-4">' +
      '<div class="field"><label for="fSec">Section</label><select id="fSec" name="section"><option value="">Both</option><option value="quant">Quant</option><option value="verbal">Verbal</option></select></div>' +
      '<div class="field"><label for="fDom">Domain</label><select id="fDom" name="domain">' + domOpts + '</select></div>' +
      '<div class="field"><label for="fSub">Subtopic</label><select id="fSub" name="subtopic"><option value="">All subtopics</option></select></div>' +
      '<div class="field"><label for="fFmt">Format</label><select id="fFmt" name="format"><option value="">All formats</option>' + Object.keys(E.FORMAT_LABELS).map(function (k) { return '<option value="' + k + '">' + E.FORMAT_LABELS[k] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="fDiff">Difficulty</label><select id="fDiff" name="diff"><option value="">Any</option><option value="1-2">Easy (1–2)</option><option value="3">Medium (3)</option><option value="4-5">Hard (4–5)</option><option value="5">Level 5 only</option></select></div>' +
      '<div class="field"><label for="fCount">Questions</label><input id="fCount" name="count" type="number" min="1" max="60" value="10"></div>' +
      '<div class="field"><label for="fMode">Mode</label><select id="fMode" name="mode"><option value="learn">Untimed learning (instant feedback)</option><option value="test">Timed drill (Test Mode)</option></select></div>' +
      '<div class="field"><label for="fMin">Minutes (timed drill)</label><input id="fMin" name="minutes" type="number" min="1" max="120" placeholder="auto ≈1.6/Q"></div>' +
      '<div class="field"><label class="row"><input type="checkbox" name="trap" value="1"> Trap questions only</label><label class="row"><input type="checkbox" name="unseen" value="1"> Unseen only</label></div>' +
      '<div class="field" style="justify-content:flex-end"><span class="small muted" id="poolCount"></span><button class="btn primary" type="submit">Start set</button></div></form></section>';
    // browse by subtopic
    h += '<section class="card"><h2>By subtopic</h2><div class="grid grid-2">' + ['quant', 'verbal'].map(function (s) {
      return '<div><h3>' + tax[s].label + '</h3>' + Object.keys(tax[s].domains).map(function (d) {
        var subs = Object.keys(tax[s].domains[d].subtopics).filter(function (st) { return countFor({ subtopic: st }); });
        if (!subs.length) return '';
        return '<h4 class="small muted" style="margin:10px 0 4px">' + tax[s].domains[d].label + '</h4>' + subs.map(function (st) {
          return '<div class="row between small" style="padding:3px 0"><span>' + U.esc(tax[s].domains[d].subtopics[st]) + ' <span class="muted">(' + countFor({ subtopic: st }) + ')</span></span><a class="btn sm" href="#/practice?go=1&mode=learn&subtopic=' + st + '&count=10&title=' + encodeURIComponent(tax[s].domains[d].subtopics[st]) + '">Practice</a></div>';
        }).join('');
      }).join('') + '</div>';
    }).join('') + '</div></section>';
    main.innerHTML = h;
    var form = U.$('#customForm', main), fSub = U.$('#fSub', main), fDom = U.$('#fDom', main), fSec = U.$('#fSec', main);
    function refreshSubs() {
      var sec = fSec.value, dom = fDom.value, opts = '<option value="">All subtopics</option>';
      ['quant', 'verbal'].forEach(function (s) {
        if (sec && s !== sec) return;
        Object.keys(tax[s].domains).forEach(function (d) {
          if (dom && d !== dom) return;
          Object.keys(tax[s].domains[d].subtopics).forEach(function (st) { if (countFor({ subtopic: st })) opts += '<option value="' + st + '">' + U.esc(tax[s].domains[d].subtopics[st]) + '</option>'; });
        });
      });
      fSub.innerHTML = opts; refreshCount();
    }
    function formQuery() {
      var fd = new FormData(form), o = {};
      fd.forEach(function (v, k) { if (v !== '') o[k] = v; });
      return o;
    }
    function refreshCount() { U.$('#poolCount', main).textContent = countFor(formQuery()) + ' questions match'; }
    fSec.onchange = refreshSubs; fDom.onchange = refreshSubs; form.addEventListener('change', refreshCount);
    refreshSubs();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = formQuery(); o.go = 1; o.title = o.mode === 'test' ? 'Timed drill' : 'Custom learning set';
      G.navigate('#/practice?' + U.qs(o));
    });
  };
})(window.GRE);
