/* schema.js — data validation shared by the app (at load time) and by
   scripts/validate-data.js (Node). Works in both environments. */
(function (root) {
  'use strict';
  var G = root.GRE = root.GRE || {};
  var Schema = G.Schema = {};

  Schema.FORMATS = ['qc', 'mc-single', 'mc-multi', 'numeric', 'numeric-fraction', 'tc-1', 'tc-2', 'tc-3', 'se', 'rc-single', 'rc-multi', 'rc-select-sentence'];
  Schema.DOMAINS = { quant: ['arithmetic', 'algebra', 'geometry', 'data'], verbal: ['tc', 'se', 'rc'] };
  Schema.TRAP_TYPES = ['zero', 'negative', 'fraction', 'large-number', 'non-integer', null];
  var L = 'ABCDEFGHI'.split('');

  function isStr(s) { return typeof s === 'string' && s.trim().length > 0; }

  /* Letters that a question's answer choices use. */
  Schema.choiceLetters = function (q) {
    switch (q.format) {
      case 'qc': return ['A', 'B', 'C', 'D'];
      case 'tc-2': case 'tc-3': return L.slice(0, (q.choices || []).length * 3);
      case 'rc-select-sentence': return null;
      case 'numeric': case 'numeric-fraction': return [];
      default: return L.slice(0, (q.choices || []).length);
    }
  };

  Schema.validateQuestion = function (q, ctx) {
    var e = [];
    ctx = ctx || {};
    if (!q || typeof q !== 'object') return ['not an object'];
    if (!/^Q-[A-Z]{2,4}-\d{4}$/.test(q.id || '')) e.push('id must look like Q-ALG-0042');
    if (['quant', 'verbal'].indexOf(q.section) < 0) e.push('section must be quant|verbal');
    else if (Schema.DOMAINS[q.section].indexOf(q.domain) < 0) e.push('domain "' + q.domain + '" invalid for ' + q.section);
    if (!isStr(q.subtopic)) e.push('subtopic missing');
    else if (ctx.taxonomy) {
      var dom = ctx.taxonomy.curriculum[q.section] && ctx.taxonomy.curriculum[q.section].domains[q.domain];
      if (!dom || !dom.subtopics[q.subtopic]) e.push('subtopic "' + q.subtopic + '" not in taxonomy for ' + q.domain);
    }
    if (Schema.FORMATS.indexOf(q.format) < 0) e.push('format invalid: ' + q.format);
    if (!(q.difficulty >= 1 && q.difficulty <= 5 && Math.round(q.difficulty) === q.difficulty)) e.push('difficulty must be integer 1-5');
    if (typeof q.trap !== 'boolean') e.push('trap must be boolean');
    if (Schema.TRAP_TYPES.indexOf(q.trapType === undefined ? null : q.trapType) < 0) e.push('trapType invalid');
    if (q.trap && !q.trapType) e.push('trap question needs trapType');
    if (!isStr(q.stem) && q.format !== 'qc') e.push('stem missing');
    if (!(q.targetTimeSec > 0)) e.push('targetTimeSec missing');
    if (!Array.isArray(q.likelyMistakeTags) || !q.likelyMistakeTags.length) e.push('likelyMistakeTags missing');
    else if (ctx.taxonomy) {
      var all = [].concat(ctx.taxonomy.mistakeTags.quant, ctx.taxonomy.mistakeTags.verbal, ctx.taxonomy.mistakeTags.both);
      q.likelyMistakeTags.forEach(function (t) { if (all.indexOf(t) < 0) e.push('unknown mistake tag "' + t + '"'); });
    }
    var ex = q.explanation || {};
    ['steps', 'fastMethod', 'takeaway'].forEach(function (k) {
      var v = ex[k]; if (!(isStr(v) || (Array.isArray(v) && v.length))) e.push('explanation.' + k + ' missing');
    });
    var ce = q.choiceExplanations || {};
    var f = q.format;
    // answer + choices by format
    if (f === 'qc') {
      if (!isStr(q.quantityA) || !isStr(q.quantityB)) e.push('QC needs quantityA and quantityB');
      if (['A', 'B', 'C', 'D'].indexOf(q.answer) < 0) e.push('QC answer must be A|B|C|D');
    } else if (f === 'mc-single' || f === 'rc-single' || f === 'tc-1') {
      var n = (q.choices || []).length;
      if (f === 'tc-1' && n !== 5) e.push('tc-1 needs 5 choices');
      if (f !== 'tc-1' && n < 4) e.push('needs at least 4 choices');
      if (L.slice(0, n).indexOf(q.answer) < 0) e.push('answer must be a single letter within choices');
    } else if (f === 'mc-multi' || f === 'rc-multi' || f === 'se') {
      var m = (q.choices || []).length;
      if (f === 'se' && m !== 6) e.push('se needs 6 choices');
      if (f === 'rc-multi' && m !== 3) e.push('rc-multi needs 3 choices');
      if (!Array.isArray(q.answer) || !q.answer.length) e.push('answer must be a non-empty array of letters');
      else {
        q.answer.forEach(function (a) { if (L.slice(0, m).indexOf(a) < 0) e.push('answer letter ' + a + ' out of range'); });
        if (f === 'se' && q.answer.length !== 2) e.push('se answer needs exactly 2 letters');
      }
    } else if (f === 'tc-2' || f === 'tc-3') {
      var blanks = f === 'tc-2' ? 2 : 3;
      if (!Array.isArray(q.choices) || q.choices.length !== blanks || q.choices.some(function (c) { return !Array.isArray(c) || c.length !== 3; }))
        e.push(f + ' needs ' + blanks + ' arrays of 3 choices');
      if (!Array.isArray(q.answer) || q.answer.length !== blanks) e.push(f + ' answer needs ' + blanks + ' letters');
      else q.answer.forEach(function (a, i) { if (L.slice(i * 3, i * 3 + 3).indexOf(a) < 0) e.push('blank ' + (i + 1) + ' answer must be one of ' + L.slice(i * 3, i * 3 + 3).join('')); });
      var need = (q.stem || '').match(/\{\d\}/g) || [];
      if (need.length !== blanks) e.push('stem must contain ' + blanks + ' blank markers {1}..');
    } else if (f === 'numeric') {
      if (typeof q.answer !== 'number' || !isFinite(q.answer)) e.push('numeric answer must be a number');
    } else if (f === 'numeric-fraction') {
      if (!q.answer || typeof q.answer.num !== 'number' || typeof q.answer.den !== 'number' || q.answer.den === 0) e.push('fraction answer must be {num, den}');
    } else if (f === 'rc-select-sentence') {
      if (typeof q.answer !== 'number') e.push('select-sentence answer must be a sentence index');
    }
    if (f === 'tc-1' && !/\{1\}/.test(q.stem || '')) e.push('tc-1 stem needs {1}');
    if (f && f.indexOf('rc') === 0) {
      if (!isStr(q.passageId)) e.push('rc question needs passageId');
      else if (ctx.passages && !ctx.passages[q.passageId]) e.push('passage ' + q.passageId + ' not found');
    }
    // explanations for every choice
    if (f === 'rc-select-sentence') {
      var p = ctx.passages && ctx.passages[q.passageId];
      if (p) {
        var count = Schema.sentenceList(p).length;
        if (q.answer < 0 || q.answer >= count) e.push('select-sentence answer index out of range (0-' + (count - 1) + ')');
        var rng = q.sentenceRange || [0, count - 1];
        for (var si = rng[0]; si <= rng[1]; si++) if (!isStr(ce['S' + (si + 1)])) e.push('choiceExplanations.S' + (si + 1) + ' missing');
      }
    } else if (f === 'numeric' || f === 'numeric-fraction') {
      if (!isStr(ce.correct) && !isStr(ex.steps)) e.push('numeric needs explanation');
      if (!isStr(ce.commonWrong)) e.push('numeric needs choiceExplanations.commonWrong (why the usual wrong answers fail)');
    } else {
      var letters = Schema.choiceLetters(q) || [];
      letters.forEach(function (l) { if (!isStr(ce[l])) e.push('choiceExplanations.' + l + ' missing'); });
    }
    if (f && (f === 'mc-single' || f === 'mc-multi' || f === 'se' || f === 'tc-1' || f === 'rc-single' || f === 'rc-multi')) {
      var seen = {};
      (q.choices || []).forEach(function (c) { var k = String(c).trim().toLowerCase(); if (seen[k]) e.push('duplicate choice "' + c + '"'); seen[k] = 1; });
    }
    return e;
  };

  Schema.sentenceList = function (p) {
    var out = [];
    (p.paragraphs || []).forEach(function (para) { para.forEach(function (s) { out.push(s); }); });
    return out;
  };

  Schema.validatePassage = function (p) {
    var e = [];
    if (!/^P-[A-Z0-9-]+$/.test(p.id || '')) e.push('passage id must look like P-RC-01');
    if (!isStr(p.title)) e.push('title missing');
    if (['short', 'long', 'argument'].indexOf(p.type) < 0) e.push('type must be short|long|argument');
    if (!Array.isArray(p.paragraphs) || !p.paragraphs.length) e.push('paragraphs (array of sentence arrays) missing');
    else p.paragraphs.forEach(function (para, i) { if (!Array.isArray(para) || !para.length) e.push('paragraph ' + i + ' must be an array of sentences'); });
    return e;
  };

  Schema.validateWord = function (w) {
    var e = [];
    ['word', 'pos', 'def', 'connotation', 'example', 'cluster'].forEach(function (k) { if (!isStr(w[k])) e.push(k + ' missing'); });
    if (['positive', 'negative', 'neutral'].indexOf(w.connotation) < 0) e.push('connotation must be positive|negative|neutral');
    if (!Array.isArray(w.synonyms) || !w.synonyms.length) e.push('synonyms missing');
    if (!Array.isArray(w.antonyms)) e.push('antonyms must be an array');
    if (w.example && w.word && w.example.toLowerCase().indexOf(w.word.toLowerCase().slice(0, Math.max(4, w.word.length - 3))) < 0) e.push('example does not use the word');
    return e;
  };

  Schema.validateLesson = function (l) {
    var e = [];
    ['id', 'section', 'domain', 'subtopic', 'title', 'definition', 'explanation', 'takeaway'].forEach(function (k) { if (!isStr(l[k])) e.push(k + ' missing'); });
    if (!Array.isArray(l.rules) || !l.rules.length) e.push('rules missing');
    if (!Array.isArray(l.examples) || l.examples.length < 2) e.push('needs at least 2 worked examples');
    else l.examples.forEach(function (x, i) { if (!isStr(x.problem) || !(isStr(x.steps) || Array.isArray(x.steps)) || !isStr(x.fast)) e.push('example ' + (i + 1) + ' needs problem, steps, fast'); });
    if (!Array.isArray(l.traps) || !l.traps.length) e.push('traps missing');
    return e;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Schema;
})(typeof window !== 'undefined' ? window : globalThis);
