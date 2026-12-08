/* data/quant/data-analysis.js — Data Analysis & Counting questions, plus the chart sets
   used by Data Interpretation questions (GRE.charts). */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.charts = GRE.charts || [];

GRE.charts.push(
  { id: 'CH-REV', type: 'bar', title: 'Revenue of Company Z by Region, 2022 and 2023 (in millions of dollars)',
    categories: ['North', 'South', 'East', 'West'], yMin: 0, yMax: 60, yStep: 10, yLabel: '$ millions',
    series: [{ name: '2022', values: [40, 30, 25, 45] }, { name: '2023', values: [50, 27, 35, 48] }],
    note: 'Values: 2022 — North 40, South 30, East 25, West 45. 2023 — North 50, South 27, East 35, West 48.' },
  { id: 'CH-EMP', title: 'Company Q: 2,400 employees',
    parts: [
      { type: 'pie', title: 'Employees by department (percent of 2,400)', unit: '%',
        slices: [{ label: 'Engineering', value: 35 }, { label: 'Sales', value: 25 }, { label: 'Operations', value: 20 }, { label: 'Support', value: 15 }, { label: 'HR', value: 5 }] },
      { type: 'table', title: 'Percent of each department\'s employees who work remotely',
        headers: ['Department', 'Engineering', 'Sales', 'Operations', 'Support', 'HR'],
        rows: [['Remote', '60%', '30%', '10%', '50%', '20%']] }
    ] },
  { id: 'CH-MUS', type: 'line', title: 'Monthly visitors to two museums, January–June (in thousands)',
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], yMin: 10, yMax: 26, yStep: 2, yLabel: 'thousands',
    series: [{ name: 'Museum A', values: [12, 15, 18, 16, 20, 24] }, { name: 'Museum B', values: [20, 18, 17, 19, 22, 21] }],
    note: 'Museum A: 12, 15, 18, 16, 20, 24. Museum B: 20, 18, 17, 19, 22, 21.' }
);

