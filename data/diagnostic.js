/* data/diagnostic.js — 20-question baseline (10 Quant, 5 TC/SE, 5 RC) for Day 1.
   Kept out of the practice bank so the baseline stays clean. Each Quant answer was solved twice. */
window.GRE = window.GRE || {};
GRE.passages = GRE.passages || [];
GRE.passages.push(
{ id: 'P-DIAG-01', title: 'Street trees and heat', type: 'short', paragraphs: [
  ['City planners have long promoted street trees as a cheap way to cool neighborhoods during heat waves.',
   'The reasoning is straightforward: leaves shade pavement that would otherwise absorb sunlight, and water evaporating from leaves draws heat from the surrounding air.',
   'Measurements bear out the effect, with shaded streets often several degrees cooler at midday than unshaded ones.'],
  ['Yet the benefit is not evenly distributed in time.',
   'At night, a dense canopy can trap heat radiating upward from the ground, so that tree-lined streets cool more slowly after sunset than open ones.',
   'Because heat-related illness depends heavily on whether the body can recover during cooler nights, this nighttime effect may matter more for health than daytime shade.',
   'None of this argues against planting trees; rather, it suggests that the spacing of trees, and not merely their number, deserves planners\' attention.']
] },
{ id: 'P-DIAG-02', title: 'Elmford bag fee', type: 'argument', paragraphs: [
  ['Last year, the town of Elmford introduced a fee on plastic grocery bags.',
   'Since then, the number of plastic grocery bags sold by Elmford stores has fallen by 60 percent.',
   'Clearly, the fee has substantially reduced the amount of plastic waste that Elmford residents produce.']
] }
);

