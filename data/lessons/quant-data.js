/* data/lessons/quant-data.js — Data Analysis & Counting lessons + Quant strategy lessons. */
window.GRE = window.GRE || {};
GRE.lessons = GRE.lessons || [];
GRE.lessons.push(
{
  id: 'L-DAT-01', section: 'quant', domain: 'data', subtopic: 'statistics', title: 'Mean, median, mode, range & SD shifts',
  definition: '**Mean** = sum ÷ count. **Median** = middle value of the sorted list (average of the two middle values if the count is even). **Mode** = most frequent value. **Range** = max − min.',
  explanation: 'The sum is the most useful hidden quantity: sum = mean × count. Medians care only about order, so changing an extreme value moves the mean but not the median. For SD changes, ask whether the spread around the mean grows or shrinks.',
  rules: [
    'Sum = mean × count. Adding a value above the mean raises the mean.',
    'Median: sort first. Position of the median in n values = (n + 1)/2.',
    'Mean of evenly spaced numbers = median = (first + last)/2.',
    'Adding k to every value: mean, median, mode + k; range and SD unchanged.',
    'Multiplying every value by k: mean, median, range, SD all × |k| (mean/median × k).',
    'Changing the largest value only changes mean, range and SD, not the median.'
  ],
  examples: [
    { problem: 'The mean of 5 numbers is 12. One number is removed and the mean becomes 10. What number was removed?',
      steps: ['Sum before = 60; sum after = 4 × 10 = 40.', 'Removed **20**.'],
      fast: 'Work with sums, not means.' },
    { problem: 'List: 3, 9, 4, 12, 7, 9. Find mean, median, mode, range.',
      steps: ['Sorted: 3, 4, 7, 9, 9, 12. Sum = 44 → mean ≈ 7.33.', 'Median = (7 + 9)/2 = 8. Mode = 9. Range = 12 − 3 = 9.'],
      fast: 'Sort once; read median, mode and range off the sorted list.' }
  ],
  traps: ['Taking the median of an unsorted list.', 'Averaging averages of groups of different sizes.', 'Thinking the median moves when only an extreme value changes.'],
  takeaway: 'Convert means to sums; sort before finding the median.'
},
{
  id: 'L-DAT-02', section: 'quant', domain: 'data', subtopic: 'quartiles-boxplots', title: 'Quartiles, IQR, box plots & percentiles',
  definition: '**Quartiles** split sorted data into four equal-count parts: Q1 (25th percentile), Q2 = median, Q3 (75th percentile). **IQR** = Q3 − Q1. A **box plot** draws min, Q1, median, Q3, max.',
  explanation: 'To find Q1 and Q3, split the sorted list at the median; Q1 is the median of the lower half, Q3 of the upper half (GRE convention: exclude the median when n is odd). A box plot shows position, not counts: each of the four segments contains about 25% of the data, regardless of its length. The pth percentile is the value with about p% of the data at or below it.',
  rules: [
    'IQR = Q3 − Q1 measures the spread of the middle 50%.',
    'Each box-plot section (min–Q1, Q1–Q2, Q2–Q3, Q3–max) holds ≈ 25% of values.',
    'A longer section means more spread, NOT more data.',
    'Outlier rule of thumb: below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.',
    'Percentile rank tells position, not score: 80th percentile ≠ 80% correct.'
  ],
  examples: [
    { problem: 'Data: 2, 4, 5, 7, 8, 10, 11, 13, 15. Find Q1, Q3 and IQR.',
      steps: ['n = 9, median = 8 (5th value).', 'Lower half 2, 4, 5, 7 → Q1 = 4.5. Upper half 10, 11, 13, 15 → Q3 = 12.', 'IQR = **7.5**.'],
      fast: 'Exclude the median, then take the median of each half.' },
    { problem: 'In a box plot of 200 test scores, Q1 = 60 and Q3 = 85. About how many scores are between 60 and 85?',
      steps: ['Q1 to Q3 contains the middle 50%.', '≈ **100** scores.'],
      fast: 'Box = middle half of the data.' }
  ],
  traps: ['Reading a long whisker as "more students".', 'Forgetting to sort before finding quartiles.', 'Confusing percentile with percent correct.'],
  takeaway: 'Box-plot segments each hold a quarter of the data; length shows spread, not count.'
},
{
  id: 'L-DAT-03', section: 'quant', domain: 'data', subtopic: 'weighted-averages', title: 'Weighted averages',
  definition: 'A **weighted average** combines group averages in proportion to group sizes: (n₁a₁ + n₂a₂)/(n₁ + n₂).',
  explanation: 'The combined average always lies between the group averages and closer to the larger group. The "see-saw" (alligation) method: the distances from each group average to the combined average are inversely proportional to the group sizes.',
  rules: [
    'Weighted mean = Σ(weight × value)/Σ weights.',
    'Combined average lies between group averages, nearer the heavier group.',
    'Alligation: n₁ / n₂ = (a₂ − avg)/(avg − a₁).',
    'Equal group sizes → simple average of the averages.'
  ],
  examples: [
    { problem: 'Class A (20 students) averages 70; class B (30 students) averages 80. Combined average?',
      steps: ['(20×70 + 30×80)/50 = (1400 + 2400)/50 = **76**.'],
      fast: 'Weights 2 : 3 → average is 3/5 of the way from 70 to 80 = 76.' },
    { problem: 'Nuts at $6/lb are mixed with nuts at $10/lb to make a $7/lb mix. Ratio of cheap to expensive?',
      steps: ['Distances: 7 − 6 = 1, 10 − 7 = 3.', 'Ratio cheap : expensive = 3 : 1.'],
      fast: 'Inverse of the distances.' }
  ],
  traps: ['Averaging the two averages when the groups have different sizes.', 'Flipping the alligation ratio.'],
  takeaway: 'The combined average sits closer to the bigger group, in inverse proportion to the distances.'
},
{
  id: 'L-DAT-04', section: 'quant', domain: 'data', subtopic: 'sets-venn', title: 'Sets & Venn diagrams',
  definition: 'A **set** is a collection of items. Overlap problems count items in one or more groups, usually with a Venn diagram or a 2×2 table.',
  explanation: 'For two sets: Total = A + B − Both + Neither. For three sets, subtract the pairwise overlaps and add back the triple overlap. For two yes/no characteristics, a 2×2 table (double matrix) is often fastest. "At least" overlap questions use: minimum overlap = A + B − Total (if positive).',
  rules: [
    'Two sets: Total = A + B − (A∩B) + Neither.',
    'Three sets: Total = A + B + C − (A∩B) − (A∩C) − (B∩C) + (A∩B∩C) + Neither.',
    'If "exactly two" counts are given: Total = A + B + C − (exactly two) − 2(all three) + Neither.',
    'Max overlap = the smaller set; min overlap = max(0, A + B − Total).',
    'Double-matrix: rows for one attribute, columns for the other, totals on the edges.'
  ],
  examples: [
    { problem: 'Of 50 students, 30 take French, 25 take Spanish, 8 take neither. How many take both?',
      steps: ['50 = 30 + 25 − Both + 8.', 'Both = **13**.'],
      fast: 'Plug into the two-set formula directly.' },
    { problem: 'In a group of 100, 70 like tea and 60 like coffee. What is the least number who like both?',
      steps: ['Min overlap = 70 + 60 − 100 = **30**.'],
      fast: 'Overflow beyond the total must overlap.' }
  ],
  traps: ['Forgetting the "neither" group.', 'Subtracting the triple overlap once instead of adding it back.', 'Confusing "exactly two" with "at least two".'],
  takeaway: 'Total = groups − overlaps + neither; draw it or use a 2×2 table.'
},
{
  id: 'L-DAT-05', section: 'quant', domain: 'data', subtopic: 'counting', title: 'Permutations & combinations',
  definition: '**Permutations** count arrangements where order matters; **combinations** count selections where order does not.',
  explanation: 'Start with the fundamental counting principle: multiply the number of choices at each step. Ask "does order matter?" If swapping two chosen items gives a different outcome, use permutations; if not, combinations. Handle restrictions first (place restricted items first, glue items that must be together, or subtract the bad cases from the total).',
  rules: [
    'Counting principle: m ways then n ways → m × n ways.',
    'n distinct items in a row: n!. Choose and arrange r of n: P(n, r) = n!/(n − r)!.',
    'Choose r of n (order irrelevant): C(n, r) = n!/(r!(n − r)!). C(n, r) = C(n, n − r).',
    'Repeated items: n!/(a! b! …) (e.g., arrangements of LEVEL = 5!/(2!2!) = 30).',
    '"Together": glue them into one block, then multiply by internal arrangements. "Not together" = total − together.',
    'Circular arrangements of n: (n − 1)!.'
  ],
  examples: [
    { problem: 'How many ways can a committee of 3 be chosen from 8 people?',
      steps: ['Order does not matter: C(8, 3) = (8×7×6)/(3×2×1) = **56**.'],
      fast: 'Multiply 3 descending numbers from 8, divide by 3!.' },
    { problem: 'In how many ways can 5 people sit in a row if A and B must not sit together?',
      steps: ['Total = 5! = 120.', 'Together: glue AB → 4! × 2 = 48.', 'Not together = 120 − 48 = **72**.'],
      fast: '"Not together" = total − together.' },
    { problem: 'How many 4-digit codes use digits 0–9 with no digit repeated?',
      steps: ['10 × 9 × 8 × 7 = **5,040**.'],
      fast: 'Slots method: fill positions one by one.' }
  ],
  traps: ['Using permutations when order does not matter (overcounting by r!).', 'Forgetting internal arrangements of a glued block.', 'Not dividing for identical items.'],
  takeaway: 'Ask "does order matter?", fill slots, and handle restrictions first or by subtraction.'
},
{
  id: 'L-DAT-06', section: 'quant', domain: 'data', subtopic: 'probability', title: 'Probability',
  definition: 'Probability = favorable outcomes / total equally likely outcomes, a number from 0 to 1.',
  explanation: 'AND for independent events → multiply. OR for mutually exclusive events → add (in general, subtract the overlap). "At least one" is fastest by complement: 1 − P(none). Conditional probability restricts the sample space to the given condition. Binomial: P(exactly k successes in n trials) = C(n, k) p^k (1 − p)^{n−k}.',
  rules: [
    'P(not A) = 1 − P(A).',
    'Independent: P(A and B) = P(A) × P(B).',
    'P(A or B) = P(A) + P(B) − P(A and B); mutually exclusive → just add.',
    'P(at least one) = 1 − P(none).',
    'P(A | B) = P(A and B)/P(B).',
    'Without replacement, the denominator shrinks each draw.',
    'Binomial: C(n, k) p^k (1 − p)^{n−k}.'
  ],
  examples: [
    { problem: 'A fair coin is tossed 4 times. P(at least one head)?',
      steps: ['P(no heads) = (½)⁴ = 1/16.', 'P(at least one) = **15/16**.'],
      fast: 'Complement: 1 − P(none).' },
    { problem: 'A bag has 4 red and 6 blue marbles. Two are drawn without replacement. P(both red)?',
      steps: ['(4/10)(3/9) = 12/90 = **2/15**.'],
      fast: 'Or C(4,2)/C(10,2) = 6/45 = 2/15.' },
    { problem: 'A fair die is rolled 3 times. P(exactly two sixes)?',
      steps: ['C(3,2)(1/6)²(5/6) = 3 × 5/216 = **15/216 = 5/72**.'],
      fast: 'Count positions for the sixes (3), multiply by one specific sequence probability.' }
  ],
  traps: ['Adding probabilities for "and".', 'Forgetting to multiply by the number of arrangements in binomial questions.', 'Keeping the denominator fixed without replacement.'],
  takeaway: 'And → multiply, or → add (minus overlap), "at least one" → 1 − none.'
},
{
  id: 'L-DAT-07', section: 'quant', domain: 'data', subtopic: 'data-interpretation', title: 'Data Interpretation',
  definition: '**Data Interpretation** questions share one or more graphs or tables and ask 2–4 questions about them: reading values, computing percents or changes, and estimating.',
  explanation: 'First spend 20–30 seconds reading titles, axes, units and legends (thousands? percent of what?). Then estimate aggressively: answer choices are usually far apart. Watch for percent vs absolute values and for two charts that must be combined (a pie gives the share; a bar gives the total).',
  rules: [
    'Read the title, units and scale before any question.',
    'Percent change = (new − old)/old; "percent of total" uses the total as base.',
    'Estimate with round numbers when choices are spread out; compute exactly only when they are close.',
    'For multi-chart sets, identify which chart gives the total and which gives the part.',
    'A greater percent of a smaller total can be a smaller amount.'
  ],
  examples: [
    { problem: 'Sales were $240k in 2021 and $300k in 2022. Percent increase?',
      steps: ['(300 − 240)/240 = 60/240 = **25%**.'],
      fast: 'Change over the OLD value.' },
    { problem: 'A pie chart shows rent is 30% of a $4,200 monthly budget, and a bar chart shows rent rose to $1,386 next year. Percent increase in rent?',
      steps: ['Old rent = 0.30 × 4200 = 1,260.', '(1386 − 1260)/1260 = 126/1260 = **10%**.'],
      fast: 'Get the base from one chart, the new value from the other.' }
  ],
  traps: ['Ignoring units (thousands, millions).', 'Comparing percents of different totals.', 'Computing to the cent when estimation suffices.'],
  takeaway: 'Read titles, units and legends first; then estimate.'
},
{
  id: 'L-STR-01', section: 'quant', domain: 'strategy', subtopic: 'qc-strategy', title: 'Quantitative Comparison & plug-in sets',
  definition: 'In **Quantitative Comparison** (QC) you compare Quantity A and Quantity B and choose: (A) A is greater, (B) B is greater, (C) equal, (D) cannot be determined.',
  explanation: 'You do not need the values, only the relationship. Simplify both sides the same way (add, subtract, multiply by a positive). When variables appear, **plug in strategically**: one value that makes A bigger and one that makes B bigger proves (D). Use the standard plug-in set every time: 1, 0, −1, ½, −½, and a large number (10 or 100).\n\nIf the quantities contain only numbers (no variables), the answer can never be (D).',
  rules: [
    'Plug-in set: x = 1, 0, −1, ½, −½, 10. Stop as soon as two cases disagree → (D).',
    'You may add/subtract the same thing on both sides, and multiply/divide by a POSITIVE quantity.',
    'Never multiply or divide both sides by something that could be negative or zero.',
    'Only numbers (no variables) → answer is A, B or C, never D.',
    'If the constraint says "integer", skip fractions; if it says "positive", skip 0 and negatives.',
    'Figures: if the figure can be redrawn to change the relationship, the answer is D.'
  ],
  examples: [
    { problem: 'Compare A: x² and B: x (no constraints).',
      steps: ['x = 2: A = 4 > B = 2 → A greater.', 'x = ½: A = ¼ < B = ½ → B greater.', 'Two different results → **(D)**.'],
      fast: 'Always test a fraction between 0 and 1 for powers.' },
    { problem: 'x < 0. Compare A: x/2 and B: x/3.',
      steps: ['x = −6: A = −3, B = −2 → B greater.', 'For any negative x, dividing by 2 makes it more negative than dividing by 3. → **(B)**.'],
      fast: 'Plug a negative multiple of 6 so both sides are integers.' },
    { problem: 'Compare A: 17 × 23 and B: 20².',
      steps: ['17 × 23 = (20 − 3)(20 + 3) = 400 − 9 = 391 < 400 → **(B)**.'],
      fast: 'Difference of squares, no multiplication.' }
  ],
  traps: ['Testing only positive integers.', 'Dividing both sides by a variable that could be negative.', 'Choosing D for a numbers-only comparison.'],
  takeaway: 'Run the full plug-in set (1, 0, −1, ½, −½, 10); two different outcomes mean D.'
},
{
  id: 'L-STR-02', section: 'quant', domain: 'strategy', subtopic: 'formats-strategy', title: 'Quant formats: MC, select-all, numeric entry',
  definition: 'Besides QC, the GRE uses Multiple Choice (one answer), Multiple Choice (select one or more), and Numeric Entry (type the number, sometimes as a fraction in two boxes).',
  explanation: '**MC single**: you can backsolve from the choices (start with the middle value when they are ordered). **Select all that apply**: there is no partial credit; test each choice independently and look for the range or pattern that decides all of them at once. **Numeric entry**: there are no choices to check against, so re-read the question (units! rounding!) and sanity-check the size of your answer.',
  rules: [
    'Backsolving: choices are usually in order; test C first, then go up or down.',
    'Select-all: find the full range of possible values first, then check each choice against it.',
    'Numeric entry: enter exactly what is asked (percent as 25, not 0.25, if the box has a % sign); fractions need not be reduced.',
    'Use the calculator only for ugly arithmetic; Transfer Display moves the result into the box.'
  ],
  examples: [
    { problem: 'Which of the following could be the remainder when a perfect square is divided by 4? Select all: 0, 1, 2, 3.',
      steps: ['Even square: (2k)² = 4k² → remainder 0.', 'Odd square: (2k+1)² = 4k² + 4k + 1 → remainder 1.', 'Answer: **0 and 1**.'],
      fast: 'Test 0², 1², 2², 3²: remainders 0, 1, 0, 1.' },
    { problem: 'A shirt costs $40 after a 20% discount. Original price? (Choices: 48, 50, 52, 56, 60)',
      steps: ['P × 0.8 = 40 → P = 50.'],
      fast: 'Backsolve: start with 50 → 50 × 0.8 = 40 ✓.' }
  ],
  traps: ['Stopping after finding one correct select-all choice.', 'Entering a decimal when the box shows %.', 'Rounding too early in numeric entry.'],
  takeaway: 'Select-all needs the whole range; numeric entry needs a units and size check.'
}
);
