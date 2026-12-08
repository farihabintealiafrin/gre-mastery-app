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
  // ---- added Dec 2026: every new Quant item is re-solved here (independent of the written explanation)
  'Q-ARI-0026': () => qc(xs(x => x > -1 && x < 1 && x !== 0).concat([{ x: 0.9 }, { x: -0.99 }, { x: 0.01 }]), s => s.x ** 2, s => Math.abs(s.x)),
  'Q-ARI-0027': () => { for (let x = -50; x <= 50; x++) if (4 * 2 ** x === 2 ** 20) return x; },
  'Q-ARI-0028': q => { let n = 0; for (let d = 1; d <= 360; d++) if (360 % d === 0 && d % 2 === 1) n++; return letter(pickIndex(q.choices, n)); },
  'Q-ARI-0029': q => { const ns = []; for (let n = 1; n <= 2000; n++) if ((n * n) % 72 === 0) ns.push(n); return q.choices.map((c, i) => ns.every(n => n % +c === 0) ? letter(i) : null).filter(Boolean); },
  'Q-ARI-0030': () => { const s = []; for (let p = -15; p <= 15; p += 2) for (let r = -15; r <= 15; r += 2) s.push({ p, r }); return qc(s, o => (((o.p ** 2 + o.r ** 2) % 4) + 4) % 4, () => 2); },
  'Q-ARI-0031': () => { for (let x = 0; x <= 100; x += 0.5) if (Math.abs(1.25 * (1 - x / 100) - 1) < 1e-12) return x; },
  'Q-ARI-0032': q => { const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; }; const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2)); const p = 100 * (Phi((86 - 70) / 8) - Phi((62 - 70) / 8)); const vals = q.choices.map(c => parseFloat(c)); let best = 0; vals.forEach((v, i) => { if (Math.abs(v - p) < Math.abs(vals[best] - p)) best = i; }); return letter(best); },
  'Q-ARI-0033': () => { let n = 1, d = 2; for (let k = 2; k <= 4; k++) { const nn = n, dd = d + n; n = nn; d = dd; } return { value: n / d }; },
  'Q-ALG-0026': () => qc(xys((x, y) => x < y && y < 0), s => s.x / s.y, s => s.y / s.x),
  'Q-ALG-0027': () => { const x = (17 * 3 - 13 * 2) / (9 - 4), y = (17 - 3 * x) / 2; return x - y; },
  'Q-ALG-0028': q => { const op = (a, b) => a * b - a - b; return letter(q.choices.findIndex(c => op(3, +c) === 7)); },
  'Q-ALG-0029': () => { const sols = []; for (let c = -50; c <= 50; c += 0.25) { const D = 36 - 4 * c; if (D <= 0) continue; const r = (6 + Math.sqrt(D)) / 2, s = (6 - Math.sqrt(D)) / 2; if (Math.abs(r - s - 4) < 1e-9) sols.push({ c }); } return qc(sols, o => o.c, () => 5); },
  'Q-ALG-0030': q => q.choices.map((c, i) => Math.abs(2 * +c - 3) < 5 ? letter(i) : null).filter(Boolean),
  'Q-ALG-0031': q => letter(pickIndex(q.choices, 240 / (120 / 40 + 120 / 60))),
  'Q-ALG-0032': () => { let filled = 0, t = 0; const dt = 1 / 3600; while (filled < 1 - 1e-12) { filled += (1 / 6 + 1 / 4 - 1 / 12) * dt; t += dt; } return Math.round(t * 1000) / 1000; },
  'Q-ALG-0033': q => { const m = -1 / (-2 / 3); const b = 5 - m * 2; return letter(pickIndex(q.choices, b)); },
  'Q-GEO-0022': () => { const s = []; for (let ac = 4.01; ac < 10; ac += 0.07) s.push({ ac }); s.push({ ac: 9.9999 }); return qc(s, o => o.ac, () => 10); },
  'Q-GEO-0023': q => { const r2 = 50, area = (2 * Math.sqrt(r2)) ** 2 / 2; return letter(q.choices.findIndex(c => Math.abs(Number(c.replace('\\sqrt{2}', '*1.4142135623730951').split('*').reduce((a, b) => a * b, 1)) - area) < 1e-6)); },
  'Q-GEO-0024': () => { let cubes = 0; for (let x = 0; x < 4; x += 2) for (let y = 0; y < 6; y += 2) for (let z = 0; z < 10; z += 2) cubes++; return cubes * 6 * 4 - 2 * (4 * 6 + 4 * 10 + 6 * 10); },
  'Q-GEO-0025': q => { const short = 6 / Math.sqrt(3), area = 0.5 * short * 6; const val = c => { const m = c.match(/^(\d+)(\\sqrt\{3\})?$/); return m ? +m[1] * (m[2] ? Math.sqrt(3) : 1) : NaN; }; return letter(q.choices.findIndex(c => Math.abs(val(c) - area) < 1e-9)); },
  'Q-GEO-0026': () => { const tri = Math.sqrt(3) / 4 * 4; return qc([{}], () => 6 * tri, () => 10); },
  'Q-GEO-0027': () => { for (let n = 3; n < 100; n++) if (Math.abs((n - 2) * 180 / n - 156) < 1e-9) return n; },
  'Q-GEO-0028': () => qc([{}], () => 4 * Math.PI / (2 * Math.PI * 9) * 360, () => 80),
  'Q-GEO-0029': q => { const areas = []; for (let t = 0.001; t < Math.PI; t += 0.0005) areas.push(0.5 * 5 * 9 * Math.sin(t)); const mx = Math.max(...areas); return q.choices.map((c, i) => { const v = +c; return (v > 0 && v <= mx + 1e-3) ? letter(i) : null; }).filter(Boolean); },
  'Q-DAT-0026': () => { const s = []; for (let x = -20; x <= 120; x++) s.push({ x }); return qc(s, o => median([3, 7, 7, 10, o.x]), o => mean([3, 7, 7, 10, o.x])); },
  'Q-DAT-0027': q => { let n = 0; for (let k = 1000; k <= 9999; k++) { const d = String(k); if (k % 2 === 1 && new Set(d).size === 4) n++; } return letter(pickIndex(q.choices, n)); },
  'Q-DAT-0028': () => { let hit = 0, tot = 0; for (let a = 1; a <= 5; a++) for (let b = a + 1; b <= 5; b++) { tot++; if ((a + b) % 2 === 0) hit++; } return { value: hit / tot }; },
  'Q-DAT-0029': q => { const bag = ['R', 'R', 'R', 'R', 'B', 'B', 'B', 'B', 'B', 'B']; let cond = 0, both = 0; for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) { const r = (bag[i] === 'R') + (bag[j] === 'R'); if (r >= 1) { cond++; if (r === 2) both++; } } return letter(pickIndex(q.choices, both / cond, frac)); },
  'Q-DAT-0030': () => { // build 100 students consistent with the region counts and count those with no language
    const regions = { FSG: 5, FS: 10, FG: 5, SG: 3, F: 30, S: 22, G: 17 }; let F = 0, S = 0, Gm = 0, FS = 0, FG = 0, SG = 0, all3 = 0, used = 0;
    Object.entries(regions).forEach(([k, v]) => { used += v; if (k.includes('F')) F += v; if (k.includes('S')) S += v; if (k.includes('G')) Gm += v; if (k.includes('F') && k.includes('S')) FS += v; if (k.includes('F') && k.includes('G')) FG += v; if (k.includes('S') && k.includes('G')) SG += v; if (k === 'FSG') all3 += v; });
    if (F !== 50 || S !== 40 || Gm !== 30 || FS !== 15 || FG !== 10 || SG !== 8 || all3 !== 5) return 'region model inconsistent';
    return 100 - used; },
  'Q-DAT-0031': q => { const d = [2, 4, 4, 5, 7, 8, 9, 11, 12, 15, 18], med = median(d), q1 = median(d.slice(0, 5)), q3 = median(d.slice(6)), iqr = q3 - q1;
    const truth = [med === 8, iqr === 8, Math.max(...d) - Math.min(...d) === 15, mean(d) > med, q3 === 15, 18 > q3 + 1.5 * iqr]; return truth.map((t, i) => t ? letter(i) : null).filter(Boolean); },
  'Q-DAT-0032': q => { for (let n = 1; n < 500; n++) if (Math.abs((20 * 72 + 84 * n) / (20 + n) - 79) < 1e-9) return letter(pickIndex(q.choices, n)); },
  'Q-DAT-0033': () => { let committees = 0, lineups = 0; for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++) { if (a === b || b === c || a === c) continue; lineups++; if (a < b && b < c) committees++; } return qc([{}], () => committees, () => lineups / 6); },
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
