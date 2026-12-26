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
},
/* ---------- harder set ---------- */
{
  id: 'Q-ALG-0034', section: 'quant', domain: 'algebra', subtopic: 'linear-equations', format: 'numeric', difficulty: 3, trap: false, trapType: null,
  stem: 'If \\frac{2x − 1}{3} − \\frac{x + 2}{4} = 2, what is the value of x? Give your answer as a decimal.', answer: 6.8,
  explanation: {
    steps: ['Multiply every term by 12: 4(2x − 1) − 3(x + 2) = 24.', '8x − 4 − 3x − 6 = 24.', '5x = 34, so x = 6.8.'],
    fastMethod: 'Clear fractions once with 12, and distribute the −3 to both terms.',
    takeaway: 'A minus sign in front of a fraction applies to its whole numerator.'
  },
  choiceExplanations: { correct: '(12.6)/3 − (8.8)/4 = 4.2 − 2.2 = 2.', commonWrong: '4.4 comes from writing −3(x + 2) as −3x + 6.' },
  likelyMistakeTags: ['Algebra slip', 'Sign/negative trap'], targetTimeSec: 85
},
{
  id: 'Q-ALG-0035', section: 'quant', domain: 'algebra', subtopic: 'linear-equations', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: '5x − 2y = 3y + 10',
  quantityA: 'x − y', quantityB: '2', answer: 'C',
  explanation: {
    steps: ['Subtract 3y from both sides: 5x − 5y = 10.', 'Divide by 5: x − y = 2.'],
    fastMethod: 'Collect the letters on one side and look for x − y as a block.',
    takeaway: 'You may not need x and y separately; solve for the expression asked.'
  },
  choiceExplanations: {
    A: 'Wrong. x − y is exactly 2.',
    B: 'Wrong. x − y is exactly 2.',
    C: 'Correct. 5(x − y) = 10.',
    D: 'Wrong. x and y are not fixed, but their difference is.'
  },
  likelyMistakeTags: ['Algebra slip'], targetTimeSec: 55
},
{
  id: 'Q-ALG-0036', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'mc-single', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'The equation x^2 + kx + 36 = 0 has exactly one real solution. If k < 0, what is the value of k?',
  choices: ['−36', '−18', '−12', '−6', '12'], answer: 'C',
  explanation: {
    steps: ['One solution means the left side is a perfect square: (x + k/2)^2.', '(k/2)^2 = 36, so k/2 = 6 or −6.', 'k < 0 gives k = −12.'],
    fastMethod: 'x^2 − 12x + 36 = (x − 6)^2.',
    takeaway: 'One solution ⇔ discriminant k^2 − 4 × 36 = 0.'
  },
  choiceExplanations: {
    A: 'Wrong. Confuses k with the constant term.',
    B: 'Wrong. k = −18 gives a positive discriminant, so two solutions.',
    C: 'Correct. (x − 6)^2 = 0.',
    D: 'Wrong. −6 is k/2.',
    E: 'Wrong. Gives one solution but breaks k < 0.'
  },
  likelyMistakeTags: ['Misread constraint', 'Formula recall'], targetTimeSec: 70
},
{
  id: 'Q-ALG-0037', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  stem: 'r and s are the two solutions of the equation x^2 − 7x + 4 = 0. What is the value of r^2 + s^2?', answer: 41,
  explanation: {
    steps: ['Sum of the solutions: r + s = 7. Product: rs = 4.', 'r^2 + s^2 = (r + s)^2 − 2rs.', '= 49 − 8 = 41.'],
    fastMethod: 'Square the sum and subtract twice the product. No quadratic formula needed.',
    takeaway: 'For x^2 + bx + c = 0, the solutions add to −b and multiply to c.'
  },
  choiceExplanations: { correct: '7^2 − 2 × 4 = 41.', commonWrong: '49 forgets the middle term 2rs; 45 subtracts rs only once.' },
  likelyMistakeTags: ['Formula recall', 'Algebra slip'], targetTimeSec: 95
},
{
  id: 'Q-ALG-0038', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'For which of the following values of k does the equation x^2 + 6x + k = 0 have two different real solutions? Indicate all such values.',
  choices: ['−4', '0', '5', '9', '12'], answer: ['A', 'B', 'C'],
  explanation: {
    steps: ['Two different solutions need a positive discriminant: 36 − 4k > 0.', 'So k < 9.', '−4, 0 and 5 qualify.'],
    fastMethod: '(x + 3)^2 = 9 − k. The right side must be positive, so k < 9.',
    takeaway: 'Positive discriminant: two solutions. Zero: one. Negative: none.'
  },
  choiceExplanations: {
    A: 'Correct. −4 < 9. A negative k is fine.',
    B: 'Correct. x(x + 6) = 0 has solutions 0 and −6.',
    C: 'Correct. (x + 1)(x + 5) = 0.',
    D: 'Wrong. (x + 3)^2 = 0 has only one solution.',
    E: 'Wrong. The discriminant is 36 − 48 < 0.'
  },
  likelyMistakeTags: ['Concept gap', 'Fraction/zero case skipped'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0039', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'qc', difficulty: 4, trap: true, trapType: 'negative',
  stem: 'x^2 > x',
  quantityA: 'x', quantityB: '1', answer: 'D',
  plugTable: {
    headers: ['x', 'x^2 > x?', 'A: x against B: 1', 'Bigger'],
    rows: [['1', '1 > 1, no', '', 'not allowed'], ['0', '0 > 0, no', '', 'not allowed'], ['−1', '1 > −1, yes', '−1 against 1', 'B'], ['½', '¼ > ½, no', '', 'not allowed'], ['−½', '¼ > −½, yes', '−½ against 1', 'B'], ['10', '100 > 10, yes', '10 against 1', 'A']],
    breaks: 'x = 10 suggests A, because dividing by x gives x > 1. The negative values x = −1 and −½ also satisfy x^2 > x and make B greater.'
  },
  explanation: {
    steps: ['x^2 − x > 0 means x(x − 1) > 0.', 'That is true when x > 1 or when x < 0.', 'x = 2 makes A greater; x = −1 makes B greater.'],
    fastMethod: 'Do not divide by x. Test one large value and one negative value: they disagree.',
    takeaway: 'Never divide an inequality by a variable whose sign you do not know.'
  },
  choiceExplanations: {
    A: 'Wrong. True for x = 10, false for x = −1.',
    B: 'Wrong. True for x = −1, false for x = 10.',
    C: 'Wrong. x = 1 does not satisfy x^2 > x.',
    D: 'Correct. x can be above 1 or below 0.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Algebra slip'], targetTimeSec: 70
},
{
  id: 'Q-ALG-0040', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'If −2 ≤ x ≤ 5 and −4 ≤ y ≤ 3, what is the greatest possible value of (x − y)^2?',
  choices: ['4', '25', '49', '64', '81'], answer: 'E',
  explanation: {
    steps: ['Greatest x − y: 5 − (−4) = 9. Least x − y: −2 − 3 = −5.', 'Squares: 81 and 25.', 'The greatest is 81.'],
    fastMethod: 'A square is largest at the point farthest from 0. Compare 9 and −5.',
    takeaway: 'To maximise a difference, take the largest first value and the smallest second value.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses 5 − 3, two maximums.',
    B: 'Wrong. Uses the least difference, −5.',
    C: 'Wrong. Uses the width of each interval, 7.',
    D: 'Wrong. 8 is not the largest difference.',
    E: 'Correct. (5 − (−4))^2 = 81.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Arithmetic slip'], targetTimeSec: 85
},
{
  id: 'Q-ALG-0041', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'mc-multi', difficulty: 5, trap: false, trapType: null,
  stem: 'If a < 0 < b and |a| > |b|, which of the following must be true? Indicate all such statements.',
  choices: ['a + b < 0', 'ab < 0', 'a^2 > b^2', '\\frac{1}{a} > \\frac{1}{b}', '\\frac{a}{b} < −1', 'b − a < 0'], answer: ['A', 'B', 'C', 'E'],
  explanation: {
    steps: ['Try a = −3, b = 2: a + b = −1, ab = −6, a^2 = 9 > 4, 1/a < 0 < 1/b, a/b = −1.5, b − a = 5.', 'In general, a is negative and farther from 0 than b.', 'So the sum is negative, the product is negative, a^2 is greater and a/b is below −1.', '1/a is negative and 1/b is positive, and b − a is positive minus negative.'],
    fastMethod: 'Plug in a = −3, b = 2 to knock out D and F, then use the signs to confirm the rest.',
    takeaway: '|a| > |b| always gives a^2 > b^2, whatever the signs.'
  },
  choiceExplanations: {
    A: 'Correct. The negative number has the greater size.',
    B: 'Correct. Negative × positive.',
    C: 'Correct. Squares follow absolute values.',
    D: 'Wrong. A negative number is never greater than a positive one.',
    E: 'Correct. The size of a/b is above 1 and its sign is negative.',
    F: 'Wrong. b − a is positive.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Concept gap'], targetTimeSec: 115
},
{
  id: 'Q-ALG-0042', section: 'quant', domain: 'algebra', subtopic: 'systems', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'If x + y = 14, y + z = 21 and x + z = 17, what is the value of x + y + z?', answer: 26,
  explanation: {
    steps: ['Add the three equations: 2x + 2y + 2z = 52.', 'Divide by 2: x + y + z = 26.'],
    fastMethod: 'Add everything and halve it.',
    takeaway: 'With symmetric equations, add them all before solving for single letters.'
  },
  choiceExplanations: { correct: '52 ÷ 2 = 26 (x = 5, y = 9, z = 12).', commonWrong: '52 forgets that each letter was counted twice.' },
  likelyMistakeTags: ['Algebra slip', 'Misread constraint'], targetTimeSec: 55
},
{
  id: 'Q-ALG-0043', section: 'quant', domain: 'algebra', subtopic: 'systems', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'For what value of k does the following pair of equations have no solution? 3x + ky = 8 and 6x − 10y = 5',
  choices: ['−10', '−5', '−3', '5', '10'], answer: 'B',
  explanation: {
    steps: ['No solution means parallel lines: the x and y coefficients are in the same ratio, but the constants are not.', '6 is twice 3, so −10 must be twice k: k = −5.', 'Check the constants: 5 is not twice 8, so the lines are different.'],
    fastMethod: 'Double the first equation: 6x + 2ky = 16. Match 2k = −10.',
    takeaway: 'Same left side with different right sides means no solution.'
  },
  choiceExplanations: {
    A: 'Wrong. Copies the coefficient without halving it.',
    B: 'Correct. 6x − 10y cannot equal both 16 and 5.',
    C: 'Wrong. −3 is not in the ratio 1 to 2 with −10.',
    D: 'Wrong. Loses the minus sign.',
    E: 'Wrong. Wrong sign and not halved.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Concept gap'], targetTimeSec: 85
},
{
  id: 'Q-ALG-0044', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'If f(x) = x^2 − 4x for all x, which of the following is equal to f(a + 1) − f(a − 1)?',
  choices: ['−8', '2a − 8', '4a − 8', '4a', '4a + 8'], answer: 'C',
  explanation: {
    steps: ['f(a + 1) = a^2 + 2a + 1 − 4a − 4 = a^2 − 2a − 3.', 'f(a − 1) = a^2 − 2a + 1 − 4a + 4 = a^2 − 6a + 5.', 'Difference: 4a − 8.'],
    fastMethod: 'Plug in a = 1: f(2) − f(0) = −4 − 0 = −4. Only 4a − 8 gives −4.',
    takeaway: 'With letters in the choices, pick an easy number and test.'
  },
  choiceExplanations: {
    A: 'Wrong. Only the −4x part; the squares also differ, by 4a.',
    B: 'Wrong. The squares differ by 4a, not 2a.',
    C: 'Correct. 4a from the squares and −8 from −4x.',
    D: 'Wrong. Leaves out the −4x part.',
    E: 'Wrong. Sign error in −4(a − 1).'
  },
  likelyMistakeTags: ['Algebra slip', 'Sign/negative trap'], targetTimeSec: 100
},
{
  id: 'Q-ALG-0045', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'The function f is defined by f(x) = ax + b, where a and b are constants. If f(2) = 7 and f(5) = 16, what is the value of f(−4)?', answer: -11,
  explanation: {
    steps: ['Slope a = (16 − 7) ÷ (5 − 2) = 3.', 'b = 7 − 3 × 2 = 1.', 'f(−4) = −12 + 1 = −11.'],
    fastMethod: 'From x = 2 to x = −4 is 6 steps back at 3 each: 7 − 18 = −11.',
    takeaway: 'A linear function changes by the same amount for each step in x.'
  },
  choiceExplanations: { correct: '3(−4) + 1 = −11.', commonWrong: '13 uses x = 4, and −13 subtracts b instead of adding it.' },
  likelyMistakeTags: ['Sign/negative trap', 'Arithmetic slip'], targetTimeSec: 70
},
{
  id: 'Q-ALG-0046', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'The line through the points (−2, 5) and (4, k) is parallel to the line through the points (0, 1) and (3, −5). What is the value of k?',
  choices: ['−12', '−7', '−4', '2', '17'], answer: 'B',
  explanation: {
    steps: ['Slope of the second line: (−5 − 1) ÷ 3 = −2.', 'Parallel lines have equal slopes: (k − 5) ÷ (4 − (−2)) = −2.', 'k − 5 = −12, so k = −7.'],
    fastMethod: 'From −2 to 4 is 6 steps right; at slope −2 the line drops 12: 5 − 12 = −7.',
    takeaway: 'Watch the run when an x-coordinate is negative: 4 − (−2) = 6.'
  },
  choiceExplanations: {
    A: 'Wrong. −12 is the change in y, not k.',
    B: 'Correct. (−7 − 5) ÷ 6 = −2.',
    C: 'Wrong. No run gives this with slope −2 from y = 5.',
    D: 'Wrong. Uses slope −½, the reciprocal.',
    E: 'Wrong. Uses slope +2.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Arithmetic slip'], targetTimeSec: 80
},
{
  id: 'Q-ALG-0047', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'In the xy-plane, what is the area of the triangle enclosed by the x-axis and the lines y = 2x + 6 and y = −x + 6?', answer: 27,
  explanation: {
    steps: ['Both lines cross the y-axis at (0, 6), so that is the top vertex.', 'y = 2x + 6 meets the x-axis at x = −3, and y = −x + 6 meets it at x = 6.', 'Base = 9, height = 6, area = 27.'],
    fastMethod: 'Sketch it: base from −3 to 6, height 6.',
    takeaway: 'Find the x-intercepts for the base and the crossing point for the height.'
  },
  choiceExplanations: { correct: '½ × 9 × 6 = 27.', commonWrong: '54 forgets the ½; 9 uses a base of 6 − 3 = 3 instead of 6 − (−3) = 9.' },
  likelyMistakeTags: ['Formula recall', 'Sign/negative trap'], targetTimeSec: 95
},
{
  id: 'Q-ALG-0048', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'In the xy-plane, a parabola has the equation y = (x − 3)^2 − 4.',
  quantityA: 'The product of the x-intercepts of the parabola', quantityB: 'The y-intercept of the parabola', answer: 'C',
  explanation: {
    steps: ['x-intercepts: (x − 3)^2 = 4, so x = 5 or x = 1. The product is 5.', 'y-intercept: x = 0 gives 9 − 4 = 5.', 'Equal.'],
    fastMethod: 'In y = x^2 + bx + c, the constant c is both the product of the roots and the y-intercept.',
    takeaway: 'For y = x^2 + bx + c, the product of the x-intercepts equals c.'
  },
  choiceExplanations: {
    A: 'Wrong. Both are 5.',
    B: 'Wrong. Both are 5. −4 is the lowest y-value, not the intercept.',
    C: 'Correct. 5 × 1 = 5 and (0 − 3)^2 − 4 = 5.',
    D: 'Wrong. The equation is fixed, so both values are fixed.'
  },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 85
},
{
  id: 'Q-ALG-0049', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'In the xy-plane, a circle has center (1, −2) and radius 5. Which of the following points lie on the circle? Indicate all such points.',
  choices: ['(4, 2)', '(−4, −2)', '(6, 3)', '(1, 3)', '(−2, −6)', '(5, 0)'], answer: ['A', 'B', 'D', 'E'],
  explanation: {
    steps: ['A point is on the circle when its distance from (1, −2) is 5.', '(4, 2): 3 across, 4 up → 5. (−4, −2): 5 across → 5.', '(6, 3): 5 and 5 → √50. (1, 3): 5 up → 5.', '(−2, −6): 3 and 4 → 5. (5, 0): 4 and 2 → √20.'],
    fastMethod: 'Look for steps of 3 and 4, or of 5 and 0, from the center.',
    takeaway: 'Radius 5 on a grid usually means a 3-4-5 triangle.'
  },
  choiceExplanations: {
    A: 'Correct. 3-4-5.',
    B: 'Correct. 5 units left.',
    C: 'Wrong. √50 is about 7.1.',
    D: 'Correct. 5 units up.',
    E: 'Correct. 3-4-5.',
    F: 'Wrong. √20 is about 4.5.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Arithmetic slip'], targetTimeSec: 110
},
{
  id: 'Q-ALG-0050', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'mc-single', difficulty: 4, trap: false, trapType: null, mentalMath: true,
  stem: 'Two trains are 300 miles apart on parallel tracks and travel toward each other, one at 45 miles per hour and the other at 55 miles per hour. How many miles apart are the trains exactly one hour before they pass each other?',
  choices: ['45', '55', '90', '100', '150'], answer: 'D',
  explanation: {
    steps: ['The gap closes at 45 + 55 = 100 miles per hour.', 'In the last hour the trains cover 100 miles between them.', 'So one hour before passing they are 100 miles apart.'],
    fastMethod: 'Work backward from the meeting: one hour of closing speed. The 300 is not needed.',
    takeaway: '"Just before they meet" questions need only the closing speed.'
  },
  choiceExplanations: {
    A: 'Wrong. One train\'s distance only.',
    B: 'Wrong. The other train\'s distance only.',
    C: 'Wrong. Doubles 45 and ignores the second train\'s speed.',
    D: 'Correct. 45 + 55.',
    E: 'Wrong. Half the starting distance, which is not what is asked.'
  },
  likelyMistakeTags: ['Wrong setup', 'Misread constraint'], targetTimeSec: 75
},
{
  id: 'Q-ALG-0051', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  stem: 'Six identical machines, working together at the same constant rate, can finish a job in 10 hours. The six machines work for 4 hours, and then 2 more identical machines join them until the job is finished. How many hours does the whole job take?', answer: 8.5,
  explanation: {
    steps: ['The job is 6 × 10 = 60 machine-hours.', 'After 4 hours, 24 are done and 36 remain.', '8 machines need 36 ÷ 8 = 4.5 hours.', 'Total: 4 + 4.5 = 8.5 hours.'],
    fastMethod: 'Count machine-hours: 60 − 24 = 36, shared by 8 machines.',
    takeaway: 'Use worker-hours when identical workers come and go.'
  },
  choiceExplanations: { correct: '4 + 36 ÷ 8 = 8.5.', commonWrong: '4.5 is only the second stage; 7.5 is the time if all 8 machines worked from the start.' },
  likelyMistakeTags: ['Wrong setup', 'Misread constraint'], targetTimeSec: 105
},
{
  id: 'Q-ALG-0052', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'A boat travels 24 kilometers upstream in 3 hours and returns the same distance downstream in 2 hours. The speed of the boat in still water and the speed of the current are constant.',
  quantityA: 'The speed of the current, in kilometers per hour', quantityB: '2.5', answer: 'B',
  explanation: {
    steps: ['Upstream speed: 24 ÷ 3 = 8. Downstream speed: 24 ÷ 2 = 12.', 'boat − current = 8 and boat + current = 12.', 'Subtract: 2 × current = 4, so the current is 2.'],
    fastMethod: 'The current is half the gap between the two speeds: (12 − 8) ÷ 2 = 2.',
    takeaway: 'Boat speed is the average of the two speeds; the current is half their difference.'
  },
  choiceExplanations: {
    A: 'Wrong. 4 is the full gap; the current is half of it.',
    B: 'Correct. 2 < 2.5.',
    C: 'Wrong. The current is 2.',
    D: 'Wrong. Two speeds fix both unknowns.'
  },
  likelyMistakeTags: ['Wrong setup', 'Arithmetic slip'], targetTimeSec: 85
},
{
  id: 'Q-ALG-0053', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'mc-single', difficulty: 5, trap: false, trapType: null,
  stem: 'A tank holds 60 liters of a solution that is 30% salt. How many liters of the solution must be drained and replaced with pure water so that the tank holds 60 liters of a solution that is 20% salt?',
  choices: ['10', '15', '18', '20', '30'], answer: 'D',
  explanation: {
    steps: ['Salt at first: 30% of 60 = 18 liters. Salt needed: 20% of 60 = 12 liters.', 'Draining x liters removes 0.3x liters of salt.', '18 − 0.3x = 12, so x = 20.'],
    fastMethod: 'The strength must fall to 20/30 = ⅔ of what it was, so ⅓ of the tank is replaced: 20 liters.',
    takeaway: 'Replacing with water keeps the same fraction of salt as the fraction of solution left.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses the drop of 10 percentage points as liters.',
    B: 'Wrong. 15 liters leaves 13.5 of salt, which is 22.5%.',
    C: 'Wrong. 18 is the starting amount of salt.',
    D: 'Correct. 40 liters at 30% is 12 liters of salt in 60.',
    E: 'Wrong. 30 liters would halve the strength to 15%.'
  },
  likelyMistakeTags: ['Wrong setup', 'Concept gap'], targetTimeSec: 110
},
{
  id: 'Q-ALG-0054', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'The ratio of Nadia\'s age to Omar\'s age is now 3 to 2. In 8 years, the ratio will be 5 to 4. How old is Nadia now?', answer: 12,
  explanation: {
    steps: ['Let the ages be 3k and 2k.', '(3k + 8) ÷ (2k + 8) = 5 ÷ 4, so 12k + 32 = 10k + 40.', 'k = 4, so Nadia is 12.'],
    fastMethod: 'The age gap never changes: it is 1 part in both ratios. Nadia goes from 3 parts to 5 parts in 8 years, so each part is 4 and she is 12.',
    takeaway: 'The difference between two ages stays constant.'
  },
  choiceExplanations: { correct: '12 and 8 now; 20 and 16 in 8 years, which is 5 to 4.', commonWrong: '8 is Omar\'s age, and 20 is Nadia\'s age in 8 years.' },
  likelyMistakeTags: ['Misread constraint', 'Algebra slip'], targetTimeSec: 90
},
{
  id: 'Q-ALG-0055', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A shop buys a number of identical lamps. It sells 60% of them at a profit of 40% on cost and the rest at a loss of 25% on cost. What is the shop\'s overall profit, as a percent of the total cost?',
  choices: ['7.5%', '14%', '15%', '24%', '34%'], answer: 'B',
  explanation: {
    steps: ['Let the total cost be 100, so 60 is spent on the first group and 40 on the rest.', 'Profit on the first group: 40% of 60 = 24. Loss on the rest: 25% of 40 = 10.', 'Overall profit: 24 − 10 = 14, which is 14%.'],
    fastMethod: '0.6 × 40 − 0.4 × 25 = 24 − 10.',
    takeaway: 'Weight each percent by its share of the cost.'
  },
  choiceExplanations: {
    A: 'Wrong. The plain average of 40 and −25 ignores the 60/40 split.',
    B: 'Correct. 24 − 10.',
    C: 'Wrong. The difference 40 − 25 ignores the split.',
    D: 'Wrong. Leaves out the loss.',
    E: 'Wrong. Adds the loss instead of subtracting it.'
  },
  likelyMistakeTags: ['Wrong setup', 'Arithmetic slip'], targetTimeSec: 85
},
{
  id: 'Q-ALG-0056', section: 'quant', domain: 'algebra', subtopic: 'word-other', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'P dollars is invested for 2 years at an annual interest rate of r percent, where P > 0 and r > 0.',
  quantityA: 'The interest earned if interest is compounded annually', quantityB: 'The interest earned if the interest is simple', answer: 'A',
  explanation: {
    steps: ['Simple interest: 2 × P × r/100.', 'Compounded: P(1 + r/100)^2 − P = 2P × r/100 + P(r/100)^2.', 'The extra term is positive, so A is greater.'],
    fastMethod: 'Year 1 is the same. In year 2, compound interest also earns interest on the first year\'s interest.',
    takeaway: 'After more than one period, compound interest beats simple interest at the same rate.'
  },
  choiceExplanations: {
    A: 'Correct. Compound interest earns interest on interest.',
    B: 'Wrong. Simple interest never earns more over 2 years.',
    C: 'Wrong. They would be equal after 1 year, not 2.',
    D: 'Wrong. The extra term is positive for every P and r above 0.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 60
},
{
  id: 'Q-ALG-0057', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'x^2 − 5x + 6 = 0 and y^2 − 7y + 12 = 0',
  quantityA: 'x', quantityB: 'y', answer: 'D',
  explanation: {
    steps: ['(x − 2)(x − 3) = 0, so x is 2 or 3.', '(y − 3)(y − 4) = 0, so y is 3 or 4.', 'x = 2, y = 4 makes B greater, but x = 3, y = 3 makes them equal.'],
    fastMethod: 'List both sets of roots and look for an overlap: 3 is in both.',
    takeaway: 'Two quadratics give four pairs. Check whether they all agree.'
  },
  choiceExplanations: {
    A: 'Wrong. x is never greater than y.',
    B: 'Wrong. True for three of the four pairs, but not when both are 3.',
    C: 'Wrong. True only when both are 3.',
    D: 'Correct. B can be greater, or they can be equal.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 80
},
{
  id: 'Q-ALG-0058', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'mc-single', difficulty: 5, trap: false, trapType: null,
  stem: 'How many integers x satisfy both (x − 2)(x + 5) ≤ 0 and x^2 > 4?',
  choices: ['2', '3', '4', '5', '8'], answer: 'B',
  explanation: {
    steps: ['(x − 2)(x + 5) ≤ 0 means −5 ≤ x ≤ 2.', 'x^2 > 4 means x > 2 or x < −2.', 'Together: −5 ≤ x < −2, so x = −5, −4 or −3.', 'Three integers.'],
    fastMethod: 'List −5 to 2 and cross out every number whose square is 4 or less.',
    takeaway: 'Solve each condition on a number line, then keep the overlap. Check whether ends are included.'
  },
  choiceExplanations: {
    A: 'Wrong. Leaves out −5, but ≤ includes it.',
    B: 'Correct. −5, −4, −3.',
    C: 'Wrong. Includes −2, but (−2)^2 = 4 is not greater than 4.',
    D: 'Wrong. Counts integers whose square is at most 4 instead.',
    E: 'Wrong. Uses only the first condition.'
  },
  likelyMistakeTags: ['Misread constraint', 'Sign/negative trap'], targetTimeSec: 105
},
{
  id: 'Q-ALG-0059', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'The function f is defined by f(x) = |x − 1| − x for all numbers x. For which of the following values of x is f(x) = −1? Indicate all such values.',
  choices: ['−1', '0', '\\frac{1}{2}', '1', '2.5', '10'], answer: ['D', 'E', 'F'],
  explanation: {
    steps: ['If x ≥ 1, then |x − 1| = x − 1, so f(x) = −1 for every such x.', 'If x < 1, then |x − 1| = 1 − x, so f(x) = 1 − 2x, which is −1 only at x = 1.', 'So f(x) = −1 exactly when x ≥ 1.'],
    fastMethod: 'Plug in all six: 3, 1, 0, −1, −1, −1.',
    takeaway: 'Split an absolute value at the point where the inside changes sign.'
  },
  choiceExplanations: {
    A: 'Wrong. f(−1) = 2 + 1 = 3.',
    B: 'Wrong. f(0) = 1.',
    C: 'Wrong. f(½) = ½ − ½ = 0.',
    D: 'Correct. f(1) = 0 − 1 = −1.',
    E: 'Correct. f(2.5) = 1.5 − 2.5 = −1.',
    F: 'Correct. f(10) = 9 − 10 = −1.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Sign/negative trap'], targetTimeSec: 95
}
);
