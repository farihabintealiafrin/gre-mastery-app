#!/usr/bin/env node
/* scripts/validate-data.js — checks every data file against its schema.
   Usage: node scripts/validate-data.js        (exit code 1 on any failure)
   Loads the same <script> files as index.html, in order, into a sandbox. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const dataFiles = [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]);
const sandbox = { console };
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const errors = [];
const warn = [];
const planInfo = {};
for (const f of dataFiles) {
  const full = path.join(root, f);
  if (!fs.existsSync(full)) { errors.push(`index.html references missing file ${f}`); continue; }
  try { vm.runInContext(fs.readFileSync(full, 'utf8'), sandbox, { filename: f }); }
  catch (e) { errors.push(`${f}: ${e.message}`); }
}
vm.runInContext(fs.readFileSync(path.join(root, 'js/schema.js'), 'utf8'), sandbox, { filename: 'js/schema.js' });
const G = sandbox.GRE, S = G.Schema, tax = G.taxonomy;

// ---- mistake tags: every tag needs its texts and kind
[].concat(tax.mistakeTags.quant, tax.mistakeTags.verbal, tax.mistakeTags.both).forEach(t => {
  ['fixes', 'tagHelp', 'reviewPrompts'].forEach(k => { if (!tax[k][t]) errors.push(`tag "${t}": missing in taxonomy.${k}`); });
  if (['process', 'knowledge', 'timing'].indexOf(tax.tagKinds[t]) < 0) errors.push(`tag "${t}": tagKinds must be process|knowledge|timing`);
});
// ---- passages
const passages = {};
(G.passages || []).forEach(p => {
  S.validatePassage(p).forEach(e => errors.push(`passage ${p.id}: ${e}`));
  if (passages[p.id]) errors.push(`duplicate passage id ${p.id}`);
  passages[p.id] = p;
});
// ---- questions
const diag = (G.diagnostic && G.diagnostic.questions) || [];
const allQ = (G.questions || []).concat(diag);
const ids = {};
allQ.forEach(q => {
  S.validateQuestion(q, { taxonomy: tax, passages }).forEach(e => errors.push(`${q.id}: ${e}`));
  if (ids[q.id]) errors.push(`duplicate question id ${q.id}`); ids[q.id] = 1;
  if (q.chartId && !(G.charts || []).some(c => c.id === q.chartId)) errors.push(`${q.id}: chart ${q.chartId} not found`);
  if (q.trap && q.format === 'qc' && !q.plugTable) errors.push(`${q.id}: trap QC needs a plugTable`);
  if (q.plugTable) {
    const xs = q.plugTable.rows.map(r => String(r[0]));
    if (q.plugTable.rows.length < 5) errors.push(`${q.id}: plugTable needs the full plug-in set`);
    if (!q.plugTable.breaks) errors.push(`${q.id}: plugTable needs "breaks" (which case breaks the pattern)`);
  }
});
Object.values(passages).forEach(p => { if (!allQ.some(q => q.passageId === p.id)) warn.push(`passage ${p.id} has no questions`); });
// ---- lessons
const lessons = G.lessons || [];
const lids = {};
lessons.forEach(l => { S.validateLesson(l).forEach(e => errors.push(`lesson ${l.id}: ${e}`)); if (lids[l.id]) errors.push(`duplicate lesson ${l.id}`); lids[l.id] = 1; });
for (const sec of Object.keys(tax.curriculum)) for (const d of Object.keys(tax.curriculum[sec].domains)) for (const st of Object.keys(tax.curriculum[sec].domains[d].subtopics)) {
  if (lessons.length && !lessons.some(l => l.subtopic === st)) errors.push(`no lesson for subtopic ${sec}/${d}/${st}`);
}
// ---- vocab
const words = G.vocab || [];
const wseen = {};
words.forEach(w => { S.validateWord(w).forEach(e => errors.push(`word "${w.word}": ${e}`)); if (wseen[w.word]) errors.push(`duplicate word ${w.word}`); wseen[w.word] = 1; });
(G.roots || []).forEach(r => { if (!r.root || !r.meaning || !Array.isArray(r.examples) || r.examples.length < 2) errors.push(`root ${r.root}: needs root, meaning, 2+ examples`); });
(G.confusables || []).forEach((c, i) => {
  if (!Array.isArray(c.pair) || c.pair.length !== 2 || !c.defs || !c.hook || !c.quiz) errors.push(`confusable #${i}: needs pair, defs, hook, quiz`);
  else if (c.pair.indexOf(c.quiz.answer) < 0) errors.push(`confusable ${c.pair}: quiz answer must be one of the pair`);
});
(G.sentenceFit || []).forEach((x, i) => {
  if (!x.id || !x.sentence || !Array.isArray(x.options) || x.options.length !== 2 || x.options.indexOf(x.answer) < 0 || !x.why) errors.push(`sentence-fit ${x.id || i}: needs id, sentence, 2 options, answer in options, why`);
  if (x.sentence && x.sentence.indexOf('___') < 0) errors.push(`sentence-fit ${x.id}: sentence needs ___ blank`);
});
// ---- AWA
(G.awaPrompts || []).forEach(p => { ['id', 'prompt', 'instructions', 'outline', 'nuance', 'counter', 'scoring'].forEach(k => { if (!p[k]) errors.push(`AWA ${p.id}: missing ${k}`); }); });
// ---- plan: every length the app offers must build cleanly
if (G.buildPlan) {
  const allBooks = (G.books || []).map(b => b.id);
  // ---- books: every key in the book map must name a known book; one quant entry per Quant module
  const known = new Set(allBooks);
  const bm = G.bookMap || {};
  if (!G.books || !G.books.length) errors.push('data/books.js: GRE.books missing');
  (bm.quant || []).forEach((m, i) => Object.keys(m).forEach(k => { if (!known.has(k)) errors.push(`bookMap.quant[${i}]: unknown book "${k}"`); }));
  ['verbal'].forEach(g => Object.keys(bm[g] || {}).forEach(sk => Object.keys(bm[g][sk]).forEach(k => { if (!known.has(k)) errors.push(`bookMap.${g}.${sk}: unknown book "${k}"`); })));
  ['hardQuant', 'hardVerbal', 'awa', 'vocab'].forEach(g => Object.keys(bm[g] || {}).forEach(k => { if (!known.has(k)) errors.push(`bookMap.${g}: unknown book "${k}"`); }));
  Object.values(G.bookPriority || {}).forEach(list => list.forEach(k => { if (!known.has(k)) errors.push(`bookPriority: unknown book "${k}"`); }));
  // Each length is checked with no books, with every book, and with only the ETS books.
  const bookSets = [[], allBooks, allBooks.filter(b => /^ets-/.test(b))];
  (G.planLengths || []).forEach(o => bookSets.forEach((bs, bi) => {
    const P = G.buildPlan(o.weeks, { books: bs }), days = [].concat(...P.weeks.map(w => w.days));
    const ids = new Set();
    days.forEach(d => (d.tasks || []).forEach(t => { if (ids.has(t.id)) errors.push(`plan ${o.weeks}w (books set ${bi}): duplicate task id ${t.id}`); ids.add(t.id); if (t.kind === 'book' && !known.has(t.book)) errors.push(`plan ${o.weeks}w ${t.id}: book task without a known book`); }));
    if (bi === 0 && days.some(d => d.tasks.some(t => t.kind === 'book'))) errors.push(`plan ${o.weeks}w: book tasks appear with no books owned`);
    if (bi === 1 && !days.some(d => d.tasks.some(t => t.kind === 'book'))) errors.push(`plan ${o.weeks}w: no book tasks with every book owned`);
    if (bi === 1) {
      // ticking books on must not shift the ids of the ordinary tasks
      const plain = G.buildPlan(o.weeks, { books: [] }), pd = [].concat(...plain.weeks.map(w => w.days));
      pd.forEach((d, i) => { const a = d.tasks.map(t => t.id).join('|'), b2 = days[i].tasks.filter(t => t.kind !== 'book').map(t => t.id).join('|'); if (a !== b2) errors.push(`plan ${o.weeks}w ${d.id}: non-book tasks change when books are owned`); });
    }
    if (bi) return;
    if (P.weeks.length !== o.weeks) errors.push(`plan ${o.weeks}w: built ${P.weeks.length} weeks`);
    if (days.length !== o.weeks * 7) errors.push(`plan ${o.weeks}w: ${days.length} days (expected ${o.weeks * 7})`);
    days.forEach((d, i) => {
      if (d.day !== i + 1) errors.push(`plan ${o.weeks}w: day numbering gap at ${d.id}`);
      if (!d.tasks || !d.tasks.length) errors.push(`plan ${o.weeks}w ${d.id}: no tasks`);
      (d.tasks || []).forEach(t => { if (!t.id || !t.text) errors.push(`plan ${o.weeks}w ${d.id}: task missing id/text`); });
      if ((i + 1) % 7 === 0 && i + 1 < days.length && d.type !== 'deload') errors.push(`plan ${o.weeks}w: day ${i + 1} should be a de-load day`);
    });
    const tail = days.slice(-3).map(d => d.type).join(',');
    if (tail !== 'winddown,winddown,deload') errors.push(`plan ${o.weeks}w: last three days must be wind-down, wind-down, rest (got ${tail})`);
    if (days.slice(-3).some(d => d.tasks.some(t => /simulation|mock/i.test(t.text) && t.kind === 'test'))) errors.push(`plan ${o.weeks}w: full mock in the final three days`);
    planInfo[o.weeks + 'w'] = `${days.length} days, ${days.reduce((n, d) => n + d.tasks.length, 0)} tasks; with every book: ${[].concat(...G.buildPlan(o.weeks, { books: allBooks }).weeks.map(w => w.days)).reduce((n, d) => n + d.tasks.filter(t => t.kind === 'book').length, 0)} book tasks`;
  }));
} else errors.push('data/plan.js: GRE.buildPlan missing');

// ---- advice page
(G.advice.groups || []).forEach(g => g.items.forEach(x => { if (!x.t || !x.d || (x.link && !x.label) || (x.url && !x.src)) errors.push(`advice "${x.t || g.title}": needs t, d, and a label for each link`); }));
G.advice.next.forEach(n => { if (!n.when || !n.text || !n.link || !n.label) errors.push(`advice next step "${n.when}": needs when, text, link, label`); });

// ---- summary
const bank = G.questions || [];
const by = (arr, f) => arr.reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {});
const quant = bank.filter(q => q.section === 'quant'), verbal = bank.filter(q => q.section === 'verbal');
const diff = by(bank, q => q.difficulty <= 2 ? '1-2' : q.difficulty === 3 ? '3' : '4-5');
const pct = n => bank.length ? Math.round(100 * n / bank.length) + '%' : '0%';
const fmts = by(bank, q => q.format);
const counts = {
  questions: bank.length, quant: quant.length, verbal: verbal.length,
  quantByDomain: by(quant, q => q.domain), verbalByDomain: by(verbal, q => q.domain),
  formats: fmts, trapQC: bank.filter(q => q.trap && q.format === 'qc').length,
  dataInterpretation: bank.filter(q => q.chartId).length, chartSets: (G.charts || []).length,
  passages: Object.keys(passages).filter(id => bank.some(q => q.passageId === id)).length,
  argumentPassages: Object.values(passages).filter(p => p.type === 'argument' && bank.some(q => q.passageId === p.id)).length,
  difficulty: { '1-2': `${diff['1-2'] || 0} (${pct(diff['1-2'] || 0)})`, '3': `${diff['3'] || 0} (${pct(diff['3'] || 0)})`, '4-5': `${diff['4-5'] || 0} (${pct(diff['4-5'] || 0)})` },
  diagnostic: by(diag, q => q.domain), lessons: lessons.length, words: words.length, roots: (G.roots || []).length,
  plans: planInfo, sentenceFit: (G.sentenceFit || []).length, confusables: (G.confusables || []).length, awaPrompts: (G.awaPrompts || []).length
};
console.log(JSON.stringify(counts, null, 2));
warn.forEach(w => console.log('WARN  ' + w));
if (errors.length) { errors.forEach(e => console.log('FAIL  ' + e)); console.log(`\n${errors.length} failure(s).`); process.exit(1); }
console.log('\nAll data files valid.');
