/* data/taxonomy.js — curriculum map (sections → domains → subtopics), mistake taxonomy,
   concrete fixes for each mistake tag, and pacing benchmarks.
   Edit labels here; question/lesson files refer to these keys. */
window.GRE = window.GRE || {};
GRE.taxonomy = {
  curriculum: {
    quant: {
      label: 'Quantitative Reasoning',
      domains: {
        arithmetic: { label: 'Arithmetic', subtopics: {
          'primes-factors': 'Primes & prime factorization',
          'divisibility': 'Divisibility rules',
          'remainders': 'Remainders & modular arithmetic',
          'gcd-lcm': 'GCD & LCM',
          'odd-even-signs': 'Odd/even & sign rules',
          'fractions-decimals-percents': 'Fractions, decimals & percents',
          'percent-change': 'Percent change & its traps',
          'ratios': 'Ratios & proportions',
          'exponents-roots': 'Exponents & roots',
          'absolute-value': 'Absolute value',
          'number-line': 'Number line & number properties',
          'sequences': 'Sequences',
          'sd-normal': 'Standard deviation & normal distribution'
        } },
        algebra: { label: 'Algebra', subtopics: {
          'linear-equations': 'Linear equations',
          'quadratics': 'Quadratics',
          'inequalities': 'Inequalities',
          'systems': 'Systems of equations',
          'functions-symbols': 'Functions & custom symbols',
          'coordinate-geometry': 'Coordinate geometry',
          'word-rates': 'Word problems: rates, distance & work',
          'word-other': 'Word problems: mixtures, interest, ages, profit'
        } },
        geometry: { label: 'Geometry', subtopics: {
          'lines-angles': 'Lines & angles',
          'triangles': 'Triangles',
          'polygons': 'Quadrilaterals & polygons',
          'circles': 'Circles',
          'solids': '3D solids',
          'not-to-scale': 'Figures not drawn to scale'
        } },
        data: { label: 'Data Analysis & Counting', subtopics: {
          'statistics': 'Mean, median, mode, range & SD shifts',
          'quartiles-boxplots': 'Quartiles, IQR, box plots & percentiles',
          'weighted-averages': 'Weighted averages',
          'sets-venn': 'Sets & Venn diagrams',
          'counting': 'Permutations & combinations',
          'probability': 'Probability',
          'data-interpretation': 'Data Interpretation'
        } },
        strategy: { label: 'Quant Strategy', subtopics: {
          'qc-strategy': 'Quantitative Comparison & plug-in sets',
          'formats-strategy': 'Quant formats: MC, select-all, numeric entry'
        } }
      }
    },
    verbal: {
      label: 'Verbal Reasoning',
      domains: {
        tc: { label: 'Text Completion', subtopics: {
          'tc-predict': 'Predicting the blank & clue words',
          'tc-pivots': 'Pivot / trigger words',
          'tc-multi-blank': '2- and 3-blank strategy'
        } },
        se: { label: 'Sentence Equivalence', subtopics: {
          'se-pairs': 'Synonym pairs & trap pairs'
        } },
        rc: { label: 'Reading Comprehension', subtopics: {
          'rc-mapping': 'Passage mapping',
          'rc-main-idea': 'Main idea & primary purpose',
          'rc-detail-inference': 'Detail & inference',
          'rc-tone-function': 'Tone, function & vocabulary in context',
          'rc-select': 'Select-in-passage & select-all',
          'rc-wrong-answers': 'Wrong-answer patterns',
          'rc-argument': 'Argument: strengthen, weaken, assumption',
          'rc-argument-advanced': 'Argument: boldface, paradox, evaluate, inference'
        } }
      }
    },
    awa: {
      label: 'Analytical Writing',
      domains: {
        awa: { label: 'Issue Task', subtopics: {
          'awa-structure': 'The 30-minute structure',
          'awa-thesis': 'Nuanced thesis & position',
          'awa-examples': 'Concrete examples',
          'awa-counter': 'Concession & rebuttal',
          'awa-rubric': 'How essays are scored (4 vs 5 vs 6)'
        } }
      }
    }
  },

  /* Mistake taxonomy (1–2 click tagging) */
  mistakeTags: {
    quant: ['Misread constraint', 'Sign/negative trap', 'Fraction/zero case skipped', 'Arithmetic slip', 'Algebra slip', 'Wrong setup', 'Concept gap', 'Formula recall', 'Overused calculator'],
    verbal: ['Vocab nuance', 'Vocab unknown', 'Pivot/trigger missed', 'Trap synonym pair', 'RC scope/extreme answer', 'RC detail misread', 'Logic/argument structure'],
    both: ['Time trap', 'Time pressure', 'Guessed', 'Careless/changed right answer']
  },

  /* What each tag means (shown under the tagger and as a tooltip) */
  tagHelp: {
    'Misread constraint': 'You misread or skipped wording: "positive integer", "distinct", "except", or what the question actually asked for.',
    'Sign/negative trap': 'You ignored negative values, or lost or flipped a minus sign.',
    'Fraction/zero case skipped': 'You never tested 0, 1 or a fraction, and that case changes the answer.',
    'Arithmetic slip': 'Right method, wrong calculation.',
    'Algebra slip': 'Right method, wrong manipulation: distributing, combining terms, moving something across the equals sign, factoring.',
    'Wrong setup': 'You understood the topic but turned the words into the wrong equation or diagram.',
    'Concept gap': 'You did not know how to do it, even with unlimited time.',
    'Formula recall': 'You knew what to do but not the formula or rule.',
    'Overused calculator': 'The calculator cost you time or hid a shortcut.',
    'Vocab nuance': 'You knew the word roughly, but the tone or strength was off.',
    'Vocab unknown': 'You did not know the word.',
    'Pivot/trigger missed': 'You missed a "although", "yet" or "because" that sets the direction.',
    'Trap synonym pair': 'You picked two synonyms that do not fit the sentence.',
    'RC scope/extreme answer': 'Your answer went further than the passage does.',
    'RC detail misread': 'The passage says something slightly different from what you remembered.',
    'Logic/argument structure': 'You mixed up conclusion, evidence and assumption.',
    'Time trap': 'You sank too long into this one question instead of flagging it.',
    'Time pressure': 'You were rushing because the section was running out.',
    'Guessed': 'You did not have a reason for the answer you picked.',
    'Careless/changed right answer': 'You had it, then clicked wrong or talked yourself out of it.'
  },

  /* process = you could have got it with what you already know; knowledge = something to learn; timing = pacing */
  tagKinds: {
    'Misread constraint': 'process', 'Sign/negative trap': 'process', 'Fraction/zero case skipped': 'process', 'Arithmetic slip': 'process', 'Algebra slip': 'process',
    'Wrong setup': 'knowledge', 'Concept gap': 'knowledge', 'Formula recall': 'knowledge', 'Overused calculator': 'timing',
    'Vocab nuance': 'knowledge', 'Vocab unknown': 'knowledge', 'Pivot/trigger missed': 'process', 'Trap synonym pair': 'process', 'RC scope/extreme answer': 'process',
    'RC detail misread': 'process', 'Logic/argument structure': 'knowledge', 'Time trap': 'timing', 'Time pressure': 'timing', 'Guessed': 'knowledge', 'Careless/changed right answer': 'process'
  },

  /* Weekly review: one question to answer honestly about your top tag */
  reviewPrompts: {
    'Misread constraint': 'Which words did you skip? List them. Are they the same kind each time (integer, positive, "except", units)?',
    'Sign/negative trap': 'Where did the minus sign get lost: distributing, squaring, or never trying a negative value at all?',
    'Fraction/zero case skipped': 'Did you stop after plugging in 1 or 2? Which value would have broken your answer?',
    'Arithmetic slip': 'Were you doing it in your head? Which steps would have been safe on paper?',
    'Algebra slip': 'Which line went wrong: distributing, combining terms, moving across the equals sign, or factoring?',
    'Wrong setup': 'Which phrase did you translate wrongly ("less than", "of", "more than", a rate, a ratio)? Write the correct translation.',
    'Concept gap': 'Which one idea, if you understood it, would fix the most misses here? Book its lesson for tomorrow.',
    'Formula recall': 'Which formulas failed you? Write them from memory now, then check.',
    'Overused calculator': 'Which of these could you have estimated, cancelled or factored?',
    'Vocab nuance': 'For each pair, what is the difference in tone or strength?',
    'Vocab unknown': 'Are these words in your vocab quizzer yet?',
    'Pivot/trigger missed': 'Which pivot word did you read past?',
    'Trap synonym pair': 'Did you predict the blank before you looked at the choices?',
    'RC scope/extreme answer': 'Which single word made the wrong answer too strong?',
    'RC detail misread': 'Did you go back to the line, or answer from memory?',
    'Logic/argument structure': 'Can you state the conclusion of each argument in one sentence?',
    'Time trap': 'At what moment should you have flagged it? What kept you there?',
    'Time pressure': 'Which earlier question ate the time you needed?',
    'Guessed': 'Could you now explain each guessed question to a friend?',
    'Careless/changed right answer': 'What made you change it, a specific error or just a feeling?'
  },

  /* Extra practice pools for tags that question data does not name in likelyMistakeTags */
  tagPools: {
    'Algebra slip': { section: 'quant', domains: ['algebra'] },
    'Wrong setup': { section: 'quant', subtopics: ['word-rates', 'word-other', 'ratios', 'sets-venn', 'weighted-averages'] },
    'Overused calculator': { section: 'quant', mentalMath: true },
    'Time trap': { minDifficulty: 4 },
    'Time pressure': { minDifficulty: 3 }
  },

  /* One concrete fix per tag, used by Error Log pattern insights */
  fixes: {
    'Misread constraint': 'Before solving, underline every constraint word: integer, positive, distinct, consecutive, nonzero, "at least". Re-read the question stem once more before you click.',
    'Sign/negative trap': 'Whenever a variable could be negative, test a negative value before deciding. Flip the inequality sign every time you multiply or divide by a negative.',
    'Fraction/zero case skipped': 'For every QC with variables, run the full plug-in set: 1, 0, −1, ½, −½, 10. Write the table; stop only when two cases disagree or all six agree.',
    'Arithmetic slip': 'Write intermediate results on scratch paper instead of holding them in your head; estimate the answer first and check that your result is close.',
    'Algebra slip': 'Write one change per line. After solving, plug your answer back into the original equation: it takes 10 seconds and catches almost every slip.',
    'Wrong setup': 'Translate one phrase at a time and define each variable in writing. Then test the equation with easy numbers before you solve it.',
    'Concept gap': 'Reopen the lesson for this subtopic, redo its worked examples without looking, then do 5 untimed practice questions from that subtopic.',
    'Formula recall': 'Add the formula to a one-page formula sheet and recite it once a day for a week; use the lesson\'s Key rules card.',
    'Overused calculator': 'Before opening the calculator, ask "can I estimate, cancel or factor this?" Use it only for ugly multi-digit arithmetic.',
    'Vocab nuance': 'Learn the word together with its closest neighbour (sentence-fit drill) and note the difference in intensity or tone.',
    'Vocab unknown': 'Add the word to SRS today; read its example sentence aloud and write your own sentence with it.',
    'Pivot/trigger missed': 'Circle every pivot word (although, yet, despite, moreover, thus) before you look at the answer choices, and decide: same direction or reverse?',
    'Trap synonym pair': 'Don\'t pick a synonym pair just because it is a pair. Predict the blank first, then pick the pair that matches your prediction.',
    'RC scope/extreme answer': 'Cross out answers with extreme words (always, never, entirely, proves) and answers about things the passage never discusses.',
    'RC detail misread': 'Go back to the passage line and find the exact sentence that supports your answer before you choose it.',
    'Logic/argument structure': 'Identify the conclusion and the evidence first; state the gap (assumption) in your own words before reading the choices.',
    'Time trap': 'Decide at 1:00 whether you can see the whole path. If you cannot, pick a provisional answer, mark it and leave. One hard question is worth the same as one easy one.',
    'Time pressure': 'Use the 2-minute rule: if you are past 2:00 without a clear path, mark it, guess, and move on. Come back at the end.',
    'Guessed': 'Turn every guessed question into a mini-lesson: read the full explanation and redo it in 3 days from the retry queue.',
    'Careless/changed right answer': 'Only change an answer when you can point to a specific error in your first reasoning, not because of a feeling.'
  },

  /* Pacing benchmarks in seconds per question */
  benchmarks: {
    quant: 105, verbal: 90,
    byFormat: {
      'qc': 90, 'mc-single': 105, 'mc-multi': 120, 'numeric': 105, 'numeric-fraction': 105,
      'tc-1': 60, 'tc-2': 75, 'tc-3': 90, 'se': 60, 'rc-single': 105, 'rc-multi': 115, 'rc-select-sentence': 110
    }
  },

  /* Exact GRE section formats (current shorter GRE) */
  sections: {
    'quant-1': { measure: 'quant', label: 'Quantitative Reasoning — Section 1', count: 12, minutes: 21 },
    'quant-2': { measure: 'quant', label: 'Quantitative Reasoning — Section 2', count: 15, minutes: 26 },
    'verbal-1': { measure: 'verbal', label: 'Verbal Reasoning — Section 1', count: 12, minutes: 18 },
    'verbal-2': { measure: 'verbal', label: 'Verbal Reasoning — Section 2', count: 15, minutes: 23 },
    'awa': { measure: 'awa', label: 'Analytical Writing — Analyze an Issue', count: 1, minutes: 30 }
  },
  adaptiveThreshold: 0.65
};