GRE.diagnostic = { title: 'Baseline diagnostic', minutes: 34, questions: [
/* ---------- Quant (10) ---------- */
{
  id: 'Q-DIA-0001', section: 'quant', domain: 'arithmetic', subtopic: 'fractions-decimals-percents', format: 'qc', difficulty: 3, trap: true, trapType: 'fraction',
  stem: 'x ≠ 0', quantityA: '\\frac{1}{x}', quantityB: 'x', answer: 'D',
  explanation: {
    steps: ['Test the standard set (0 is not allowed).', 'x = 1: 1 vs 1 (equal). x = ½: 2 vs ½ (A bigger). x = 10: 0.1 vs 10 (B bigger).', 'Different values give different relationships → D.'],
    fastMethod: 'Two plugs that disagree (½ gives A, 10 gives B) end the question: D.',
    takeaway: 'Reciprocals flip size between 0 and 1: always test a fraction.'
  },
  plugTable: { headers: ['x', 'A: 1/x', 'B: x', 'Bigger'], rows: [['1', '1', '1', 'equal'], ['0', '—', '—', 'not allowed'], ['−1', '−1', '−1', 'equal'], ['½', '2', '½', 'A'], ['−½', '−2', '−½', 'B'], ['10', '0.1', '10', 'B']], breaks: 'x = 1 and x = −1 suggest "equal", and x = 10 suggests B, but x = ½ makes A bigger.' },
  choiceExplanations: { A: 'Wrong. True only for 0 < x < 1 or x < −1; x = 10 gives B.', B: 'Wrong. Fails for x = ½ (2 > ½).', C: 'Wrong. Equal only at x = 1 and x = −1.', D: 'Correct. x = ½ gives A, x = 10 gives B.' },
  likelyMistakeTags: ['Fraction/zero case skipped'], targetTimeSec: 75
},
{
  id: 'Q-DIA-0002', section: 'quant', domain: 'arithmetic', subtopic: 'percent-change', format: 'mc-single', difficulty: 2, trap: false, trapType: null,
  stem: 'The price of a jacket was increased by 20 percent and then the new price was decreased by 20 percent. The final price is what percent of the original price?',
  choices: ['80%', '96%', '100%', '104%', '120%'], answer: 'B',
  explanation: {
    steps: ['Let the original price be 100.', 'After +20%: 120. After −20% of 120 (= 24): 96.', '96 is 96% of 100 → B.'],
    fastMethod: 'Multiply the factors: 1.2 × 0.8 = 0.96.',
    takeaway: 'Successive percent changes multiply; they do not add.'
  },
  choiceExplanations: { A: 'Wrong. Applies only the 20% decrease to the original price.', B: 'Correct. 1.2 × 0.8 = 0.96.', C: 'Wrong. The classic trap: +20% and −20% do not cancel because the 20% decrease is taken of a larger number.', D: 'Wrong. Wrong direction: the net change is a loss.', E: 'Wrong. Ignores the decrease.' },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 60, mentalMath: true
},
{
  id: 'Q-DIA-0003', section: 'quant', domain: 'arithmetic', subtopic: 'remainders', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'What is the smallest integer greater than 2 that leaves a remainder of 2 when divided by 3, by 4 and by 5?',
  answer: 62,
  explanation: {
    steps: ['If n leaves remainder 2 on division by 3, 4 and 5, then n − 2 is divisible by 3, 4 and 5.', 'So n − 2 is a multiple of lcm(3, 4, 5) = 60.', 'n − 2 = 0 gives n = 2, which is excluded; the next is n − 2 = 60, so n = 62.', 'Check: 62 = 3·20 + 2 = 4·15 + 2 = 5·12 + 2.'],
    fastMethod: 'Same remainder for every divisor → answer = LCM + remainder.',
    takeaway: 'Equal remainders: subtract the remainder and use the LCM.'
  },
  choiceExplanations: { correct: '62', commonWrong: '60 forgets to add the remainder; 2 ignores "greater than 2"; 122 skips the first multiple of 60.' },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 105
},
{
  id: 'Q-DIA-0004', section: 'quant', domain: 'algebra', subtopic: 'inequalities', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: '−3x + 5 > 11', quantityA: 'x', quantityB: '−2', answer: 'B',
  explanation: {
    steps: ['Subtract 5: −3x > 6.', 'Divide by −3 and flip the sign: x < −2.', 'Every allowed x is less than −2 → B.'],
    fastMethod: 'Check x = −2: −3(−2) + 5 = 11, not > 11, and x = −3 gives 14 > 11. So x sits below −2.',
    takeaway: 'Dividing an inequality by a negative flips the sign.'
  },
  choiceExplanations: { A: 'Wrong. Comes from forgetting to flip the inequality (x > −2).', B: 'Correct. x < −2 for every allowed x.', C: 'Wrong. x = −2 makes the left side equal 11, which is not greater than 11.', D: 'Wrong. The constraint fixes the relationship.' },
  likelyMistakeTags: ['Sign/negative trap'], targetTimeSec: 60
},
{
  id: 'Q-DIA-0005', section: 'quant', domain: 'algebra', subtopic: 'quadratics', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'If x² − 5x + 6 < 0, which of the following could be the value of x?',
  choices: ['2', '2.5', '2.9', '3', '3.5', '−2.5'], answer: ['B', 'C'],
  explanation: {
    steps: ['Factor: (x − 2)(x − 3) < 0.', 'A product of two factors is negative when they have opposite signs: 2 < x < 3.', 'Only 2.5 and 2.9 lie strictly between 2 and 3.'],
    fastMethod: 'Upward parabola with roots 2 and 3 is negative only between the roots.',
    takeaway: 'For an upward parabola, "< 0" means between the roots, endpoints excluded.'
  },
  choiceExplanations: { A: 'Wrong. x = 2 gives 0, and 0 is not < 0.', B: 'Correct. (0.5)(−0.5) = −0.25 < 0.', C: 'Correct. (0.9)(−0.1) = −0.09 < 0.', D: 'Wrong. x = 3 gives 0.', E: 'Wrong. (1.5)(0.5) > 0: outside the roots.', F: 'Wrong. Sign trap: both factors negative gives a positive product.' },
  likelyMistakeTags: ['Sign/negative trap', 'Misread constraint'], targetTimeSec: 90
},
{
  id: 'Q-DIA-0006', section: 'quant', domain: 'algebra', subtopic: 'word-rates', format: 'numeric-fraction', difficulty: 2, trap: false, trapType: null,
  stem: 'Pipe P alone fills a tank in 6 hours and pipe Q alone fills it in 4 hours. Working together at these rates, what fraction of the tank do they fill in 1 hour?',
  answer: { num: 5, den: 12 },
  explanation: {
    steps: ['Rates add: P fills 1/6 of the tank per hour, Q fills 1/4.', '1/6 + 1/4 = 2/12 + 3/12 = 5/12.'],
    fastMethod: 'Use a 12-unit tank: P fills 2 units/hour, Q fills 3, together 5 of 12.',
    takeaway: 'In work problems, add rates, not times.'
  },
  choiceExplanations: { correct: '5/12 (any equivalent fraction, such as 10/24, is accepted)', commonWrong: '1/10 comes from adding the times (6 + 4); 1/5 or 2/5 come from averaging the times; 1/2 assumes both fill at 1/4.' },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 75
},
{
  id: 'Q-DIA-0007', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'A circle has circumference 10\\pi. What is the area of a sector of this circle with a central angle of 72°?',
  choices: ['2\\pi', '5\\pi', '10\\pi', '\\frac{25\\pi}{2}', '25\\pi'], answer: 'B',
  explanation: {
    steps: ['2πr = 10π, so r = 5 and the full area is 25π.', '72° is 72/360 = 1/5 of the circle.', 'Sector area = 25π/5 = 5π → B.'],
    fastMethod: '72° = one fifth of the circle; one fifth of 25π.',
    takeaway: 'Sector area = (angle/360) × πr².'
  },
  choiceExplanations: { A: 'Wrong. This is the arc length (1/5 of 10π), not the area.', B: 'Correct. (1/5)(25π) = 5π.', C: 'Wrong. This is the whole circumference.', D: 'Wrong. Half the circle\'s area; uses 180° instead of 72°.', E: 'Wrong. The whole circle\'s area.' },
  likelyMistakeTags: ['Formula recall', 'Misread constraint'], targetTimeSec: 75
},
{
  id: 'Q-DIA-0008', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'qc', difficulty: 2, trap: false, trapType: null,
  stem: 'A triangle has sides of length 7, 10 and x.', quantityA: 'x', quantityB: '17', answer: 'B',
  explanation: {
    steps: ['Triangle inequality: the third side is less than the sum of the other two.', 'So 3 < x < 17 → x is always less than 17 → B.'],
    fastMethod: 'Third side lies strictly between the difference (3) and the sum (17).',
    takeaway: 'Third side: |a − b| < x < a + b.'
  },
  choiceExplanations: { A: 'Wrong. x cannot exceed 17.', B: 'Correct. x < 7 + 10.', C: 'Wrong. x = 17 would flatten the triangle into a line.', D: 'Wrong. Although x varies, every possible value is below 17.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 45, mentalMath: true
},
{
  id: 'Q-DIA-0009', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'mc-single', difficulty: 2, trap: false, trapType: null,
  stem: 'The average (arithmetic mean) of five numbers is 12. When one of the numbers is removed, the average of the remaining four numbers is 10. What number was removed?',
  choices: ['2', '10', '12', '18', '20'], answer: 'E',
  explanation: {
    steps: ['Sum of five numbers = 5 × 12 = 60.', 'Sum of four numbers = 4 × 10 = 40.', 'Removed number = 60 − 40 = 20.'],
    fastMethod: 'Work with sums, not averages.',
    takeaway: 'Average problems: convert to totals first.'
  },
  choiceExplanations: { A: 'Wrong. Difference of the two averages, which is meaningless here.', B: 'Wrong. The new average, not the removed number.', C: 'Wrong. The old average.', D: 'Wrong. Arithmetic slip; check 60 − 40.', E: 'Correct. 60 − 40 = 20.' },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 60, mentalMath: true
},
{
  id: 'Q-DIA-0010', section: 'quant', domain: 'data', subtopic: 'probability', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'A fair coin is tossed 3 times. What is the probability of getting at least one head?',
  choices: ['\\frac{1}{8}', '\\frac{3}{8}', '\\frac{1}{2}', '\\frac{3}{4}', '\\frac{7}{8}'], answer: 'E',
  explanation: {
    steps: ['P(no heads) = (1/2)³ = 1/8.', 'P(at least one head) = 1 − 1/8 = 7/8.', 'Check by listing: 7 of the 8 outcomes (all except TTT) contain a head.'],
    fastMethod: '"At least one" = 1 − P(none).',
    takeaway: 'For "at least one", use the complement.'
  },
  choiceExplanations: { A: 'Wrong. That is P(no heads) (or P(all heads)).', B: 'Wrong. That is P(exactly one head).', C: 'Wrong. Probability of a head on a single toss.', D: 'Wrong. 6/8 would mean two outcomes have no heads; only TTT does.', E: 'Correct. 1 − 1/8.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 60
},
/* ---------- Verbal: TC and SE (5) ---------- */
{
  id: 'Q-DIA-0011', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 2, trap: false, trapType: null,
  stem: 'Although the committee\'s report was meant to be {1}, its frequent digressions into unrelated anecdotes made it anything but brief.',
  choices: ['verbose', 'succinct', 'comprehensive', 'partisan', 'lucid'], answer: 'B',
  explanation: {
    steps: ['"Although" signals contrast with "anything but brief".', 'Prediction: "brief".', 'Succinct → B.'],
    fastMethod: 'Contrast pivot + "anything but brief" → the blank means brief.',
    takeaway: 'A contrast pivot sends the blank to the opposite of the clue.'
  },
  choiceExplanations: { A: 'Wrong. Verbose describes what the report became, not what it was meant to be.', B: 'Correct. Succinct = brief.', C: 'Wrong. Comprehensive (covering everything) is not the opposite of long-winded.', D: 'Wrong. Partisan (biased) is unrelated to length.', E: 'Wrong. Lucid (clear) is close, but the clue is about length, not clarity.' },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-DIA-0012', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'The new manager\'s style was so {1} that employees accustomed to her predecessor\'s constant oversight found their sudden {2} disorienting.',
  choices: [['hands-off', 'meticulous', 'autocratic'], ['autonomy', 'scrutiny', 'hostility']], answer: ['A', 'D'],
  explanation: {
    steps: ['The predecessor gave "constant oversight"; the new style contrasts with it.', 'Blank (i): little oversight → hands-off.', 'Blank (ii): what employees suddenly have under a hands-off manager → autonomy.'],
    fastMethod: 'Start with blank (i): "constant oversight" from the predecessor implies the opposite now.',
    takeaway: 'Solve the blank with the strongest clue first, then let it decide the other.'
  },
  choiceExplanations: { A: 'Correct (i). Hands-off contrasts with constant oversight.', B: 'Wrong (i). Meticulous suggests more oversight, not less.', C: 'Wrong (i). Autocratic is even more controlling.', D: 'Correct (ii). Freedom from oversight is autonomy.', E: 'Wrong (ii). Scrutiny is what they used to have.', F: 'Wrong (ii). Nothing suggests hostility.' },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 75
},
{
  id: 'Q-DIA-0013', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 4, trap: false, trapType: null,
  stem: 'Critics who dismissed the novelist\'s early work as {1} were forced to reconsider when her later books revealed that the apparent simplicity had been {2} all along: each plain sentence, it turned out, had been {3} chosen.',
  choices: [['naive', 'profound', 'verbose'], ['deliberate', 'accidental', 'borrowed'], ['carefully', 'randomly', 'hastily']], answer: ['A', 'D', 'G'],
  explanation: {
    steps: ['Critics dismissed the work; the later books forced them to reconsider, so blank (i) is a negative judgment about simplicity: naive.', 'The reconsideration shows the simplicity was intended: deliberate.', 'The colon restates (ii): each sentence was carefully chosen.'],
    fastMethod: 'Blank (iii) is easiest: "turned out ... chosen" restates "deliberate".',
    takeaway: 'Colons restate: use them to confirm a blank.'
  },
  choiceExplanations: { A: 'Correct (i). A dismissive word matching "simplicity".', B: 'Wrong (i). Profound is praise, not dismissal.', C: 'Wrong (i). Verbose contradicts "simplicity".', D: 'Correct (ii). Intentional simplicity is the point of the reversal.', E: 'Wrong (ii). Accidental supports the critics instead of refuting them.', F: 'Wrong (ii). Nothing suggests borrowing.', G: 'Correct (iii). Matches "deliberate".', H: 'Wrong (iii). Contradicts deliberate.', I: 'Wrong (iii). Contradicts deliberate.' },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 90
},
{
  id: 'Q-DIA-0014', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 3, trap: false, trapType: null,
  stem: 'Far from being ________, the senator was known for changing her positions whenever the polls shifted.',
  choices: ['fickle', 'steadfast', 'candid', 'mercurial', 'resolute', 'popular'], answer: ['B', 'E'],
  explanation: {
    steps: ['"Far from being X" + she changed positions often → X is the opposite of changeable.', 'Prediction: "firm, consistent".', 'Steadfast and resolute give the same meaning.'],
    fastMethod: 'Predict "consistent", then find the pair.',
    takeaway: '"Far from being X" means X is the opposite of what follows.'
  },
  choiceExplanations: { A: 'Wrong. Fickle describes what she actually was: a trap pair with mercurial.', B: 'Correct. Steadfast = firm.', C: 'Wrong. Candid (frank) is about honesty, not consistency; no partner.', D: 'Wrong. Mercurial pairs with fickle: the reversed meaning.', E: 'Correct. Resolute = firm, determined.', F: 'Wrong. Popular has no clue support and no partner.' },
  likelyMistakeTags: ['Trap synonym pair', 'Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-DIA-0015', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 2, trap: false, trapType: null,
  stem: 'The researcher\'s ________ claims, unsupported by any data, drew sharp criticism from her colleagues.',
  choices: ['unfounded', 'rigorous', 'baseless', 'modest', 'controversial', 'empirical'], answer: ['A', 'C'],
  explanation: {
    steps: ['Clue: "unsupported by any data".', 'Prediction: "without support".', 'Unfounded and baseless.'],
    fastMethod: 'The appositive phrase defines the blank.',
    takeaway: 'Choose the pair that matches the clue, not a word that merely fits the topic.'
  },
  choiceExplanations: { A: 'Correct. Unfounded = without basis.', B: 'Wrong. Rigorous is the opposite of unsupported.', C: 'Correct. Baseless = without basis.', D: 'Wrong. Modest claims would not draw sharp criticism; no partner.', E: 'Wrong. Controversial fits "criticism" but is not implied by "unsupported"; no partner with the same meaning.', F: 'Wrong. Empirical means based on data, the opposite.' },
  likelyMistakeTags: ['Trap synonym pair', 'Vocab nuance'], targetTimeSec: 60
},
/* ---------- Verbal: RC (5) ---------- */
{
  id: 'Q-DIA-0016', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-DIAG-01',
  stem: 'The primary purpose of the passage is to',
  choices: ['argue that cities should stop planting street trees', 'qualify a common view of street trees by noting a drawback that depends on the time of day and on how trees are arranged', 'explain how evaporation from leaves cools the surrounding air', 'compare the health effects of daytime heat and nighttime heat', 'criticize planners for ignoring temperature measurements'],
  answer: 'B',
  explanation: {
    steps: ['P1: the common view (trees cool streets) and its support.', 'P2: "Yet" introduces a nighttime drawback; the last sentence says the point is spacing, not abandoning trees.', 'The passage qualifies the view → B.'],
    fastMethod: 'The final sentence ("None of this argues against planting trees; rather ...") states the purpose.',
    takeaway: 'Main idea = the whole structure, at the author\'s strength of claim.'
  },
  choiceExplanations: { A: 'Wrong. Too extreme and contradicted: "None of this argues against planting trees."', B: 'Correct. Common view + nighttime drawback + spacing recommendation.', C: 'Wrong. Too narrow: one detail of paragraph 1.', D: 'Wrong. Half-right: health appears only as support for the nighttime point.', E: 'Wrong. Out of scope: the passage says measurements support the planners.' },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 120
},
{
  id: 'Q-DIA-0017', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 3, trap: false, trapType: null, passageId: 'P-DIAG-01',
  stem: 'According to the passage, which of the following contribute to the daytime cooling effect of street trees? Consider each of the choices separately and select all that apply.',
  choices: ['Shade that keeps sunlight off pavement', 'Evaporation of water from leaves', 'Heat trapped beneath a dense canopy'], answer: ['A', 'B'],
  explanation: {
    steps: ['Sentence 2 names two mechanisms: shade on pavement and evaporation from leaves.', 'Trapped heat is a nighttime warming effect, not a cooling one.'],
    fastMethod: 'Find the "reasoning is straightforward" sentence and match its two clauses.',
    takeaway: 'Detail questions: point to the line before choosing.'
  },
  choiceExplanations: { A: 'Correct. "Leaves shade pavement that would otherwise absorb sunlight."', B: 'Correct. "Water evaporating from leaves draws heat from the surrounding air."', C: 'Wrong. Reversed: trapped heat slows nighttime cooling.' },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 75
},
{
  id: 'Q-DIA-0018', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 3, trap: false, trapType: null, passageId: 'P-DIAG-01',
  stem: 'Select the sentence in which the author recommends a change in how planners approach the issue.',
  answer: 6,
  explanation: {
    steps: ['Look for a recommendation aimed at planners.', 'The last sentence says spacing, "not merely their number, deserves planners\' attention".'],
    fastMethod: '"Rather, it suggests ..." signals the author\'s own recommendation.',
    takeaway: 'Select-in-passage: find the sentence that does the exact job the question names.'
  },
  choiceExplanations: { S1: 'Describes what planners have done, not a change.', S2: 'Explains the mechanism of cooling.', S3: 'Reports measurements.', S4: 'Introduces the complication but recommends nothing.', S5: 'Describes the nighttime effect.', S6: 'Explains why the nighttime effect matters for health; no recommendation.', S7: 'Correct. Recommends attention to spacing, not just number.' },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 75
},
{
  id: 'Q-DIA-0019', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-DIAG-02',
  stem: 'Which of the following, if true, most seriously weakens the argument?',
  choices: ['Many Elmford residents now buy plastic trash-can liners, which they previously replaced by reusing grocery bags.', 'Several nearby towns are considering similar fees.', 'The fee in Elmford is lower than the fees charged in most other towns.', 'Some Elmford customers have complained to stores about the fee.', 'Elmford stores began offering reusable cloth bags at the checkout.'],
  answer: 'A',
  explanation: {
    steps: ['Conclusion: plastic WASTE fell substantially. Evidence: grocery-bag SALES fell 60%.', 'Gap: other plastic purchases could replace the bags.', 'A shows exactly that substitution → weakens.'],
    fastMethod: 'Find the shift from "bags sold" to "plastic waste", then look for a substitute.',
    takeaway: 'Weaken by attacking the gap between evidence and conclusion.'
  },
  choiceExplanations: { A: 'Correct. Replacement liners offset the drop in bags, so waste may not have fallen much.', B: 'Wrong. Other towns\' plans are irrelevant to Elmford\'s waste.', C: 'Wrong. The size of the fee does not change the observed drop or the waste question.', D: 'Wrong. Complaints do not affect whether waste fell.', E: 'Wrong. If anything, reusable bags help explain the drop; it does not weaken.' },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 105
},
{
  id: 'Q-DIA-0020', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-DIAG-02',
  stem: 'The argument depends on which of the following assumptions?',
  choices: ['Most Elmford residents support the bag fee.', 'The fee will remain in place for several years.', 'The decline in grocery-bag purchases was not offset by increases in other plastic items that residents throw away.', 'Elmford stores now sell more reusable bags than plastic ones.', 'Plastic grocery bags are the largest single source of plastic waste in Elmford.'],
  answer: 'C',
  explanation: {
    steps: ['The argument moves from fewer bags sold to less plastic waste.', 'It must assume no offsetting increase in other plastic waste.', 'Negation test: if the decline WAS offset, the conclusion collapses → C is required.'],
    fastMethod: 'Negate each choice; only C\'s negation destroys the conclusion.',
    takeaway: 'An assumption is a gap-filler whose negation breaks the argument.'
  },
  choiceExplanations: { A: 'Wrong. Support for the fee is irrelevant to waste.', B: 'Wrong. The conclusion is about what already happened.', C: 'Correct. Negating it breaks the argument.', D: 'Wrong. Not needed: waste can fall whatever the reusable-bag sales.', E: 'Wrong. Too extreme: bags need only be a meaningful share, not the largest.' },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 105
}
] };
