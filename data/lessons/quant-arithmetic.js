/* data/lessons/quant-arithmetic.js — Arithmetic lessons. Schema: docs/CONTENT_GUIDE.md#lessons */
window.GRE = window.GRE || {};
GRE.lessons = GRE.lessons || [];
GRE.lessons.push(
{
  id: 'L-ARI-01', section: 'quant', domain: 'arithmetic', subtopic: 'primes-factors', title: 'Primes & prime factorization',
  definition: 'A **prime** is a positive integer with exactly two positive divisors: 1 and itself. 2 is the only even prime; 1 is not prime.',
  explanation: 'Every integer greater than 1 is either prime or a unique product of primes (its prime factorization). Factorizations unlock almost every number-property question: number of divisors, GCD/LCM, perfect squares, trailing zeros and divisibility.\n\nWrite factorizations with exponents: 360 = 2³ × 3² × 5. To test whether n is prime, try primes up to √n only.',
  rules: [
    'Primes under 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 (15 of them).',
    'If n = p^a × q^b × r^c, the number of positive divisors is (a+1)(b+1)(c+1).',
    'A perfect square has only even exponents in its factorization; a perfect cube has exponents divisible by 3.',
    'Trailing zeros of n = number of (2 × 5) pairs = the smaller of the exponents of 2 and 5.',
    'To check primality of n, test divisibility by primes ≤ √n.'
  ],
  examples: [
    { problem: 'How many positive divisors does 360 have?',
      steps: ['360 = 2³ × 3² × 5¹.', 'Each divisor picks an exponent of 2 (0–3: 4 ways), of 3 (0–2: 3 ways), of 5 (0–1: 2 ways).', '4 × 3 × 2 = **24** divisors.'],
      fast: 'Add 1 to each exponent and multiply: (3+1)(2+1)(1+1) = 24.' },
    { problem: 'What is the smallest positive integer k such that 180k is a perfect square?',
      steps: ['180 = 2² × 3² × 5.', 'The exponent of 5 is odd, so we need one more 5.', 'k = **5** → 900 = 30².'],
      fast: 'Find the primes with odd exponents and multiply them: only 5.' },
    { problem: 'How many trailing zeros does 25! have?',
      steps: ['Count factors of 5 (2s are more plentiful).', 'Multiples of 5 up to 25: 5 of them (5,10,15,20,25).', '25 = 5² contributes one extra 5.', 'Total = 5 + 1 = **6**.'],
      fast: '⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6.' }
  ],
  traps: ['Calling 1 a prime (it is not), or forgetting that 2 is prime.', 'Counting divisors from the exponents without adding 1.', '"Distinct prime factors" of 72 = 2³×3² is **2** (2 and 3), not 5.', 'Negative numbers and fractions are never prime.'],
  takeaway: 'Factor first: exponents tell you divisor counts, squares, cubes and trailing zeros.'
},
{
  id: 'L-ARI-02', section: 'quant', domain: 'arithmetic', subtopic: 'divisibility', title: 'Divisibility rules',
  definition: 'Integer a is **divisible** by b (b ≠ 0) when a ÷ b is an integer, that is, a = b × k for some integer k.',
  explanation: 'Divisibility rules let you test big numbers without dividing. On the GRE they appear in "which of the following must be divisible by…" questions and in remainder problems. Combine rules: divisible by 6 means divisible by both 2 and 3; by 12 means by both 3 and 4 (co-prime parts).',
  rules: [
    '2: last digit even. 4: last two digits divisible by 4. 8: last three digits divisible by 8.',
    '3: digit sum divisible by 3. 9: digit sum divisible by 9.',
    '5: ends in 0 or 5. 10: ends in 0.',
    '6: divisible by 2 and 3. 12: by 3 and 4. 15: by 3 and 5. (Use co-prime pieces only: 4 and 6 do NOT give 24.)',
    '11: alternating digit sum (from the right) divisible by 11.',
    'If a | b and a | c, then a | (b + c) and a | (b − c).',
    'The product of n consecutive integers is divisible by n!.'
  ],
  examples: [
    { problem: 'Is 7,416 divisible by 12?',
      steps: ['12 = 3 × 4 (co-prime).', 'Digit sum 7+4+1+6 = 18 → divisible by 3.', 'Last two digits 16 → divisible by 4.', 'So **yes**.'],
      fast: 'Check 3 and 4 separately; never check "2 and 6" for 12 since they overlap.' },
    { problem: 'If n is an integer, which must be divisible by 6: n(n+1)(n+2)?',
      steps: ['Among 3 consecutive integers at least one is even and exactly one is a multiple of 3.', 'So the product has factors 2 and 3 → divisible by **6**.'],
      fast: 'Product of k consecutive integers is divisible by k! (3! = 6).' }
  ],
  traps: ['Using overlapping factors: divisible by 4 and 6 does not mean divisible by 24 (12 is a counterexample).', 'Forgetting 0 is divisible by every nonzero integer.', 'Assuming a number with digit sum divisible by 3 is divisible by 9.'],
  takeaway: 'Split the divisor into co-prime pieces and test each piece with its rule.'
},
{
  id: 'L-ARI-03', section: 'quant', domain: 'arithmetic', subtopic: 'remainders', title: 'Remainders & modular arithmetic',
  definition: 'When integer n is divided by positive integer d, n = dq + r with 0 ≤ r < d. r is the **remainder**.',
  explanation: 'Remainder questions are easiest when you build the number list: "n leaves remainder 3 when divided by 5" means n ∈ {3, 8, 13, 18, …}. Remainders add and multiply: you can replace numbers with their remainders, then take the remainder again. Units-digit questions are remainders mod 10, and powers cycle.',
  rules: [
    'n = dq + r, 0 ≤ r < d. The remainder is always smaller than the divisor and never negative.',
    'If n < d, the remainder is n itself (7 ÷ 10 has remainder 7).',
    '(a + b) mod d = (a mod d + b mod d) mod d; same for products.',
    'Units digits of powers cycle with period 1, 2 or 4: 2→2,4,8,6; 3→3,9,7,1; 7→7,9,3,1; 8→8,4,2,6; 4→4,6; 9→9,1.',
    'Remainder r/d as a decimal: if n/d = q.25, then r/d = 0.25.'
  ],
  examples: [
    { problem: 'When n is divided by 6 the remainder is 4. What is the remainder when 2n is divided by 6?',
      steps: ['n = 6q + 4, so 2n = 12q + 8 = 6(2q + 1) + 2.', 'Remainder **2**.'],
      fast: 'Pick n = 4: 2n = 8, 8 ÷ 6 leaves 2.' },
    { problem: 'What is the units digit of 7^{43}?',
      steps: ['Cycle of 7: 7, 9, 3, 1 (period 4).', '43 = 4 × 10 + 3 → third term in the cycle.', 'Units digit **3**.'],
      fast: 'Divide the exponent by 4; remainder 3 → third entry of the cycle.' }
  ],
  traps: ['Forgetting that the smallest number with remainder r is r itself (not d + r).', 'Using a remainder ≥ the divisor.', 'When the exponent is a multiple of 4, use the 4th term of the cycle, not the "0th".'],
  takeaway: 'Write n = dq + r, then plug in the smallest value of n to test.'
},
{
  id: 'L-ARI-04', section: 'quant', domain: 'arithmetic', subtopic: 'gcd-lcm', title: 'GCD & LCM',
  definition: 'The **greatest common divisor** (GCD) is the largest integer dividing both numbers; the **least common multiple** (LCM) is the smallest positive integer both divide.',
  explanation: 'Use prime factorizations: the GCD takes the lowest power of each shared prime; the LCM takes the highest power of every prime that appears. Word problems: "largest equal groups" → GCD; "when do repeating events line up again" → LCM.',
  rules: [
    'GCD: product of shared primes at the **lowest** exponent.',
    'LCM: product of all primes at the **highest** exponent.',
    'For two positive integers: GCD(a,b) × LCM(a,b) = a × b.',
    'Co-prime numbers (GCD 1) have LCM = a × b.',
    'GCD(a, b) divides a − b.'
  ],
  examples: [
    { problem: 'Find GCD and LCM of 84 and 120.',
      steps: ['84 = 2² × 3 × 7; 120 = 2³ × 3 × 5.', 'GCD = 2² × 3 = **12**.', 'LCM = 2³ × 3 × 5 × 7 = **840**.', 'Check: 12 × 840 = 10,080 = 84 × 120 ✓.'],
      fast: 'Find the GCD, then LCM = (84 × 120)/12 = 840.' },
    { problem: 'Bus A leaves every 12 minutes and bus B every 18 minutes. Both leave at 9:00. When do they next leave together?',
      steps: ['Need LCM(12, 18).', '12 = 2²×3, 18 = 2×3² → LCM = 2²×3² = 36.', 'Next together at **9:36**.'],
      fast: 'List multiples of the larger: 18, 36 → 36 is a multiple of 12.' }
  ],
  traps: ['Using the product a × b as the LCM when the numbers share factors.', 'Mixing up which one uses the lowest exponent (GCD) and the highest (LCM).'],
  takeaway: 'GCD = shared primes, lowest powers; LCM = all primes, highest powers; GCD × LCM = a × b.'
},
{
  id: 'L-ARI-05', section: 'quant', domain: 'arithmetic', subtopic: 'odd-even-signs', title: 'Odd/even & sign rules',
  definition: '**Even** integers are multiples of 2 (…, −2, 0, 2, …); **odd** integers are not. The **sign** of a nonzero number is positive or negative; 0 is neither.',
  explanation: 'Number-property questions test whether a result MUST be odd/even or positive/negative. Learn the operation tables, then test one example for each case. Zero is even and is neither positive nor negative: it is the most common trap value.',
  rules: [
    'odd ± odd = even; even ± even = even; odd ± even = odd.',
    'odd × odd = odd; anything × even = even.',
    'Product/quotient sign: an even number of negative factors → positive; odd number → negative.',
    'x² ≥ 0 always; x³ has the same sign as x.',
    'If xy > 0, x and y have the same sign; if xy < 0, opposite signs; if xy = 0, at least one is 0.',
    'Division of integers may not give an integer, so odd/even rules do not apply to quotients.'
  ],
  examples: [
    { problem: 'If a and b are integers and a² + b is odd, which must be true? (a) a is odd (b) b is odd (c) a + b is odd',
      steps: ['If a is even, a² is even, so b must be odd. If a is odd, a² is odd, so b must be even.', 'So (a) and (b) are not forced. a and b always have opposite parity, so a + b is **odd** → only (c).'],
      fast: 'a² has the same parity as a, so a² + b and a + b have the same parity.' },
    { problem: 'If x³y < 0 and y > 0, what is the sign of x?',
      steps: ['y > 0, so x³ < 0.', 'Cubes keep the sign, so **x < 0**.'],
      fast: 'Odd powers preserve sign; even powers hide it.' }
  ],
  traps: ['Forgetting 0 is even.', 'Treating 0 as positive. "Nonnegative" includes 0; "positive" does not.', 'Assuming x² > x (fails for 0 ≤ x ≤ 1).'],
  takeaway: 'Test one even and one odd (or one positive, one negative, and zero) before answering "must be".'
},
{
  id: 'L-ARI-06', section: 'quant', domain: 'arithmetic', subtopic: 'fractions-decimals-percents', title: 'Fractions, decimals & percents',
  definition: 'Fractions, decimals and percents are three ways to write the same ratio: ³⁄₈ = 0.375 = 37.5%.',
  explanation: 'Fast conversion is a time-saver: memorize the common equivalents. To compare fractions, cross-multiply or compare to benchmarks (½, 1). Percent problems are "part = percent × whole".',
  rules: [
    'Memorize: ½=50%, ⅓≈33.3%, ¼=25%, ⅕=20%, ⅙≈16.7%, ⅛=12.5%, ⅑≈11.1%, 1/12≈8.3%, 1/20=5%.',
    'x% of y = y% of x (8% of 25 = 25% of 8 = 2).',
    'Compare a/b and c/d (positive): a/b > c/d ⇔ ad > bc.',
    'Adding the same positive amount to numerator and denominator moves a fraction toward 1.',
    'Dividing by a fraction = multiplying by its reciprocal.'
  ],
  examples: [
    { problem: 'Which is greater: 7/12 or 4/7?',
      steps: ['Cross-multiply: 7 × 7 = 49 vs 4 × 12 = 48.', '49 > 48 → **7/12** is greater.'],
      fast: 'Cross-multiplication avoids common denominators.' },
    { problem: 'What is 16% of 25?',
      steps: ['0.16 × 25 = 4.'],
      fast: 'Swap: 25% of 16 = 16 ÷ 4 = **4**.' }
  ],
  traps: ['Cross-multiplying to compare when a denominator could be negative (the inequality may flip).', 'Moving the decimal the wrong way when converting % to decimal (0.5% = 0.005).'],
  takeaway: 'Memorize the benchmark equivalents and swap x% of y when it is easier.'
},
{
  id: 'L-ARI-07', section: 'quant', domain: 'arithmetic', subtopic: 'percent-change', title: 'Percent change & its traps',
  definition: '**Percent change** = (new − old) / old × 100%. The base is always the ORIGINAL value.',
  explanation: 'Use multipliers: an increase of p% multiplies by (1 + p/100); a decrease multiplies by (1 − p/100). Successive changes multiply, they do not add. "A is p% more than B" means A = B(1 + p/100); "A is p% of B" means A = (p/100)B.',
  rules: [
    'Increase by 20% → × 1.2; decrease by 20% → × 0.8.',
    'Successive changes multiply: +20% then −20% → 1.2 × 0.8 = 0.96, a **4% decrease**, not 0%.',
    '+a% then +b% = +(a + b + ab/100)%.',
    'Reversing a p% increase needs a decrease of p/(100 + p) × 100% (undo +25% with −20%).',
    'Percent change ≠ percentage-point change (from 10% to 15% is +5 points but +50%).'
  ],
  examples: [
    { problem: 'A price rises 25% and then falls 20%. Net change?',
      steps: ['1.25 × 0.80 = 1.00.', 'Net change **0%**.'],
      fast: 'Multiply the multipliers; ignore the actual price (use 100).' },
    { problem: 'After a 15% discount, a jacket costs $68. What was the original price?',
      steps: ['0.85 × P = 68.', 'P = 68 / 0.85 = **$80**.'],
      fast: 'Divide by the multiplier; never add 15% of 68 back.' },
    { problem: 'A is 25% more than B. B is what percent less than A?',
      steps: ['A = 1.25B → B = A / 1.25 = 0.8A.', 'B is **20%** less than A.'],
      fast: 'Use B = 100, A = 125: difference 25 out of base 125 = 20%.' }
  ],
  traps: ['Adding successive percents.', 'Using the new value as the base.', 'Reversing a discount by adding the same percent to the sale price.', 'Confusing "percent of" with "percent more than": 150% of x = 50% more than x.'],
  takeaway: 'Convert every change to a multiplier and multiply; the base is always the original.'
},
{
  id: 'L-ARI-08', section: 'quant', domain: 'arithmetic', subtopic: 'ratios', title: 'Ratios & proportions',
  definition: 'A **ratio** a : b compares quantities by division. A **proportion** states two ratios are equal: a/b = c/d.',
  explanation: 'Treat a ratio as "parts": in a ratio 3 : 5 the whole has 8 parts, so the first quantity is ³⁄₈ of the total. To combine ratios that share a term (a:b and b:c), scale them so the shared term matches.',
  rules: [
    'If a : b = 3 : 5, then a = 3k, b = 5k for some k > 0, and total = 8k.',
    'Combine a:b = 2:3 and b:c = 4:5 → make b equal (12): a:b:c = 8:12:15.',
    'Cross-multiply proportions: a/b = c/d ⇔ ad = bc.',
    'A ratio says nothing about actual sizes until you know one real value.',
    'Direct proportion: y = kx; inverse proportion: xy = k.'
  ],
  examples: [
    { problem: 'Boys : girls = 4 : 5 in a class of 36. How many girls?',
      steps: ['9 parts = 36 → 1 part = 4.', 'Girls = 5 × 4 = **20**.'],
      fast: 'Girls are 5/9 of 36 = 20.' },
    { problem: 'a : b = 2 : 3 and b : c = 4 : 5. Find a : c.',
      steps: ['Scale to b = 12: a:b = 8:12, b:c = 12:15.', 'a : c = **8 : 15**.'],
      fast: 'a/c = (a/b)(b/c) = (2/3)(4/5) = 8/15.' }
  ],
  traps: ['Treating a ratio as actual numbers (4 : 5 does not mean 4 boys).', 'Adding ratio parts from ratios with different bases.', 'Forgetting that a ratio of 2 : 3 means the first is 2/5 of the total, not 2/3.'],
  takeaway: 'Write each quantity as (ratio part) × k, then use one real number to find k.'
},
{
  id: 'L-ARI-09', section: 'quant', domain: 'arithmetic', subtopic: 'exponents-roots', title: 'Exponents & roots',
  definition: 'a^n means a multiplied by itself n times. √a is the nonnegative number whose square is a.',
  explanation: 'Exponent questions reward rewriting everything with the same base (usually a prime). Roots are fractional exponents. When comparing powers, get a common base or a common exponent.',
  rules: [
    'a^m × a^n = a^{m+n}; a^m ÷ a^n = a^{m−n}; (a^m)^n = a^{mn}; (ab)^n = a^n b^n.',
    'a^0 = 1 (a ≠ 0); a^{−n} = 1/a^n; a^{1/n} = ⁿ√a; a^{m/n} = (ⁿ√a)^m.',
    '√(ab) = √a × √b for a, b ≥ 0, but √(a + b) ≠ √a + √b.',
    '√(x²) = |x|, not x.',
    'For 0 < x < 1, powers shrink: x³ < x² < x < √x. For x > 1 they grow.',
    'Negative base: even power positive, odd power negative. (−2)^4 = 16 but −2^4 = −16.'
  ],
  examples: [
    { problem: 'Solve 4^{x+1} = 8^{x}.',
      steps: ['Write as base 2: 2^{2x+2} = 2^{3x}.', '2x + 2 = 3x → **x = 2**.'],
      fast: 'Same base → set exponents equal.' },
    { problem: 'Which is greater: 2^{60} or 3^{40}?',
      steps: ['2^{60} = (2³)^{20} = 8^{20}; 3^{40} = (3²)^{20} = 9^{20}.', '9 > 8 → **3^{40}** is greater.'],
      fast: 'Use the GCD of the exponents (20) to get a common exponent.' },
    { problem: 'Simplify √50 + √18.',
      steps: ['√50 = 5√2, √18 = 3√2.', 'Sum = **8√2**.'],
      fast: 'Pull out the largest perfect square from each root.' }
  ],
  traps: ['Adding exponents when bases differ (2³ × 3² ≠ 6⁵).', 'Writing √(x²) = x when x may be negative.', 'Assuming x² > x for every x (false for 0 < x < 1 and x = 0, 1).', 'Confusing −2⁴ (= −16) with (−2)⁴ (= 16).'],
  takeaway: 'Rewrite with a common prime base, then compare or equate exponents.'
},
{
  id: 'L-ARI-10', section: 'quant', domain: 'arithmetic', subtopic: 'absolute-value', title: 'Absolute value',
  definition: '|x| is the distance of x from 0 on the number line: |x| = x if x ≥ 0 and |x| = −x if x < 0.',
  explanation: 'Think distance: |x − a| is the distance between x and a. Equations |x − a| = k have two solutions (a ± k) when k > 0. Absolute value is never negative, which kills many answer choices instantly.',
  rules: [
    '|x| ≥ 0 always; |x| = 0 only when x = 0.',
    '|x| = k (k > 0) → x = k or x = −k. |x| = −3 has no solution.',
    '|x − a| < k ⇔ a − k < x < a + k; |x − a| > k ⇔ x < a − k or x > a + k.',
    '|xy| = |x||y|; |x + y| ≤ |x| + |y| (equality when x and y have the same sign or one is 0).',
    '√(x²) = |x|.'
  ],
  examples: [
    { problem: 'Solve |2x − 3| = 7.',
      steps: ['2x − 3 = 7 → x = 5; or 2x − 3 = −7 → x = −2.', 'Solutions **x = 5 or −2**.'],
      fast: 'Split into the positive and negative case immediately.' },
    { problem: 'How many integers satisfy |x + 1| ≤ 3?',
      steps: ['−3 ≤ x + 1 ≤ 3 → −4 ≤ x ≤ 2.', 'Integers −4 to 2: **7**.'],
      fast: 'Distance from −1 at most 3: from −4 to 2 inclusive, count = 2 − (−4) + 1.' }
  ],
  traps: ['Dropping the negative case.', 'Assuming |x| = x (fails for negatives).', 'Forgetting |x + y| can be less than |x| + |y| when signs differ.'],
  takeaway: 'Read |x − a| as "distance from a" and always check both cases.'
},
{
  id: 'L-ARI-11', section: 'quant', domain: 'arithmetic', subtopic: 'number-line', title: 'Number line & number properties',
  definition: 'The number line orders all real numbers; numbers to the right are greater. Regions that matter on the GRE: below −1, between −1 and 0, 0, between 0 and 1, and above 1.',
  explanation: 'Many questions ask how x, x², x³, 1/x and −x compare. The answer depends on which region x lies in, so learn the five-region table. Number-line figures with tick marks are drawn to scale in position but read the labels carefully.',
  rules: [
    'x > 1: 1/x < x < x² < x³.',
    '0 < x < 1: x³ < x² < x < 1/x.',
    '−1 < x < 0: x < x³ < 0 < x² and 1/x < −1.',
    'x < −1: x³ < x < 1/x < 0 < x².',
    'Consecutive integers differ by 1; the count of integers from a to b inclusive is b − a + 1.'
  ],
  examples: [
    { problem: 'If −1 < x < 0, order x, x², x³.',
      steps: ['Try x = −½: x = −0.5, x² = 0.25, x³ = −0.125.', 'Order: **x < x³ < x²**.'],
      fast: 'Plug in −½ for the (−1, 0) region every time.' },
    { problem: 'How many integers are between −3.5 and 4.2?',
      steps: ['Integers from −3 to 4 inclusive.', '4 − (−3) + 1 = **8**.'],
      fast: 'Round inward to the nearest integers, then b − a + 1.' }
  ],
  traps: ['Assuming squaring makes a number bigger.', 'Assuming 1/x < x.', 'Off-by-one errors when counting inclusive integers.'],
  takeaway: 'Locate x in one of the five regions, then plug in one value from that region.'
},
{
  id: 'L-ARI-12', section: 'quant', domain: 'arithmetic', subtopic: 'sequences', title: 'Sequences',
  definition: 'A **sequence** is an ordered list a₁, a₂, a₃, … An arithmetic sequence adds a constant d; a geometric sequence multiplies by a constant r; a recursive sequence defines each term from earlier terms.',
  explanation: 'Know the nth-term formulas and the arithmetic-series shortcut (average × count). For recursive definitions, just generate terms; patterns usually appear within 4–6 terms.',
  rules: [
    'Arithmetic: a_n = a₁ + (n − 1)d. Sum of n terms = n × (a₁ + a_n)/2.',
    'Geometric: a_n = a₁ × r^{n−1}.',
    'Sum 1 + 2 + … + n = n(n + 1)/2.',
    'Number of terms in an arithmetic list = (last − first)/d + 1.',
    'Recursive: if a_n = 2a_{n−1} − 1 with a₁ = 3, generate 3, 5, 9, 17, …'
  ],
  examples: [
    { problem: 'What is the sum of all multiples of 4 from 8 to 96 inclusive?',
      steps: ['Count: (96 − 8)/4 + 1 = 23 terms.', 'Average: (8 + 96)/2 = 52.', 'Sum = 23 × 52 = **1,196**.'],
      fast: 'Sum = count × average of first and last.' },
    { problem: 'In a sequence, a₁ = 2 and a_n = 3a_{n−1} for n ≥ 2. What is a₅?',
      steps: ['Geometric with r = 3: a₅ = 2 × 3⁴ = **162**.'],
      fast: 'a_n = a₁ r^{n−1}: the exponent is n − 1, not n.' }
  ],
  traps: ['Using n instead of n − 1 in the nth-term formula.', 'Forgetting the "+1" when counting terms.', 'Assuming a pattern after only 2 terms.'],
  takeaway: 'Arithmetic sum = number of terms × average of first and last.'
},
{
  id: 'L-ARI-13', section: 'quant', domain: 'arithmetic', subtopic: 'sd-normal', title: 'Standard deviation & the normal distribution',
  definition: '**Standard deviation** (SD) measures how spread out data are around the mean. A **normal distribution** is the symmetric bell curve described by its mean and SD.',
  explanation: 'The GRE almost never asks you to compute SD. It asks how SD changes and uses the 68-95-99.7 rule. Spread is what matters: adding the same constant to every value shifts the data but does not change SD; multiplying every value by k multiplies SD by |k|.',
  rules: [
    'Adding/subtracting a constant to all values: mean shifts, **SD unchanged**.',
    'Multiplying all values by k: mean × k, SD × |k|.',
    'Adding values equal to the mean decreases SD; adding values far from the mean increases SD.',
    'SD = 0 only when all values are equal.',
    'Normal: ≈68% within 1 SD of the mean, ≈95% within 2 SD, ≈99.7% within 3 SD.',
    'So ≈34% between mean and +1 SD, ≈13.5% between +1 and +2 SD, ≈2.5% above +2 SD; the mean = median.'
  ],
  examples: [
    { problem: 'Test scores are normally distributed with mean 70 and SD 8. About what percent scored above 86?',
      steps: ['86 = 70 + 2 × 8 → 2 SD above the mean.', '≈95% lie within 2 SD, so ≈5% lie outside, half above.', '≈**2.5%**.'],
      fast: 'Draw the bell: 50 − 34 − 13.5 = 2.5.' },
    { problem: 'Which list has the larger SD: {10, 20, 30} or {110, 120, 130}?',
      steps: ['The second list is the first plus 100.', 'Shifting does not change spread → **equal SDs**.'],
      fast: 'Compare spreads (gaps between values), not sizes.' }
  ],
  traps: ['Thinking a bigger mean means a bigger SD.', 'Forgetting that adding the mean value to a set lowers SD.', 'Using 95% for "above 2 SD" instead of 2.5%.'],
  takeaway: 'SD measures spread only: shifts leave it unchanged, scaling multiplies it.'
}
);
