#!/usr/bin/env node
/* qa-e2e.js — headless browser QA (needs Playwright: `npm i -D playwright` or a global install).
   Clicks through every page, then tests: Test Mode review counts, Transfer Display, fraction entry,
   multi-select scoring (no partial credit), auto-submit at 0:00, adaptive Section 2 (both routes),
   AWA auto-submit, and an export → clear storage → import round trip. Exit code 1 on any failure.
   Usage: node scripts/qa-e2e.js */
'use strict';
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.error('Playwright is not installed: npm i -D playwright'); process.exit(2); }
const url = 'file://' + path.join(__dirname, '..', 'index.html');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '  ' + info : '')); if (!ok) fails.push(name); };

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('dialog', d => d.dismiss());
  await p.goto(url);
  const go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(250); };
  const leave = async () => { await p.evaluate(() => { if (GRE.activeSession && GRE.activeSession.abort) GRE.activeSession.abort(); GRE.activeSession = null; }); };

  /* 1. every page */
  const routes = ['#/dashboard', '#/plan', '#/plan/1', '#/plan/4', '#/plan/8', '#/plan/checkpoint', '#/plan/diagnostic', '#/learn', '#/learn?s=verbal', '#/learn?s=awa',
    '#/learn/L-ARI-07', '#/learn/L-RC-07', '#/learn/L-AWA-04', '#/practice', '#/simulator', '#/vocab/study', '#/vocab/browse', '#/vocab/roots', '#/vocab/games', '#/vocab/nuance',
    '#/vocab/confusables', '#/awa/write', '#/awa/prompts', '#/awa/essays', '#/awa/guide', '#/errors', '#/progress', '#/help'];
  for (const r of routes) {
    await go(r);
    const t = await p.$eval('#main', e => e.innerText);
    check('page ' + r, t.length > 40 && !/Something went wrong|Page not found/.test(t));
  }
  const lessonIds = await p.evaluate(() => GRE.Data.lessons.map(l => l.id));
  for (const id of lessonIds) { await p.evaluate(h => { location.hash = h; }, '#/learn/' + id); await p.waitForTimeout(40); }
  check('all ' + lessonIds.length + ' lessons render', !(await p.$eval('#main', e => /Something went wrong/.test(e.innerText))));

  /* 2. Test Mode mechanics on real bank questions */
  const ids = await p.evaluate(() => {
    const Q = GRE.Data.questions;
    const num = Q.find(q => q.format === 'numeric' && Number.isInteger(q.answer) && q.answer > 0 && !q.unitBefore);
    const fr = Q.find(q => q.format === 'numeric-fraction');
    const mm = Q.find(q => q.format === 'mc-multi');
    const qcq = Q.find(q => q.format === 'qc');
    const se = Q.find(q => q.format === 'se');
    return { num: num.id, numAns: num.answer, fr: fr.id, frAns: fr.answer, mm: mm.id, mmAns: mm.answer, qc: qcq.id, se: se.id };
  });
  await go('#/practice?ids=' + [ids.num, ids.fr, ids.mm, ids.qc, ids.se].join(',') + '&mode=test&minutes=1');
  // Q1 numeric via calculator Transfer Display
  await p.click('[data-b="calc"]');
  for (const ch of String(ids.numAns)) await p.click('.calc [data-k="' + ch + '"]');
  await p.click('.calc-transfer');
  check('Transfer Display fills numeric entry', (await p.inputValue('.num-input')) === String(ids.numAns), await p.inputValue('.num-input'));
  check('calculator order of operations 2+3×4=14', (await p.evaluate(() => GRE.Calculator.run(['2', '+', '3', '×', '4', '=']))) === '14');
  check('calculator divide by zero shows Error', /Error/i.test(await p.evaluate(() => GRE.Calculator.run(['1', '÷', '0', '=']))));
  await p.click('.calc [data-k="close"]');
  await p.keyboard.press('n');
  // Q2 fraction: enter an equivalent, unreduced fraction
  await p.fill('.num-n', String(ids.frAns.num * 3)); await p.fill('.num-d', String(ids.frAns.den * 3)); await p.click('.testbody'); await p.keyboard.press('n');
  // Q3 multi: select the correct set
  for (const l of ids.mmAns) await p.click('.choice[data-letter="' + l + '"]');
  await p.keyboard.press('m'); await p.keyboard.press('n');
  // Q4 QC left unanswered; Q5 SE with only one choice = incomplete
  await p.keyboard.press('n');
  await p.click('.choice[data-letter="A"]');
  await p.keyboard.press('r'); await p.waitForTimeout(150);
  const review = await p.$eval('.testbody', e => e.innerText);
  check('review screen counts unanswered/marked/incomplete', /Not answered/i.test(review) && /Marked/i.test(review) && /Incomplete/i.test(review), review.replace(/\s+/g, ' ').slice(0, 160));
  check('multi-select scoring: exact set correct, partial wrong, superset wrong', await p.evaluate(mm => {
    const q = GRE.Data.byId[mm.id], E = GRE.Engine, L = 'ABCDEF'.slice(0, q.choices.length).split('');
    const extra = L.find(x => q.answer.indexOf(x) < 0);
    return E.score(q, q.answer.slice()) === true && E.score(q, q.answer.slice(0, 1)) === (q.answer.length === 1) && E.score(q, q.answer.concat([extra])) === false;
  }, { id: ids.mm }));
  check('fraction scoring accepts equivalents and rejects others', await p.evaluate(id => { const q = GRE.Data.byId[id], E = GRE.Engine; return E.score(q, { num: q.answer.num * 4, den: q.answer.den * 4 }) && !E.score(q, { num: q.answer.num + 1, den: q.answer.den }); }, ids.fr));
  // auto-submit at 0:00
  await p.evaluate(() => GRE.activeSession.setElapsed(59)); await p.waitForTimeout(2500);
  const res = await p.$eval('#main', e => e.innerText);
  check('auto-submit at 0:00', /Auto-submitted at 0:00/.test(res));
  const att = await p.evaluate(() => GRE.State.data.attempts.slice(-5).map(a => a.qid + ':' + a.correct));
  check('scored: numeric, fraction, multi correct; QC, SE incomplete wrong', att.join(' ') === [ids.num + ':true', ids.fr + ':true', ids.mm + ':true', ids.qc + ':false', ids.se + ':false'].join(' '), att.join(' '));

  /* 3. adaptive Section 2: all wrong on Section 1 → easier pool; all right → harder pool */
  async function fullSim(correctS1) {
    await go('#/simulator'); await go('#/simulator/full');
    await p.click('#simGo'); await p.waitForTimeout(250);
    await p.evaluate(() => GRE.activeSession.finish(false)); await p.waitForTimeout(250);
    const info = [];
    for (let s = 0; s < 4; s++) {
      await p.click('#simNext'); await p.waitForTimeout(250);
      info.push(await p.evaluate(c => {
        const ss = GRE.activeSession, t = document.querySelector('.t-title').innerText, s1 = /Section 1/.test(t);
        const avg = ss.questions.reduce((a, q) => a + q.difficulty, 0) / ss.questions.length;
        ss.questions.forEach((q, i) => { if (s1 && c) ss.state[i].r = q.answer; });
        const out = { t, n: ss.questions.length, avg }; ss.finish(); return out;
      }, correctS1));
      await p.waitForTimeout(250);
    }
    return { info, route: await p.evaluate(() => GRE.Simulator.current.route) };
  }
  const hard = await fullSim(true), easy = await fullSim(false);
  check('full simulation runs AWA + 4 sections with exact sizes', hard.info.map(x => x.n).sort().join() === '12,12,15,15');
  check('adaptive: 100% on Section 1 → harder Section 2', hard.route.quant === 'hard' && hard.route.verbal === 'hard');
  check('adaptive: 0% on Section 1 → easier Section 2', easy.route.quant === 'easy' && easy.route.verbal === 'easy');
  const s2h = hard.info.filter(x => /Section 2/.test(x.t)).map(x => x.avg), s2e = easy.info.filter(x => /Section 2/.test(x.t)).map(x => x.avg);
  check('harder pool is harder than easier pool', Math.min(...s2h) > Math.max(...s2e), s2h.map(v => v.toFixed(2)) + ' vs ' + s2e.map(v => v.toFixed(2)));
  check('section order random with Section 1 before Section 2', await p.evaluate(() => { for (let i = 0; i < 50; i++) { const o = GRE.Simulator.order(); if (o.indexOf('verbal-1') > o.indexOf('verbal-2') || o.indexOf('quant-1') > o.indexOf('quant-2')) return false; } return true; }));

  /* 4. AWA auto-submit and word count */
  await go('#/awa/run?p=AWA-03'); await p.click('#essay'); await p.keyboard.type('One two three four five.');
  check('AWA live word count', (await p.$eval('#wc', e => e.innerText)) === '5 words');
  check('AWA editor spellcheck off', (await p.$eval('#essay', e => e.getAttribute('spellcheck'))) === 'false');
  await p.evaluate(() => GRE.activeSession.setElapsed(1799)); await p.waitForTimeout(1500);
  check('AWA auto-submits at 0:00 and opens self-grade', /#\/awa\/grade\//.test(await p.evaluate(() => location.hash)));

  /* 5. export → clear storage → import round trip */
  await leave(); await go('#/progress');
  const before = await p.evaluate(() => ({ a: GRE.State.data.attempts.length, e: GRE.State.data.errors.length, es: GRE.State.data.essays.length, m: GRE.State.data.mocks.length, xp: GRE.State.data.xp }));
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btnExport')]);
  const file = path.join(require('os').tmpdir(), 'gre-qa-backup.json'); await dl.saveAs(file);
  check('export file name is dated', /^gre-mastery-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  await p.evaluate(() => { GRE.State.data = null; localStorage.clear(); }); await p.reload(); await p.waitForTimeout(300);
  check('storage cleared', await p.evaluate(() => GRE.State.data.attempts.length === 0));
  await go('#/progress');
  await p.check('input[name=impmode][value=replace]');
  await p.setInputFiles('#importFile', file);
  await p.click('#btnImport'); await p.waitForTimeout(200);
  const ok = await p.$('.modal .btn.primary'); if (ok) await ok.click();
  await p.waitForTimeout(300);
  const after = await p.evaluate(() => ({ a: GRE.State.data.attempts.length, e: GRE.State.data.errors.length, es: GRE.State.data.essays.length, m: GRE.State.data.mocks.length, xp: GRE.State.data.xp }));
  check('import restores everything', JSON.stringify(before) === JSON.stringify(after), JSON.stringify(after));
  check('invalid backup is rejected', await p.evaluate(() => GRE.State.validateBackup({ app: 'other' }).length > 0));

  check('no console errors or warnings', errs.length === 0, errs.slice(0, 5).join(' | '));
  await b.close();
  console.log('\n' + (fails.length ? fails.length + ' FAILED: ' + fails.join('; ') : 'All QA checks passed.'));
  process.exit(fails.length ? 1 : 0);
})();
