#!/usr/bin/env node
/* verify-quant.js — recomputes Quant answer keys independently of the written explanations.
   Each check solves the problem from scratch (brute force over plug-in values for QC, direct
   computation otherwise) and compares with the stored answer. Every practice and diagnostic
   Quant item needs a check here; the script fails if one is missing.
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
const SHOP = () => chart('CH-SHOP').rows.map(r => ({ n: +r[1].replace(',', ''), v: +r[2].slice(1), r: parseFloat(r[3]) }));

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
  // harder set
  'Q-ARI-0034': q=>{const r=new Set();for(let n=7;n<5000;n+=12)r.add(n%18);return many(q,v=>r.has(v));},
  'Q-ARI-0035': ()=>{let k=0;for(let i=1;i<=50;i++){let m=i;while(m%3===0){m/=3;k++;}}return k;},
  'Q-ARI-0036': q=>{for(let n=1;;n++)if(Number.isInteger(Math.sqrt(504*n)))return one(q,n);},
  'Q-ARI-0037': ()=>{const s=[];for(let a=1;a<=240;a++)if(240%a===0&&gcd(a,240/a)===4)s.push({l:lcm(a,240/a)});return qc(s,o=>o.l,()=>60);},
  'Q-ARI-0038': ()=>{const t=Array(6).fill(true);for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let c=-4;c<=4;c++)if((b+c)%2===0&&(a*b+c)%2!==0)[a,b+1,b*c,a+c,a*b*c,b-c+1].forEach((v,i)=>{if(v%2!==0)t[i]=false;});return t.map((v,i)=>v?letter(i):null).filter(Boolean);},
  'Q-ARI-0039': ()=>{for(let n=1;n<40;n++)for(let d=1;d<40;d++){const x=n/d;if(Math.abs(1/(1+1/(2+1/x))-8/11)<1e-12)return{value:x};}},
  'Q-ARI-0040': q=>one(q,100*(100*1.5*0.8/100-1)),
  'Q-ARI-0041': ()=>{const s=[];for(let p=1;p<100;p++)s.push({p});return qc(s,o=>200*(1+o.p/100)*(1-o.p/100),()=>200);},
  'Q-ARI-0042': q=>{for(let k=1;k<200;k++)if(5*k-12===3*k+12)return one(q,8*k);},
  'Q-ARI-0043': q=>{const x=Math.log2(3),y=Math.log2(5);return one(q,2**(2*x+y-1));},
  'Q-ARI-0044': ()=>qc([{}],()=>Math.sqrt(50)+Math.sqrt(18),()=>Math.sqrt(128)),
  'Q-ARI-0045': q=>one(q,String(5n**21n*2n**18n).length),
  'Q-ARI-0046': ()=>{const s=[];for(let k=-400;k<=400;k++){const x=k/4;if(Math.abs(Math.abs(x-4)-3*Math.abs(x))<1e-12)s.push({x});}return qc(s,o=>o.x,()=>0);},
  'Q-ARI-0047': q=>many(q,x=>Math.abs(x+2)+Math.abs(x-4)===6),
  'Q-ARI-0048': ()=>{const s=[];for(let x=1;x<40;x++)for(let y=x+1;y<40;y++)s.push({x:x/40,y:y/40});return qc(s,o=>o.x/o.y,o=>o.x*o.y);},
  'Q-ARI-0049': ()=>{const a=[3,5];while(a.length<100)a.push(a[a.length-1]-a[a.length-2]);return a[99];},
  'Q-ARI-0050': ()=>{let s=0;for(let i=1;i<=200;i++)if(i%3===0&&i%6)s+=i;return s;},
  'Q-ARI-0051': ()=>{const s=[];for(let k=1;k<20;k++){const d=[0,k,k+3,2*k+7],f=4/sd(d),S=d.map(x=>x*f);s.push({T:S.map(x=>-2*x+5)});}return qc(s,o=>sd(o.T),()=>8);},
  'Q-ARI-0052': q=>closest(q,2000*(1-Phi(1))),
  'Q-ARI-0053': ()=>Number(2n**50n%7n),
  'Q-ALG-0034': ()=>{const f=x=>(2*x-1)/3-(x+2)/4-2;let a=-100,b=100;for(let i=0;i<200;i++){const m=(a+b)/2;f(m)<0?a=m:b=m;}return Math.round(a*1e6)/1e6;},
  'Q-ALG-0035': ()=>{const s=[];for(let y=-10;y<=10;y+=0.5)s.push({x:(5*y+10)/5,y});return qc(s,o=>o.x-o.y,()=>2);},
  'Q-ALG-0036': q=>many(q,k=>k<0&&k*k-144===0)[0],
  'Q-ALG-0037': ()=>{const d=Math.sqrt(33),r=(7+d)/2,s=(7-d)/2;return Math.round((r*r+s*s)*1e9)/1e9;},
  'Q-ALG-0038': q=>many(q,k=>36-4*k>0),
  'Q-ALG-0039': ()=>qc(xs(x=>x*x>x),s=>s.x,()=>1),
  'Q-ALG-0040': q=>{let m=-1;for(let x=-2;x<=5;x+=0.25)for(let y=-4;y<=3;y+=0.25)m=Math.max(m,(x-y)**2);return one(q,m);},
  'Q-ALG-0041': ()=>{const t=Array(6).fill(true);for(let a=-8;a<0;a+=0.25)for(let b=0.25;b<-a;b+=0.25)[a+b<0,a*b<0,a*a>b*b,1/a>1/b,a/b<-1,b-a<0].forEach((v,i)=>{if(!v)t[i]=false;});return t.map((v,i)=>v?letter(i):null).filter(Boolean);},
  'Q-ALG-0042': ()=>{for(let x=-50;x<=50;x+=0.5){const y=14-x,z=21-y;if(x+z===17)return x+y+z;}},
  'Q-ALG-0043': q=>many(q,k=>3*-10-k*6===0&&3*5-6*8!==0)[0],
  'Q-ALG-0044': q=>{const f=x=>x*x-4*x,g=[a=>-8,a=>2*a-8,a=>4*a-8,a=>4*a,a=>4*a+8];return letter(g.findIndex(h=>[-3,0,1,2.5,7].every(a=>Math.abs(h(a)-(f(a+1)-f(a-1)))<1e-9)));},
  'Q-ALG-0045': ()=>{for(let a=-20;a<=20;a++)for(let b=-50;b<=50;b++)if(2*a+b===7&&5*a+b===16)return -4*a+b;},
  'Q-ALG-0046': q=>many(q,k=>Math.abs((k-5)/6-(-6/3))<1e-9)[0],
  'Q-ALG-0047': ()=>shoelace([[-3,0],[6,0],[0,6]].filter(([x,y])=>[y===2*x+6,y===-x+6,y===0].filter(Boolean).length===2)),
  'Q-ALG-0048': ()=>{const f=x=>(x-3)**2-4,r=[];for(let x=-20;x<=20;x++)if(f(x)===0)r.push(x);return r.length===2?qc([{}],()=>r[0]*r[1],()=>f(0)):'?';},
  'Q-ALG-0049': q=>q.choices.map((c,i)=>{const m=c.replace(/−/g,'-').match(/\((-?\d+), (-?\d+)\)/);return (m[1]-1)**2+(+m[2]+2)**2===25?letter(i):null;}).filter(Boolean),
  'Q-ALG-0050': q=>{const T=300/100;return one(q,300-(45+55)*(T-1));},
  'Q-ALG-0051': ()=>{let done=0,min=0;while(done<60*60-1e-9){done+=min<240?6:8;min++;}return min/60;},
  'Q-ALG-0052': ()=>{for(let b=1;b<30;b+=0.5)for(let c=0;c<b;c+=0.5)if(24/(b-c)===3&&24/(b+c)===2)return qc([{c}],s=>s.c,()=>2.5);},
  'Q-ALG-0053': q=>many(q,x=>Math.abs((60-x)*0.3/60-0.2)<1e-9)[0],
  'Q-ALG-0054': ()=>{for(let n=1;n<100;n++)for(let o=1;o<100;o++)if(2*n===3*o&&4*(n+8)===5*(o+8))return n;},
  'Q-ALG-0055': q=>one(q,Math.round((60*1.4+40*0.75-100)*1e6)/1e6),
  'Q-ALG-0056': ()=>{const s=[];for(let P=1;P<2000;P+=333)for(let r=0.5;r<60;r+=3.5)s.push({P,r});return qc(s,o=>o.P*(1+o.r/100)**2-o.P,o=>2*o.P*o.r/100);},
  'Q-ALG-0057': ()=>{const s=[];for(let x=-20;x<=20;x++)for(let y=-20;y<=20;y++)if(x*x-5*x+6===0&&y*y-7*y+12===0)s.push({x,y});return qc(s,o=>o.x,o=>o.y);},
  'Q-ALG-0058': q=>one(q,ints(-100,100).filter(({x})=>(x-2)*(x+5)<=0&&x*x>4).length),
  'Q-ALG-0059': q=>many(q,x=>Math.abs(Math.abs(x-1)-x+1)<1e-9),
  'Q-GEO-0030': q=>{let a=0,b=100;for(let i=0;i<200;i++){const m=(a+b)/2;Math.sqrt(m*m-m*m/4)<9?a=m:b=m;}return one(q,a*9/2);},
  'Q-GEO-0031': ()=>qc([{}],()=>Math.acos((36+49-100)/(2*6*7))*180/Math.PI,()=>90),
  'Q-GEO-0032': ()=>{const B=[-3,-10],C=[7,-10],k=0.4,D=B.map(v=>v*k),E=C.map(v=>v*k);const t=shoelace([[0,0],D,E]);return Math.round(shoelace([D,B,C,E])*12/t*1e6)/1e6;},
  'Q-GEO-0033': ()=>Math.sqrt(625-(Math.sqrt(625-49)-4)**2)-7,
  'Q-GEO-0034': q=>many(q,x=>x>3&&x<13&&[[5,8,x],[5,x,8],[8,x,5]].every(([a,b,c])=>(a*a+b*b-c*c)/(2*a*b)>1e-9)),
  'Q-GEO-0035': ()=>{const s=[];for(let ax=-5;ax<9;ax+=1.5)for(let ay=1;ay<9;ay+=2)for(let k=1;k<4;k++)s.push({A:[ax,ay],k});return qc(s,o=>shoelace([o.A,[0,0],[2*o.k,0]]),o=>2*shoelace([o.A,[2*o.k,0],[3*o.k,0]]));},
  'Q-GEO-0036': q=>{let s=0;const n=200000,a=0,b=6;for(let i=0;i<n;i++){const x=(i+.5)*6/n;s+=(Math.sqrt(36-x*x)-(6-x))*6/n;}return closest(q,s);},
  'Q-GEO-0037': q=>one(q,[1,3,6,15].map(r=>Math.PI*((r*r+64)-r*r)).reduce((a,b)=>Math.abs(a-b)<1e-9?a:NaN)),
  'Q-GEO-0038': ()=>{const d=Math.hypot(5,12);let m=1e9;for(let i=0;i<3600;i++){const t=i*Math.PI/1800;m=Math.min(m,Math.hypot(5*Math.cos(t)-d,5*Math.sin(t)));}return Math.round(m*1e9)/1e9;},
  'Q-GEO-0039': ()=>qc(ints(1,50),s=>s.x*s.x/(4*Math.PI),s=>(s.x/4)**2),
  'Q-GEO-0040': q=>one(q,72/360*2*Math.PI*10+20),
  'Q-GEO-0041': q=>{const a=10,b=24,c=26,s=30,K=Math.sqrt(s*(s-a)*(s-b)*(s-c)),R=a*b*c/(4*K);return one(q,Math.PI*R*R-K);},
  'Q-GEO-0042': ()=>{const p=Math.round((Math.PI*6*6*7.5/(Math.PI*25*10)-1)*1e6)/1e4;return ({'-10':'A','-5':'B','0':'C','8':'D','15':'E'})[p]||'?'+p;},
  'Q-GEO-0043': ()=>{let v=0;const n=20000;for(let i=0;i<n;i++){const z=-3+(i+.5)*6/n;v+=Math.PI*(9-z*z)*6/n;}return Math.round(v/(Math.PI*16)*1e5)/1e5;},
  'Q-GEO-0044': ()=>{const s=[];for(let a=1;a<=24;a++)for(let b=1;b<=24;b++)if(24%(a*b)===0)s.push({a,b,c:24/a/b});return qc(s,o=>2*(o.a*o.b+o.b*o.c+o.a*o.c),()=>52);},
  'Q-GEO-0045': q=>{let lo=0,hi=10;for(let i=0;i<200;i++){const m=(lo+hi)/2;Math.PI*m*m*7/3<Math.PI*7?lo=m:hi=m;}return one(q,lo);},
  'Q-GEO-0046': ()=>{let n=3;while((n-2)*180!==1800)n++;return subsets(n,2).filter(([a,b])=>{const d=b-a;return d!==1&&d!==n-1;}).length;},
  'Q-GEO-0047': q=>{const t=150*Math.PI/180,u=[6*Math.cos(t),6*Math.sin(t)];return one(q,shoelace([[0,0],[10,0],[10+u[0],u[1]],u]));},
  'Q-GEO-0048': q=>many(q,p=>divisors(48).some(d=>2*(d+48/d)===p)),
  'Q-GEO-0049': ()=>{for(let x=0;x<90;x+=0.5){const A=2*x,B=3*x+10,C=180-130;if(A+B+C===180)return B;}},
  'Q-GEO-0050': ()=>qc([{}],()=>{const m=30*6,h=(3*60+30)*0.5,d=Math.abs(m-h);return Math.min(d,360-d);},()=>90),
  'Q-GEO-0051': ()=>{const s=[];for(let d=10;d<=170;d+=10)s.push({t:d*Math.PI/180});return qc(s,o=>shoelace([[0,0],[5,0],[5+5*Math.cos(o.t),5*Math.sin(o.t)],[5*Math.cos(o.t),5*Math.sin(o.t)]]),()=>25);},
  'Q-GEO-0052': ()=>{const m=P=>P.map((p,i)=>{const r=P[(i+1)%4];return[(p[0]+r[0])/2,(p[1]+r[1])/2];}),s=[[0,0],[4,0],[4,4],[0,4]];return{value:shoelace(m(m(s)))/shoelace(s)};},
  'Q-DAT-0034': ()=>{let m=0;for(let a=1;a<=14;a++)for(let b=a;b<=14;b++)for(let d=14;d<=60;d++){const e=60-a-b-14-d;if(e>=d)m=Math.max(m,e);}return m;},
  'Q-DAT-0035': ()=>{const s=[[7,8,9,10,11,12,13],[1,2,3,10,11,12,13],[7,8,9,10,11,12,100]].filter(l=>median(l)===10&&new Set(l).size===7).map(l=>({l}));return qc(s,o=>mean(o.l),()=>10);},
  'Q-DAT-0036': q=>{const p=Array.from({length:400},(_,i)=>(i+.5)/4);return one(q,p.filter(x=>x>70&&x<85).length);},
  'Q-DAT-0037': ()=>{const d=Array.from({length:20},(_,i)=>i*i+i/7+1),e=d.map(x=>3*x+10),r=a=>Math.max(...a)-Math.min(...a),iq=a=>{const s=a.slice().sort((x,y)=>x-y);return median(s.slice(10))-median(s.slice(0,10));};return [mean,median,r,iq,sd].map((f,i)=>Math.abs(f(e)-3*f(d))<1e-9?letter(i):null).filter(Boolean);},
  'Q-DAT-0038': ()=>{for(let n=1;n<=60;n++)for(let m=0;m<=n;m++)if(90*m+50*(n-m)===58*n)return{value:m/n};},
  'Q-DAT-0039': ()=>{for(let x=0;x<=200;x+=0.5)if((4*78+2*x)/6===82)return x;},
  'Q-DAT-0040': ()=>{for(let t=0;t<=80;t++){const one=80-20-t;if(one>=0&&one+2*20+3*t===45+40+35)return t;}},
  'Q-DAT-0041': q=>many(q,b=>70-b>=0&&60-b>=0&&100-(70+60-b)>=0),
  'Q-DAT-0042': q=>{const P=a=>a.length<2?[a]:a.flatMap((x,i)=>P([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));return one(q,P([...'GRADE']).filter(p=>Math.abs(p.indexOf('A')-p.indexOf('E'))>1).length);},
  'Q-DAT-0043': ()=>subsets(7,4).filter(s=>!(s.includes(0)&&s.includes(1))).length,
  'Q-DAT-0044': ()=>qc([{}],()=>subsets(10,2).length,()=>subsets(10,2).filter(([a,b])=>b-a>1&&b-a<9).length),
  'Q-DAT-0045': q=>{let n=0;for(let i=0;i<10;i++)for(let j=0;j<10;j++)if((i<7)!==(j<4))n++;return one(q,n/100);},
  'Q-DAT-0046': ()=>{const s=[];for(let b=0;b<=10;b++)if(7-b>=0&&5-b>=0&&10-(12-b)>=0)s.push({b:b/10});return qc(s,o=>o.b,()=>0.2);},
  'Q-DAT-0047': ()=>{let n=0;for(let a=1;a<7;a++)for(let b=1;b<7;b++)if((a+b)%4===0)n++;return{value:n/36};},
  'Q-DAT-0048': q=>{const d=[10,12,14,16,18];return many(q,x=>sd(d.concat(x))<sd(d)-1e-9);},
  'Q-DAT-0049': ()=>{const v=chart('CH-ENG').parts[0].series[0].values,p=v.slice(1).map((x,i)=>x/v[i]-1);return letter(p.indexOf(Math.max(...p)));},
  'Q-DAT-0050': ()=>{const p=chart('CH-ENG').parts,s=p[0].series[0].values[5]*p[1].slices.find(x=>x.label==='Solar').value/100;return Math.round(s/1.6*1e9)/1e9;},
  'Q-DAT-0051': q=>{const p=chart('CH-ENG').parts;return q.choices.map((c,i)=>p[1].slices.find(s=>s.label===c).value/100*p[0].series[0].values[5]>40?letter(i):null).filter(Boolean);},
  'Q-DAT-0052': ()=>{const v=chart('CH-ENG').parts[0].series[0].values;return qc([{}],()=>mean(v),()=>median(v));},
  'Q-DAT-0053': q=>{const p=chart('CH-ENG').parts,T=p[0].series[0].values[5],c=p[1].slices.find(s=>s.label==='Coal').value/100*T;return closest(q,c*0.8/(T*1.1)*100);},
  'Q-DAT-0054': ()=>{const s=chart('CH-ENG').parts[1].slices,o=s.filter(x=>x.label!=='Gas'&&x.label!=='Coal');return{value:s.find(x=>x.label==='Hydro').value/sum(o.map(x=>x.value))};},
  'Q-DAT-0055': q=>{const r=SHOP();return closest(q,100*r[2].n*r[2].v/sum(r.map(x=>x.n*x.v)));},
  'Q-DAT-0056': q=>{const r=SHOP();return closest(q,sum(r.map(x=>x.n*x.r))/sum(r.map(x=>x.n)));},
  'Q-DAT-0057': ()=>SHOP().map((x,i)=>x.n*x.r/100>250?letter(i):null).filter(Boolean),
  'Q-DAT-0058': ()=>{const r=SHOP(),v=r[3].n*r[3].v/r[0].n;return Math.round((v/r[0].v-1)*1e8)/1e6;},
  'Q-DAT-0059': q=>{const r=SHOP();return one(q,Math.round(sum(r.map(x=>x.n*x.v))/sum(r.map(x=>x.n))));},
  'Q-DAT-0060': ()=>{const r=SHOP(),k=x=>x.n*x.v*(100-x.r)/100;return qc([{}],()=>k(r[1]),()=>k(r[3]));},
  'Q-DAT-0061': ()=>{const c=chart('CH-ENROL').series.map(s=>s.values),f=i=>100*c[1][i]/(c[0][i]+c[1][i]+c[2][i]);return Math.round((f(3)-f(0))*1e9)/1e9;},
  'Q-DAT-0062': q=>{const c=chart('CH-ENROL').series.map(s=>s.values),f=i=>c[0][i]/(c[0][i]+c[1][i]+c[2][i]);return one(q,Math.round((1-f(3)/f(0))*1e8)/1e6);},
  'Q-DAT-0063': ()=>{const s=chart('CH-ENROL').series;return qc([{}],()=>s[2].values[2]/s[2].values[1],()=>s[1].values[2]/s[1].values[0]);},
  'Q-DAT-0064': ()=>{const c=chart('CH-ENROL').series.map(s=>s.values);return[0,1,2,3].map(i=>3*c[2][i]>=c[0][i]+c[1][i]+c[2][i]?letter(i):null).filter(Boolean);},
  'Q-DAT-0065': ()=>{const c=chart('CH-ENROL').series.map(s=>s.values[3]);return{value:(c[0]*40+c[1]*30+c[2]*10)/100/sum(c)};},
  'Q-DAT-0066': ()=>{const v=chart('CH-COMM').series[0].values,l=v.flatMap((n,i)=>Array(n).fill(i));return l[74]===l[75]?letter(l[74]-1):'?';},
  'Q-DAT-0067': ()=>{const v=chart('CH-COMM').series[0].values;return sum(v.map((n,i)=>n*(10*i+9)))/sum(v);},
  'Q-DAT-0068': ()=>{const l=chart('CH-COMM').series[0].values.flatMap((n,i)=>Array(n).fill(10*i)),b=l.filter(x=>x>=30);return{value:b.filter(x=>x>=50).length/b.length};},
  'Q-DAT-0069': ()=>{const s=[],n=chart('CH-COMM').series[0].values.length;for(let a=0;a<=9;a++)for(let b=10*(n-1);b<10*n;b++)s.push({r:b-a});return qc(s,o=>o.r,()=>59);},
  'Q-DAT-0070': q=>{const l=chart('CH-COMM').series[0].values.flatMap((n,i)=>Array(n).fill(10*i)),lo=l.slice(75)[37];return many(q,x=>x>=lo&&x<=lo+9);},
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
G.questions.concat(G.diagnostic.questions).filter(q => q.section === 'quant' && !checks[q.id]).forEach(q => { console.log('NO CHECK', q.id); bad++; });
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
