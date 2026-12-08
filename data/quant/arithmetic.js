/* data/quant/arithmetic.js — original Arithmetic questions. Schema: docs/CONTENT_GUIDE.md
   Every answer was solved twice (two methods where possible). */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.questions.push(
{
  id: 'Q-ARI-0001', section: 'quant', domain: 'arithmetic', subtopic: 'exponents-roots', format: 'qc', difficulty: 3, trap: true, trapType: 'fraction',
  stem: 'x is a real number.', quantityA: 'x³', quantityB: 'x²', answer: 'D',
  explanation: {
    steps: ['Try x = 2: A = 8, B = 4, so A is greater.', 'Try x = ½: A = ⅛, B = ¼, so B is greater.', 'Different results for allowed values → the relationship cannot be determined.'],
    fastMethod: 'Run the plug-in set. A positive integer (2 or 10) makes A bigger; any fraction between 0 and 1 or any negative makes B bigger. Two outcomes → D.',
    takeaway: 'Powers of numbers between 0 and 1 shrink, and odd powers keep the sign: always test ½ and −1.'
  },
  plugTable: { headers: ['x', 'A: x³', 'B: x²', 'Bigger'], rows: [['1', '1', '1', 'equal'], ['0', '0', '0', 'equal'], ['−1', '−1', '1', 'B'], ['½', '⅛', '¼', 'B'], ['−½', '−⅛', '¼', 'B'], ['10', '1000', '100', 'A']], breaks: 'x = 1 and 0 suggest "equal" and x = 10 suggests A, but every negative and every fraction between 0 and 1 makes B bigger.' },
  choiceExplanations: {
    A: 'Wrong. True only for x > 1 (e.g., x = 10). Fails for x = ½ and x = −1.',
    B: 'Wrong. True for fractions and negatives, but fails for x = 10.',
    C: 'Wrong. Equal only at x = 0 and x = 1.',
    D: 'Correct. Different allowed values give different relationships.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Sign/negative trap'], targetTimeSec: 75
},
{
  id: 'Q-ARI-0002', section: 'quant', domain: 'arithmetic', subtopic: 'number-line', format: 'qc', difficulty: 3, trap: true, trapType: 'zero',
  stem: 'x is an integer.', quantityA: 'x²', quantityB: 'x', answer: 'D',
  explanation: {
    steps: ['For any integer, x² ≥ x (fractions between 0 and 1 are excluded).', 'But equality happens at x = 0 and x = 1, while x = 2 gives A > B.', 'Since A can be greater OR equal, the answer is D.'],
    fastMethod: 'Plug 2 (A greater), then 0 or 1 (equal). Two outcomes → D. Note that "integer" removes the fractions, but not 0 and 1.',
    takeaway: '"A is greater or equal" is still D: you need a single fixed relationship.'
  },
  plugTable: { headers: ['x', 'A: x²', 'B: x', 'Bigger'], rows: [['1', '1', '1', 'equal'], ['0', '0', '0', 'equal'], ['−1', '1', '−1', 'A'], ['½', '—', '—', 'not an integer'], ['−½', '—', '—', 'not an integer'], ['10', '100', '10', 'A']], breaks: 'x = 0 and x = 1 make the quantities equal; every other integer makes A bigger.' },
  choiceExplanations: {
    A: 'Wrong. Tempting because most integers give A > B, but x = 0 and x = 1 give equality.',
    B: 'Wrong. For integers x² is never less than x.',
    C: 'Wrong. Equal only for x = 0 or 1.',
    D: 'Correct. Both "A greater" and "equal" occur.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Misread constraint'], targetTimeSec: 70
},
{
  id: 'Q-ARI-0003', section: 'quant', domain: 'arithmetic', subtopic: 'absolute-value', format: 'qc', difficulty: 2, trap: true, trapType: 'negative',
  stem: 'x is a real number.', quantityA: '|x|', quantityB: 'x', answer: 'D',
  explanation: {
    steps: ['If x ≥ 0, |x| = x → equal.', 'If x < 0, |x| = −x > 0 > x → A greater.', 'Both cases are possible → D.'],
    fastMethod: 'Plug 1 (equal) and −1 (A greater). Done.',
    takeaway: '|x| = x only when x ≥ 0; negatives always break it.'
  },
  plugTable: { headers: ['x', 'A: |x|', 'B: x', 'Bigger'], rows: [['1', '1', '1', 'equal'], ['0', '0', '0', 'equal'], ['−1', '1', '−1', 'A'], ['½', '½', '½', 'equal'], ['−½', '½', '−½', 'A'], ['10', '10', '10', 'equal']], breaks: 'Every nonnegative value gives "equal"; only negatives (−1, −½) make A bigger.' },
  choiceExplanations: {
    A: 'Wrong. A is greater only for negative x.',
    B: 'Wrong. |x| is never less than x.',
    C: 'Wrong. Fails for any negative x, e.g., x = −1.',
    D: 'Correct. Equal for x ≥ 0, A greater for x < 0.'
  },
  likelyMistakeTags: ['Sign/negative trap'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0004', section: 'quant', domain: 'arithmetic', subtopic: 'fractions-decimals-percents', format: 'qc', difficulty: 3, trap: true, trapType: 'fraction',
  stem: 'x > 0', quantityA: '\\frac{1}{x}', quantityB: 'x', answer: 'D',
  explanation: {
    steps: ['x = 1: both equal 1.', 'x = ½: 1/x = 2 > ½ → A greater.', 'x = 10: 1/x = 0.1 < 10 → B greater.', 'Three different outcomes → D.'],
    fastMethod: 'Test 1, then a fraction, then a big number. Reciprocals flip size around 1.',
    takeaway: 'For positive x, 1/x > x exactly when 0 < x < 1.'
  },
  plugTable: { headers: ['x', 'A: 1/x', 'B: x', 'Bigger'], rows: [['1', '1', '1', 'equal'], ['0', '—', '—', 'not allowed (x > 0)'], ['−1', '—', '—', 'not allowed'], ['½', '2', '½', 'A'], ['−½', '—', '—', 'not allowed'], ['10', '0.1', '10', 'B']], breaks: 'x = 1 says equal, x = 10 says B, but a fraction like ½ makes A bigger.' },
  choiceExplanations: {
    A: 'Wrong. Only for 0 < x < 1.',
    B: 'Wrong. Only for x > 1; fails at x = ½.',
    C: 'Wrong. Only at x = 1.',
    D: 'Correct. All three relationships occur.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped'], targetTimeSec: 70
},
{
  id: 'Q-ARI-0005', section: 'quant', domain: 'arithmetic', subtopic: 'number-line', format: 'qc', difficulty: 4, trap: true, trapType: 'negative',
  stem: 'x ≠ 0', quantityA: 'x + \\frac{1}{x}', quantityB: '2', answer: 'D',
  explanation: {
    steps: ['For x > 0: x + 1/x − 2 = (x − 1)²/x ≥ 0, so A ≥ 2 with equality at x = 1.', 'For x < 0: x + 1/x is negative (both terms negative), so A < 2.', 'A can be greater, equal or less → D.'],
    fastMethod: 'Plug x = 1 (equal) and x = −1 (A = −2, B greater). Two outcomes → D. Many people know "x + 1/x ≥ 2" but forget it holds only for positive x.',
    takeaway: 'Famous inequalities (like x + 1/x ≥ 2) usually require x > 0: check negatives.'
  },
  plugTable: { headers: ['x', 'A: x + 1/x', 'B: 2', 'Bigger'], rows: [['1', '2', '2', 'equal'], ['0', '—', '—', 'not allowed'], ['−1', '−2', '2', 'B'], ['½', '2.5', '2', 'A'], ['−½', '−2.5', '2', 'B'], ['10', '10.1', '2', 'A']], breaks: 'Positive values give A ≥ 2, but any negative value (−1, −½) makes B bigger.' },
  choiceExplanations: {
    A: 'Wrong. Holds for positive x ≠ 1 only.',
    B: 'Wrong. Holds for negative x only.',
    C: 'Wrong. Only at x = 1.',
    D: 'Correct. Positive and negative x give different relationships.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-ARI-0006', section: 'quant', domain: 'arithmetic', subtopic: 'exponents-roots', format: 'qc', difficulty: 3, trap: true, trapType: 'fraction',
  stem: 'x ≥ 0', quantityA: '\\sqrt{x}', quantityB: 'x', answer: 'D',
  explanation: {
    steps: ['x = 0 or 1: equal.', 'x = ¼: √x = ½ > ¼ → A.', 'x = 9: √x = 3 < 9 → B.', 'Different outcomes → D.'],
    fastMethod: 'Plug 0, a fraction, and a number above 1. Roots grow numbers between 0 and 1 and shrink numbers above 1.',
    takeaway: 'For 0 < x < 1, √x > x; for x > 1, √x < x.'
  },
  plugTable: { headers: ['x', 'A: √x', 'B: x', 'Bigger'], rows: [['1', '1', '1', 'equal'], ['0', '0', '0', 'equal'], ['−1', '—', '—', 'not allowed'], ['½', '≈0.707', '0.5', 'A'], ['−½', '—', '—', 'not allowed'], ['10', '≈3.16', '10', 'B']], breaks: 'x = 10 suggests B, x = 0 and 1 suggest equal, but x = ½ makes A bigger.' },
  choiceExplanations: {
    A: 'Wrong. Only for 0 < x < 1.',
    B: 'Wrong. Only for x > 1.',
    C: 'Wrong. Only at x = 0 or 1.',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped'], targetTimeSec: 70
},
{
  id: 'Q-ARI-0007', section: 'quant', domain: 'arithmetic', subtopic: 'odd-even-signs', format: 'qc', difficulty: 2, trap: true, trapType: 'negative',
  stem: 'xy > 0', quantityA: 'x + y', quantityB: '0', answer: 'D',
  explanation: {
    steps: ['xy > 0 means x and y have the same sign (and neither is 0).', 'Both positive → x + y > 0 (A).', 'Both negative → x + y < 0 (B).', 'Both are possible → D.'],
    fastMethod: 'Plug (1, 1) and (−1, −1).',
    takeaway: 'A positive product tells you "same sign", not "both positive".'
  },
  plugTable: { headers: ['(x, y)', 'A: x + y', 'B: 0', 'Bigger'], rows: [['(1, 1)', '2', '0', 'A'], ['(0, 1)', '—', '—', 'not allowed (xy = 0)'], ['(−1, −1)', '−2', '0', 'B'], ['(½, ½)', '1', '0', 'A'], ['(−½, −½)', '−1', '0', 'B'], ['(10, 10)', '20', '0', 'A']], breaks: 'Positive pairs suggest A; any pair of negatives makes B bigger.' },
  choiceExplanations: {
    A: 'Wrong. Assumes x and y are positive.',
    B: 'Wrong. Assumes both are negative.',
    C: 'Wrong. x + y cannot be 0 when xy > 0 (that would need opposite signs or zeros).',
    D: 'Correct.'
  },
  likelyMistakeTags: ['Sign/negative trap', 'Misread constraint'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0008', section: 'quant', domain: 'arithmetic', subtopic: 'fractions-decimals-percents', format: 'qc', difficulty: 1, trap: false, trapType: null, mentalMath: true,
  stem: '', quantityA: '38% of 250', quantityB: '250% of 38', answer: 'C',
  explanation: {
    steps: ['A = 0.38 × 250 = 95.', 'B = 2.5 × 38 = 95.', 'Equal → C.'],
    fastMethod: 'x% of y = y% of x always (both equal xy/100). No arithmetic needed.',
    takeaway: 'x% of y equals y% of x.'
  },
  choiceExplanations: {
    A: 'Wrong. Both equal 95.',
    B: 'Wrong. 250% looks bigger, but it is applied to a smaller number.',
    C: 'Correct. Both are (38 × 250)/100 = 95.',
    D: 'Wrong. Only numbers are involved, so the relationship is always determinable.'
  },
  likelyMistakeTags: ['Concept gap', 'Overused calculator'], targetTimeSec: 40
},
{
  id: 'Q-ARI-0009', section: 'quant', domain: 'arithmetic', subtopic: 'primes-factors', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: '', quantityA: 'The number of positive divisors of 72', quantityB: 'The number of positive divisors of 100', answer: 'A',
  explanation: {
    steps: ['72 = 2³ × 3² → (3+1)(2+1) = 12 divisors.', '100 = 2² × 5² → (2+1)(2+1) = 9 divisors.', '12 > 9 → A.'],
    fastMethod: 'Exponent formula: add 1 to each exponent and multiply. Second check by listing 100: 1, 2, 4, 5, 10, 20, 25, 50, 100 (9).',
    takeaway: 'Divisor count depends on exponents, not on how big the number is.'
  },
  choiceExplanations: {
    A: 'Correct. 12 divisors vs 9.',
    B: 'Wrong. 100 is bigger, but bigger numbers do not always have more divisors.',
    C: 'Wrong. 12 ≠ 9.',
    D: 'Wrong. Two specific numbers: the comparison is fixed.'
  },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 80
},
{
  id: 'Q-ARI-0010', section: 'quant', domain: 'arithmetic', subtopic: 'percent-change', format: 'mc-single', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: 'The price of a laptop was increased by 20% and the new price was then decreased by 25%. The final price is what percent change from the original price?',
  choices: ['A 5% decrease', 'A 10% decrease', 'A 5% increase', 'No change', 'A 15% decrease'], answer: 'B',
  explanation: {
    steps: ['Use multipliers: 1.20 × 0.75 = 0.90.', '0.90 of the original = a 10% decrease.'],
    fastMethod: 'Start at 100: up 20% → 120; down 25% of 120 = 30 → 90. Down 10%.',
    takeaway: 'Successive percent changes multiply; they never just add.'
  },
  choiceExplanations: {
    A: 'Wrong. This is what you get by adding +20% and −25%.',
    B: 'Correct. 1.2 × 0.75 = 0.9.',
    C: 'Wrong. The 25% decrease is applied to a larger base, so the net is a decrease.',
    D: 'Wrong. That would need the multipliers to multiply to 1.',
    E: 'Wrong. No combination of these steps gives 0.85.'
  },
  likelyMistakeTags: ['Concept gap', 'Careless/changed right answer'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0011', section: 'quant', domain: 'arithmetic', subtopic: 'remainders', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'When the positive integer n is divided by 7, the remainder is 5. What is the remainder when 3n + 4 is divided by 7?',
  choices: ['0', '1', '2', '4', '5'], answer: 'E',
  explanation: {
    steps: ['n = 7q + 5.', '3n + 4 = 21q + 15 + 4 = 21q + 19 = 7(3q + 2) + 5.', 'Remainder 5.'],
    fastMethod: 'Pick n = 5: 3(5) + 4 = 19; 19 = 2 × 7 + 5 → remainder 5. Check with n = 12: 40 = 5 × 7 + 5 ✓.',
    takeaway: 'For remainder questions, plug in the smallest number that fits: n = r.'
  },
  choiceExplanations: {
    A: 'Wrong. 19 is not a multiple of 7.',
    B: 'Wrong. Would come from forgetting the +4 (15 = 2 × 7 + 1).',
    C: 'Wrong. Arithmetic slip; 19 − 14 = 5, not 2.',
    D: 'Wrong. Would come from computing 3 × 5 − 4 = 11 → remainder 4.',
    E: 'Correct. 19 leaves remainder 5.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-ARI-0012', section: 'quant', domain: 'arithmetic', subtopic: 'gcd-lcm', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'Two positive integers have a greatest common divisor of 6 and a least common multiple of 180. If one of the integers is 36, what is the other?',
  choices: ['15', '30', '45', '60', '90'], answer: 'B',
  explanation: {
    steps: ['GCD × LCM = product of the two numbers: 6 × 180 = 1080.', 'Other = 1080 / 36 = 30.', 'Check: GCD(36, 30) = 6 and LCM(36, 30) = 180 ✓.'],
    fastMethod: 'Use the product rule, then verify with factorizations: 36 = 2²·3², 30 = 2·3·5 → GCD 2·3 = 6, LCM 2²·3²·5 = 180.',
    takeaway: 'For two positive integers, GCD × LCM = a × b.'
  },
  choiceExplanations: {
    A: 'Wrong. GCD(36, 15) = 3, not 6.',
    B: 'Correct. Satisfies both conditions.',
    C: 'Wrong. GCD(36, 45) = 9.',
    D: 'Wrong. GCD(36, 60) = 12.',
    E: 'Wrong. GCD(36, 90) = 18.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-ARI-0013', section: 'quant', domain: 'arithmetic', subtopic: 'remainders', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'What is the units digit of 3^{98}?',
  choices: ['1', '3', '5', '7', '9'], answer: 'E',
  explanation: {
    steps: ['Units digits of powers of 3 cycle: 3, 9, 7, 1 (period 4).', '98 ÷ 4 = 24 remainder 2.', 'The 2nd entry in the cycle is 9.'],
    fastMethod: 'Remainder of the exponent mod 4 picks the cycle entry. Double check: 3^{98} = 9^{49}; powers of 9 end in 9 for odd exponents → 9.',
    takeaway: 'Units digits of powers repeat every 4 (or fewer) steps.'
  },
  choiceExplanations: {
    A: 'Wrong. 1 is the units digit when the exponent is a multiple of 4.',
    B: 'Wrong. Exponents with remainder 1.',
    C: 'Wrong. Powers of 3 never end in 5.',
    D: 'Wrong. Exponents with remainder 3.',
    E: 'Correct. Remainder 2 → 9.'
  },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0014', section: 'quant', domain: 'arithmetic', subtopic: 'sequences', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'In an arithmetic sequence, the 3rd term is 14 and the 10th term is 49. What is the 20th term?',
  choices: ['94', '99', '100', '104', '109'], answer: 'B',
  explanation: {
    steps: ['From term 3 to term 10 is 7 steps: 7d = 49 − 14 = 35 → d = 5.', 'From term 10 to term 20 is 10 steps: 49 + 10 × 5 = 99.'],
    fastMethod: 'Count steps between known terms. Check: a₁ = 14 − 2(5) = 4; a₂₀ = 4 + 19 × 5 = 99 ✓.',
    takeaway: 'Between term m and term n there are n − m steps of size d.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses 9 steps from term 10 instead of 10.',
    B: 'Correct.',
    C: 'Wrong. 5 × 20 = 100 ignores the first term.',
    D: 'Wrong. Uses 11 steps.',
    E: 'Wrong. Off by two steps.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Formula recall'], targetTimeSec: 75
},
{
  id: 'Q-ARI-0015', section: 'quant', domain: 'arithmetic', subtopic: 'sd-normal', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'Scores on a test are approximately normally distributed with a mean of 500 and a standard deviation of 100. Approximately what percent of scores are between 400 and 700?',
  choices: ['68%', '76%', '82%', '95%', '98%'], answer: 'C',
  explanation: {
    steps: ['400 is 1 SD below the mean; 700 is 2 SD above.', 'Mean − 1 SD to mean: ≈34%.', 'Mean to +1 SD: ≈34%; +1 SD to +2 SD: ≈13.5%.', 'Total ≈ 34 + 34 + 13.5 = 81.5% ≈ 82%.'],
    fastMethod: 'Sketch the bell with 34 | 34 | 13.5 | 2.5 on each side and add the regions you need.',
    takeaway: 'Normal curve pieces: 34%, 13.5%, 2.5% on each side of the mean.'
  },
  choiceExplanations: {
    A: 'Wrong. 68% is within 1 SD on both sides (400–600).',
    B: 'Wrong. Not a sum of the standard regions.',
    C: 'Correct. ≈81.5%.',
    D: 'Wrong. 95% is within 2 SD on both sides (300–700).',
    E: 'Wrong. Too large.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-ARI-0016', section: 'quant', domain: 'arithmetic', subtopic: 'ratios', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'The ratio of a to b is 3 : 4 and the ratio of b to c is 2 : 5. If a + b + c = 85, what is c?',
  choices: ['20', '30', '40', '50', '60'], answer: 'D',
  explanation: {
    steps: ['Make b match: a : b = 3 : 4 and b : c = 2 : 5 = 4 : 10.', 'So a : b : c = 3 : 4 : 10, total 17 parts.', '85 / 17 = 5 per part → c = 10 × 5 = 50.'],
    fastMethod: 'Check: a = 15, b = 20, c = 50; 15 : 20 = 3 : 4 ✓, 20 : 50 = 2 : 5 ✓, sum 85 ✓.',
    takeaway: 'To chain ratios, scale them so the shared term is equal.'
  },
  choiceExplanations: {
    A: 'Wrong. 20 is b, not c.',
    B: 'Wrong. Results from combining ratios without matching b.',
    C: 'Wrong. Arithmetic slip.',
    D: 'Correct.',
    E: 'Wrong. Too large; then a + b would be 25, which breaks the ratios.'
  },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 90
},
{
  id: 'Q-ARI-0017', section: 'quant', domain: 'arithmetic', subtopic: 'divisibility', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'The positive integer n is divisible by both 6 and 15. Which of the following must be divisors of n?',
  choices: ['5', '9', '10', '30', '45', '60'], answer: ['A', 'C', 'D'],
  explanation: {
    steps: ['n is a multiple of LCM(6, 15) = 30.', 'The smallest case is n = 30, so a "must" divisor must divide 30.', 'Divisors of 30 among the choices: 5, 10, 30.'],
    fastMethod: 'Test the smallest possible n (30): 9, 45 and 60 do not divide 30, so they are not guaranteed.',
    takeaway: '"Must be a divisor" = must divide the smallest possible value (the LCM).'
  },
  choiceExplanations: {
    A: 'Correct. 5 divides 30.',
    B: 'Wrong. 9 does not divide 30 (only one factor of 3 is guaranteed).',
    C: 'Correct. 10 divides 30.',
    D: 'Correct. 30 is the LCM itself.',
    E: 'Wrong. 45 = 9 × 5 needs two factors of 3.',
    F: 'Wrong. 60 needs 2², but n = 30 has only one 2.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 100
},
{
  id: 'Q-ARI-0018', section: 'quant', domain: 'arithmetic', subtopic: 'exponents-roots', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'Which of the following are equal to 4^{6}?',
  choices: ['2^{12}', '8^{4}', '16^{3}', '2^{6} + 2^{6}', '4^{3} × 4^{3}', '(4^{3})^{3}'], answer: ['A', 'B', 'C', 'E'],
  explanation: {
    steps: ['4^6 = (2²)^6 = 2^{12}.', '8^4 = 2^{12} ✓; 16^3 = 2^{12} ✓.', '2^6 + 2^6 = 2 × 2^6 = 2^7 ✗.', '4^3 × 4^3 = 4^6 ✓; (4^3)^3 = 4^9 ✗.'],
    fastMethod: 'Convert every choice to base 2 and compare exponents with 12.',
    takeaway: 'Adding equal powers doubles them (one more exponent); multiplying adds exponents; powers of powers multiply exponents.'
  },
  choiceExplanations: {
    A: 'Correct. (2²)^6 = 2^{12}.',
    B: 'Correct. (2³)^4 = 2^{12}.',
    C: 'Correct. (2⁴)^3 = 2^{12}.',
    D: 'Wrong. 2^6 + 2^6 = 2^7, not 2^{12}.',
    E: 'Correct. Same base: add exponents 3 + 3 = 6.',
    F: 'Wrong. Power of a power multiplies: 4^9.'
  },
  likelyMistakeTags: ['Formula recall', 'Careless/changed right answer'], targetTimeSec: 110
},
{
  id: 'Q-ARI-0019', section: 'quant', domain: 'arithmetic', subtopic: 'primes-factors', format: 'mc-multi', difficulty: 5, trap: false, trapType: null,
  stem: 'x = 2^{a} × 3^{b}, where a and b are positive integers, and x has exactly 12 positive divisors. Which of the following could be x?',
  choices: ['48', '72', '96', '108', '144', '486'], answer: ['B', 'C', 'D', 'F'],
  explanation: {
    steps: ['Number of divisors = (a + 1)(b + 1) = 12 with a, b ≥ 1.', 'Factor pairs: 2×6, 3×4, 4×3, 6×2 → (a, b) = (1, 5), (2, 3), (3, 2), (5, 1).', 'Values: 2·3⁵ = 486; 2²·3³ = 108; 2³·3² = 72; 2⁵·3 = 96.', '48 = 2⁴·3 has 10 divisors; 144 = 2⁴·3² has 15.'],
    fastMethod: 'Factor each choice and apply (a + 1)(b + 1): 48 → 5·2 = 10, 72 → 4·3 = 12, 96 → 6·2 = 12, 108 → 3·4 = 12, 144 → 5·3 = 15, 486 → 2·6 = 12.',
    takeaway: 'Turn "exactly k divisors" into factor pairs of k.'
  },
  choiceExplanations: {
    A: 'Wrong. 48 = 2⁴ × 3 → 5 × 2 = 10 divisors.',
    B: 'Correct. 72 = 2³ × 3² → 12.',
    C: 'Correct. 96 = 2⁵ × 3 → 12.',
    D: 'Correct. 108 = 2² × 3³ → 12.',
    E: 'Wrong. 144 = 2⁴ × 3² → 15.',
    F: 'Correct. 486 = 2 × 3⁵ → 12.'
  },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 150
},
{
  id: 'Q-ARI-0020', section: 'quant', domain: 'arithmetic', subtopic: 'absolute-value', format: 'mc-multi', difficulty: 2, trap: false, trapType: null,
  stem: 'If x is an integer and |x − 3| < 5, which of the following could be the value of x?',
  choices: ['−3', '−2', '0', '5', '7', '8'], answer: ['C', 'D', 'E'],
  explanation: {
    steps: ['|x − 3| < 5 → −5 < x − 3 < 5 → −2 < x < 8.', 'Strict inequality: −2 and 8 are excluded.', 'From the list: 0, 5, 7.'],
    fastMethod: 'x is within 5 of 3 (not including the endpoints −2 and 8).',
    takeaway: 'Strict "<" excludes the endpoints; check them explicitly.'
  },
  choiceExplanations: {
    A: 'Wrong. |−3 − 3| = 6.',
    B: 'Wrong. |−2 − 3| = 5, which is not less than 5.',
    C: 'Correct. |0 − 3| = 3.',
    D: 'Correct. |5 − 3| = 2.',
    E: 'Correct. |7 − 3| = 4.',
    F: 'Wrong. |8 − 3| = 5, not less than 5.'
  },
  likelyMistakeTags: ['Misread constraint', 'Careless/changed right answer'], targetTimeSec: 70
},
{
  id: 'Q-ARI-0021', section: 'quant', domain: 'arithmetic', subtopic: 'fractions-decimals-percents', format: 'numeric', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: '30 is what percent of 24?', unitAfter: '%', answer: 125,
  explanation: {
    steps: ['Percent = part / whole × 100 = 30 / 24 × 100.', '30/24 = 1.25 → 125%.'],
    fastMethod: '24 × 1.25 = 30 (24 + 6). Check: 25% of 24 is 6.',
    takeaway: '"A is what percent of B" = A/B × 100; the result can exceed 100%.'
  },
  choiceExplanations: { correct: '125: 30 ÷ 24 = 1.25.', commonWrong: '80 comes from 24/30 (reversed). 25 is the percent MORE than 24, not the percent OF 24. 1.25 forgets to multiply by 100.' },
  likelyMistakeTags: ['Misread constraint', 'Careless/changed right answer'], targetTimeSec: 50
},
{
  id: 'Q-ARI-0022', section: 'quant', domain: 'arithmetic', subtopic: 'sequences', format: 'numeric', difficulty: 3, trap: false, trapType: null,
  stem: 'What is the sum of all odd integers from 21 to 59, inclusive?', answer: 800,
  explanation: {
    steps: ['Number of terms: (59 − 21)/2 + 1 = 20.', 'Average of first and last: (21 + 59)/2 = 40.', 'Sum = 20 × 40 = 800.'],
    fastMethod: 'Second method: sum of odds 1..59 (30 terms) = 30² = 900; minus odds 1..19 (10 terms) = 100 → 800 ✓.',
    takeaway: 'Arithmetic series sum = count × average of first and last.'
  },
  choiceExplanations: { correct: '800.', commonWrong: '760 or 840 comes from miscounting terms (19 or 21 instead of 20). 1,600 adds every integer\'s worth of terms or forgets to halve.' },
  likelyMistakeTags: ['Arithmetic slip', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-ARI-0023', section: 'quant', domain: 'arithmetic', subtopic: 'remainders', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'What is the smallest integer greater than 1 that leaves a remainder of 1 when divided by 4, by 5, and by 6?', answer: 61,
  explanation: {
    steps: ['n − 1 must be divisible by 4, 5 and 6.', 'LCM(4, 5, 6) = 60.', 'Smallest n > 1: n − 1 = 60 → n = 61.'],
    fastMethod: 'Check: 61 = 4·15 + 1 = 5·12 + 1 = 6·10 + 1 ✓. (n = 1 also works but is excluded.)',
    takeaway: '"Same remainder r for several divisors" → n = LCM × k + r.'
  },
  choiceExplanations: { correct: '61.', commonWrong: '121 uses 4 × 5 × 6 = 120 instead of the LCM. 60 forgets to add the remainder. 31 assumes LCM = 30.' },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-ARI-0024', section: 'quant', domain: 'arithmetic', subtopic: 'fractions-decimals-percents', format: 'numeric-fraction', difficulty: 2, trap: false, trapType: null,
  stem: 'What is the value of \\frac{\\frac{2}{3} − \\frac{1}{4}}{\\frac{5}{6}} ?', answer: { num: 1, den: 2 },
  explanation: {
    steps: ['Numerator: 2/3 − 1/4 = 8/12 − 3/12 = 5/12.', 'Divide by 5/6: (5/12) × (6/5) = 6/12 = 1/2.'],
    fastMethod: 'Multiply top and bottom by 12: (8 − 3)/10 = 5/10 = 1/2.',
    takeaway: 'Clear a complex fraction by multiplying top and bottom by the LCD.'
  },
  choiceExplanations: { correct: '1/2 (any equivalent such as 5/10 or 6/12 is accepted).', commonWrong: '25/72 multiplies by 5/6 instead of dividing. 5/12 forgets the denominator. 1/12 subtracts numerators and denominators separately.' },
  likelyMistakeTags: ['Arithmetic slip'], targetTimeSec: 70
},
{
  id: 'Q-ARI-0025', section: 'quant', domain: 'arithmetic', subtopic: 'percent-change', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'If 40% of x is equal to 25% of y, where x and y are positive, then y is what percent greater than x?',
  choices: ['15%', '37.5%', '60%', '62.5%', '160%'], answer: 'C',
  explanation: {
    steps: ['0.4x = 0.25y → y = 1.6x.', 'y is 160% OF x, i.e., 60% GREATER than x.'],
    fastMethod: 'Pick x = 100: 40 = 0.25y → y = 160 → 60 more than 100 → 60%.',
    takeaway: '"Percent of" vs "percent greater than" differ by exactly 100 points.'
  },
  choiceExplanations: {
    A: 'Wrong. 40 − 25 = 15 subtracts the percents.',
    B: 'Wrong. This is how much smaller x is than y: (160 − 100)/160 = 37.5%.',
    C: 'Correct.',
    D: 'Wrong. Results from x = 0.625y read backwards.',
    E: 'Wrong. 160% is "y as a percent of x", not "percent greater".'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-ARI-0026', section: 'quant', domain: 'arithmetic', subtopic: 'exponents-roots', format: 'qc', difficulty: 3, trap: true, trapType: 'fraction',
  stem: '−1 < x < 1 and x ≠ 0', quantityA: 'x^2', quantityB: '|x|', answer: 'B',
  explanation: {
    steps: ['Write x² = |x|·|x|.', 'Because 0 < |x| < 1, multiplying |x| by a number less than 1 makes it smaller: |x|·|x| < |x|.', 'So x² < |x| for every allowed x → B.'],
    fastMethod: 'Plug x = ½ (¼ vs ½) and x = −½ (¼ vs ½): B both times. The constraint rules out 0, 1 and large numbers, so nothing can break it.',
    takeaway: 'For numbers strictly between −1 and 1 (not 0), squaring shrinks the size: x² < |x|.'
  },
  plugTable: { headers: ['x', 'A: x²', 'B: |x|', 'Bigger'], rows: [['1', 'not allowed', '', '–'], ['0', 'not allowed', '', '–'], ['−1', 'not allowed', '', '–'], ['½', '¼', '½', 'B'], ['−½', '¼', '½', 'B'], ['10', 'not allowed', '', '–'], ['0.9', '0.81', '0.9', 'B']], breaks: 'Nothing breaks B here: the constraint removes 0, ±1 and large numbers, the usual cases that flip the answer. The trap is reflexively choosing D because "negatives and fractions are involved".' },
  choiceExplanations: {
    A: 'Wrong. "Squaring makes numbers bigger" is only true for |x| > 1.',
    B: 'Correct. |x| < 1 means x² = |x|·|x| < |x|.',
    C: 'Wrong. Equality needs |x| = 0 or 1, both excluded.',
    D: 'Wrong. Testing ½, −½ and 0.9 always gives B; the constraint fixes the relationship.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Misread constraint'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0027', section: 'quant', domain: 'arithmetic', subtopic: 'exponents-roots', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'If 2^x + 2^x + 2^x + 2^x = 2^{20}, what is the value of x?', answer: 18,
  explanation: {
    steps: ['Four equal terms: 4 · 2^x = 2^20.', '4 = 2², so 2^(x+2) = 2^20.', 'x + 2 = 20 → x = 18.'],
    fastMethod: 'Check: 4 · 2^18 = 2^2 · 2^18 = 2^20 ✓.',
    takeaway: 'Adding n copies of a power multiplies it by n; rewrite n as a power of the same base.'
  },
  choiceExplanations: { correct: '18.', commonWrong: '5 comes from 4x = 20 (treating the sum as multiplying exponents). 80 comes from 4 · 20. 20 forgets the factor of 4 entirely.' },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0028', section: 'quant', domain: 'arithmetic', subtopic: 'primes-factors', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'How many positive divisors of 360 are odd?',
  choices: ['4', '6', '8', '12', '24'], answer: 'B',
  explanation: {
    steps: ['360 = 2³ · 3² · 5.', 'An odd divisor uses no factor of 2: it has the form 3^a · 5^b with a ∈ {0, 1, 2} and b ∈ {0, 1}.', '3 × 2 = 6 odd divisors: 1, 3, 5, 9, 15, 45.'],
    fastMethod: 'Second method: total divisors = 4·3·2 = 24; each odd divisor d gives the family d, 2d, 4d, 8d, so odd divisors = 24/4 = 6.',
    takeaway: 'To count odd divisors, delete the 2s from the prime factorization and count the rest.'
  },
  choiceExplanations: {
    A: 'Wrong. Misses some products, such as 15 and 45.',
    B: 'Correct. 1, 3, 5, 9, 15, 45.',
    C: 'Wrong. Would treat 3 as appearing three times.',
    D: 'Wrong. Half of 24, as if exactly half the divisors were odd.',
    E: 'Wrong. 24 is the total number of divisors, odd and even.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 90
},
{
  id: 'Q-ARI-0029', section: 'quant', domain: 'arithmetic', subtopic: 'divisibility', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'n is a positive integer and n^2 is divisible by 72. Which of the following must be a divisor of n? Indicate all such integers.',
  choices: ['4', '6', '8', '9', '12', '24'], answer: ['A', 'B', 'E'],
  explanation: {
    steps: ['72 = 2³ · 3².', 'n² has every prime of n to an even power. To contain 2³, n² must contain 2⁴, so n contains 2². To contain 3², n must contain 3¹.', 'So n is a multiple of 2² · 3 = 12; the smallest case is n = 12 (n² = 144 = 2 × 72).', 'Must divide n: the divisors of 12 among the choices → 4, 6, 12.'],
    fastMethod: 'Test the smallest n that works, n = 12: 8, 9 and 24 do not divide 12, so they are not "must". Then confirm 4, 6 and 12 divide every multiple of 12.',
    takeaway: 'For "n² divisible by k", halve each exponent of k and round up to get what n must contain.'
  },
  choiceExplanations: {
    A: 'Correct. n contains 2².',
    B: 'Correct. n contains 2 and 3.',
    C: 'Wrong. n = 12 works and 8 does not divide 12.',
    D: 'Wrong. n needs only one 3: n = 12 is not divisible by 9.',
    E: 'Correct. n is always a multiple of 12.',
    F: 'Wrong. n = 12 is not divisible by 24.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 110
},
{
  id: 'Q-ARI-0030', section: 'quant', domain: 'arithmetic', subtopic: 'odd-even-signs', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'p and q are odd integers.', quantityA: 'The remainder when p^2 + q^2 is divided by 4', quantityB: '2', answer: 'C',
  explanation: {
    steps: ['Any odd integer is 2k + 1, so its square is 4k² + 4k + 1: remainder 1 when divided by 4.', 'p² + q² leaves remainder 1 + 1 = 2.', 'A = 2 = B → C.'],
    fastMethod: 'Try p = 1, q = 3: 1 + 9 = 10 → remainder 2. Try p = −5, q = 7: 25 + 49 = 74 = 18·4 + 2 ✓.',
    takeaway: 'Every odd square is 1 more than a multiple of 8 (so also of 4).'
  },
  choiceExplanations: {
    A: 'Wrong. The remainder is always exactly 2.',
    B: 'Wrong. Same reason.',
    C: 'Correct. Odd² ≡ 1 (mod 4), so the sum ≡ 2.',
    D: 'Wrong. Negative odd numbers square to the same values as positive ones, so the result is fixed.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-ARI-0031', section: 'quant', domain: 'arithmetic', subtopic: 'percent-change', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'The population of a town increased by 25% in one year and decreased by x% the next year, returning exactly to its original size. What is the value of x?', answer: 20,
  explanation: {
    steps: ['Multipliers: 1.25 × (1 − x/100) = 1.', '1 − x/100 = 1/1.25 = 0.8.', 'x = 20.'],
    fastMethod: 'Start at 100: up 25% → 125. To get back to 100 you lose 25 out of 125 = 1/5 = 20%.',
    takeaway: 'Undoing a p% increase needs a smaller percent decrease, because the base is bigger.'
  },
  choiceExplanations: { correct: '20.', commonWrong: '25 assumes the same percent undoes the change. 80 is the multiplier 0.8 written as a percent. 75 is 100 − 25.' },
  likelyMistakeTags: ['Concept gap', 'Careless/changed right answer'], targetTimeSec: 60
},
{
  id: 'Q-ARI-0032', section: 'quant', domain: 'arithmetic', subtopic: 'sd-normal', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'Scores on a large exam are approximately normally distributed with a mean of 70 and a standard deviation of 8. Approximately what percent of the scores are between 62 and 86?',
  choices: ['68%', '81.5%', '84%', '95%', '97.5%'], answer: 'B',
  explanation: {
    steps: ['62 = 70 − 8 = mean − 1 SD; 86 = 70 + 16 = mean + 2 SD.', 'Mean − 1 SD to mean: 34%. Mean to mean + 1 SD: 34%. Mean + 1 SD to mean + 2 SD: 13.5%.', 'Total ≈ 34 + 34 + 13.5 = 81.5%.'],
    fastMethod: 'Second route: 95% lie within 2 SD, so 47.5% lie between the mean and +2 SD; add the 34% between −1 SD and the mean → 81.5%.',
    takeaway: 'Convert the endpoints to "number of SDs from the mean", then add the 34 / 13.5 / 2.35 pieces.'
  },
  choiceExplanations: {
    A: 'Wrong. 68% is ±1 SD; the upper end here is +2 SD.',
    B: 'Correct. 34 + 34 + 13.5.',
    C: 'Wrong. 84% is everything below +1 SD.',
    D: 'Wrong. 95% would need the range 54 to 86 (±2 SD).',
    E: 'Wrong. 97.5% is everything below +2 SD, including scores under 62.'
  },
  likelyMistakeTags: ['Formula recall', 'Misread constraint'], targetTimeSec: 90
},
{
  id: 'Q-ARI-0033', section: 'quant', domain: 'arithmetic', subtopic: 'sequences', format: 'numeric-fraction', difficulty: 3, trap: false, trapType: null,
  stem: 'In a sequence, a_1 = \\frac{1}{2} and a_n = \\frac{a_{n−1}}{1 + a_{n−1}} for every n > 1. What is the value of a_4?', answer: { num: 1, den: 5 },
  explanation: {
    steps: ['a₂ = (1/2) / (3/2) = 1/3.', 'a₃ = (1/3) / (4/3) = 1/4.', 'a₄ = (1/4) / (5/4) = 1/5.'],
    fastMethod: 'Spot the pattern: if a = 1/k then a/(1 + a) = 1/(k + 1). Starting from 1/2, three steps give 1/5.',
    takeaway: 'Compute two or three terms by hand; GRE sequences almost always reveal a simple pattern.'
  },
  choiceExplanations: { correct: '1/5 (equivalents such as 2/10 are accepted).', commonWrong: '1/4 is a₃ (off by one term). 1/6 takes one step too many. 1/16 squares instead of applying the rule.' },
  likelyMistakeTags: ['Arithmetic slip', 'Misread constraint'], targetTimeSec: 75
}
);
