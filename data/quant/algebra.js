/* data/quant/algebra.js — original Algebra questions. */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.questions.push(
{
  id: 'Q-ALG-0001', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'qc', difficulty: 4, trap: true, trapType: 'large-number',
  stem: 'x is a real number.', quantityA: '(x − 1)^2', quantityB: 'x^2 − 1', answer: 'D',
  explanation: {
    steps: ['Expand A: x² − 2x + 1.', 'Subtract x² from both: compare −2x + 1 with −1.', 'Add 2x + 1 to both: compare 2 with 2x, i.e., 1 with x.', 'x can be less than, equal to or greater than 1 → D.'],
    fastMethod: 'Plug x = 0 (A = 1, B = −1 → A) and x = 10 (A = 81, B = 99 → B).',
    takeaway: '(x − 1)² ≠ x² − 1; simplify both sides together until one variable term remains.'
  },
  plugTable: { headers: ['x', 'A: (x−1)²', 'B: x² − 1', 'Bigger'], rows: [['1', '0', '0', 'equal'], ['0', '1', '−1', 'A'], ['−1', '4', '0', 'A'], ['½', '¼', '−¾', 'A'], ['−½', '9/4', '−¾', 'A'], ['10', '81', '99', 'B']], breaks: 'Five of the six plug-ins say A or equal; only the large value x = 10 shows B is possible.' },
  choiceExplanations: {
    A: 'Wrong. Holds for x < 1 only. The large-number case x = 10 breaks it.',
    B: 'Wrong. Holds only for x > 1.',
    C: 'Wrong. Only at x = 1.',
    D: 'Correct. The comparison reduces to 1 vs x.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0002', section: 'quant', domain: 'algebra', subtopic: 'linear-equations', format: 'qc', difficulty: 2, trap: true, trapType: 'negative',
  stem: 'x is a real number.', quantityA: '\\frac{x}{2}', quantityB: '\\frac{x}{3}', answer: 'D',
  explanation: {
    steps: ['A − B = x/2 − x/3 = x/6.', 'x/6 is positive, zero or negative depending on x → D.'],
    fastMethod: 'Plug 6 (3 vs 2 → A) and −6 (−3 vs −2 → B).',
    takeaway: 'Dividing a negative number by a smaller divisor makes it MORE negative.'
  },
  plugTable: { headers: ['x', 'A: x/2', 'B: x/3', 'Bigger'], rows: [['1', '½', '⅓', 'A'], ['0', '0', '0', 'equal'], ['−1', '−½', '−⅓', 'B'], ['½', '¼', '⅙', 'A'], ['−½', '−¼', '−⅙', 'B'], ['10', '5', '10/3', 'A']], breaks: 'Positive values say A; x = 0 gives equal; negatives give B.' },
  choiceExplanations: {
    A: 'Wrong. Only for x > 0.',
    B: 'Wrong. Only for x < 0.',
    C: 'Wrong. Only for x = 0.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Fraction/zero case skipped'], targetTimeSec: 55
},
{
  id: 'Q-ALG-0003', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'qc', difficulty: 3, trap: true, trapType: 'negative',
  stem: 'a > b', quantityA: 'a^2', quantityB: 'b^2', answer: 'D',
  explanation: {
    steps: ['Squaring preserves order only when both numbers are nonnegative.', 'a = 2, b = 1: 4 > 1 (A).', 'a = 0, b = −1: 0 < 1 (B).', 'a = ½, b = −½: ¼ = ¼ (equal). → D.'],
    fastMethod: 'Test one pair with a negative b: (0, −1).',
    takeaway: 'Never square both sides of an inequality unless both sides are known to be nonnegative.'
  },
  plugTable: { headers: ['(a, b)', 'A: a²', 'B: b²', 'Bigger'], rows: [['(1, 0)', '1', '0', 'A'], ['(0, −1)', '0', '1', 'B'], ['(−1, −2)', '1', '4', 'B'], ['(½, −½)', '¼', '¼', 'equal'], ['(10, 1)', '100', '1', 'A']], breaks: 'Positive pairs suggest A, but pairs with negatives give B or even equality.' },
  choiceExplanations: {
    A: 'Wrong. Only when both are nonnegative (or a is far enough from 0).',
    B: 'Wrong. Fails for (1, 0).',
    C: 'Wrong. Only when b = −a.',
    D: 'Correct. All three outcomes are possible.'
  },
  likelyMistakeTags: ['Sign/negative trap'], targetTimeSec: 70
},
{
  id: 'Q-ALG-0004', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'qc', difficulty: 3, trap: true, trapType: 'zero',
  stem: 'x^2 = 4x', quantityA: 'x', quantityB: '4', answer: 'D',
  explanation: {
    steps: ['x² − 4x = 0 → x(x − 4) = 0.', 'x = 0 or x = 4.', 'x = 0 → B greater; x = 4 → equal. → D.'],
    fastMethod: 'The trap is dividing both sides by x (giving only x = 4). Factor instead.',
    takeaway: 'Never divide by a variable that could be 0.'
  },
  plugTable: { headers: ['x', 'Satisfies x² = 4x?', 'A: x', 'B: 4', 'Bigger'], rows: [['1', 'no', '—', '—', '—'], ['0', 'yes', '0', '4', 'B'], ['−1', 'no', '—', '—', '—'], ['½', 'no', '—', '—', '—'], ['−½', 'no', '—', '—', '—'], ['10', 'no', '—', '—', '—'], ['4', 'yes', '4', '4', 'equal']], breaks: 'Only 0 and 4 satisfy the equation; x = 0 is the root people lose by dividing by x.' },
  choiceExplanations: {
    A: 'Wrong. x is never greater than 4.',
    B: 'Wrong. x = 4 is possible.',
    C: 'Wrong. Ignores the root x = 0.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Concept gap'], targetTimeSec: 60
},
{
  id: 'Q-ALG-0005', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'qc', difficulty: 4, trap: true, trapType: 'negative',
  stem: 'x > y and xy ≠ 0', quantityA: '\\frac{1}{x}', quantityB: '\\frac{1}{y}', answer: 'D',
  explanation: {
    steps: ['Same sign: reciprocals reverse the order. (2, 1): ½ < 1 → B.', 'Opposite signs (x positive, y negative): 1/x > 0 > 1/y → A.', 'Both happen → D.'],
    fastMethod: 'Plug (2, 1) then (1, −1).',
    takeaway: 'Taking reciprocals flips an inequality only when both sides have the same sign.'
  },
  plugTable: { headers: ['(x, y)', 'A: 1/x', 'B: 1/y', 'Bigger'], rows: [['(2, 1)', '½', '1', 'B'], ['(1, −1)', '1', '−1', 'A'], ['(−1, −2)', '−1', '−½', 'B'], ['(½, −½)', '2', '−2', 'A'], ['(10, 1)', '0.1', '1', 'B']], breaks: 'Same-sign pairs say B; a positive x with a negative y makes A bigger.' },
  choiceExplanations: {
    A: 'Wrong. Only when x > 0 > y.',
    B: 'Wrong. Only when x and y share a sign.',
    C: 'Wrong. x ≠ y, so their reciprocals differ.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0006', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'qc', difficulty: 3, trap: true, trapType: 'negative',
  stem: 'f(x) = x^2 − x for all x.', quantityA: 'f(x)', quantityB: 'f(−x)', answer: 'D',
  explanation: {
    steps: ['f(−x) = (−x)² − (−x) = x² + x.', 'Compare x² − x with x² + x → compare −x with x.', 'Depends on the sign of x → D.'],
    fastMethod: 'x = 1: f(1) = 0, f(−1) = 2 → B. x = −1: f(−1) = 2, f(1) = 0 → A.',
    takeaway: 'Substitute −x with parentheses: (−x)² = x² but −(−x) = +x.'
  },
  plugTable: { headers: ['x', 'A: f(x)', 'B: f(−x)', 'Bigger'], rows: [['1', '0', '2', 'B'], ['0', '0', '0', 'equal'], ['−1', '2', '0', 'A'], ['½', '−¼', '¾', 'B'], ['−½', '¾', '−¼', 'A'], ['10', '90', '110', 'B']], breaks: 'Positive inputs suggest B; any negative input makes A bigger.' },
  choiceExplanations: {
    A: 'Wrong. Only for x < 0.',
    B: 'Wrong. Only for x > 0.',
    C: 'Wrong. Only at x = 0.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Arithmetic slip'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0007', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'qc', difficulty: 4, trap: true, trapType: 'fraction',
  stem: '−1 < x < 1', quantityA: 'x', quantityB: 'x^3', answer: 'D',
  explanation: {
    steps: ['x = ½: ½ > ⅛ → A.', 'x = −½: −½ < −⅛ → B.', 'x = 0: equal. → D.'],
    fastMethod: 'Within (−1, 1) cubes move toward 0, so positives shrink and negatives grow. Test ½ and −½.',
    takeaway: 'Between −1 and 1, cubing pulls numbers toward zero: check a negative fraction.'
  },
  plugTable: { headers: ['x', 'A: x', 'B: x³', 'Bigger'], rows: [['1', '—', '—', 'not allowed'], ['0', '0', '0', 'equal'], ['−1', '—', '—', 'not allowed'], ['½', '½', '⅛', 'A'], ['−½', '−½', '−⅛', 'B'], ['10', '—', '—', 'not allowed']], breaks: 'Positive fractions give A, the negative fraction −½ gives B, and 0 gives equal.' },
  choiceExplanations: {
    A: 'Wrong. Only for 0 < x < 1.',
    B: 'Wrong. Only for −1 < x < 0.',
    C: 'Wrong. Only at x = 0.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Sign/negative trap'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0008', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'qc', difficulty: 3, trap: true, trapType: 'negative',
  stem: 'x^2 > 4', quantityA: 'x', quantityB: '2', answer: 'D',
  explanation: {
    steps: ['x² > 4 → x > 2 or x < −2.', 'x = 3 → A; x = −3 → B. → D.'],
    fastMethod: 'Square roots of an inequality give two branches. Test one value in each.',
    takeaway: 'x² > k means x > √k OR x < −√k.'
  },
  plugTable: { headers: ['x', 'x² > 4?', 'A: x', 'B: 2', 'Bigger'], rows: [['1', 'no', '—', '—', '—'], ['0', 'no', '—', '—', '—'], ['−1', 'no', '—', '—', '—'], ['½', 'no', '—', '—', '—'], ['−½', 'no', '—', '—', '—'], ['10', 'yes', '10', '2', 'A'], ['−10', 'yes', '−10', '2', 'B']], breaks: 'Only large positive or large negative values satisfy the condition; the negative branch gives B.' },
  choiceExplanations: {
    A: 'Wrong. Forgets the branch x < −2.',
    B: 'Wrong. Forgets x > 2.',
    C: 'Wrong. x = 2 does not satisfy x² > 4.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Sign/negative trap'], targetTimeSec: 60
},
{
  id: 'Q-ALG-0009', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'qc', difficulty: 2, trap: false, trapType: null,
  stem: 'Line k passes through the points (0, 3) and (4, 0).', quantityA: 'The slope of line k', quantityB: '−0.7', answer: 'B',
  explanation: {
    steps: ['Slope = (0 − 3)/(4 − 0) = −3/4 = −0.75.', '−0.75 < −0.7 → B.'],
    fastMethod: 'Rise −3 over run 4. Compare negatives carefully: −0.75 is further left on the number line.',
    takeaway: 'With negatives, the number with the bigger absolute value is smaller.'
  },
  choiceExplanations: {
    A: 'Wrong. 0.75 > 0.7, but −0.75 < −0.7.',
    B: 'Correct.',
    C: 'Wrong. −0.75 ≠ −0.7.',
    D: 'Wrong. The slope is a fixed number.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Careless/changed right answer'], targetTimeSec: 60
},
{
  id: 'Q-ALG-0010', section: 'quant', domain: 'algebra', subtopic: 'systems', format: 'mc-single', difficulty: 2, trap: false, trapType: null,
  stem: 'If 2x + 3y = 12 and 4x − y = 10, what is the value of xy?',
  choices: ['3', '5', '6', '8', '12'], answer: 'C',
  explanation: {
    steps: ['From the second equation: y = 4x − 10.', '2x + 3(4x − 10) = 12 → 14x = 42 → x = 3.', 'y = 12 − 10 = 2 → xy = 6.'],
    fastMethod: 'Elimination: multiply the second by 3 → 12x − 3y = 30; add to the first → 14x = 42 → x = 3, y = 2.',
    takeaway: 'Check the pair in BOTH equations: 2(3) + 3(2) = 12 ✓, 4(3) − 2 = 10 ✓.'
  },
  choiceExplanations: {
    A: 'Wrong. That is x alone.',
    B: 'Wrong. That is x + y.',
    C: 'Correct. 3 × 2.',
    D: 'Wrong. Arithmetic slip.',
    E: 'Wrong. That is the constant of the first equation.'
  },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0011', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'Train A leaves a station at 1:00 p.m. traveling at 60 miles per hour. Train B leaves the same station at 2:00 p.m. on a parallel track in the same direction at 80 miles per hour. At what time does train B catch up with train A?',
  choices: ['4:00 p.m.', '4:30 p.m.', '5:00 p.m.', '5:30 p.m.', '6:00 p.m.'], answer: 'C',
  explanation: {
    steps: ['At 2:00, A is 60 miles ahead.', 'B gains 80 − 60 = 20 miles per hour.', 'Time to close 60 miles = 3 hours → 5:00 p.m.'],
    fastMethod: 'Check: by 5:00 A has gone 4 × 60 = 240 miles, B 3 × 80 = 240 miles ✓.',
    takeaway: 'Same direction: use the difference of the speeds (the gap-closing rate).'
  },
  choiceExplanations: {
    A: 'Wrong. A would be 180 miles out, B only 160.',
    B: 'Wrong. Gap not closed yet.',
    C: 'Correct.',
    D: 'Wrong. B has already passed A.',
    E: 'Wrong. Adds an extra hour (counts from 1:00 + 4 h + 1 h).'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0012', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'Machine A can complete a job in 10 hours. Working together, machines A and B complete the same job in 6 hours. How many hours would machine B take working alone?',
  choices: ['4', '8', '12', '15', '16'], answer: 'D',
  explanation: {
    steps: ['Rates: 1/10 + 1/B = 1/6.', '1/B = 1/6 − 1/10 = 5/30 − 3/30 = 2/30 = 1/15.', 'B = 15 hours.'],
    fastMethod: 'Check: 10 × 15/(10 + 15) = 150/25 = 6 ✓.',
    takeaway: 'Subtract rates, not times.'
  },
  choiceExplanations: {
    A: 'Wrong. 10 − 6 subtracts times.',
    B: 'Wrong. Average-type guess.',
    C: 'Wrong. Together time would be 60/11 ≈ 5.45.',
    D: 'Correct.',
    E: 'Wrong. 10 + 6 adds times.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-ALG-0013', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'Line m is perpendicular to the line 2x − 3y = 6 and passes through the point (2, 1). What is the y-intercept of line m?',
  choices: ['−2', '1', '3', '4', '7'], answer: 'D',
  explanation: {
    steps: ['2x − 3y = 6 → y = (2/3)x − 2, slope 2/3.', 'Perpendicular slope = −3/2.', 'y − 1 = −(3/2)(x − 2) → y = −(3/2)x + 3 + 1 = −(3/2)x + 4.', 'y-intercept 4.'],
    fastMethod: 'From (2, 1) move 2 units left to x = 0: y rises by (3/2)(2) = 3 → 1 + 3 = 4.',
    takeaway: 'Rewrite in y = mx + b first; perpendicular = negative reciprocal.'
  },
  choiceExplanations: {
    A: 'Wrong. That is the intercept of the ORIGINAL line.',
    B: 'Wrong. Uses the point\'s y-value.',
    C: 'Wrong. Forgets to add the starting y-value 1.',
    D: 'Correct.',
    E: 'Wrong. Uses slope −3 instead of −3/2.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Formula recall'], targetTimeSec: 100
},
{
  id: 'Q-ALG-0014', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'For all numbers a and b with a ≠ b, the operation ⊕ is defined by a ⊕ b = \\frac{a + b}{a − b}. If 3 ⊕ k = 4, what is k?',
  choices: ['1.2', '1.5', '1.8', '2.4', '3'], answer: 'C',
  explanation: {
    steps: ['(3 + k)/(3 − k) = 4 → 3 + k = 12 − 4k.', '5k = 9 → k = 1.8.'],
    fastMethod: 'Backsolve: k = 1.8 → 4.8/1.2 = 4 ✓.',
    takeaway: 'Custom symbols are just substitution by position.'
  },
  choiceExplanations: {
    A: 'Wrong. 4.2/1.8 ≈ 2.33.',
    B: 'Wrong. 4.5/1.5 = 3.',
    C: 'Correct.',
    D: 'Wrong. 5.4/0.6 = 9.',
    E: 'Wrong. Makes the denominator 0 (a = b is not allowed).'
  },
  likelyMistakeTags: ['Arithmetic slip'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0015', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'A 40-liter solution is 25% acid. How many liters of pure acid must be added to make the solution 40% acid?',
  choices: ['6', '8', '10', '12', '15'], answer: 'C',
  explanation: {
    steps: ['Acid now: 0.25 × 40 = 10 L.', '(10 + x)/(40 + x) = 0.4 → 10 + x = 16 + 0.4x → 0.6x = 6 → x = 10.'],
    fastMethod: 'Check: 20 L acid in 50 L = 40% ✓. Alligation: pure acid is 100%; distances 60 and 15 → ratio 15 : 60 = 1 : 4 → 40/4 = 10.',
    takeaway: 'Track the pure substance; adding pure acid increases both the acid and the total.'
  },
  choiceExplanations: {
    A: 'Wrong. 0.15 × 40 = 6 ignores that the total volume grows.',
    B: 'Wrong. 18/48 = 37.5%.',
    C: 'Correct.',
    D: 'Wrong. 22/52 ≈ 42%.',
    E: 'Wrong. 25/55 ≈ 45%.'
  },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0016', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'Which of the following values of x satisfy x^2 − 5x + 6 ≤ 0?',
  choices: ['1', '2', '2.5', '3', '3.5', '4'], answer: ['B', 'C', 'D'],
  explanation: {
    steps: ['x² − 5x + 6 = (x − 2)(x − 3).', 'The product is ≤ 0 between the roots, inclusive: 2 ≤ x ≤ 3.', 'Valid: 2, 2.5, 3.'],
    fastMethod: 'Plug 2.5: (0.5)(−0.5) < 0 ✓; plug 4: (2)(1) > 0 ✗.',
    takeaway: 'An upward parabola is ≤ 0 only between (and at) its roots.'
  },
  choiceExplanations: {
    A: 'Wrong. (−1)(−2) = 2 > 0.',
    B: 'Correct. Gives 0.',
    C: 'Correct. Gives −0.25.',
    D: 'Correct. Gives 0.',
    E: 'Wrong. (1.5)(0.5) > 0.',
    F: 'Wrong. (2)(1) > 0.'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-ALG-0017', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'If −3 < a < 2 and 1 < b < 4, which of the following could be the value of ab?',
  choices: ['−13', '−11', '0', '7.5', '8', '10'], answer: ['B', 'C', 'D'],
  explanation: {
    steps: ['b is always positive, so ab ranges from (most negative a) × (largest b) to (largest a) × (largest b).', 'Lower bound: −3 × 4 = −12 (not reached). Upper bound: 2 × 4 = 8 (not reached).', 'So −12 < ab < 8: −11, 0 and 7.5 are possible.'],
    fastMethod: 'Multiply the four corner pairs (−3·1, −3·4, 2·1, 2·4) and take the min and max: −12 and 8, both excluded.',
    takeaway: 'For ranges of products, test all endpoint combinations; strict inequalities exclude the bounds.'
  },
  choiceExplanations: {
    A: 'Wrong. Below −12.',
    B: 'Correct. e.g., a = −2.9, b = 3.8 gives about −11.',
    C: 'Correct. a = 0.',
    D: 'Correct. e.g., a = 1.9, b = 3.95 ≈ 7.5.',
    E: 'Wrong. 8 needs a = 2 and b = 4, both excluded.',
    F: 'Wrong. Above the maximum.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Misread constraint'], targetTimeSec: 120
},
{
  id: 'Q-ALG-0018', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'Which of the following points lie on the graph of y = |x − 2| − 1?',
  choices: ['(0, 1)', '(1, 1)', '(2, −1)', '(4, 3)', '(−1, 2)', '(5, 1)'], answer: ['A', 'C', 'E'],
  explanation: {
    steps: ['Plug each x and compare with y.', '(0, 1): |−2| − 1 = 1 ✓; (1, 1): 1 − 1 = 0 ✗; (2, −1): 0 − 1 = −1 ✓.', '(4, 3): 2 − 1 = 1 ✗; (−1, 2): 3 − 1 = 2 ✓; (5, 1): 3 − 1 = 2 ✗.'],
    fastMethod: 'The graph is a V with vertex (2, −1) rising 1 for each unit away from x = 2.',
    takeaway: 'A point lies on a graph if its coordinates satisfy the equation.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Wrong. y would be 0.', C: 'Correct. This is the vertex.', D: 'Wrong. y would be 1.', E: 'Correct.', F: 'Wrong. y would be 2.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Sign/negative trap'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0019', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'A store buys a jacket for $40 and marks it up 50%. During a sale it discounts the marked price by d%. For which of the following values of d does the store still make a profit on the jacket?',
  choices: ['10', '20', '30', '33⅓', '35', '40'], answer: ['A', 'B', 'C'],
  explanation: {
    steps: ['Marked price = 1.5 × 40 = $60.', 'Profit requires 60(1 − d/100) > 40 → 1 − d/100 > 2/3 → d < 33⅓.', 'd = 10, 20, 30 work; d = 33⅓ breaks even (no profit).'],
    fastMethod: 'The discount that brings $60 back to $40 is 20/60 = 33⅓%. Anything smaller leaves a profit.',
    takeaway: 'A 50% markup is undone by a 33⅓% discount, not a 50% one.'
  },
  choiceExplanations: {
    A: 'Correct. Sells at $54.', B: 'Correct. $48.', C: 'Correct. $42.', D: 'Wrong. Sells at exactly $40: zero profit.', E: 'Wrong. $39 is a loss.', F: 'Wrong. $36 is a loss.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 110
},
{
  id: 'Q-ALG-0020', section: 'quant', domain: 'algebra', subtopic: 'linear-equations', format: 'numeric', difficulty: 1, trap: false, trapType: null, mentalMath: true,
  stem: 'If 5(x − 3) = 2x + 9, what is the value of x?', answer: 8,
  explanation: {
    steps: ['5x − 15 = 2x + 9.', '3x = 24 → x = 8.'],
    fastMethod: 'Check: 5(5) = 25 and 2(8) + 9 = 25 ✓.',
    takeaway: 'Distribute fully, collect variables on one side.'
  },
  choiceExplanations: { correct: '8.', commonWrong: '4 comes from 5x − 3 (distributing only to x): 3x = 12. 2 comes from moving 15 the wrong way.' },
  likelyMistakeTags: ['Arithmetic slip'], targetTimeSec: 45
},
{
  id: 'Q-ALG-0021', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'numeric', difficulty: 2, trap: false, trapType: null,
  stem: 'In 6 years, Rahim will be twice as old as he was 10 years ago. How old is Rahim now?', unitAfter: 'years', answer: 26,
  explanation: {
    steps: ['Let x = age now: x + 6 = 2(x − 10).', 'x + 6 = 2x − 20 → x = 26.'],
    fastMethod: 'Check: in 6 years 32; 10 years ago 16; 32 = 2 × 16 ✓.',
    takeaway: 'Write each time point relative to "now".'
  },
  choiceExplanations: { correct: '26.', commonWrong: '16 is his age 10 years ago and 32 is his age in 6 years. 14 comes from writing x + 6 = 2x − 20 as x = 14 (adding 6 instead of subtracting).' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 70
},
{
  id: 'Q-ALG-0022', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'numeric', difficulty: 3, trap: false, trapType: null,
  stem: 'Sadia invests $5,000 at 4% annual interest, compounded annually. How many dollars of interest has the investment earned after 2 years?', unitBefore: '$', answer: 408,
  explanation: {
    steps: ['Amount = 5000 × 1.04² = 5000 × 1.0816 = 5408.', 'Interest = 5408 − 5000 = 408.'],
    fastMethod: 'Year 1: 200. Year 2: 4% of 5200 = 208. Total 408.',
    takeaway: 'Compound interest = simple interest + interest on interest.'
  },
  choiceExplanations: { correct: '408.', commonWrong: '400 is simple interest. 5408 is the total amount, not the interest. 416 doubles the second year\'s interest.' },
  likelyMistakeTags: ['Misread constraint', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0023', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'numeric', difficulty: 3, trap: false, trapType: null,
  stem: 'A cyclist rides 120 miles at 30 miles per hour and then another 120 miles at 60 miles per hour. What is the cyclist\'s average speed, in miles per hour, for the whole trip?', unitAfter: 'mph', answer: 40,
  explanation: {
    steps: ['Times: 120/30 = 4 h and 120/60 = 2 h.', 'Average = 240 / 6 = 40 mph.'],
    fastMethod: 'Equal distances: 2ab/(a + b) = 2(30)(60)/90 = 40.',
    takeaway: 'Average speed = total distance / total time, never the average of speeds.'
  },
  choiceExplanations: { correct: '40.', commonWrong: '45 is the simple average of 30 and 60, which wrongly treats the two legs as equal TIMES.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0024', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'numeric-fraction', difficulty: 4, trap: false, trapType: null,
  stem: 'If f(x) = \\frac{x + 2}{x + 5}, what is f(f(1))?', answer: { num: 5, den: 11 },
  explanation: {
    steps: ['f(1) = 3/6 = 1/2.', 'f(1/2) = (1/2 + 2)/(1/2 + 5) = (5/2)/(11/2) = 5/11.'],
    fastMethod: 'Multiply top and bottom of f(1/2) by 2: (1 + 4)/(1 + 10) = 5/11.',
    takeaway: 'Compositions: evaluate the inside first, then feed it in.'
  },
  choiceExplanations: { correct: '5/11 (10/22 also accepted).', commonWrong: '1/2 stops after the first step. 3/6 is f(1) unreduced. 9/12 computes f(1) + … by adding instead of composing.' },
  likelyMistakeTags: ['Arithmetic slip', 'Concept gap'], targetTimeSec: 100
},
{
  id: 'Q-ALG-0025', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'If x^2 + y^2 = 29 and xy = 10, what is the value of (x − y)^2?',
  choices: ['9', '19', '39', '49', '81'], answer: 'A',
  explanation: {
    steps: ['(x − y)² = x² − 2xy + y² = 29 − 20 = 9.'],
    fastMethod: 'Second check: x = 5, y = 2 satisfy both (25 + 4 = 29, 10) → (5 − 2)² = 9 ✓.',
    takeaway: 'Recognize (x ± y)² = x² + y² ± 2xy and avoid solving for x and y.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Wrong. 29 − 10 forgets the 2 in 2xy.', C: 'Wrong. 29 + 10.', D: 'Wrong. That is (x + y)².', E: 'Wrong. Squares 9.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 70
},
{
  id: 'Q-ALG-0026', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'qc', difficulty: 3, trap: true, trapType: 'negative',
  stem: 'x < y < 0', quantityA: '\\frac{x}{y}', quantityB: '\\frac{y}{x}', answer: 'A',
  explanation: {
    steps: ['Both are negative, so both ratios are positive.', 'x < y < 0 means |x| > |y|, so x/y = |x|/|y| > 1.', 'y/x = |y|/|x| < 1. So A > B.'],
    fastMethod: 'Plug x = −2, y = −1: A = 2, B = ½ → A. Try x = −10, y = −½: A = 20, B = 0.05 → A again.',
    takeaway: 'With two negatives, compare sizes (absolute values); the signs cancel in a ratio.'
  },
  plugTable: { headers: ['(x, y)', 'A: x/y', 'B: y/x', 'Bigger'], rows: [['(−2, −1)', '2', '½', 'A'], ['(−1, −½)', '2', '½', 'A'], ['(−10, −1)', '10', '0.1', 'A'], ['(−½, −¼)', '2', '½', 'A'], ['(−1.5, −1)', '1.5', '⅔', 'A'], ['0, 1, ½, 10', 'not allowed (must be negative)', '', '–']], breaks: 'No case breaks A. The trap is choosing D because "negatives flip inequalities"; here the signs cancel.' },
  choiceExplanations: {
    A: 'Correct. x/y > 1 > y/x.',
    B: 'Wrong. Comes from treating x < y as meaning x is "smaller in size".',
    C: 'Wrong. Equality would need x = y.',
    D: 'Wrong. Every allowed pair gives A.'
  },
  likelyMistakeTags: ['Sign/negative trap'], targetTimeSec: 60
},
{
  id: 'Q-ALG-0027', section: 'quant', domain: 'algebra', subtopic: 'systems', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'If 3x + 2y = 17 and 2x + 3y = 13, what is the value of x − y?', answer: 4,
  explanation: {
    steps: ['Subtract the second equation from the first: (3x − 2x) + (2y − 3y) = 17 − 13.', 'x − y = 4.'],
    fastMethod: 'Second method (full solve): adding gives 5x + 5y = 30, so x + y = 6; with x − y = 4, x = 5, y = 1. Check: 15 + 2 = 17 ✓, 10 + 3 = 13 ✓.',
    takeaway: 'When the question asks for a combination such as x − y, add or subtract the equations instead of solving for each variable.'
  },
  choiceExplanations: { correct: '4.', commonWrong: '6 is x + y. 5 is x alone. 30 is the sum of the right-hand sides.' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 50
},
{
  id: 'Q-ALG-0028', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'mc-single', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'For all numbers a and b, the operation ◊ is defined by a ◊ b = ab − a − b. If 3 ◊ k = 7, what is the value of k?',
  choices: ['2', '3', '4', '5', '10'], answer: 'D',
  explanation: {
    steps: ['3 ◊ k = 3k − 3 − k = 2k − 3.', '2k − 3 = 7 → k = 5.'],
    fastMethod: 'Backsolve: k = 5 → 15 − 3 − 5 = 7 ✓.',
    takeaway: 'Custom symbols are just substitution: write the rule with the given numbers, then solve.'
  },
  choiceExplanations: {
    A: 'Wrong. 6 − 3 − 2 = 1.',
    B: 'Wrong. 9 − 3 − 3 = 3.',
    C: 'Wrong. 12 − 3 − 4 = 5.',
    D: 'Correct. 15 − 3 − 5 = 7.',
    E: 'Wrong. 2k = 10 was solved but not divided by 2.'
  },
  likelyMistakeTags: ['Arithmetic slip'], targetTimeSec: 50
},
{
  id: 'Q-ALG-0029', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'r and s are the two roots of x^2 − 6x + c = 0, and r − s = 4.', quantityA: 'c', quantityB: '5', answer: 'C',
  explanation: {
    steps: ['Sum of roots = 6: r + s = 6.', 'With r − s = 4: r = 5, s = 1.', 'Product of roots = c = 5 · 1 = 5 → C.'],
    fastMethod: 'Second method: (r − s)² = (r + s)² − 4rs → 16 = 36 − 4c → c = 5.',
    takeaway: 'For x² + bx + c: roots sum to −b and multiply to c.'
  },
  choiceExplanations: {
    A: 'Wrong. c is exactly 5.',
    B: 'Wrong. Same reason.',
    C: 'Correct. c = rs = 5.',
    D: 'Wrong. The two conditions fix r, s and therefore c.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 80
},
{
  id: 'Q-ALG-0030', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'Which of the following values of x satisfy |2x − 3| < 5? Indicate all such values.',
  choices: ['−2', '−1', '0', '1.5', '3.9', '4'], answer: ['C', 'D', 'E'],
  explanation: {
    steps: ['|2x − 3| < 5 ⇔ −5 < 2x − 3 < 5.', 'Add 3: −2 < 2x < 8. Divide by 2: −1 < x < 4.', 'Inside the open interval: 0, 1.5, 3.9.'],
    fastMethod: 'Plug the endpoints: x = −1 gives |−5| = 5, not < 5; x = 4 gives 5, not < 5. Strict inequality excludes both.',
    takeaway: '|expression| < k becomes a sandwich −k < expression < k; watch whether endpoints are included.'
  },
  choiceExplanations: {
    A: 'Wrong. |−7| = 7.',
    B: 'Wrong. |−5| = 5, which is not less than 5.',
    C: 'Correct. |−3| = 3.',
    D: 'Correct. |0| = 0.',
    E: 'Correct. |4.8| = 4.8.',
    F: 'Wrong. |5| = 5, not less than 5.'
  },
  likelyMistakeTags: ['Misread constraint', 'Sign/negative trap'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0031', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A car travels the first 120 miles of a trip at 40 miles per hour and the next 120 miles at 60 miles per hour. What is the car\'s average speed, in miles per hour, for the whole trip?',
  choices: ['45', '48', '50', '52', '54'], answer: 'B',
  explanation: {
    steps: ['Time for each part: 120/40 = 3 h and 120/60 = 2 h.', 'Total distance 240 miles, total time 5 h.', 'Average speed = 240/5 = 48.'],
    fastMethod: 'Equal distances → harmonic mean: 2·40·60/(40 + 60) = 4800/100 = 48.',
    takeaway: 'Average speed = total distance ÷ total time, never the plain average of the speeds.'
  },
  choiceExplanations: {
    A: 'Wrong. The answer is below 50 (more time at 40 mph), but 240 ÷ 5 is 48, not 45.',
    B: 'Correct. 240 miles in 5 hours.',
    C: 'Wrong. 50 is the plain average of 40 and 60.',
    D: 'Wrong. Above the plain average, which is impossible here because more time is spent at the slower speed.',
    E: 'Wrong. Same reason as D.'
  },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0032', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'Pipe A can fill a tank in 6 hours and pipe B can fill it in 4 hours. Drain C can empty the full tank in 12 hours. If the tank is empty and all three are opened at the same time, how many hours will it take to fill the tank?', answer: 3,
  explanation: {
    steps: ['Rates in tanks per hour: A = 1/6, B = 1/4, C = −1/12.', 'Combined: 2/12 + 3/12 − 1/12 = 4/12 = 1/3 tank per hour.', 'Time = 1 ÷ (1/3) = 3 hours.'],
    fastMethod: 'Pick a tank of 12 units: A adds 2/h, B adds 3/h, C removes 1/h → net 4/h → 12/4 = 3 hours.',
    takeaway: 'Add rates, not times; give a drain a negative rate.'
  },
  choiceExplanations: { correct: '3.', commonWrong: '2.4 ignores the drain (A and B alone). 2 adds the drain\'s rate instead of subtracting it. 7.33 averages the three times.' },
  likelyMistakeTags: ['Concept gap', 'Sign/negative trap'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0033', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'Line k passes through the point (2, 5) and is perpendicular to the line 2x + 3y = 6. What is the y-intercept of line k?',
  choices: ['−1', '2', '3.5', '5', '8'], answer: 'B',
  explanation: {
    steps: ['Rewrite 2x + 3y = 6 as y = −(2/3)x + 2: slope −2/3.', 'Perpendicular slope = 3/2.', 'Line k: y − 5 = (3/2)(x − 2). At x = 0: y = 5 − 3 = 2.'],
    fastMethod: 'From (2, 5), move 2 units left to x = 0: with slope 3/2 the line drops 3 → (0, 2).',
    takeaway: 'Perpendicular slopes are negative reciprocals; then walk from the given point to x = 0.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses slope 3 (forgets the 2 in 3/2).',
    B: 'Correct. (0, 2).',
    C: 'Wrong. Comes from a slope of 3/4 (coefficients mixed up): 5 − 1.5 = 3.5.',
    D: 'Wrong. Confuses the y-coordinate of the given point with the intercept.',
    E: 'Wrong. Adds 3 instead of subtracting when moving left.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Formula recall'], targetTimeSec: 90
}
);
