#!/usr/bin/env node
/* verify-quant.js — recomputes Quant answer keys independently of the written explanations.
   Each check solves the problem from scratch (brute force over plug-in values for QC, direct
   computation otherwise) and compares with the stored answer. The set covers a seeded random
   sample of more than 20% of the Quant bank plus all diagnostic Quant items.
   Usage: node scripts/verify-quant.js            (exit code 1 on any mismatch) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ctx = { console };
ctx.window = ctx; vm.createContext(ctx);
for (const m of html.matchAll(/<script src="(data\/[^"]+)"><\/script>/g)) vm.runInContext(fs.readFileSync(path.join(root, m[1]), 'utf8'), ctx, { filename: m[1] });
const G = ctx.window.GRE;
const all = {}; G.questions.concat(G.diagnostic.questions).forEach(q => { all[q.id] = q; });

/* ---------- helpers ---------- */
const PLUG = [-10, -3, -2, -1, -0.5, -0.25, 0, 0.25, 0.5, 1, 1.5, 2, 3, 4, 10, 100];
// QC by brute force: returns A|B|C|D over all samples satisfying the constraint
function qc(samples, A, B) {
  const rel = new Set();
  samples.forEach(s => { const a = A(s), b = B(s); if (!isFinite(a) || !isFinite(b)) return; rel.add(Math.abs(a - b) < 1e-9 ? 'C' : a > b ? 'A' : 'B'); });
  if (!rel.size) return '?';
  return rel.size > 1 ? 'D' : [...rel][0];
}
const xs = (cond) => PLUG.filter(cond || (() => true)).map(x => ({ x }));
const xys = (cond) => { const o = []; PLUG.forEach(x => PLUG.forEach(y => { if (!cond || cond(x, y)) o.push({ x, y }); })); return o; };
const letter = i => 'ABCDEFGHI'[i];
const pickIndex = (choices, val, parse) => choices.findIndex(c => Math.abs((parse || Number)(String(c).replace(/,/g, '')) - val) < 1e-9);
const frac = s => { const m = String(s).match(/\\frac\{(\d+)\}\{(\d+)\}/); return m ? +m[1] / +m[2] : Number(s); };
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
const C = (n, k) => fact(n) / (fact(k) * fact(n - k));
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
const median = a => { const s = a.slice().sort((p, q) => p - q), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a * b / gcd(a, b);

/* ---------- checks: id -> function returning the recomputed answer ---------- */
const checks = {
  // seeded random sample (22 of 96 practice Quant questions = 23%)
  'Q-ALG-0004': () => qc([0, 4].map(x => ({ x })).filter(s => s.x ** 2 === 4 * s.x), s => s.x, () => 4),
  'Q-ALG-0005': () => qc(xys((x, y) => x > y && x * y !== 0), s => 1 / s.x, s => 1 / s.y),
  'Q-ALG-0006': () => qc(xs(), s => s.x ** 2 - s.x, s => s.x ** 2 + s.x),
  'Q-ALG-0016': q => q.choices.map((c, i) => { const x = +c; return x * x - 5 * x + 6 <= 0 ? letter(i) : null; }).filter(Boolean),
  'Q-ARI-0001': () => qc(xs(), s => s.x ** 3, s => s.x ** 2),
  'Q-ARI-0004': () => qc(xs(x => x > 0), s => 1 / s.x, s => s.x),
  'Q-ARI-0016': q => { for (let k = 1; k < 100; k++) { const a = 3 * k, b = 4 * k, c = 10 * k; if (a + b + c === 85) return letter(pickIndex(q.choices, c)); } },
  'Q-ARI-0017': q => { const base = lcm(6, 15); const ns = [1, 2, 3, 4, 5, 7].map(m => base * m); return q.choices.map((c, i) => ns.every(n => n % +c === 0) ? letter(i) : null).filter(Boolean); },
  'Q-ARI-0024': () => { const v = (2 / 3 - 1 / 4) / (5 / 6); return { num: 1, den: 2, value: v }; },
  'Q-DAT-0011': () => qc([{}], () => sd([1, 3, 5, 7]), () => sd([11, 13, 15, 17])),
  'Q-DAT-0012': () => qc([{}], () => fact(5) / (fact(2) * fact(2)), () => C(6, 3)),
  'Q-DAT-0014': () => qc([{}], () => (10 * 60 + 30 * 80) / 40, () => 70),
  'Q-DAT-0015': q => { // brute force: permutations of 7 with two adjacent
    let n = 0; const p = [0, 1, 2, 3, 4, 5, 6];
    (function perm(a, k) { if (k === a.length) { if (Math.abs(a.indexOf(0) - a.indexOf(1)) === 1) n++; return; } for (let i = k; i < a.length; i++) { [a[k], a[i]] = [a[i], a[k]]; perm(a, k + 1); [a[k], a[i]] = [a[i], a[k]]; } })(p, 0);
    return letter(pickIndex(q.choices, n));
  },
  'Q-DAT-0016': q => { let hit = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) if (a === 6 || b === 6 || c === 6) hit++; return letter(pickIndex(q.choices, hit / 216, frac)); },
  'Q-DAT-0017': q => letter(pickIndex(q.choices, 120 - (70 + 50 - 25))),
  'Q-DAT-0018': q => { const d = [3, 5, 7, 8, 9, 12, 14, 15, 18, 20]; return letter(pickIndex(q.choices, median(d.slice(5)) - median(d.slice(0, 5)))); },
  'Q-DAT-0019': q => letter(pickIndex(q.choices, 8 / (8 + 6), frac)),
  'Q-DAT-0021': q => { const p = k => C(5, k) / 32; const ev = [p(2), p(3), p(3), p(1), p(4) + p(5)]; return ev.map((v, i) => Math.abs(v - 5 / 16) < 1e-12 ? letter(i) : null).filter(Boolean); },
  'Q-DAT-0022': () => 7 * 17 - 6 * 15,
  'Q-GEO-0005': () => qc([{}], () => 4 ** 3, () => Math.PI * 2 ** 2 * 4),
  'Q-GEO-0017': () => { const h = Math.hypot(9, 12); return 9 * 12 / h; },
  'Q-GEO-0019': () => 180 * 7 / (2 + 3 + 7),
  // diagnostic Quant (all 10)
  'Q-DIA-0001': () => qc(xs(x => x !== 0), s => 1 / s.x, s => s.x),
  'Q-DIA-0002': q => { const p = 100 * 1.2 * 0.8; return letter(pickIndex(q.choices, p, s => parseFloat(s))); },
  'Q-DIA-0003': () => { for (let n = 3; n < 1000; n++) if (n % 3 === 2 && n % 4 === 2 && n % 5 === 2) return n; },
  'Q-DIA-0004': () => qc(xs(x => -3 * x + 5 > 11).concat([{ x: -2.0001 }, { x: -50 }]), s => s.x, () => -2),
  'Q-DIA-0005': q => q.choices.map((c, i) => { const x = +c; return x * x - 5 * x + 6 < 0 ? letter(i) : null; }).filter(Boolean),
  'Q-DIA-0006': () => ({ num: 5, den: 12, value: 1 / 6 + 1 / 4 }),
  'Q-DIA-0007': q => { const r = 10 * Math.PI / (2 * Math.PI); const area = Math.PI * r * r * 72 / 360; return letter(q.choices.findIndex(c => { const m = c.replace(/\\pi/, '').replace(/\\frac\{(\d+)\}\{(\d+)\}/, (_, a, b) => String(a / b)); const k = m === '' ? 1 : (c.includes('\\frac') ? 25 / 2 : +m); return Math.abs(k * Math.PI - area) < 1e-9; })); },
  'Q-DIA-0008': () => { const xsT = []; for (let x = 3.01; x < 17; x += 0.37) xsT.push({ x }); return qc(xsT, s => s.x, () => 17); },
  'Q-DIA-0009': q => letter(pickIndex(q.choices, 5 * 12 - 4 * 10)),
  'Q-DIA-0010': q => { let hit = 0; for (let m = 0; m < 8; m++) if (m) hit++; return letter(pickIndex(q.choices, hit / 8, frac)); }
};

