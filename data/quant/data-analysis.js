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

GRE.charts.push(
  { id: 'CH-ENG', title: 'Electricity generation in Country K',
    parts: [
      { type: 'line', title: 'Total electricity generated, 2018–2023 (in terawatt-hours)',
        categories: ['2018', '2019', '2020', '2021', '2022', '2023'], yMin: 180, yMax: 300, yStep: 20, yLabel: 'terawatt-hours',
        series: [{ name: 'Total generation', values: [200, 220, 210, 240, 250, 280] }],
        note: 'Values: 2018 — 200, 2019 — 220, 2020 — 210, 2021 — 240, 2022 — 250, 2023 — 280. The vertical axis does not start at 0.' },
      { type: 'pie', title: 'Electricity generated in 2023, by source (percent of total)', unit: '%',
        slices: [{ label: 'Gas', value: 40 }, { label: 'Coal', value: 25 }, { label: 'Hydro', value: 15 }, { label: 'Solar', value: 12 }, { label: 'Wind', value: 8 }] }
    ] },
  { id: 'CH-SHOP', type: 'table', title: 'Orders at an online store last year, by category',
    headers: ['Category', 'Number of orders', 'Average order value', 'Percent of orders returned'],
    rows: [['Books', '4,000', '$25', '5%'], ['Clothing', '6,000', '$60', '30%'], ['Electronics', '2,500', '$240', '12%'], ['Home', '3,500', '$80', '10%'], ['Toys', '2,000', '$40', '8%']] },
  { id: 'CH-ENROL', type: 'bar', title: 'Students in three programs at a college, 2020–2023',
    categories: ['2020', '2021', '2022', '2023'], yMin: 0, yMax: 250, yStep: 50, yLabel: 'students',
    series: [{ name: 'Arts', values: [120, 110, 100, 90] }, { name: 'Business', values: [150, 180, 200, 240] }, { name: 'Science', values: [130, 110, 150, 170] }],
    note: 'Arts: 120, 110, 100, 90. Business: 150, 180, 200, 240. Science: 130, 110, 150, 170.' },
  { id: 'CH-COMM', type: 'bar', title: 'Commuting times of 150 employees',
    categories: ['0–9', '10–19', '20–29', '30–39', '40–49', '50–59'], yMin: 0, yMax: 60, yStep: 10, yLabel: 'employees',
    series: [{ name: 'Number of employees, by commuting time in minutes', values: [10, 30, 50, 35, 15, 10] }],
    note: 'Values: 10, 30, 50, 35, 15, 10.' }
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
},
/* ---------- harder set ---------- */
{
  id: 'Q-DAT-0034', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  stem: 'Five positive integers, not necessarily different, have an average (arithmetic mean) of 12 and a median of 14. What is the greatest possible value of the largest of the five integers?', answer: 30,
  explanation: {
    steps: ['The sum is 5 × 12 = 60, and the middle value is 14.', 'To make the largest value as big as possible, make the others as small as possible.', 'The two below the median can both be 1. The one just above it can be 14.', '60 − 1 − 1 − 14 − 14 = 30.'],
    fastMethod: 'Fill in 1, 1, 14, 14, ? and subtract from 60.',
    takeaway: 'To push one value to its limit, push all the others to the opposite limit.'
  },
  choiceExplanations: { correct: '1, 1, 14, 14, 30.', commonWrong: '29 assumes that the numbers are all different in the upper half (15). 28 assumes 1, 2, 14, 15 and different integers throughout.' },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0035', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'The median of a list of 7 different positive integers is 10.',
  quantityA: 'The average (arithmetic mean) of the 7 integers', quantityB: '10', answer: 'D',
  explanation: {
    steps: ['The median fixes only the middle value.', '7, 8, 9, 10, 11, 12, 13 has average 10.', '1, 2, 3, 10, 11, 12, 13 has a lower average, and 7, 8, 9, 10, 11, 12, 100 has a higher one.'],
    fastMethod: 'Stretch one end of the list: the average moves and the median does not.',
    takeaway: 'The median tells you nothing about how far the other values are.'
  },
  choiceExplanations: {
    A: 'Wrong. The three low values can pull the average below 10.',
    B: 'Wrong. One very large value can lift the average above 10.',
    C: 'Wrong. True for an evenly balanced list only.',
    D: 'Correct. The average can be below, equal to or above 10.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 65
},
{
  id: 'Q-DAT-0036', section: 'quant', domain: 'data', subtopic: 'quartiles-boxplots', format: 'mc-single', difficulty: 4, trap: false, trapType: null, mentalMath: true,
  stem: 'On a test taken by 400 people, a score of 80 was at the 70th percentile and a score of 90 was at the 85th percentile. Approximately how many of the people had scores between 80 and 90?',
  choices: ['15', '40', '60', '280', '340'], answer: 'C',
  explanation: {
    steps: ['About 70% scored below 80 and about 85% scored below 90.', 'So about 85% − 70% = 15% scored between them.', '15% of 400 = 60.'],
    fastMethod: 'Subtract percentiles, then take that percent of the group.',
    takeaway: 'Percentiles are percents of people, not percents of points.'
  },
  choiceExplanations: {
    A: 'Wrong. 15 is the percent, not the number of people.',
    B: 'Wrong. Uses 10%, the gap between the scores.',
    C: 'Correct. 15% of 400.',
    D: 'Wrong. About 280 people scored below 80.',
    E: 'Wrong. About 340 people scored below 90.'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-DAT-0037', section: 'quant', domain: 'data', subtopic: 'quartiles-boxplots', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'Every value in a data set of 20 different positive numbers is multiplied by 3, and then 10 is added to each result. Which of the following measures of the new data set must be exactly 3 times the same measure of the original data set? Indicate all such measures.',
  choices: ['Mean', 'Median', 'Range', 'Interquartile range', 'Standard deviation'], answer: ['C', 'D', 'E'],
  explanation: {
    steps: ['The mean and the median are positions: they become 3 × old + 10.', 'The range, interquartile range and standard deviation are distances between values. Multiplying by 3 triples them, and adding 10 changes nothing.'],
    fastMethod: 'Test 1, 2, 3 → 13, 16, 19. Mean 2 → 16 (not 6). Range 2 → 6.',
    takeaway: 'Adding a constant moves the center and leaves the spread alone.'
  },
  choiceExplanations: {
    A: 'Wrong. The mean becomes 3 × mean + 10.',
    B: 'Wrong. The median becomes 3 × median + 10.',
    C: 'Correct. Differences are tripled, and the 10s cancel.',
    D: 'Correct. It is a difference of two quartiles.',
    E: 'Correct. Distances from the mean are tripled.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 85
},
{
  id: 'Q-DAT-0038', section: 'quant', domain: 'data', subtopic: 'weighted-averages', format: 'numeric-fraction', difficulty: 4, trap: false, trapType: null, mentalMath: true,
  stem: 'At a company, the average salary of the managers is $90,000, the average salary of the other employees is $50,000, and the average salary of all employees is $58,000. What fraction of the employees are managers?', answer: { num: 1, den: 5 },
  explanation: {
    steps: ['Let m be the fraction who are managers.', '90m + 50(1 − m) = 58, so 40m = 8.', 'm = 1/5.'],
    fastMethod: '58 is 8 of the 40 steps from 50 to 90, so managers are 8/40.',
    takeaway: 'The share of a group = distance from the other group\'s average ÷ the whole gap.'
  },
  choiceExplanations: { correct: '1/5: four other employees for each manager.', commonWrong: '1/4 is the ratio of managers to others. 4/5 is the fraction who are not managers.' },
  likelyMistakeTags: ['Misread constraint', 'Wrong setup'], targetTimeSec: 85
},
{
  id: 'Q-DAT-0039', section: 'quant', domain: 'data', subtopic: 'weighted-averages', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'A student\'s average (arithmetic mean) score on the first 4 of 6 tests is 78. What must the student\'s average score on the last 2 tests be for the average on all 6 tests to be 82?', answer: 90,
  explanation: {
    steps: ['Points needed in total: 6 × 82 = 492.', 'Points so far: 4 × 78 = 312.', 'Points still needed: 180, or 90 on each of the 2 tests.'],
    fastMethod: 'The first 4 tests are 4 points short each, 16 in all. Spread over 2 tests that is 8 extra: 82 + 8 = 90.',
    takeaway: 'Balance shortfalls against extras.'
  },
  choiceExplanations: { correct: '(312 + 180) ÷ 6 = 82.', commonWrong: '86 treats the two groups as equal in size: (78 + 86) ÷ 2 = 82.' },
  likelyMistakeTags: ['Wrong setup', 'Arithmetic slip'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0040', section: 'quant', domain: 'data', subtopic: 'sets-venn', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  stem: 'Each of 80 people speaks at least one of the languages P, Q and R. 45 speak P, 40 speak Q and 35 speak R. Exactly 20 of the people speak exactly two of the languages. How many of the people speak all three?', answer: 10,
  explanation: {
    steps: ['Adding the three groups gives 45 + 40 + 35 = 120.', 'That counts the people with two languages twice and those with three languages three times.', 'So 120 = 80 + 20 + 2t, where t speak all three.', '2t = 20, so t = 10.'],
    fastMethod: 'There are 40 extra counts. The 20 people with two languages use one each, and the 20 left are shared at two each: 10.',
    takeaway: 'Total of groups = people + (exactly two) + 2 × (all three).'
  },
  choiceExplanations: { correct: '50 people speak one, 20 speak two and 10 speak three: 50 + 40 + 30 = 120.', commonWrong: '20 forgets to divide by 2; people in all three groups are counted two extra times.' },
  likelyMistakeTags: ['Formula recall', 'Wrong setup'], targetTimeSec: 115
},
{
  id: 'Q-DAT-0041', section: 'quant', domain: 'data', subtopic: 'sets-venn', format: 'mc-multi', difficulty: 5, trap: false, trapType: null,
  stem: 'In a town, 70 percent of the households own a car and 60 percent own a bicycle. Which of the following could be the percent of the households that own both? Indicate all such percents.',
  choices: ['20%', '30%', '45%', '60%', '65%'], answer: ['B', 'C', 'D'],
  explanation: {
    steps: ['Greatest overlap: all bicycle owners also own a car, 60%.', 'Least overlap: nobody owns neither, so 70 + 60 − 100 = 30%.', 'Any percent from 30 to 60 is possible.'],
    fastMethod: 'Overlap runs from (sum − 100) to the smaller group.',
    takeaway: 'Least overlap = A + B − 100%. Greatest overlap = the smaller group.'
  },
  choiceExplanations: {
    A: 'Wrong. Then 110% would own at least one.',
    B: 'Correct. The least possible overlap.',
    C: 'Correct. 25% own only a car, 15% only a bicycle and 15% neither.',
    D: 'Correct. Every bicycle owner also owns a car.',
    E: 'Wrong. Only 60% own a bicycle.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 100
},
{
  id: 'Q-DAT-0042', section: 'quant', domain: 'data', subtopic: 'counting', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'In how many different orders can the letters G, R, A, D, E be arranged in a row so that the two vowels, A and E, are not next to each other?',
  choices: ['48', '60', '72', '96', '120'], answer: 'C',
  explanation: {
    steps: ['All arrangements: 5! = 120.', 'Vowels together: treat AE as one block, giving 4! = 24 orders, times 2 orders inside the block = 48.', 'Not together: 120 − 48 = 72.'],
    fastMethod: 'Place the consonants (3! = 6), which leaves 4 gaps. Put A and E in different gaps: 4 × 3 = 12. 6 × 12 = 72.',
    takeaway: '"Not together" = total − together.'
  },
  choiceExplanations: {
    A: 'Wrong. That is the number with the vowels together.',
    B: 'Wrong. Half of the total; there is no such symmetry here.',
    C: 'Correct. 120 − 48.',
    D: 'Wrong. Subtracts 24, forgetting that the block can be AE or EA.',
    E: 'Wrong. Ignores the restriction.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 95
},
{
  id: 'Q-DAT-0043', section: 'quant', domain: 'data', subtopic: 'counting', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'A team of 4 people is to be chosen from 7 people. Two of the 7 people, Lena and Tariq, refuse to be on the team together. How many different teams are possible?', answer: 25,
  explanation: {
    steps: ['All teams: C(7, 4) = 35.', 'Teams with both Lena and Tariq: choose the other 2 from 5, which is 10.', '35 − 10 = 25.'],
    fastMethod: 'Subtract the forbidden teams from all teams.',
    takeaway: '"Not both" = total − both. Teams with neither are allowed.'
  },
  choiceExplanations: { correct: '35 − 10 = 25.', commonWrong: '20 counts teams with exactly one of the two and forgets the 5 teams with neither.' },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 95
},
{
  id: 'Q-DAT-0044', section: 'quant', domain: 'data', subtopic: 'counting', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: '',
  quantityA: 'The number of handshakes when each of 10 people shakes hands exactly once with each of the others', quantityB: 'The number of diagonals of a convex polygon with 10 sides', answer: 'A',
  explanation: {
    steps: ['Handshakes: every pair of people, C(10, 2) = 45.', 'Diagonals: every pair of vertices except the 10 sides, 45 − 10 = 35.'],
    fastMethod: 'Both start from all pairs of 10. The diagonals leave out the sides.',
    takeaway: 'Handshakes, games and lines between points are all "choose 2".'
  },
  choiceExplanations: {
    A: 'Correct. 45 > 35.',
    B: 'Wrong. The diagonals leave out 10 pairs.',
    C: 'Wrong. That would count the sides as diagonals.',
    D: 'Wrong. Both numbers are fixed.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-DAT-0045', section: 'quant', domain: 'data', subtopic: 'probability', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'The probability that event X occurs is 0.7, and the probability that event Y occurs is 0.4. The events are independent. What is the probability that exactly one of the two events occurs?',
  choices: ['0.12', '0.42', '0.54', '0.72', '0.82'], answer: 'C',
  explanation: {
    steps: ['X and not Y: 0.7 × 0.6 = 0.42.', 'Y and not X: 0.3 × 0.4 = 0.12.', 'Add: 0.54.'],
    fastMethod: 'At least one (0.82) minus both (0.28) = 0.54.',
    takeaway: '"Exactly one" has two cases. "At least one" also includes both.'
  },
  choiceExplanations: {
    A: 'Wrong. Only the case Y without X.',
    B: 'Wrong. Only the case X without Y.',
    C: 'Correct. 0.42 + 0.12.',
    D: 'Wrong. That is the probability that they do not both occur.',
    E: 'Wrong. That is the probability of at least one.'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0046', section: 'quant', domain: 'data', subtopic: 'probability', format: 'qc', difficulty: 5, trap: false, trapType: null,
  stem: 'The probability that event X occurs is 0.7, and the probability that event Y occurs is 0.5.',
  quantityA: 'The probability that both X and Y occur', quantityB: '0.2', answer: 'D',
  explanation: {
    steps: ['Nothing says that the events are independent, so 0.7 × 0.5 = 0.35 is only one possibility.', 'Least overlap: 0.7 + 0.5 − 1 = 0.2, equal to B.', 'Greatest overlap: 0.5, greater than B.'],
    fastMethod: 'Overlap can run from 0.2 to 0.5. The low end ties with B, so D.',
    takeaway: 'Never multiply probabilities unless the events are stated to be independent.'
  },
  choiceExplanations: {
    A: 'Wrong. The overlap can be exactly 0.2.',
    B: 'Wrong. The overlap can never be below 0.2.',
    C: 'Wrong. True only at the smallest overlap.',
    D: 'Correct. It can be 0.2 or greater.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 85
},
{
  id: 'Q-DAT-0047', section: 'quant', domain: 'data', subtopic: 'probability', format: 'numeric-fraction', difficulty: 3, trap: false, trapType: null,
  stem: 'Two fair six-sided dice, each with faces numbered 1 through 6, are rolled. What is the probability that the sum of the two numbers is a multiple of 4?', answer: { num: 1, den: 4 },
  explanation: {
    steps: ['Possible sums that are multiples of 4: 4, 8 and 12.', 'Ways: sum 4 has 3, sum 8 has 5, sum 12 has 1. Total 9.', '9/36 = 1/4.'],
    fastMethod: 'Ways to roll a sum rise 1, 2, 3, … up to 6 at a sum of 7, then fall. So 3 + 5 + 1 = 9.',
    takeaway: 'Count ordered pairs out of 36.'
  },
  choiceExplanations: { correct: '9 of the 36 ordered pairs.', commonWrong: '3/11 treats the 11 possible sums as equally likely. 2/9 (8 of 36) misses 6 + 6.' },
  likelyMistakeTags: ['Concept gap', 'Arithmetic slip'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0048', section: 'quant', domain: 'data', subtopic: 'statistics', format: 'mc-multi', difficulty: 5, trap: false, trapType: null,
  stem: 'A data set consists of the numbers 10, 12, 14, 16 and 18. If one more number is added to the data set, for which of the following numbers would the standard deviation decrease? Indicate all such numbers.',
  choices: ['2', '10', '13', '14', '16', '22'], answer: ['C', 'D', 'E'],
  explanation: {
    steps: ['The mean is 14. The squared distances are 16, 4, 0, 4, 16, which average 8, so the standard deviation is √8 ≈ 2.8.', 'A new number close to the mean lowers the average distance; a number well beyond one standard deviation raises it.', '13, 14 and 16 are at distances 1, 0 and 2, which are less than 2.8. The numbers 2, 10 and 22 are at distances 12, 4 and 8.', 'Check the closest call, 10: the mean becomes 13⅓, the squared distances add to about 53.3, and 53.3 ÷ 6 ≈ 8.9 > 8.'],
    fastMethod: 'Find the SD (about 2.8) and keep the choices nearer to 14 than that. Check any close call.',
    takeaway: 'Adding a value near the mean shrinks the SD; adding one far away grows it.'
  },
  choiceExplanations: {
    A: 'Wrong. 12 away from the mean.',
    B: 'Wrong. 4 away. The average squared distance rises from 8 to about 8.9.',
    C: 'Correct. Only 1 away.',
    D: 'Correct. Exactly at the mean.',
    E: 'Correct. Only 2 away.',
    F: 'Wrong. 8 away from the mean.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0049', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 3, trap: false, trapType: null, chartId: 'CH-ENG', mentalMath: true,
  stem: 'In which of the following years was the percent increase in total electricity generation over the previous year the greatest?',
  choices: ['2019', '2020', '2021', '2022', '2023'], answer: 'C',
  explanation: {
    steps: ['2019: 20/200 = 10%. 2020: a decrease. 2021: 30/210 ≈ 14.3%.', '2022: 10/240 ≈ 4.2%. 2023: 30/250 = 12%.', 'The greatest is 2021.'],
    fastMethod: '2021 and 2023 both rose by 30, the largest rise. The smaller base (210) wins. Then check 2019: 10%.',
    takeaway: 'Same increase, smaller base: bigger percent.'
  },
  choiceExplanations: {
    A: 'Wrong. 10%.',
    B: 'Wrong. Generation fell in 2020.',
    C: 'Correct. About 14.3%.',
    D: 'Wrong. About 4.2%.',
    E: 'Wrong. The same rise of 30, but on a larger base: 12%.'
  },
  likelyMistakeTags: ['Concept gap', 'Overused calculator'], targetTimeSec: 80
},
{
  id: 'Q-DAT-0050', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric', difficulty: 4, trap: false, trapType: null, chartId: 'CH-ENG',
  stem: 'In 2023, the amount of electricity generated from solar power was 60 percent greater than in 2022. How many terawatt-hours of electricity were generated from solar power in 2022?', unitAfter: 'terawatt-hours', answer: 21,
  explanation: {
    steps: ['Solar in 2023: 12% of 280 = 33.6.', 'This is 1.6 times the amount in 2022.', '33.6 ÷ 1.6 = 21.'],
    fastMethod: '33.6/1.6 = 336/16 = 21.',
    takeaway: '"60% greater than" means divide by 1.6 to go back, not multiply by 0.4.'
  },
  choiceExplanations: { correct: '21 × 1.6 = 33.6.', commonWrong: '13.44 takes 60% off 33.6. 33.6 is the 2023 amount.' },
  likelyMistakeTags: ['Wrong setup', 'Misread constraint'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0051', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-multi', difficulty: 3, trap: false, trapType: null, chartId: 'CH-ENG',
  stem: 'Which of the following sources each generated more than 40 terawatt-hours of electricity in 2023? Indicate all such sources.',
  choices: ['Gas', 'Coal', 'Hydro', 'Solar', 'Wind'], answer: ['A', 'B', 'C'],
  explanation: {
    steps: ['10% of 280 is 28 and 5% is 14, so 15% is 42.', 'Hydro (15%) is 42, just above 40. Gas and coal are larger.', 'Solar (12%) is 33.6 and wind (8%) is 22.4.'],
    fastMethod: 'Find the cutoff: 40/280 is 1/7, about 14.3%. Keep every slice above it.',
    takeaway: 'Turn the amount into a percent cutoff once, then read the pie.'
  },
  choiceExplanations: {
    A: 'Correct. 112.',
    B: 'Correct. 70.',
    C: 'Correct. 42.',
    D: 'Wrong. 33.6.',
    E: 'Wrong. 22.4.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Overused calculator'], targetTimeSec: 85
},
{
  id: 'Q-DAT-0052', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'qc', difficulty: 3, trap: false, trapType: null, chartId: 'CH-ENG',
  stem: '',
  quantityA: 'The average (arithmetic mean) of the six yearly totals shown', quantityB: 'The median of the six yearly totals shown', answer: 'A',
  explanation: {
    steps: ['Sum: 200 + 220 + 210 + 240 + 250 + 280 = 1,400. Mean: about 233.3.', 'In order: 200, 210, 220, 240, 250, 280. Median: (220 + 240) ÷ 2 = 230.', '233.3 > 230.'],
    fastMethod: 'Measure from 230: −30, −10, −20, +10, +20, +50 adds to +20, so the mean is above 230.',
    takeaway: 'Sort first for the median. Then compare the mean by adding distances from it.'
  },
  choiceExplanations: {
    A: 'Correct. About 233.3 against 230.',
    B: 'Wrong. The high value for 2023 pulls the mean up.',
    C: 'Wrong. The distances from 230 add to +20, not 0.',
    D: 'Wrong. All six values are given.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Misread constraint'], targetTimeSec: 95
},
{
  id: 'Q-DAT-0053', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 5, trap: false, trapType: null, chartId: 'CH-ENG', mentalMath: true,
  stem: 'If total generation in 2024 is 10 percent greater than in 2023 and generation from coal in 2024 is 20 percent less than in 2023, then generation from coal in 2024 will be closest to what percent of total generation in 2024?',
  choices: ['5%', '15%', '18%', '20%', '23%'], answer: 'C',
  explanation: {
    steps: ['Coal in 2023: 25% of 280 = 70. In 2024: 0.8 × 70 = 56.', 'Total in 2024: 1.1 × 280 = 308.', '56/308 = 2/11 ≈ 18.2%.'],
    fastMethod: 'The 280 cancels: 25% × 0.8 ÷ 1.1 = 20% ÷ 1.1 ≈ 18%.',
    takeaway: 'New share = old share × (change factor of the part) ÷ (change factor of the whole).'
  },
  choiceExplanations: {
    A: 'Wrong. Subtracts 20 from 25; a 20% fall is not 20 percentage points.',
    B: 'Wrong. Subtracts 10 percentage points for the growth in the total.',
    C: 'Correct. About 18.2%.',
    D: 'Wrong. Leaves out the growth in the total.',
    E: 'Wrong. Leaves out the fall in coal: 25 ÷ 1.1.'
  },
  likelyMistakeTags: ['Wrong setup', 'Concept gap'], targetTimeSec: 115
},
{
  id: 'Q-DAT-0054', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric-fraction', difficulty: 3, trap: false, trapType: null, chartId: 'CH-ENG', mentalMath: true,
  stem: 'Of the electricity generated in 2023 that did not come from gas or coal, what fraction came from hydro?', answer: { num: 3, den: 7 },
  explanation: {
    steps: ['Not gas or coal: 100% − 40% − 25% = 35%.', 'Hydro is 15% of the total.', '15/35 = 3/7.'],
    fastMethod: 'The total of 280 cancels, so use the percents: 15 out of 15 + 12 + 8.',
    takeaway: '"Of those that…" changes the denominator.'
  },
  choiceExplanations: { correct: '15/35 = 3/7.', commonWrong: '3/20 uses the whole total as the denominator. 3/13 compares hydro with gas and coal together.' },
  likelyMistakeTags: ['Misread constraint'], targetTimeSec: 75
},
{
  id: 'Q-DAT-0055', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 3, trap: false, trapType: null, chartId: 'CH-SHOP',
  stem: 'Sales in a category are equal to the number of orders multiplied by the average order value. Sales of Electronics were approximately what percent of the store\'s total sales?',
  choices: ['14%', '35%', '42%', '54%', '73%'], answer: 'C',
  explanation: {
    steps: ['Sales in thousands of dollars: Books 100, Clothing 360, Electronics 600, Home 280, Toys 80.', 'Total: 1,420.', '600/1,420 ≈ 42.3%.'],
    fastMethod: '600 out of 1,420: 40% is 568, so a little above 40%.',
    takeaway: 'With two columns to combine, multiply across each row before you add.'
  },
  choiceExplanations: {
    A: 'Wrong. The share of orders, 2,500/18,000.',
    B: 'Wrong. 35% of 1,420 is only about 500.',
    C: 'Correct. About 42.3%.',
    D: 'Wrong. The share of the average order values, 240/445.',
    E: 'Wrong. Divides by the sales of the other categories.'
  },
  likelyMistakeTags: ['Wrong setup', 'Misread constraint'], targetTimeSec: 120
},
{
  id: 'Q-DAT-0056', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 4, trap: false, trapType: null, chartId: 'CH-SHOP',
  stem: 'Approximately what percent of all the store\'s orders were returned?',
  choices: ['10%', '13%', '16%', '19%', '30%'], answer: 'C',
  explanation: {
    steps: ['Returned orders: Books 200, Clothing 1,800, Electronics 300, Home 350, Toys 160.', 'Total returned: 2,810. Total orders: 18,000.', '2,810/18,000 ≈ 15.6%.'],
    fastMethod: '16% of 18,000 is 2,880, just above 2,810.',
    takeaway: 'An overall rate is a weighted average. Never average the rates themselves.'
  },
  choiceExplanations: {
    A: 'Wrong. The median of the five rates.',
    B: 'Wrong. The plain average of the five rates, which ignores that Clothing has the most orders.',
    C: 'Correct. About 15.6%.',
    D: 'Wrong. 19% would be 3,420 returns.',
    E: 'Wrong. The rate for Clothing only.'
  },
  likelyMistakeTags: ['Concept gap', 'Wrong setup'], targetTimeSec: 125
},
{
  id: 'Q-DAT-0057', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-multi', difficulty: 3, trap: false, trapType: null, chartId: 'CH-SHOP', mentalMath: true,
  stem: 'For which of the following categories was the number of orders returned greater than 250? Indicate all such categories.',
  choices: ['Books', 'Clothing', 'Electronics', 'Home', 'Toys'], answer: ['B', 'C', 'D'],
  explanation: {
    steps: ['Books: 5% of 4,000 = 200. Clothing: 30% of 6,000 = 1,800.', 'Electronics: 12% of 2,500 = 300. Home: 10% of 3,500 = 350. Toys: 8% of 2,000 = 160.'],
    fastMethod: 'Take 1% of each and multiply: 40 × 5, 60 × 30, 25 × 12, 35 × 10, 20 × 8.',
    takeaway: 'A low rate on a large group can beat a high rate on a small one, so work out the counts.'
  },
  choiceExplanations: {
    A: 'Wrong. 200.',
    B: 'Correct. 1,800.',
    C: 'Correct. 300.',
    D: 'Correct. 350.',
    E: 'Wrong. 160.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Overused calculator'], targetTimeSec: 85
},
{
  id: 'Q-DAT-0058', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric', difficulty: 4, trap: false, trapType: null, chartId: 'CH-SHOP',
  stem: 'Sales in a category are equal to the number of orders multiplied by the average order value. If the number of orders for Books did not change, by what percent would the average order value for Books have to increase for sales of Books to equal the sales of Home shown?', unitAfter: '%', answer: 180,
  explanation: {
    steps: ['Books: 4,000 × $25 = $100,000. Home: 3,500 × $80 = $280,000.', 'Books sales must grow by 180,000 from a base of 100,000.', 'That is a 180% increase, so the order value rises to $70.'],
    fastMethod: 'The base is 100, so the increase needed, 180, is the percent.',
    takeaway: '280% of the old value is a 180% increase.'
  },
  choiceExplanations: { correct: '$25 × 2.8 = $70, and 4,000 × $70 = $280,000.', commonWrong: '280 is the new value as a percent of the old one. 220 compares only the order values, $25 and $80.' },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0059', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 4, trap: false, trapType: null, chartId: 'CH-SHOP',
  stem: 'What was the average value of all the store\'s orders, to the nearest dollar?',
  choices: ['$60', '$79', '$89', '$97', '$142'], answer: 'B',
  explanation: {
    steps: ['Total sales in thousands: 100 + 360 + 600 + 280 + 80 = 1,420.', 'Total orders: 18,000.', '1,420,000 ÷ 18,000 ≈ 78.9, so $79.'],
    fastMethod: '18 × 80 = 1,440, so the answer is just under 80.',
    takeaway: 'Overall average = total value ÷ total count.'
  },
  choiceExplanations: {
    A: 'Wrong. The middle value of the column.',
    B: 'Correct. About $78.89.',
    C: 'Wrong. The plain average of the five order values, 445 ÷ 5.',
    D: 'Wrong. $97 × 18,000 is about 1,750,000, well above total sales.',
    E: 'Wrong. Divides by 10,000 orders instead of 18,000.'
  },
  likelyMistakeTags: ['Concept gap', 'Wrong setup'], targetTimeSec: 115
},
{
  id: 'Q-DAT-0060', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'qc', difficulty: 4, trap: false, trapType: null, chartId: 'CH-SHOP',
  stem: 'In each category, the average value of the returned orders was equal to the average order value shown.',
  quantityA: 'The total value of the Clothing orders that were not returned', quantityB: 'The total value of the Home orders that were not returned', answer: 'C',
  explanation: {
    steps: ['Clothing: 6,000 × $60 = $360,000, and 70% was kept: $252,000.', 'Home: 3,500 × $80 = $280,000, and 90% was kept: $252,000.'],
    fastMethod: 'In thousands: 36 × 7 = 252 and 28 × 9 = 252.',
    takeaway: 'Apply the "not returned" percent (100 − r) in one step.'
  },
  choiceExplanations: {
    A: 'Wrong. Clothing starts higher but loses 30% to returns.',
    B: 'Wrong. Home keeps more of its sales but starts lower.',
    C: 'Correct. Both are $252,000.',
    D: 'Wrong. The statement about returned orders fixes both values.'
  },
  likelyMistakeTags: ['Arithmetic slip', 'Misread constraint'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0061', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric', difficulty: 4, trap: false, trapType: null, chartId: 'CH-ENROL',
  stem: 'Business students were what percent of all students in the three programs in 2020, and what percent in 2023? By how many percentage points was the 2023 figure greater? Give your answer as a decimal.', unitAfter: 'percentage points', answer: 10.5,
  explanation: {
    steps: ['2020: 150 of 400 = 37.5%.', '2023: 240 of 500 = 48%.', '48 − 37.5 = 10.5 percentage points.'],
    fastMethod: '150/400 = 3/8 = 37.5%. 240/500 = 480/1,000 = 48%.',
    takeaway: 'A difference between two percents is in percentage points: just subtract.'
  },
  choiceExplanations: { correct: '48 − 37.5 = 10.5.', commonWrong: '28 is the percent change in the share (10.5 ÷ 37.5). 60 is the percent growth in the number of students.' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0062', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 5, trap: false, trapType: null, chartId: 'CH-ENROL',
  stem: 'Let p be the percent of all students in the three programs who were Arts students. By what percent did p decrease from 2020 to 2023?',
  choices: ['12%', '18%', '25%', '30%', '40%'], answer: 'E',
  explanation: {
    steps: ['2020: 120/400 = 30%. 2023: 90/500 = 18%.', 'p fell from 30 to 18, a drop of 12.', '12/30 = 40%.'],
    fastMethod: '18 is 60% of 30, so the decrease is 40%.',
    takeaway: '"By what percent" asks for change ÷ original, even when the values are percents.'
  },
  choiceExplanations: {
    A: 'Wrong. 12 is the drop in percentage points.',
    B: 'Wrong. 18% is the value of p in 2023.',
    C: 'Wrong. 25% is the decrease in the number of Arts students, 30/120.',
    D: 'Wrong. 30% is the value of p in 2020.',
    E: 'Correct. 12 ÷ 30.'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 110
},
{
  id: 'Q-DAT-0063', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'qc', difficulty: 3, trap: false, trapType: null, chartId: 'CH-ENROL', mentalMath: true,
  stem: '',
  quantityA: 'The percent increase in the number of Science students from 2021 to 2022', quantityB: 'The percent increase in the number of Business students from 2020 to 2022', answer: 'A',
  explanation: {
    steps: ['Science: from 110 to 150, 40/110 ≈ 36.4%.', 'Business: from 150 to 200, 50/150 ≈ 33.3%.'],
    fastMethod: '40/110 is more than 1/3 (which would be about 36.7/110), and 50/150 is exactly 1/3.',
    takeaway: 'Compare both fractions with an easy benchmark such as 1/3.'
  },
  choiceExplanations: {
    A: 'Correct. About 36.4% against 33.3%.',
    B: 'Wrong. Business grew by more students, but from a larger base.',
    C: 'Wrong. 40/110 is not equal to 50/150.',
    D: 'Wrong. All the values are in the chart.'
  },
  likelyMistakeTags: ['Misread constraint', 'Overused calculator'], targetTimeSec: 85
},
{
  id: 'Q-DAT-0064', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-multi', difficulty: 4, trap: false, trapType: null, chartId: 'CH-ENROL',
  stem: 'In which of the following years were at least \\frac{1}{3} of all students in the three programs Science students? Indicate all such years.',
  choices: ['2020', '2021', '2022', '2023'], answer: ['C', 'D'],
  explanation: {
    steps: ['Totals: 400, 400, 450, 500. One third: about 133.3, 133.3, 150, 166.7.', 'Science: 130, 110, 150, 170.', '2022 (150, exactly one third) and 2023 (170) qualify.'],
    fastMethod: 'Triple Science and compare with the total: 390 < 400, 330 < 400, 450 = 450, 510 > 500.',
    takeaway: '"At least" includes the equal case.'
  },
  choiceExplanations: {
    A: 'Wrong. 3 × 130 = 390, just under 400.',
    B: 'Wrong. 3 × 110 = 330.',
    C: 'Correct. Exactly one third.',
    D: 'Correct. 3 × 170 = 510 > 500.'
  },
  likelyMistakeTags: ['Misread constraint', 'Fraction/zero case skipped'], targetTimeSec: 95
},
{
  id: 'Q-DAT-0065', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric-fraction', difficulty: 4, trap: false, trapType: null, chartId: 'CH-ENROL', mentalMath: true,
  stem: 'In 2023, 40% of the Arts students, 30% of the Business students and 10% of the Science students were part-time. No student was in more than one program. What fraction of all students in the three programs were part-time?', answer: { num: 1, den: 4 },
  explanation: {
    steps: ['Arts: 40% of 90 = 36. Business: 30% of 240 = 72. Science: 10% of 170 = 17.', 'Part-time: 36 + 72 + 17 = 125. All students: 500.', '125/500 = 1/4.'],
    fastMethod: 'Add the three counts, 125, and notice that it is a quarter of 500.',
    takeaway: 'Weight each percent by the size of its group.'
  },
  choiceExplanations: { correct: '125 of 500.', commonWrong: '4/15 (about 26.7%) is the plain average of 40%, 30% and 10%, which ignores the group sizes.' },
  likelyMistakeTags: ['Wrong setup', 'Arithmetic slip'], targetTimeSec: 105
},
{
  id: 'Q-DAT-0066', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-single', difficulty: 3, trap: false, trapType: null, chartId: 'CH-COMM', mentalMath: true,
  stem: 'In which interval is the median commuting time of the 150 employees?',
  choices: ['10–19', '20–29', '30–39', '40–49', 'It cannot be determined from the chart'], answer: 'B',
  explanation: {
    steps: ['With 150 values, the median is the average of the 75th and 76th.', 'Running totals: 10, 40, 90, …', 'The 41st through 90th values are in 20–29, so both middle values are there.'],
    fastMethod: 'Add bars from the left until you pass 75.',
    takeaway: 'Find the median\'s position first, then count up to it.'
  },
  choiceExplanations: {
    A: 'Wrong. Only 40 employees are at or below 19.',
    B: 'Correct. It holds the 41st through 90th values.',
    C: 'Wrong. 90 employees already have times below 30.',
    D: 'Wrong. This interval is far above the middle.',
    E: 'Wrong. The exact median cannot be determined, but its interval can.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-DAT-0067', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric', difficulty: 5, trap: false, trapType: null, chartId: 'CH-COMM',
  stem: 'Each commuting time is a whole number of minutes. What is the greatest possible average (arithmetic mean) commuting time, in minutes, of the 150 employees?', unitAfter: 'minutes', answer: 32,
  explanation: {
    steps: ['For the greatest average, put everyone at the top of the interval: 9, 19, 29, 39, 49, 59.', 'Sum: 90 + 570 + 1,450 + 1,365 + 735 + 590 = 4,800.', '4,800 ÷ 150 = 32.'],
    fastMethod: 'Use the tops plus 1 (10, 20, 30, …): 100 + 600 + 1,500 + 1,400 + 750 + 600 = 4,950, and 4,950 ÷ 150 = 33. Then take off the 1.',
    takeaway: 'Grouped data gives a range for the mean: use the ends of the intervals.'
  },
  choiceExplanations: { correct: '4,800 ÷ 150 = 32.', commonWrong: '33 uses 10, 20, 30, … as the tops. 34 averages the six tops without the group sizes. 23 is the least possible average.' },
  likelyMistakeTags: ['Misread constraint', 'Wrong setup'], targetTimeSec: 140
},
{
  id: 'Q-DAT-0068', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'numeric-fraction', difficulty: 3, trap: false, trapType: null, chartId: 'CH-COMM', mentalMath: true,
  stem: 'One employee is chosen at random from the employees whose commuting time is at least 30 minutes. What is the probability that the employee\'s commuting time is at least 50 minutes?', answer: { num: 1, den: 6 },
  explanation: {
    steps: ['At least 30 minutes: 35 + 15 + 10 = 60 employees.', 'At least 50 minutes: 10 employees.', '10/60 = 1/6.'],
    fastMethod: 'Only the last three bars count: 10 out of 60.',
    takeaway: '"From the employees whose…" sets the denominator.'
  },
  choiceExplanations: { correct: '10 of 60.', commonWrong: '1/15 divides by all 150 employees.' },
  likelyMistakeTags: ['Misread constraint'], targetTimeSec: 70
},
{
  id: 'Q-DAT-0069', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'qc', difficulty: 5, trap: false, trapType: null, chartId: 'CH-COMM',
  stem: 'Each commuting time is a whole number of minutes.',
  quantityA: 'The range of the 150 commuting times, in minutes', quantityB: '59', answer: 'D',
  explanation: {
    steps: ['The shortest time is between 0 and 9, and the longest is between 50 and 59.', 'Greatest possible range: 59 − 0 = 59, equal to B.', 'Least possible range: 50 − 9 = 41, less than B.'],
    fastMethod: 'The chart gives intervals, not exact values, so test both extremes: 41 and 59.',
    takeaway: 'A grouped chart limits the range but does not fix it.'
  },
  choiceExplanations: {
    A: 'Wrong. The range can never be greater than 59.',
    B: 'Wrong. The range can equal 59 if one time is 0 and another is 59.',
    C: 'Wrong. The range could be as small as 41.',
    D: 'Correct. It can equal 59 or be less.'
  },
  likelyMistakeTags: ['Concept gap', 'Fraction/zero case skipped'], targetTimeSec: 90
},
{
  id: 'Q-DAT-0070', section: 'quant', domain: 'data', subtopic: 'data-interpretation', format: 'mc-multi', difficulty: 4, trap: false, trapType: null, chartId: 'CH-COMM',
  stem: 'The third quartile of the 150 commuting times is the median of the 75 longest times. Each time is a whole number of minutes. Which of the following could be the third quartile, in minutes? Indicate all such values.',
  choices: ['28', '30', '35', '39', '41'], answer: ['B', 'C', 'D'],
  explanation: {
    steps: ['The 75 longest times are the 76th through 150th values. Their median is the 38th of them, the 113th value overall.', 'Running totals: 10, 40, 90, 125.', 'The 91st through 125th values are in 30–39, so the third quartile is any whole number from 30 to 39.'],
    fastMethod: 'Three quarters of 150 is about 113. Count bars from the left until you pass it.',
    takeaway: 'Quartiles are positions. Count to the position, then read the interval.'
  },
  choiceExplanations: {
    A: 'Wrong. Times below 30 stop at the 90th value.',
    B: 'Correct. In 30–39.',
    C: 'Correct. In 30–39.',
    D: 'Correct. In 30–39.',
    E: 'Wrong. Times of 40 or more start at the 126th value.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 110
}
);
