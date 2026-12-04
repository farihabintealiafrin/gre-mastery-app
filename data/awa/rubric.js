/* data/awa/rubric.js — self-grading checklist and the score bands it maps to.
   Weights sum to 12; the estimate is a guide for self-review, not an official score.
   The band text paraphrases what the 0-6 scale rewards; it is written for this app. */
window.GRE = window.GRE || {};
GRE.awaRubric = {
  checklist: [
    { id: 'task', weight: 2, label: 'Followed the specific task instructions', hint: 'If the instructions ask about consequences, counterexamples or a recommendation, did every body paragraph address that, not only the general topic?' },
    { id: 'tension', weight: 2, label: 'Addressed the real tension in the prompt', hint: 'Did you engage with why a reasonable person might hold the other view, rather than agreeing or disagreeing with a straw version?' },
    { id: 'position', weight: 2, label: 'Clear, qualified position', hint: 'Is your thesis in one sentence, in the first paragraph, with a condition such as "only when", "largely" or "unless"?' },
    { id: 'examples', weight: 2, label: 'Concrete, specific examples', hint: 'Names, places, numbers or a specific case for each body paragraph. "Many companies" or "throughout history" does not count.' },
    { id: 'counter', weight: 2, label: 'Counterargument acknowledged and answered', hint: 'Did you state the strongest opposing point fairly and then explain why your position survives it?' },
    { id: 'organization', weight: 1, label: 'Clear organization and transitions', hint: 'Intro with thesis, 2-3 body paragraphs each with one idea, a concession paragraph, a short conclusion; transitions show logic.' },
    { id: 'language', weight: 1, label: 'Precise language and varied sentences', hint: 'Exact word choice, varied sentence length, few errors that interrupt meaning.' }
  ],
  // bands are checked from the top: first band whose min <= points wins
  bands: [
    { min: 12, score: '5.5–6.0', label: 'Outstanding', note: 'Insightful, well-developed position with compelling, specific examples; handles complexity; fluent and precise. A 6 needs this plus genuine insight: a distinction the prompt did not hand you.' },
    { min: 10, score: '5.0', label: 'Strong', note: 'Thoughtful, well-supported position; logical organization; clear language with minor errors. To reach 6: sharpen the nuance (state the exact condition under which your view holds) and make examples more vivid and analyzed, not just listed.' },
    { min: 8, score: '4.0–4.5', label: 'Adequate', note: 'Clear position with relevant support, but development is uneven or examples are general. To reach 5: replace every generic example with a specific one and add a real concession + rebuttal paragraph.' },
    { min: 5, score: '3.0–3.5', label: 'Limited', note: 'Position is vague or support is thin; organization or language weaken the argument. To reach 4: one-sentence thesis in paragraph 1, one idea per paragraph, one concrete example each.' },
    { min: 0, score: '1.0–2.5', label: 'Seriously flawed', note: 'Little relevant development, off-task, or language errors block meaning. Start with the 5-22-3 structure and a template outline.' }
  ],
  lengthNote: 'Length is not a goal by itself, but strong essays usually need 450-650 words to develop two or three examples and a concession in 22 minutes of writing.',
  timePlan: [
    { label: 'Plan', min: 5, text: 'Read the instructions twice. Pick a qualified position. Fill the outline: thesis, 2-3 reasons with one concrete example each, the strongest counterargument and your rebuttal.' },
    { label: 'Write', min: 22, text: 'Intro (3-4 sentences ending in the thesis) → body paragraphs (claim, example, analysis, link to the task instructions) → concession + rebuttal → short conclusion.' },
    { label: 'Proofread', min: 3, text: 'Fix errors that change meaning, missing words and unclear pronouns. Do not start new paragraphs.' }
  ],
  scoreGuide: {
    '6': 'Insightful position, compelling and well-chosen examples, sophisticated handling of the counterargument, precise and fluent language.',
    '5': 'Thoughtful position, logically sound development with relevant examples, generally precise language with minor errors.',
    '4': 'Clear position, relevant but general reasons and examples, adequate organization, language that conveys meaning with some imprecision.',
    '3': 'Some competence, but vague position, limited or irrelevant support, weak organization, or language problems that affect clarity.'
  }
};