/* ---------- compare ---------- */
function same(q, got) {
  if (got && typeof got === 'object' && !Array.isArray(got) && 'value' in got) {
    const v = q.answer.num / q.answer.den; return Math.abs(v - got.value) < 1e-9;
  }
  if (Array.isArray(q.answer)) return Array.isArray(got) && got.slice().sort().join() === q.answer.slice().sort().join();
  if (typeof q.answer === 'number') return typeof got === 'number' && Math.abs(got - q.answer) <= (q.tolerance || 1e-9);
  return got === q.answer;
}
let bad = 0, n = 0;
const quantTotal = G.questions.filter(q => q.section === 'quant').length;
Object.keys(checks).forEach(id => {
  const q = all[id]; if (!q) { console.log('MISSING', id); bad++; return; }
  n++;
  let got; try { got = checks[id](q); } catch (e) { got = 'error: ' + e.message; }
  const ok = same(q, got);
  if (!ok) bad++;
  console.log((ok ? 'ok   ' : 'FAIL ') + id + '  stored ' + JSON.stringify(q.answer) + '  recomputed ' + JSON.stringify(got && got.value !== undefined ? got.value : got));
});
const practiceChecked = Object.keys(checks).filter(id => !/^Q-DIA/.test(id)).length;
console.log('\n' + n + ' answer keys recomputed (' + practiceChecked + ' of ' + quantTotal + ' practice Quant = ' + Math.round(100 * practiceChecked / quantTotal) + '%, plus diagnostic Quant). ' + (bad ? bad + ' MISMATCH(ES).' : 'All match.'));
process.exit(bad ? 1 : 0);
