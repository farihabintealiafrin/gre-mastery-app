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
    quant: ['Misread constraint', 'Sign/negative trap', 'Fraction/zero case skipped', 'Arithmetic slip', 'Concept gap', 'Formula recall', 'Overused calculator'],
    verbal: ['Vocab nuance', 'Vocab unknown', 'Pivot/trigger missed', 'Trap synonym pair', 'RC scope/extreme answer', 'RC detail misread', 'Logic/argument structure'],
    both: ['Time pressure', 'Guessed', 'Careless/changed right answer']
  },

  /* One concrete fix per tag, used by Error Log pattern insights */
  fixes: {
    'Misread constraint': 'Before solving, underline every constraint word: integer, positive, distinct, consecutive, nonzero, "at least". Re-read the question stem once more before you click.',
    'Sign/negative trap': 'Whenever a variable could be negative, test a negative value before deciding. Flip the inequality sign every time you multiply or divide by a negative.',
    'Fraction/zero case skipped': 'For every QC with variables, run the full plug-in set: 1, 0, −1, ½, −½, 10. Write the table; stop only when two cases disagree or all six agree.',
    'Arithmetic slip': 'Write intermediate results on scratch paper instead of holding them in your head; estimate the answer first and check that your result is close.',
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