GRE.questions.push(
/* ---------- Data Interpretation (chart sets) ---------- */
{
  id: 'Q-DAT-0001', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 2, trap: false, trapType: null, chartId: 'CH-REV',
  stem: 'Which region had the greatest percent increase in revenue from 2022 to 2023?',
  choices: ['North', 'South', 'East', 'West', 'North and East (tied)'], answer: 'C',
  explanation: {
    steps: ['North: 10/40 = 25%. South: −3/30 = −10%. East: 10/25 = 40%. West: 3/45 ≈ 6.7%.', 'East is greatest.'],
    fastMethod: 'North and East both rose by $10M, but East started from a smaller base, so its percent increase is larger.',
    takeaway: 'Equal absolute changes → the smaller base has the bigger percent change.'
  },
  choiceExplanations: {
    A: 'Wrong. 25%: same $10M rise as East but on a bigger base.', B: 'Wrong. South decreased.', C: 'Correct. 40%.', D: 'Wrong. ≈6.7%.', E: 'Wrong. Equal dollar increases are not equal percent increases.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 70
},
{
  id: 'Q-DAT-0002', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric', difficulty: 3, trap: false, trapType: null, chartId: 'CH-REV',
  stem: 'By what percent did Company Z\'s total revenue (all four regions) increase from 2022 to 2023? Give your answer to the nearest whole percent.', unitAfter: '%', answer: 14,
  explanation: {
    steps: ['2022 total: 40 + 30 + 25 + 45 = 140.', '2023 total: 50 + 27 + 35 + 48 = 160.', 'Increase: 20/140 ≈ 14.29% → 14.'],
    fastMethod: 'Add the changes instead: +10 − 3 + 10 + 3 = +20 on 140 → 1/7 ≈ 14.3%.',
    takeaway: 'Total change can be found by summing the individual changes.'
  },
  choiceExplanations: { correct: '14 (14.29% rounded).', commonWrong: '12.5 divides by the NEW total (20/160). 20 forgets to divide by the base.' },
  likelyMistakeTags: ['Arithmetic slip', 'Misread constraint'], targetTimeSec: 100
},
{
  id: 'Q-DAT-0003', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-multi', difficulty: 3, trap: false, trapType: null, chartId: 'CH-REV',
  stem: 'In 2023, which regions each accounted for at least 20% of Company Z\'s total revenue?',
  choices: ['North', 'South', 'East', 'West'], answer: ['A', 'C', 'D'],
  explanation: {
    steps: ['2023 total = 160; 20% of 160 = 32.', 'North 50 ✓, South 27 ✗, East 35 ✓, West 48 ✓.'],
    fastMethod: 'Find the threshold once (32), then compare each bar.',
    takeaway: 'Convert "percent of total" into a single cutoff value.'
  },
  choiceExplanations: { A: 'Correct. 50 ≥ 32.', B: 'Wrong. 27 < 32 (≈16.9%).', C: 'Correct. 35 ≥ 32.', D: 'Correct. 48 ≥ 32.' },
  likelyMistakeTags: ['Misread constraint'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0004', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric', difficulty: 2, trap: false, trapType: null, chartId: 'CH-EMP',
  stem: 'How many employees of Company Q work in Engineering and work remotely?', unitAfter: 'employees', answer: 504,
  explanation: {
    steps: ['Engineering: 35% of 2,400 = 840.', 'Remote: 60% of 840 = 504.'],
    fastMethod: '0.35 × 0.60 = 0.21; 21% of 2,400 = 504.',
    takeaway: 'Chain percents by multiplying them.'
  },
  choiceExplanations: { correct: '504.', commonWrong: '840 is all Engineering employees. 1,440 is 60% of the whole company. 2,280 adds the percents (95%).' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 70
},
{
  id: 'Q-DAT-0005', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 4, trap: false, trapType: null, chartId: 'CH-EMP',
  stem: 'Approximately what percent of all Company Q employees work remotely?',
  choices: ['25%', '33%', '39%', '45%', '50%'], answer: 'C',
  explanation: {
    steps: ['Weighted average of remote rates: 0.35(60) + 0.25(30) + 0.20(10) + 0.15(50) + 0.05(20).', '= 21 + 7.5 + 2 + 7.5 + 1 = 39%.'],
    fastMethod: 'Second method with counts: 504 + 180 + 48 + 180 + 24 = 936; 936/2400 = 0.39.',
    takeaway: 'The overall rate is a weighted average, not the simple average of the rates.'
  },
  choiceExplanations: {
    A: 'Wrong. Too low; Engineering alone contributes 21 percentage points.', B: 'Wrong. Close to the unweighted average of the five rates (34%).', C: 'Correct.', D: 'Wrong. Overweights the high remote rates.', E: 'Wrong. Only Engineering and Support reach 50%; the others pull the total down.'
  },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 120
},
{
  id: 'Q-DAT-0006', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric-fraction', difficulty: 5, trap: false, trapType: null, chartId: 'CH-EMP',
  stem: 'What fraction of Company Q\'s remote employees work in Support?', answer: { num: 5, den: 26 },
  explanation: {
    steps: ['Remote employees by department: Eng 504, Sales 180, Ops 48, Support 180, HR 24 → total 936.', 'Support share = 180/936.', 'Divide by 36: 5/26.'],
    fastMethod: 'Use percents of the company: Support remote = 7.5%, all remote = 39% → 7.5/39 = 15/78 = 5/26.',
    takeaway: 'The denominator is the remote group, not the whole company.'
  },
  choiceExplanations: { correct: '5/26 (180/936 or 15/78 also accepted).', commonWrong: '180/2400 = 3/40 uses the whole company as the base. 1/2 is Support\'s own remote rate. 15/100 is Support\'s share of all employees.' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 140
},
{
  id: 'Q-DAT-0007', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 2, trap: false, trapType: null, chartId: 'CH-MUS',
  stem: 'In how many of the six months did Museum A have more visitors than Museum B?',
  choices: ['1', '2', '3', '4', '5'], answer: 'B',
  explanation: {
    steps: ['Jan 12 < 20, Feb 15 < 18, Mar 18 > 17 ✓, Apr 16 < 19, May 20 < 22, Jun 24 > 21 ✓.', '2 months.'],
    fastMethod: 'Look for the months where the A line is above the B line.',
    takeaway: 'Read crossing points carefully; check close months against the listed values.'
  },
  choiceExplanations: { A: 'Wrong. Misses March (18 vs 17).', B: 'Correct. March and June.', C: 'Wrong. Counts May, but 20 < 22.', D: 'Wrong. Only March and June qualify.', E: 'Wrong. A was below B in four months.' },
  likelyMistakeTags: ['Careless/changed right answer'], targetTimeSec: 60
},
{
  id: 'Q-DAT-0008', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'qc', difficulty: 3, trap: false, trapType: null, chartId: 'CH-MUS',
  stem: '', quantityA: 'The mean monthly number of visitors to Museum A, January–June (thousands)', quantityB: 'The median monthly number of visitors to Museum B, January–June (thousands)', answer: 'B',
  explanation: {
    steps: ['A: (12 + 15 + 18 + 16 + 20 + 24)/6 = 105/6 = 17.5.', 'B sorted: 17, 18, 19, 20, 21, 22 → median (19 + 20)/2 = 19.5.', '17.5 < 19.5 → B.'],
    fastMethod: 'Museum A is below 19.5 in four of six months and averages under 18 by inspection.',
    takeaway: 'Even count → median is the average of the two middle values.'
  },
  choiceExplanations: { A: 'Wrong. 17.5 < 19.5.', B: 'Correct.', C: 'Wrong. Values differ.', D: 'Wrong. All data are given.' },
  likelyMistakeTags: ['Arithmetic slip', 'Formula recall'], targetTimeSec: 100
},
{
  id: 'Q-DAT-0009', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-multi', difficulty: 4, trap: false, trapType: null, chartId: 'CH-MUS',
  stem: 'For which months did the number of visitors to Museum A increase by more than 15% compared with the previous month?',
  choices: ['February', 'March', 'April', 'May', 'June'], answer: ['A', 'B', 'D', 'E'],
  explanation: {
    steps: ['Feb: 12 → 15 = +25% ✓. Mar: 15 → 18 = +20% ✓.', 'Apr: 18 → 16 = decrease ✗.', 'May: 16 → 20 = +25% ✓. Jun: 20 → 24 = +20% ✓.'],
    fastMethod: '15% thresholds: 1.8 (on 12), 2.25 (on 15), 2.4 (on 16), 3 (on 20). Each rise of 3–4 beats its threshold.',
    takeaway: 'Compute percent change against the PREVIOUS month each time.'
  },
  choiceExplanations: { A: 'Correct. +25%.', B: 'Correct. +20%.', C: 'Wrong. Visitors fell.', D: 'Correct. +25%.', E: 'Correct. +20%.' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 110
},
/* ---------- Statistics, sets, counting, probability ---------- */
{
  id: 'Q-DAT-0010', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'qc', difficulty: 4, trap: true, trapType: 'zero',
  stem: 'S is the list 2, 4, 6, x.', quantityA: 'The mean of S', quantityB: 'The median of S', answer: 'D',
  explanation: {
    steps: ['Mean = (12 + x)/4.', 'x = 10: mean 5.5, median (4 + 6)/2 = 5 → A.', 'x = 0: mean 3, median (2 + 4)/2 = 3 → equal.', 'x = −1: mean 2.75, median 3 → B. → D.'],
    fastMethod: 'Run the plug-in set on x; the median formula changes depending on where x falls in the order.',
    takeaway: 'Re-sort the list for every value you plug in.'
  },
  plugTable: { headers: ['x', 'Sorted list', 'A: mean', 'B: median', 'Bigger'], rows: [['1', '1, 2, 4, 6', '3.25', '3', 'A'], ['0', '0, 2, 4, 6', '3', '3', 'equal'], ['−1', '−1, 2, 4, 6', '2.75', '3', 'B'], ['½', '½, 2, 4, 6', '3.125', '3', 'A'], ['−½', '−½, 2, 4, 6', '2.875', '3', 'B'], ['10', '2, 4, 6, 10', '5.5', '5', 'A']], breaks: 'x = 1 and x = 10 say A, but x = 0 gives equality and negative x gives B.' },
  choiceExplanations: { A: 'Wrong. Fails for x ≤ 0.', B: 'Wrong. Fails for x = 1.', C: 'Wrong. Only for x = 0 (and x = 12).', D: 'Correct.' },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Sign/negative trap'], targetTimeSec: 100
},
{
  id: 'Q-DAT-0011', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'qc', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: '', quantityA: 'The standard deviation of 1, 3, 5, 7', quantityB: 'The standard deviation of 11, 13, 15, 17', answer: 'C',
  explanation: {
    steps: ['The second list is the first list plus 10.', 'Adding a constant shifts the data without changing spread → equal SDs.'],
    fastMethod: 'Compare gaps: both lists have gaps 2, 2, 2.',
    takeaway: 'Shifting all values leaves SD unchanged.'
  },
  choiceExplanations: { A: 'Wrong. Spreads are identical.', B: 'Wrong. Bigger values do not mean bigger spread.', C: 'Correct.', D: 'Wrong. Both lists are fully given.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 40
},
{
  id: 'Q-DAT-0012', section: 'quant', domain: 'data', subtopic: 'counting', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: '', quantityA: 'The number of different arrangements of the letters in the word LEVEL', quantityB: 'The number of ways to choose 3 people from a group of 6', answer: 'A',
  explanation: {
    steps: ['LEVEL: 5 letters with L twice and E twice → 5!/(2!2!) = 120/4 = 30.', 'C(6, 3) = 20.', '30 > 20 → A.'],
    fastMethod: 'Second check for LEVEL: choose positions for the Ls (C(5,2) = 10), then the Es (C(3,2) = 3), V goes last → 30.',
    takeaway: 'Divide by the factorial of each repeated letter count.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. C(6,3) = 20 is less than 30.', C: 'Wrong. 30 ≠ 20.', D: 'Wrong. Both are fixed counts.' },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0013', section: 'quant', domain: 'data', subtopic: 'probability', format: 'qc', difficulty: 2, trap: false, trapType: null,
  stem: 'A fair coin is tossed 3 times.', quantityA: 'The probability of getting exactly 2 heads', quantityB: 'The probability of getting at least 2 heads', answer: 'B',
  explanation: {
    steps: ['Exactly 2: C(3,2)/8 = 3/8.', 'At least 2: (3 + 1)/8 = 4/8.', '3/8 < 4/8 → B.'],
    fastMethod: '"At least 2" includes "exactly 2" plus the extra case HHH, so it must be bigger.',
    takeaway: '"At least" events contain the "exactly" event.'
  },
  choiceExplanations: { A: 'Wrong. 3/8 < 4/8.', B: 'Correct.', C: 'Wrong. Forgets the outcome HHH.', D: 'Wrong. A fair coin fixes both probabilities.' },
  likelyMistakeTags: ['Misread constraint'], targetTimeSec: 50
},
{
  id: 'Q-DAT-0014', section: 'quant', domain: 'data', subtopic: 'weighted-averages', format: 'qc', difficulty: 2, trap: false, trapType: null,
  stem: 'Group P has 10 people with an average age of 60. Group R has 30 people with an average age of 80.', quantityA: 'The average age of all 40 people', quantityB: '70', answer: 'A',
  explanation: {
    steps: ['(10 × 60 + 30 × 80)/40 = (600 + 2400)/40 = 75.', '75 > 70 → A.'],
    fastMethod: 'R is three times as big, so the average sits 3/4 of the way from 60 to 80 = 75, above the midpoint 70.',
    takeaway: 'The combined average leans toward the larger group.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. 70 would require equal group sizes.', C: 'Wrong. That is the unweighted average.', D: 'Wrong. Sizes and averages are given.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 50
},
{
  id: 'Q-DAT-0015', section: 'quant', domain: 'data', subtopic: 'counting', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'Seven people stand in a line. If two particular people, Nadia and Omar, must stand next to each other, how many different arrangements are possible?',
  choices: ['720', '1,440', '2,520', '5,040', '10,080'], answer: 'B',
  explanation: {
    steps: ['Glue Nadia and Omar into one block → 6 units → 6! = 720.', 'The block can be ordered 2 ways → 1,440.'],
    fastMethod: 'Check: adjacent pairs of positions = 6, orders within pair = 2, others 5! = 120 → 6 × 2 × 120 = 1,440.',
    takeaway: '"Together" → glue, then multiply by internal arrangements.'
  },
  choiceExplanations: { A: 'Wrong. Forgets the 2 internal orders.', B: 'Correct.', C: 'Wrong. 7!/2 = 2,520 would count arrangements with Nadia left of Omar, with no adjacency restriction.', D: 'Wrong. 7! ignores the restriction.', E: 'Wrong. 2 × 7! double counts and ignores the restriction.' },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0016', section: 'quant', domain: 'data', subtopic: 'probability', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'A fair six-sided die is rolled 3 times. What is the probability that at least one roll is a 6?',
  choices: ['\\frac{1}{216}', '\\frac{1}{6}', '\\frac{91}{216}', '\\frac{1}{2}', '\\frac{125}{216}'], answer: 'C',
  explanation: {
    steps: ['P(no 6 in 3 rolls) = (5/6)³ = 125/216.', 'P(at least one 6) = 1 − 125/216 = 91/216.'],
    fastMethod: 'Complement. Sanity check: just under 3 × 1/6 = 1/2, since overlaps are subtracted.',
    takeaway: '"At least one" = 1 − P(none).'
  },
  choiceExplanations: { A: 'Wrong. That is P(three 6s).', B: 'Wrong. One roll only.', C: 'Correct.', D: 'Wrong. 3 × 1/6 double counts outcomes with two or more 6s.', E: 'Wrong. That is P(no 6).' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0017', section: 'quant', domain: 'data', subtopic: 'sets-venn', format: 'mc-single', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: 'Of 120 students, 70 study math, 50 study physics, and 25 study both. How many students study neither subject?',
  choices: ['15', '20', '25', '30', '45'], answer: 'C',
  explanation: {
    steps: ['At least one subject: 70 + 50 − 25 = 95.', 'Neither: 120 − 95 = 25.'],
    fastMethod: 'Total = A + B − Both + Neither → Neither = 120 − 95.',
    takeaway: 'Subtract the overlap once.'
  },
  choiceExplanations: { A: 'Wrong. 15 would mean 105 study at least one subject.', B: 'Wrong. Arithmetic slip (120 − 100).', C: 'Correct.', D: 'Wrong. 30 would need 90 in at least one subject.', E: 'Wrong. 45 is the number who study math only (70 − 25).' },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 60
},
{
  id: 'Q-DAT-0018', section: 'quant', domain: 'data', subtopic: 'quartiles-boxplots', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'What is the interquartile range of the data 3, 5, 7, 8, 9, 12, 14, 15, 18, 20?',
  choices: ['5', '7', '8', '10', '12'], answer: 'C',
  explanation: {
    steps: ['n = 10: lower half 3, 5, 7, 8, 9 → Q1 = 7; upper half 12, 14, 15, 18, 20 → Q3 = 15.', 'IQR = 15 − 7 = 8.'],
    fastMethod: 'Even count: split in half, take the middle of each half.',
    takeaway: 'IQR = Q3 − Q1, the spread of the middle half.'
  },
  choiceExplanations: { A: 'Wrong. 12 − 7 uses the wrong Q3 (the first value of the upper half).', B: 'Wrong. 7 is Q1, not the IQR.', C: 'Correct.', D: 'Wrong. 18 − 8 uses the wrong quartile positions.', E: 'Wrong. 12 is not a quartile difference of this data; it is the first value of the upper half.' },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 75
},
{
  id: 'Q-DAT-0019', section: 'quant', domain: 'data', subtopic: 'probability', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A class has 12 girls and 18 boys. Of the girls, 8 wear glasses; of the boys, 6 wear glasses. A student who wears glasses is chosen at random. What is the probability that the student is a girl?',
  choices: ['\\frac{4}{15}', '\\frac{1}{3}', '\\frac{4}{7}', '\\frac{2}{3}', '\\frac{3}{4}'], answer: 'C',
  explanation: {
    steps: ['Condition: wears glasses → 8 + 6 = 14 students.', 'Girls among them: 8 → 8/14 = 4/7.'],
    fastMethod: 'Restrict the sample space to the condition first.',
    takeaway: 'Conditional probability: the "given" group is the denominator.'
  },
  choiceExplanations: { A: 'Wrong. 8/30 uses the whole class as the base.', B: 'Wrong. 6/18 = 1/3 is P(glasses | boy), a different conditional probability.', C: 'Correct.', D: 'Wrong. 8/12 is P(glasses | girl), the reversed condition.', E: 'Wrong. Too high; 6 of the 14 glasses-wearers are boys.' },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0020', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'For the data set 4, 4, 6, 8, 13, which of the following statements are true?',
  choices: ['The mean is greater than the median.', 'The median is greater than the mode.', 'The range is 9.', 'The mean equals the median.', 'If 13 were replaced by 30, the median would change.'], answer: ['A', 'B', 'C'],
  explanation: {
    steps: ['Mean = 35/5 = 7; median = 6; mode = 4; range = 13 − 4 = 9.', 'A: 7 > 6 ✓. B: 6 > 4 ✓. C ✓. D ✗. E: median depends on the middle value only ✗.'],
    fastMethod: 'Compute the four statistics once, then check each statement.',
    takeaway: 'Changing an extreme value moves the mean and range, not the median.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Correct.', C: 'Correct.', D: 'Wrong. 7 ≠ 6.', E: 'Wrong. The middle value stays 6.' },
  likelyMistakeTags: ['Arithmetic slip', 'Careless/changed right answer'], targetTimeSec: 100
},
{
  id: 'Q-DAT-0021', section: 'quant', domain: 'data', subtopic: 'probability', format: 'mc-multi', difficulty: 5, trap: false, trapType: null,
  stem: 'A fair coin is flipped 5 times. Which of the following events have probability exactly 5/16?',
  choices: ['Exactly 2 heads', 'Exactly 3 heads', 'Exactly 2 tails', 'Exactly 1 head', 'At least 4 heads'], answer: ['A', 'B', 'C'],
  explanation: {
    steps: ['Total outcomes 32.', 'Exactly 2 heads: C(5,2) = 10 → 10/32 = 5/16 ✓. Exactly 3 heads: C(5,3) = 10 ✓.', 'Exactly 2 tails = exactly 3 heads ✓.', 'Exactly 1 head: 5/32 ✗. At least 4 heads: (5 + 1)/32 = 3/16 ✗.'],
    fastMethod: 'Row 5 of Pascal\'s triangle: 1, 5, 10, 10, 5, 1 (out of 32).',
    takeaway: 'Binomial with p = ½: P(k heads in n) = C(n, k)/2ⁿ.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Correct.', C: 'Correct. Same event as exactly 3 heads.', D: 'Wrong. 5/32.', E: 'Wrong. 6/32 = 3/16.' },
  likelyMistakeTags: ['Formula recall', 'Careless/changed right answer'], targetTimeSec: 130
},
{
  id: 'Q-DAT-0022', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'numeric', difficulty: 2, trap: false, trapType: null,
  stem: 'The average of 6 numbers is 15. When a seventh number is added, the average becomes 17. What is the seventh number?', answer: 29,
  explanation: {
    steps: ['Sum of 6 = 90. Sum of 7 = 7 × 17 = 119.', 'Seventh = 119 − 90 = 29.'],
    fastMethod: 'The new number must lift each of 7 numbers by 2 from 15: 15 + 7 × 2 = 29.',
    takeaway: 'Convert averages to sums.'
  },
  choiceExplanations: { correct: '29.', commonWrong: '17 or 19 assume the new number equals or barely exceeds the new average. 2 is only the change in the average.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 60
},
{
  id: 'Q-DAT-0023', section: 'quant', domain: 'data', subtopic: 'counting', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'A committee of 3 is chosen from 6 men and 4 women. How many different committees include at least one woman?', answer: 100,
  explanation: {
    steps: ['All committees: C(10,3) = 120.', 'No women: C(6,3) = 20.', 'At least one woman: 120 − 20 = 100.'],
    fastMethod: 'Direct check: 1 woman C(4,1)C(6,2) = 60; 2 women C(4,2)C(6,1) = 36; 3 women C(4,3) = 4 → 100 ✓.',
    takeaway: '"At least one" counting → total minus none.'
  },
  choiceExplanations: { correct: '100.', commonWrong: '160 = 4 × C(9,2) picks "one woman" then any 2 others, which double counts committees with several women. 120 ignores the condition.' },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0024', section: 'quant', domain: 'data', subtopic: 'weighted-averages', format: 'numeric', difficulty: 3, trap: false, trapType: null,
  stem: 'Coffee costing $8 per pound is mixed with coffee costing $14 per pound to make 30 pounds of a blend costing $10 per pound. How many pounds of the $14 coffee are used?', unitAfter: 'pounds', answer: 10,
  explanation: {
    steps: ['Let x pounds cost $14: 14x + 8(30 − x) = 300.', '6x + 240 = 300 → x = 10.'],
    fastMethod: 'Alligation: distances 10 − 8 = 2 and 14 − 10 = 4 → cheap : expensive = 4 : 2 = 2 : 1 → expensive = 30/3 = 10.',
    takeaway: 'Mixture amounts are inversely proportional to the distances from the target price.'
  },
  choiceExplanations: { correct: '10.', commonWrong: '20 is the amount of the $8 coffee (ratio flipped). 15 assumes equal amounts.' },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0025', section: 'quant', domain: 'data', subtopic: 'probability', format: 'numeric-fraction', difficulty: 4, trap: false, trapType: null,
  stem: 'Two cards are drawn without replacement from a set of 8 cards: 3 red and 5 black. What is the probability that one card is red and the other is black?', answer: { num: 15, den: 28 },
  explanation: {
    steps: ['P(red then black) = (3/8)(5/7) = 15/56; P(black then red) = (5/8)(3/7) = 15/56.', 'Total = 30/56 = 15/28.'],
    fastMethod: 'Combinations: (3 × 5)/C(8, 2) = 15/28.',
    takeaway: 'Ordered draws: add both orders; unordered: use combinations.'
  },
  choiceExplanations: { correct: '15/28 (30/56 also accepted).', commonWrong: '15/56 counts only one order. 15/64 treats the draws as with replacement and one order.' },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 100
},
{
  id: 'Q-DAT-0026', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'qc', difficulty: 4, trap: true, trapType: 'large-number',
  stem: 'A list consists of the integers 3, 7, 7, 10 and x.', quantityA: 'The median of the list', quantityB: 'The mean of the list', answer: 'D',
  explanation: {
    steps: ['Median: wherever x goes, the middle (3rd) value is 7. So A = 7 always.', 'Mean = (27 + x)/5. It equals 7 only when x = 8.', 'x = 0 → mean 5.4 (A bigger); x = 8 → equal; x = 100 → mean 25.4 (B bigger) → D.'],
    fastMethod: 'Plug a small x and a large x: x = 1 gives mean 5.6 < 7; x = 100 gives 25.4 > 7.',
    takeaway: 'The median resists extreme values; the mean does not. A free variable that can be huge usually means D.'
  },
  plugTable: { headers: ['x', 'A: median', 'B: mean', 'Bigger'], rows: [['1', '7', '5.6', 'A'], ['0', '7', '5.4', 'A'], ['−1', '7', '5.2', 'A'], ['½ / −½', 'not allowed (x is an integer)', '', '–'], ['8', '7', '7', 'equal'], ['10', '7', '7.4', 'B'], ['100', '7', '25.4', 'B']], breaks: 'Small values of x (1, 0, −1) all say A; the large value x = 10 (and x = 100) breaks the pattern and gives B.' },
  choiceExplanations: {
    A: 'Wrong. True only for x < 8.',
    B: 'Wrong. True only for x > 8.',
    C: 'Wrong. Only when x = 8.',
    D: 'Correct. The median is fixed at 7, but the mean moves with x.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0027', section: 'quant', domain: 'data', subtopic: 'counting', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'How many four-digit positive integers are odd and have four different digits?',
  choices: ['2,016', '2,240', '2,520', '2,800', '4,536'], answer: 'B',
  explanation: {
    steps: ['Fill the most restricted places first. Units digit (odd): 5 choices.', 'Thousands digit: not 0 and not the units digit → 8 choices.', 'Hundreds: any of the 8 digits not yet used; tens: 7.', '5 × 8 × 8 × 7 = 2,240.'],
    fastMethod: 'Check by complement: odd four-digit numbers with all different digits = all arrangements with odd last digit (5 · 9 · 8 · 7 = 2,520) minus those starting with 0 (5 · 8 · 7 = 280) = 2,240.',
    takeaway: 'In counting problems, place the most restricted digit first.'
  },
  choiceExplanations: {
    A: 'Wrong. Comes from 4 · 8 · 9 · 7, mis-counting the odd digits.',
    B: 'Correct. 5 · 8 · 8 · 7.',
    C: 'Wrong. Allows a leading 0.',
    D: 'Wrong. Uses 5 · 8 · 10 · 7, letting a digit repeat.',
    E: 'Wrong. 9 · 9 · 8 · 7 counts all four-digit numbers with different digits, odd or even.'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0028', section: 'quant', domain: 'data', subtopic: 'probability', format: 'numeric-fraction', difficulty: 4, trap: false, trapType: null,
  stem: 'Five cards are numbered 1, 2, 3, 4 and 5. Two cards are drawn at random without replacement. What is the probability that the sum of the two numbers is even?', answer: { num: 2, den: 5 },
  explanation: {
    steps: ['Total pairs: C(5, 2) = 10.', 'Even sum needs two odds or two evens. Odds {1, 3, 5}: C(3, 2) = 3 pairs. Evens {2, 4}: 1 pair.', 'P = 4/10 = 2/5.'],
    fastMethod: 'Sequential: whatever the first card is, the second must match its parity. P(first odd) · P(second odd) + P(first even) · P(second even) = (3/5)(2/4) + (2/5)(1/4) = 6/20 + 2/20 = 2/5.',
    takeaway: 'Even sum ⇔ same parity; count same-parity pairs.'
  },
  choiceExplanations: { correct: '2/5 (equivalents such as 4/10 are accepted).', commonWrong: '1/2 assumes even and odd sums are equally likely. 3/10 counts only the odd pairs. 13/25 treats the draws as with replacement.' },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0029', section: 'quant', domain: 'data', subtopic: 'probability', format: 'mc-single', difficulty: 5, trap: false, trapType: null,
  stem: 'A bag contains 4 red marbles and 6 blue marbles. Two marbles are drawn at random without replacement. Given that at least one of the two marbles is red, what is the probability that both are red?',
  choices: ['\\frac{1}{5}', '\\frac{2}{15}', '\\frac{4}{15}', '\\frac{1}{3}', '\\frac{2}{5}'], answer: 'A',
  explanation: {
    steps: ['Total pairs: C(10, 2) = 45.', 'Both red: C(4, 2) = 6. No red: C(6, 2) = 15, so at least one red: 45 − 15 = 30.', 'P(both red | at least one red) = 6/30 = 1/5.'],
    fastMethod: 'Count the restricted world directly: pairs with at least one red = (one red, one blue) 4 · 6 = 24 plus both red 6 = 30. Of these, 6 are both red → 1/5.',
    takeaway: 'Conditional probability: shrink the sample space to the condition, then count.'
  },
  choiceExplanations: {
    A: 'Correct. 6 of the 30 qualifying pairs.',
    B: 'Wrong. 6/45 is P(both red) without the condition.',
    C: 'Wrong. 12/45 mixes ordered and unordered counts.',
    D: 'Wrong. 1/3 is P(second red | first red), a different condition.',
    E: 'Wrong. 2/5 is just the chance that one marble is red.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 120
},
{
  id: 'Q-DAT-0030', section: 'quant', domain: 'data', subtopic: 'sets-venn', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'Of 100 students, 50 take French, 40 take Spanish and 30 take German. 15 take both French and Spanish, 10 take both French and German, 8 take both Spanish and German, and 5 take all three. How many of the students take none of the three languages?', answer: 8,
  explanation: {
    steps: ['Inclusion–exclusion: |F ∪ S ∪ G| = 50 + 40 + 30 − 15 − 10 − 8 + 5 = 92.', 'None = 100 − 92 = 8.'],
    fastMethod: 'Second method, fill the Venn from the centre: all three 5; F∩S only 10, F∩G only 5, S∩G only 3; F only 50 − 10 − 5 − 5 = 30, S only 40 − 10 − 3 − 5 = 22, G only 30 − 5 − 3 − 5 = 17. Sum: 5 + 10 + 5 + 3 + 30 + 22 + 17 = 92 → none 8.',
    takeaway: 'Three sets: add singles, subtract pairs, add back the triple.'
  },
  choiceExplanations: { correct: '8.', commonWrong: '13 forgets to add back the triple. 18 subtracts the triple instead of adding it. 0 just checks that 50 + 40 + 30 > 100.' },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0031', section: 'quant', domain: 'data', subtopic: 'quartiles-boxplots', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'A data set consists of the 11 values 2, 4, 4, 5, 7, 8, 9, 11, 12, 15, 18. Using the method in which the median is excluded from both halves, which of the following statements are true? Indicate all such statements.',
  choices: ['The median is 8.', 'The interquartile range is 8.', 'The range is 15.', 'The mean is greater than the median.', 'The third quartile is 15.', 'Under the 1.5 × IQR rule, 18 is an outlier.'], answer: ['A', 'B', 'D'],
  explanation: {
    steps: ['Median = 6th value = 8.', 'Lower half 2, 4, 4, 5, 7 → Q1 = 4. Upper half 9, 11, 12, 15, 18 → Q3 = 12. IQR = 8.', 'Range = 18 − 2 = 16.', 'Sum = 95, mean = 95/11 ≈ 8.64 > 8.', 'Outlier fence: Q3 + 1.5 × 8 = 24; 18 < 24, so not an outlier.'],
    fastMethod: 'For the mean vs median, use deviations from 8: −6, −4, −4, −3, −1, 0, +1, +3, +4, +7, +10 sum to +7 > 0, so the mean is above 8.',
    takeaway: 'Quartiles are medians of the halves; the outlier fence is 1.5 IQR beyond Q1 and Q3.'
  },
  choiceExplanations: {
    A: 'Correct. The 6th of 11 values.',
    B: 'Correct. 12 − 4.',
    C: 'Wrong. The range is 16.',
    D: 'Correct. About 8.64 vs 8.',
    E: 'Wrong. Q3 = 12, the median of the upper half.',
    F: 'Wrong. The upper fence is 24.'
  },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 120
},
{
  id: 'Q-DAT-0032', section: 'quant', domain: 'data', subtopic: 'weighted-averages', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'Class A has 20 students with an average test score of 72. Class B has an average score of 84. If the average score of the two classes combined is 79, how many students are in class B?',
  choices: ['20', '24', '28', '30', '32'], answer: 'C',
  explanation: {
    steps: ['20 · 72 + 84n = 79(20 + n).', '1440 + 84n = 1580 + 79n → 5n = 140 → n = 28.'],
    fastMethod: 'Balance method: A is 7 below the combined mean, B is 5 above. Sizes are in the inverse ratio 5 : 7, so B = 20 × 7/5 = 28.',
    takeaway: 'Weighted average: distances to the mean are inversely proportional to group sizes.'
  },
  choiceExplanations: {
    A: 'Wrong. Equal groups would average 78, not 79.',
    B: 'Wrong. Gives an average of about 78.5.',
    C: 'Correct. (1440 + 2352)/48 = 79.',
    D: 'Wrong. Gives 79.2.',
    E: 'Wrong. Gives about 79.4.'
  },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0033', section: 'quant', domain: 'data', subtopic: 'counting', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'A committee of 3 is chosen from 8 people, and separately 3 of the same 8 people are lined up for a photo.', quantityA: 'The number of possible committees', quantityB: '\\frac{1}{6} of the number of possible photo line-ups', answer: 'C',
  explanation: {
    steps: ['Committees: C(8, 3) = 56.', 'Line-ups: P(8, 3) = 8 · 7 · 6 = 336; one sixth is 56.', 'A = B → C.'],
    fastMethod: 'No arithmetic needed: each committee of 3 can be ordered in 3! = 6 ways, so line-ups = 6 × committees.',
    takeaway: 'Permutations = combinations × (ways to order the chosen items).'
  },
  choiceExplanations: {
    A: 'Wrong. They are equal.',
    B: 'Wrong. They are equal.',
    C: 'Correct. P(8, 3) = 3! × C(8, 3).',
    D: 'Wrong. Both quantities are fixed numbers.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 60
}
);
