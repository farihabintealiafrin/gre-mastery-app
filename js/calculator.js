/* calculator.js — basic GRE-style on-screen calculator.
   Order of operations (× ÷ before + −, parentheses), 8-digit display, √, ±,
   MR/MC/M+, C/CE, Transfer Display (numeric entry only), draggable, keyboard input. */
window.GRE = window.GRE || {};
(function (G) {
  'use strict';
  var U = G.U;
  var MAX_DIGITS = 8;
  var C = G.Calculator = {};
  var el = null, st = null, opts = {};

  function reset() { st = { tokens: [], entry: '', value: 0, mem: 0, error: false, evaluated: false, lastExpr: '' }; }
  reset();

  /* ---- pure evaluation (exported for tests) ---- */
  var PREC = { '+': 1, '−': 1, '×': 2, '÷': 2 };
  C.evaluate = function (tokens) {
    var out = [], ops = [];
    tokens.forEach(function (t) {
      if (typeof t === 'number') out.push(t);
      else if (t === '(') ops.push(t);
      else if (t === ')') { while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()); ops.pop(); }
      else { while (ops.length && ops[ops.length - 1] !== '(' && PREC[ops[ops.length - 1]] >= PREC[t]) out.push(ops.pop()); ops.push(t); }
    });
    while (ops.length) { var o = ops.pop(); if (o !== '(') out.push(o); }
    var stack = [];
    for (var i = 0; i < out.length; i++) {
      var t = out[i];
      if (typeof t === 'number') { stack.push(t); continue; }
      var b = stack.pop(), a = stack.pop();
      if (a === undefined || b === undefined) throw new Error('syntax');
      if (t === '+') stack.push(a + b);
      else if (t === '−') stack.push(a - b);
      else if (t === '×') stack.push(a * b);
      else if (t === '÷') { if (b === 0) throw new Error('divzero'); stack.push(a / b); }
    }
    if (stack.length !== 1) throw new Error('syntax');
    return stack[0];
  };
  C.format = function (x) {
    if (!isFinite(x)) return 'Error';
    if (Math.abs(x) >= Math.pow(10, MAX_DIGITS)) return 'Error';
    if (Math.abs(x) < 1e-7 && x !== 0) return '0';
    var intDigits = Math.max(1, Math.floor(Math.abs(x)).toString().length);
    var dec = Math.max(0, MAX_DIGITS - intDigits);
    var s = x.toFixed(dec);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s === '-0') s = '0';
    return s;
  };
  // Run a key sequence headlessly (used by QA): C.run(['2','+','3','×','4','=']) -> '14'
  C.run = function (keys) { var save = st; reset(); keys.forEach(press); var r = displayText(); st = save; return r; };

  function displayText() {
    if (st.error) return 'Error';
    if (st.entry !== '') return st.entry;
    return C.format(st.value);
  }
  function currentValue() { return st.entry !== '' ? parseFloat(st.entry) : st.value; }
  function lastToken() { return st.tokens[st.tokens.length - 1]; }
  function pushEntry() {
    if (st.entry !== '' && st.entry !== '-') { st.tokens.push(parseFloat(st.entry)); st.value = parseFloat(st.entry); st.entry = ''; return true; }
    return false;
  }
  function fail() { st.error = true; st.tokens = []; st.entry = ''; }

  function press(k) {
    if (st.error && k !== 'C' && k !== 'CE') return;
    if (st.error && (k === 'C' || k === 'CE')) { var m = st.mem; reset(); st.mem = m; return; }
    if (/^[0-9]$/.test(k)) {
      if (st.evaluated) { st.tokens = []; st.evaluated = false; st.entry = ''; }
      var digits = st.entry.replace(/[^0-9]/g, '').length;
      if (digits >= MAX_DIGITS) return;
      st.entry = (st.entry === '0' ? '' : st.entry === '-0' ? '-' : st.entry) + k;
      return;
    }
    if (k === '.') {
      if (st.evaluated) { st.tokens = []; st.evaluated = false; st.entry = ''; }
      if (st.entry.indexOf('.') < 0) st.entry = (st.entry === '' || st.entry === '-' ? st.entry + '0' : st.entry) + '.';
      return;
    }
    if (PREC[k]) {
      if (st.evaluated) { st.tokens = [st.value]; st.evaluated = false; }
      else if (!pushEntry()) {
        var lt = lastToken();
        if (PREC[lt]) st.tokens[st.tokens.length - 1] = k; // replace operator
        else if (lt === undefined) st.tokens.push(st.value);
        else if (lt === '(') return;
        if (PREC[lt]) return;
      }
      st.tokens.push(k);
      return;
    }
    if (k === '(') {
      if (st.evaluated) { st.tokens = []; st.evaluated = false; }
      if (pushEntry() || lastToken() === ')') st.tokens.push('×');
      st.tokens.push('(');
      return;
    }
    if (k === ')') {
      var open = st.tokens.filter(function (t) { return t === '('; }).length, close = st.tokens.filter(function (t) { return t === ')'; }).length;
      if (open <= close) return;
      if (!pushEntry() && PREC[lastToken()]) return;
      if (lastToken() === '(') return;
      st.tokens.push(')');
      try { var part = partialValue(); if (part != null) st.value = part; } catch (e) {}
      return;
    }
    if (k === '=') {
      if (st.evaluated) return;
      pushEntry();
      if (PREC[lastToken()]) st.tokens.pop();
      var o = st.tokens.filter(function (t) { return t === '('; }).length - st.tokens.filter(function (t) { return t === ')'; }).length;
      while (o-- > 0) st.tokens.push(')');
      if (!st.tokens.length) return;
      st.lastExpr = st.tokens.map(function (t) { return typeof t === 'number' ? C.format(t) : t; }).join(' ') + ' =';
      try {
        var v = C.evaluate(st.tokens);
        if (C.format(v) === 'Error') return fail();
        st.value = parseFloat(C.format(v)); st.tokens = []; st.evaluated = true; st.entry = '';
      } catch (e) { fail(); }
      return;
    }
    if (k === '√') {
      var x = currentValue();
      if (x < 0) return fail();
      st.value = Math.sqrt(x); st.entry = '';
      if (C.format(st.value) === 'Error') return fail();
      st.value = parseFloat(C.format(st.value));
      if (!st.evaluated) { st.entry = C.format(st.value); }
      return;
    }
    if (k === '±') {
      if (st.entry !== '') st.entry = st.entry.charAt(0) === '-' ? st.entry.slice(1) : '-' + st.entry;
      else { st.value = -st.value; if (!st.evaluated) st.entry = C.format(st.value); }
      return;
    }
    if (k === 'C') { var mm = st.mem; reset(); st.mem = mm; return; }
    if (k === 'CE') { st.entry = ''; if (st.evaluated) st.value = 0; return; }
    if (k === 'MR') { if (st.evaluated) { st.tokens = []; st.evaluated = false; } st.entry = C.format(st.mem); return; }
    if (k === 'MC') { st.mem = 0; return; }
    if (k === 'M+') { st.mem = parseFloat(C.format(st.mem + currentValue())); return; }
    if (k === 'BS') { if (st.entry) st.entry = st.entry.slice(0, -1); if (st.entry === '-') st.entry = ''; return; }
  }
  function partialValue() { return null; }

  /* ---- UI ---- */
  var KEYS = [
    ['MR', 'MC', 'M+', '(', ')'],
    ['7', '8', '9', '÷', 'C'],
    ['4', '5', '6', '×', 'CE'],
    ['1', '2', '3', '−', '√'],
    ['0', '.', '±', '+', '=']
  ];
  function render() {
    if (!el) return;
    U.$('.calc-display .val', el).textContent = displayText();
    U.$('.calc-display .mem', el).textContent = st.mem !== 0 ? 'M' : '';
    var expr = st.tokens.map(function (t) { return typeof t === 'number' ? C.format(t) : t; }).join(' ');
    U.$('.calc-expr', el).textContent = st.evaluated ? st.lastExpr : expr;
    var tb = U.$('.calc-transfer', el);
    tb.disabled = !opts.transfer || st.error;
    tb.title = opts.transfer ? 'Copy the display into the answer box' : 'Transfer Display works on numeric-entry questions only';
  }
  function build() {
    el = U.h('<div class="calc" role="dialog" aria-label="Calculator" tabindex="-1">' +
      '<div class="calc-head"><span>Calculator</span><button type="button" aria-label="Close calculator" data-k="close">✕</button></div>' +
      '<div class="calc-display" aria-live="polite"><span class="mem"></span><span class="val">0</span></div><div class="calc-expr"></div>' +
      '<div class="calc-nudge hidden"><span>Could you do this by hand faster?</span><button type="button" class="btn sm ghost" data-k="nudge-x" aria-label="Dismiss">✕</button></div>' +
      '<div class="calc-keys">' + KEYS.map(function (r) { return r.map(function (k) { return '<button type="button" data-k="' + k + '" class="' + (PREC[k] || k === '=' ? 'op' : '') + '">' + k + '</button>'; }).join(''); }).join('') + '</div>' +
      '<button type="button" class="btn sm calc-transfer" data-k="transfer">Transfer Display</button></div>');
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b) return;
      var k = b.getAttribute('data-k');
      if (k === 'close') return C.close();
      if (k === 'nudge-x') { U.$('.calc-nudge', el).classList.add('hidden'); return; }
      if (k === 'transfer') { if (opts.transfer && opts.onTransfer && !st.error) opts.onTransfer(displayText()); return; }
      press(k); render();
    });
    // drag
    var head = U.$('.calc-head', el), sx, sy, ox, oy, dragging = false;
    head.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      dragging = true; sx = e.clientX; sy = e.clientY; var r = el.getBoundingClientRect(); ox = r.left; oy = r.top;
      head.setPointerCapture(e.pointerId);
    });
    head.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var x = Math.min(window.innerWidth - 60, Math.max(0, ox + e.clientX - sx)), y = Math.min(window.innerHeight - 40, Math.max(0, oy + e.clientY - sy));
      el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.right = 'auto';
    });
    head.addEventListener('pointerup', function () { dragging = false; });
    document.addEventListener('keydown', onKey, true);
  }
  function onKey(e) {
    if (!el || el.classList.contains('hidden')) return;
    var t = e.target;
    var inCalc = el.contains(t);
    if (!inCalc && t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    if (!inCalc && document.activeElement !== el && !el.contains(document.activeElement)) {
      // keyboard goes to the calculator only after the learner clicks into it
      return;
    }
    var map = { '*': '×', 'x': '×', '/': '÷', '-': '−', '+': '+', 'Enter': '=', '=': '=', 'Backspace': 'BS', 'Escape': 'C', 'Delete': 'CE', '(': '(', ')': ')', '.': '.', 'r': '√' };
    var k = /^[0-9]$/.test(e.key) ? e.key : map[e.key];
    if (!k) return;
    e.preventDefault(); e.stopPropagation();
    press(k); render();
  }

  C.open = function (o) {
    opts = o || {};
    if (!el) build();
    el.classList.remove('hidden');
    U.$('.calc-nudge', el).classList.toggle('hidden', !opts.nudge);
    render();
    el.focus();
    if (opts.onOpen) opts.onOpen();
  };
  C.configure = function (o) { // update transfer target when the question changes
    Object.keys(o || {}).forEach(function (k) { opts[k] = o[k]; });
    if (el) { render(); U.$('.calc-nudge', el).classList.toggle('hidden', !opts.nudge); }
  };
  C.close = function () { if (el) el.classList.add('hidden'); };
  C.isOpen = function () { return !!el && !el.classList.contains('hidden'); };
  C.destroy = function () { if (el) { el.remove(); el = null; document.removeEventListener('keydown', onKey, true); } reset(); };
  C.press = function (k) { press(k); render(); return displayText(); };
  C.display = displayText;
})(window.GRE);
