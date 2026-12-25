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

const sum = a => a.reduce((s, x) => s + x, 0);
const ints = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => ({ x: a + i }));
const divisors = n => { const d = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; };
const subsets = (n, k) => { const out = []; (function go(s, c) { if (c.length === k) { out.push(c); return; } for (let i = s; i < n; i++) go(i + 1, c.concat(i)); })(0, []); return out; };
const shoelace = P => Math.abs(P.reduce((s, p, i) => { const r = P[(i + 1) % P.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)) / 2;
// standard normal CDF by numerical integration
const Phi = z => { let s = 0; const n = 4000, h = z / n; for (let i = 0; i < n; i++) { const m = (i + 0.5) * h; s += Math.exp(-m * m / 2) * h; } return 0.5 + s / Math.sqrt(2 * Math.PI); };
// value of a choice written in the app's math notation: 18√3, 2^{12}, \\frac{3}{8}, 6\\pi, 1,200, 45%, $30, 60°
function val(c) {
  let e = String(c).replace(/−/g, '-').replace(/(\d),(?=\d{3})/g, '$1').replace(/[$°%]/g, '').replace(/×/g, '*').replace(/\\pi|π/g, '(P)');
  for (let i = 0; i < 4; i++) e = e.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g, '(R($1))').replace(/\^\{([^{}]*)\}/g, '**($1)');
  e = e.replace(/√(\d+)/g, '(R($1))').replace(/\^(\d+)/g, '**$1').replace(/(\d|\))\s*\(/g, '$1*(').replace(/\bR\*\(/g, 'R(').replace(/\)(?=\d)/g, ')*');
  if (!/^[\dPR().+*/\s-]+$/.test(e)) return NaN;
  try { return Function('P', 'R', 'return ' + e)(Math.PI, Math.sqrt); } catch (x) { return NaN; }
}
const many = (q, pred) => q.choices.map((c, i) => pred(val(c)) ? letter(i) : null).filter(Boolean);
const one = (q, v) => { const m = many(q, x => Math.abs(x - v) < 1e-9 * Math.max(1, Math.abs(v))); return m.length === 1 ? m[0] : '?' + v; };
const closest = (q, v) => letter(q.choices.map(c => Math.abs(val(c) - v)).reduce((b, d, i, a) => d < a[b] ? i : b, 0));
// chart data, read from the charts themselves so a check fails if chart and question drift apart
const chart = id => G.charts.find(c => c.id === id), col = (id, k) => chart(id).series[k].values;
const REV = { 2022: col('CH-REV', 0), 2023: col('CH-REV', 1) }, MUS = { A: col('CH-MUS', 0), B: col('CH-MUS', 1) };
const EMP = { pct: chart('CH-EMP').parts[0].slices.map(s => s.value), rem: chart('CH-EMP').parts[1].rows[0].slice(1).map(parseFloat) };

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
  // ---- the rest of the original bank (Dec 2026): every practice key is now re-solved
  'Q-ARI-0002': () => qc(ints(-20, 20), s => s.x ** 2, s => s.x),
  'Q-ARI-0003': () => qc(xs(), s => Math.abs(s.x), s => s.x),
  'Q-ARI-0005': () => qc(xs(x => x !== 0), s => s.x + 1 / s.x, () => 2),
  'Q-ARI-0006': () => qc(xs(x => x >= 0), s => Math.sqrt(s.x), s => s.x),
  'Q-ARI-0007': () => qc(xys((x, y) => x * y > 0), s => s.x + s.y, () => 0),
  'Q-ARI-0008': () => qc([{}], () => 0.38 * 250, () => 2.5 * 38),
  'Q-ARI-0009': () => qc([{}], () => divisors(72).length, () => divisors(100).length),
  'Q-ARI-0010': q => { const p = 1000 * 1.2 * 0.75 / 1000 - 1; return letter(q.choices.findIndex(c => { const m = parseFloat(c.replace(/\D+/, '')) || 0; return Math.abs((/decrease/.test(c) ? -m : m) - 100 * p) < 1e-9; })); },
  'Q-ARI-0011': q => { const r = new Set(); for (let n = 5; n < 700; n += 7) r.add((3 * n + 4) % 7); return r.size === 1 ? one(q, [...r][0]) : '?'; },
  'Q-ARI-0012': q => { const r = []; for (let n = 1; n <= 400; n++) if (gcd(n, 36) === 6 && lcm(n, 36) === 180) r.push(n); return r.length === 1 ? one(q, r[0]) : '?'; },
  'Q-ARI-0013': q => { let u = 1; for (let i = 0; i < 98; i++) u = u * 3 % 10; return one(q, u); },
  'Q-ARI-0014': q => { for (let a = -50; a <= 50; a++) for (let d = -20; d <= 20; d++) if (a + 2 * d === 14 && a + 9 * d === 49) return one(q, a + 19 * d); },
  'Q-ARI-0015': q => closest(q, 100 * (Phi(2) - Phi(-1))),
  'Q-ARI-0018': q => many(q, v => v === 4096),
  'Q-ARI-0019': q => many(q, v => { let m = v, a = 0, b = 0; while (m % 2 === 0) { m /= 2; a++; } while (m % 3 === 0) { m /= 3; b++; } return m === 1 && a > 0 && b > 0 && divisors(v).length === 12; }),
  'Q-ARI-0020': q => many(q, v => Number.isInteger(v) && Math.abs(v - 3) < 5),
  'Q-ARI-0021': () => 100 * 30 / 24,
  'Q-ARI-0022': () => { let s = 0; for (let n = 21; n <= 59; n++) if (n % 2) s += n; return s; },
  'Q-ARI-0023': () => { for (let n = 2; ; n++) if (n % 4 === 1 && n % 5 === 1 && n % 6 === 1) return n; },
  'Q-ARI-0025': q => { const x = 7, y = 0.4 * x / 0.25; return one(q, 100 * (y - x) / x); },
  'Q-ALG-0001': () => qc(xs(), s => (s.x - 1) ** 2, s => s.x ** 2 - 1),
  'Q-ALG-0002': () => qc(xs(), s => s.x / 2, s => s.x / 3),
  'Q-ALG-0003': () => qc(xys((a, b) => a > b), s => s.x ** 2, s => s.y ** 2),
  'Q-ALG-0007': () => qc(xs(x => x > -1 && x < 1), s => s.x, s => s.x ** 3),
  'Q-ALG-0008': () => qc(xs(x => x * x > 4), s => s.x, () => 2),
  'Q-ALG-0009': () => qc([{}], () => (0 - 3) / (4 - 0), () => -0.7),
  'Q-ALG-0010': q => { for (let x = -20; x <= 20; x += 0.5) { const y = 4 * x - 10; if (2 * x + 3 * y === 12) return one(q, x * y); } },
  'Q-ALG-0011': q => { for (let m = 60; m < 1200; m++) if (60 * m / 60 === 80 * (m - 60) / 60) { const h = 1 + Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return letter(q.choices.findIndex(c => c.startsWith(h + ':' + mm))); } },
  'Q-ALG-0012': q => letter(q.choices.findIndex(c => Math.abs(1 / 10 + 1 / +c - 1 / 6) < 1e-9)),
  'Q-ALG-0013': q => { const p = [0, 2 / -3 * 0 - 2], r = [3, 0], d = [r[0] - p[0], r[1] - p[1]]; return letter(q.choices.findIndex(c => Math.abs(d[0] * (2 - 0) + d[1] * (1 - val(c))) < 1e-9)); },
  'Q-ALG-0014': q => many(q, k => Math.abs((3 + k) / (3 - k) - 4) < 1e-9)[0],
  'Q-ALG-0015': q => many(q, a => Math.abs((10 + a) / (40 + a) - 0.4) < 1e-9)[0],
  'Q-ALG-0017': q => { const p = []; for (let a = -2.995; a < 2; a += 0.005) for (let b = 1.005; b < 4; b += 0.005) p.push(a * b); const lo = Math.min(...[p.reduce((m, v) => Math.min(m, v))]), hi = p.reduce((m, v) => Math.max(m, v)); return many(q, v => v > lo && v < hi); },
  'Q-ALG-0018': q => q.choices.map((c, i) => { const m = c.replace(/−/g, '-').match(/\((-?\d+), (-?\d+)\)/); return Math.abs(+m[1] - 2) - 1 === +m[2] ? letter(i) : null; }).filter(Boolean),
  'Q-ALG-0019': q => q.choices.map((c, i) => 60 * (1 - (c === '33⅓' ? 100 / 3 : +c) / 100) - 40 > 1e-9 ? letter(i) : null).filter(Boolean),
  'Q-ALG-0020': () => { for (let x = -100; x <= 100; x++) if (5 * (x - 3) === 2 * x + 9) return x; },
  'Q-ALG-0021': () => { for (let n = 10; n <= 100; n++) if (n + 6 === 2 * (n - 10)) return n; },
  'Q-ALG-0022': () => { let m = 5000; for (let i = 0; i < 2; i++) m += m * 0.04; return Math.round((m - 5000) * 100) / 100; },
  'Q-ALG-0023': () => 240 / (120 / 30 + 120 / 60),
  'Q-ALG-0024': () => { const f = x => (x + 2) / (x + 5); return { value: f(f(1)) }; },
  'Q-ALG-0025': q => one(q, (5 - 2) ** 2), // x = 5, y = 2: 25 + 4 = 29 and xy = 10
  'Q-GEO-0001': () => { const s = []; for (let t = 1; t < 180; t++) s.push({ pr: Math.sqrt(25 + 144 - 120 * Math.cos(t * Math.PI / 180)) }); return qc(s, o => o.pr, () => 13); },
  'Q-GEO-0002': () => qc([{}], () => 2 * Math.PI * Math.sqrt(36), () => 12 * Math.PI),
  'Q-GEO-0003': () => { const s = []; for (let a = 1; a < 90; a++) { const t = [a, a, 180 - 2 * a]; if (t.includes(40)) s.push({ m: Math.max(...t) }); } return qc(s, o => o.m, () => 100); },
  'Q-GEO-0004': () => qc([{}], () => (6 - 2) * 180, () => 2 * 360),
  'Q-GEO-0006': () => { for (let y = 1; y < 180; y++) if (2 * y + y === 180) return qc([{ x: 2 * y }], s => s.x, () => 120); },
  'Q-GEO-0007': () => { const P = [0, 1, 2, 3].map(k => [5 * Math.cos(k * Math.PI / 2), 5 * Math.sin(k * Math.PI / 2)]); return qc([{}], () => shoelace(P), () => 25 * Math.PI / 2); },
  'Q-GEO-0008': q => one(q, 0.5 * 12 * Math.sin(Math.PI / 6) * 12 * Math.cos(Math.PI / 6)),
  'Q-GEO-0009': q => one(q, 6 * Math.PI / 9 * 180 / Math.PI),
  'Q-GEO-0010': q => one(q, Math.hypot(2, 3, 6)),
  'Q-GEO-0011': q => many(q, n => Math.abs((n - 2) * 180 / n - 140) < 1e-9)[0],
  'Q-GEO-0012': q => one(q, 20 * Math.sqrt(9 / 4)),
  'Q-GEO-0013': q => { const at = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], ang = (P, V, R) => { const a = [P[0] - V[0], P[1] - V[1]], b = [R[0] - V[0], R[1] - V[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; }; for (let c = 1; c < 180; c++) if (Math.abs(ang(at(0), at(270), at(-0.0 + c)) - 35) < 1e-6) return one(q, c); },
  'Q-GEO-0014': q => many(q, p => { const t = p - 13; return t > 5 && t < 13; }),
  'Q-GEO-0015': q => { const t = Array(6).fill(true); [[3, 1], [2, 5], [4, 4.5]].forEach(([a, b]) => { const P = [[a, 0], [0, b], [-a, 0], [0, -b]], side = P.map((p, i) => Math.hypot(p[0] - P[(i + 1) % 4][0], p[1] - P[(i + 1) % 4][1])), ang = P.map((p, i) => { const u = P[(i + 3) % 4], w = P[(i + 1) % 4], x = [u[0] - p[0], u[1] - p[1]], y = [w[0] - p[0], w[1] - p[1]]; return Math.acos((x[0] * y[0] + x[1] * y[1]) / Math.hypot(...x) / Math.hypot(...y)); }), eq = (x, y) => Math.abs(x - y) < 1e-9;
    [side.every(s => eq(s, side[0])), eq((P[2][0] - P[0][0]) * (P[3][0] - P[1][0]) + (P[2][1] - P[0][1]) * (P[3][1] - P[1][1]), 0), eq(a, b), eq(ang[0], ang[2]) && eq(ang[1], ang[3]), ang.every(x => eq(x, Math.PI / 2)), eq(P[0][0] + P[2][0], P[1][0] + P[3][0])].forEach((v, i) => { t[i] = t[i] && v; }); }); return t.map((v, i) => v ? letter(i) : null).filter(Boolean); },
  'Q-GEO-0016': () => { const V = r => 4 / 3 * Math.PI * r ** 3, A = r => 4 * Math.PI * r * r, eq = (a, b) => Math.abs(a - b) < 1e-9; return [eq(V(2) / V(1), 8), eq(A(2) / A(1), 4), eq(V(2) / V(1), 4), eq(4 / 2, 2), eq(A(2) / A(1), 8)].map((v, i) => v ? letter(i) : null).filter(Boolean); },
  'Q-GEO-0018': () => 2 * Math.hypot(12, 5),
  'Q-GEO-0020': () => { let n = 0; const e = v => v === 0 || v === 2 ? 1 : 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if (e(a) + e(b) + e(c) === 2) n++; return { value: n / 27 }; },
  'Q-GEO-0021': q => many(q, x => 3 * x + 15 === 5 * x - 25)[0],
  'Q-DAT-0001': () => { const g = REV[2022].map((v, i) => REV[2023][i] / v), m = Math.max(...g); return g.filter(x => x === m).length === 1 ? letter(g.indexOf(m)) : 'E'; },
  'Q-DAT-0002': () => Math.round(100 * (sum(REV[2023]) / sum(REV[2022]) - 1)),
  'Q-DAT-0003': () => REV[2023].map((v, i) => v / sum(REV[2023]) >= 0.2 ? letter(i) : null).filter(Boolean),
  'Q-DAT-0004': () => Math.round(2400 * EMP.pct[0] / 100 * EMP.rem[0] / 100),
  'Q-DAT-0005': q => closest(q, sum(EMP.pct.map((p, i) => p * EMP.rem[i] / 100))),
  'Q-DAT-0006': () => { const r = EMP.pct.map((p, i) => p * EMP.rem[i]); return { value: r[3] / sum(r) }; },
  'Q-DAT-0007': q => one(q, MUS.A.filter((v, i) => v > MUS.B[i]).length),
  'Q-DAT-0008': () => qc([{}], () => mean(MUS.A), () => median(MUS.B)),
  'Q-DAT-0009': () => MUS.A.slice(1).map((v, i) => v / MUS.A[i] > 1.15 ? letter(i) : null).filter(Boolean),
  'Q-DAT-0010': () => qc(ints(-30, 30), s => mean([2, 4, 6, s.x]), s => median([2, 4, 6, s.x])),
  'Q-DAT-0013': () => { const h = []; for (let i = 0; i < 8; i++) h.push([1, 2, 4].filter(b => i & b).length); return qc([{}], () => h.filter(x => x === 2).length, () => h.filter(x => x >= 2).length); },
  'Q-DAT-0020': () => { const d = [4, 4, 6, 8, 13], e = [4, 4, 6, 8, 30]; return [mean(d) > median(d), median(d) > 4, 13 - 4 === 9, mean(d) === median(d), median(e) !== median(d)].map((v, i) => v ? letter(i) : null).filter(Boolean); },
  'Q-DAT-0023': () => subsets(10, 3).filter(s => s.some(i => i >= 6)).length,
  'Q-DAT-0024': () => { for (let x = 0; x <= 30; x += 0.5) if (14 * x + 8 * (30 - x) === 300) return x; },
  'Q-DAT-0025': () => { const p = subsets(8, 2); return { value: p.filter(s => s.filter(i => i < 3).length === 1).length / p.length }; },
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
