#!/usr/bin/env node
/* qa-review-vocab.js — headless QA for the mistake patterns, the weekly review and the vocab quizzer.
   Runs on its own data, so it can run at the same time as qa-e2e.js. Exit code 1 on any failure.
   Usage: node scripts/qa-review-vocab.js   (SHOTS=dir also saves screenshots) */
'use strict';
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { console.error('Playwright is not installed: npm i -D playwright'); process.exit(2); }
const url = 'file://' + path.join(__dirname, '..', 'index.html');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '  ' + info : '')); if (!ok) fails.push(name); };

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ acceptDownloads: true, viewport: { width: 1200, height: 900 } })).newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  const go = async h => { await p.evaluate(h => GRE.navigate(h), h); await p.waitForTimeout(120); };
  const txt = sel => p.$eval(sel, e => e.innerText);
  const shot = async n => { if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, n + '.png'), fullPage: true }); };
  await p.goto(url);
  await p.evaluate(() => { Object.assign(GRE.State.data.settings, { onboarded: true, theme: 'light', planStart: GRE.U.addDays(GRE.U.today(), -15) }); });

  /* 1. taxonomy: every tag has help, a kind, a fix, a review question and something to drill */
  const gaps = await p.evaluate(() => {
    const t = GRE.taxonomy, out = [];
    [].concat(t.mistakeTags.quant, t.mistakeTags.verbal, t.mistakeTags.both).forEach(k => ['tagHelp', 'tagKinds', 'fixes', 'reviewPrompts'].forEach(m => { if (!t[m][k]) out.push(m + ':' + k); }));
    t.mistakeTags.quant.concat(['Time trap', 'Time pressure']).forEach(k => { if (GRE.Practice.filter({ section: 'quant', tags: k }).length < 5) out.push('drill pool:' + k); });
    return out;
  });
  check('every mistake tag has help, kind, fix, review question and a drill pool', !gaps.length, gaps.join(', '));

  /* 2. evidence-based suggestions */
  const sg = await p.evaluate(() => {
    const E = GRE.ErrorLog, Q = GRE.Data.questions, num = Q.find(q => q.format === 'numeric' && q.answer > 0 && !q.trap), trap = Q.find(q => q.trapType === 'zero'), f = (q, a) => E.suggest(q, Object.assign({ correct: false, timeSec: 90, calcOpens: 0, mode: 'learn' }, a)).tags;
    return { sign: f(num, { response: String(-num.answer) }), slow: f(num, { response: '99999', timeSec: 300 }), fast: f(num, { response: '99999', timeSec: 10 }), blank: f(num, { response: null, mode: 'test' }), zero: f(trap, { response: 'A' }), ten: f(num, { response: String(num.answer * 10) }), calc: f(num, { response: '99999', calcOpens: 3 }) };
  });
  check('suggestions read the evidence', sg.sign[0] === 'Sign/negative trap' && sg.slow[0] === 'Time trap' && sg.fast[0] === 'Misread constraint' && sg.blank.join() === 'Time pressure' && sg.zero.includes('Fraction/zero case skipped') && sg.ten[0] === 'Arithmetic slip' && sg.calc[0] === 'Overused calculator', JSON.stringify(sg));

  /* 3. seed two weeks of misses, then patterns and the due review */
  check('no review prompt with no misses', !(await p.evaluate(() => GRE.Review.isDue())));
  await p.evaluate(() => {
    const S = GRE.State, d = S.data, alg = GRE.Data.questions.filter(q => q.subtopic === 'inequalities').slice(0, 4), other = GRE.Data.questions.filter(q => q.section === 'quant' && q.domain === 'geometry').slice(0, 6), old = n => new Date(Date.now() - n * 864e5).toISOString();
    alg.concat(other).forEach((q, i) => { const a = S.recordAttempt(q, { correct: i > 6, response: null, timeSec: 100 }); a.date = old(9); const e = a.errorId && S.errorById(a.errorId); if (e) { e.date = old(9); if (i < 6) e.tags = [i < 4 ? 'Algebra slip' : 'Concept gap']; } });
    for (let i = 0; i < 40; i++) { S.addVocabError('word' + i, 'Vocab unknown'); }
  });
  await go('#/dashboard');
  check('weekly review prompt appears by itself on the dashboard and top bar', !!(await p.$('#reviewBanner')) && /Review due/.test(await txt('#topbarStats')));
  await go('#/errors');
  const pat = await txt('#patterns');
  check('patterns: hotspot, avoidable misses, vocab does not drown them', /Algebra slip in Inequalities × 4/.test(pat) && /4 of your 7 Quant misses were avoidable/.test(pat) && !/Vocab unknown/.test(pat), pat.replace(/\s+/g, ' ').slice(0, 260));
  check('avoidable ceiling: 30% now, 70% without them', /at 30%.*at 70%/.test(pat.replace(/\s+/g, ' ')));
  await shot('errors');
  await p.click('#patterns .tag-row a'); await p.waitForTimeout(150);
  check('clicking a reason starts a drill for it', /Drill: Algebra slip/.test(await txt('.t-title')));
  await p.evaluate(() => { GRE.activeSession.abort(); GRE.activeSession = null; });

  /* 4. guided weekly review */
  await go('#/errors/review'); await shot('review');
  await p.click('#rvDone'); check('review cannot finish with untagged misses', await p.evaluate(() => GRE.State.data.reviews.length === 0));
  await p.click('#rvTag [data-tag="Time trap"]'); await p.click('#rvNext');
  check('step 1 completes once everything is tagged', /done ✓/.test(await txt('#rv1')));
  check('step 2 asks the question for the top tag', /Which line went wrong/.test(await txt('#rv2')));
  await p.fill('#rvRule', 'One change per line, then plug back in.'); await p.click('#rvDone'); await p.waitForTimeout(150);
  await go('#/dashboard');
  check('finished review clears the prompt and shows the rule', !(await p.$('#reviewBanner')) && /One change per line/.test(await txt('#ruleCard')));
  const cyc = await p.evaluate(() => { // the next one comes due after the next review day, and not before
    const S = GRE.State, R = GRE.Review, l = R.last(), save = l.date, day = n => new Date(Date.now() - n * 864e5).toISOString();
    S.data.settings.reviewDay = String(new Date().getDay());
    const q = GRE.Data.questions[0]; l.date = day(7); S.recordAttempt(q, { correct: false, response: null, timeSec: 5 });
    const due = R.isDue(); S.data.settings.reviewDay = String((new Date().getDay() + 1) % 7); l.date = day(5); const notYet = R.isDue(); l.date = save; return { due, notYet };
  });
  check('review comes due again on the next review day only', cyc.due && !cyc.notYet, JSON.stringify(cyc));
  check('calendar file repeats weekly', await p.evaluate(() => /RRULE:FREQ=WEEKLY/.test(GRE.Review.ics()) && /DTSTART:\d{8}T190000\r\n/.test(GRE.Review.ics())));

  /* 5. retry ladder: same-day redo does not count; 3 days, then 7 */
  const lad = await p.evaluate(() => {
    const E = GRE.ErrorLog, t = GRE.U.today(), D = n => { const d = GRE.U.parseDate(GRE.U.addDays(t, n)); d.setHours(12); return d.toISOString(); }, f = (redo) => E.retryStep({ date: D(-20), redo: redo.map(x => ({ date: D(x), correct: true })) }).due;
    return [f([]) === GRE.U.addDays(t, -17), f([-20]) === GRE.U.addDays(t, -17), f([-17]) === GRE.U.addDays(t, -10), f([-17, -10]) === null];
  });
  check('retry ladder 3 days then 7, same-day redo ignored', lad.every(Boolean), lad.join());

  /* 6. import formats */
  const imp = await p.evaluate(() => {
    const P = GRE.Quizzer.parse, s = r => r.words.map(w => w.word + '|' + w.def + '|' + w.group).join(';');
    return {
      head: s(P('Group 1\nLaconic - using few words\n2. mercurial: changing quickly\n\nGroup 2:\naustere\ta\tb')),
      csv: s(P('word,definition,group\nabate,"to lessen, weaken",3\nzeal,passion,4')),
      list: s(P('abound, amorphous, austere')), pair: s(P('abate, to lessen')),
      cols: s(P('Group 1\tGroup 2\nabound\tadulterate\namorphous\tadvocate')),
      auto: P(Array.from({ length: 65 }, (_, i) => 'w' + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + Math.floor(i / 26))).join('\n'), 5).words.map(w => w.group).filter((g, i, a) => a.indexOf(g) === i).join(),
      bad: P('12345\nconstructor\n<img src=x>').words.length, hyph: s(P('laissez-faire - hands off'))
    };
  });
  check('import: headings, numbering, colon, tab', imp.head === 'laconic|using few words|1;mercurial|changing quickly|1;austere|a; b|2', imp.head);
  check('import: CSV, lists, pairs, sheet columns, groups of 30', imp.csv === 'abate|to lessen, weaken|3;zeal|passion|4' && imp.list.split(';').length === 3 && imp.pair === 'abate|to lessen|1' && imp.cols === 'abound||1;adulterate||2;amorphous||1;advocate||2' && imp.auto === '5,6,7' && imp.hyph === 'laissez-faire|hands off|1', JSON.stringify(imp));
  check('import: rejects junk', imp.bad === 0);

  /* 7. quizzer without any imported list, keyboard only */
  await go('#/vocab'); await shot('quiz-setup');
  check('quizzer is the default vocab tab', !!(await p.$('#qzSetup')));
  await p.keyboard.press('1'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
  const info = () => p.evaluate(() => GRE.Quizzer.current().info());
  check('new words are taught before being tested', (await info()).stage === 'teach'); await shot('quiz-teach');
  for (let i = 0; i < 12 && (await info()).stage === 'teach'; i++) await p.keyboard.press('Space');
  let st = await info(); check('then tested', st.stage === 'choice' && st.opts.length === 4 && new Set(st.opts).size === 4, st.word); await shot('quiz-choice');
  const rightKey = () => p.evaluate(() => { const c = GRE.Quizzer.current().info(); return String(c.opts.indexOf(GRE.Vocab.info(c.word).def) + 1); });
  const w1 = st.word; await p.keyboard.press(await rightKey()); await p.waitForTimeout(1100);
  check('right answer advances by itself and schedules the word', (await info()).word !== w1 && await p.evaluate(w => GRE.State.data.srs[w].interval === 1 && GRE.State.data.srsNew.count === 1, w1));
  await p.keyboard.press('u'); check('undo restores the card and the daily count', (await info()).word === w1 && await p.evaluate(w => !GRE.State.data.srs[w] && GRE.State.data.srsNew.count === 0, w1));
  const wrong = String((+(await rightKey()) % 4) + 1); await p.keyboard.press(wrong);
  check('wrong answer shows what you picked and waits', (await info()).stage === 'verdict' && /You picked/.test(await txt('.qz'))); await shot('quiz-wrong');
  await p.keyboard.press('e'); await p.fill('#qzHook', 'my hook'); await p.keyboard.press('Enter');
  check('memory hook saves from the keyboard', await p.evaluate(w => GRE.State.data.wordNotes[w] === 'my hook', w1));
  await p.keyboard.press('Space'); await p.keyboard.press('Escape'); await p.waitForTimeout(80);
  check('Esc ends with a summary', (await info()).stage === 'done' && /% right/.test(await txt('.qz')));
  await p.keyboard.press('Enter'); await p.waitForTimeout(100);

  /* 8. own groups come first; recall and typing modes */
  await go('#/vocab/mywords');
  await p.fill('#mwText', 'Group 1\nlaconic - my own meaning here\nzzyxian - an invented test word\nflumwort\n<b>x</b> - bad'); await p.click('#mwAdd'); await shot('mywords');
  check('import reports the word without a meaning', /1 still need a meaning/.test(await txt('#mwMsg')) && /flumwort/.test(await txt('#mwFill')));
  check('own group words are the next new words; no-meaning word is held back', (await p.evaluate(() => GRE.Vocab.newWords(3))).slice(0, 2).sort().join() === 'laconic,zzyxian');
  await p.fill('[data-def="flumwort"]', 'another invented word'); await p.keyboard.press('Enter');
  await go('#/vocab/quiz?scope=group:1'); await p.keyboard.press('2'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
  check('group quiz has every word with a meaning', (await info()).n === 3 && (await info()).stage === 'front');
  await p.keyboard.press('Space'); await shot('quiz-grade'); const rw = (await info()).word; await p.keyboard.press('3');
  check('recall: flip and grade with 3 = Good', await p.evaluate(w => GRE.State.data.srs[w].reps === 1, rw));
  await p.keyboard.press('Escape'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
  await go('#/vocab/quiz?scope=group:1'); await p.keyboard.press('3'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
  while ((await info()).stage === 'teach') await p.keyboard.press('Space');
  const tw = (await info()).word, before = await p.evaluate(w => JSON.stringify(GRE.State.data.srs[w] || null), tw);
  await p.keyboard.type(tw.slice(0, -1) + (tw.endsWith('x') ? 'y' : 'x')); await p.keyboard.press('Enter');
  check('typing: one typo is forgiven but flagged', /Check the spelling/.test(await txt('.qz')));
  await p.keyboard.press('Space');
  if (before !== 'null') check('drilling early does not stretch the interval', before === await p.evaluate(w => JSON.stringify(GRE.State.data.srs[w]), tw));
  const early = await p.evaluate(() => { const S = GRE.State.data; S.settings.testDate = GRE.U.addDays(GRE.U.today(), 40); const c = GRE.Vocab.schedule({ ef: 2.5, interval: 60, reps: 5, lapses: 0 }, 'good', 7), left = GRE.U.daysBetween(c.due, S.settings.testDate); S.settings.testDate = ''; return left; });
  check('with a test date, every word returns in the last 10 days', early >= 1 && early <= 10, early + ' days before');
  await go('#/dashboard'); await p.keyboard.press('3');
  check('leaving the quizzer removes its shortcuts', await p.evaluate(() => GRE.activeSession === null));
  const opt = await p.evaluate(() => { // no option may be a listed synonym of the word
    let bad = 0; const W = GRE.Data.words;
    for (let i = 0; i < W.length; i += 4) { const o = GRE.Quizzer.options(W[i].word); if (o.length !== 4) bad++; W.forEach(x => { if (x !== W[i] && o.includes(x.def) && x.def !== W[i].def && W[i].synonyms.includes(x.word)) bad++; }); } return bad;
  });
  check('answer options: 4 each, never a synonym (every 4th word)', opt === 0, opt);

  /* 9. backup keeps the new data */
  const rt = await p.evaluate(() => {
    const S = GRE.State, copy = JSON.parse(JSON.stringify(S.data)), k = () => [S.data.reviews.length, Object.keys(S.data.myWords).length, Object.keys(S.data.wordNotes).length].join();
    const a = k(); S.reset(); const e1 = S.importData(copy, 'merge'); const m = k(); S.reset(); const e2 = S.importData(copy, 'replace'); return { a, m, r: k(), e: e1.concat(e2) };
  });
  check('backup: reviews, own words and hooks survive merge and replace', rt.a === rt.m && rt.a === rt.r && !rt.e.length && rt.a === '1,3,1', JSON.stringify(rt));
  if (process.env.SHOTS) { await p.setViewportSize({ width: 390, height: 800 }); await go('#/errors'); await shot('m-errors'); await go('#/vocab'); await shot('m-quiz'); await go('#/vocab/mywords'); await shot('m-words'); }
  await go('#/advice');
  const adv = await txt('#main');
  check('advice page: next steps, both lists, study-together links', /Take the 20-question diagnostic/.test(await txt('#nextSteps')) && /What helps most/.test(adv) && /What does not help/.test(adv) && (await p.$$('#together .res-item a[target=_blank]')).length === 3);
  check('advice: every next step has a test and at most three show', await p.evaluate(() => GRE.advice.next.every(n => GRE.Advice.TESTS[n.when]) && GRE.Advice.next().length <= 3));
  const dead = await p.evaluate(() => { const out = []; document.querySelectorAll('#main a[href^="#/"]').forEach(a => { const v = a.getAttribute('href').slice(2).split(/[/?]/)[0]; if (!GRE.Views[v]) out.push(v); }); return out; });
  check('advice: in-app links point to real pages', !dead.length, dead.join());
  await shot('advice'); await p.click('#toTogether');
  check('advice: jump button reaches the study-together section', await p.evaluate(() => document.activeElement.id === 'together' && location.hash === '#/advice'));
  await go('#/help'); check('help shows keys, not raw tags', !/<kbd>/.test(await txt('#main')));
  check('no sideways scroll on a phone', await (async () => { await p.setViewportSize({ width: 390, height: 800 }); for (const r of ['#/errors', '#/errors/review', '#/vocab', '#/vocab/mywords', '#/advice']) { await go(r); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) return false; } return true; })());
  check('no console errors or warnings', !errs.length, errs.slice(0, 5).join(' | '));
  await b.close();
  console.log('\n' + (fails.length ? fails.length + ' FAILED: ' + fails.join('; ') : 'All review and vocab checks passed.'));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
