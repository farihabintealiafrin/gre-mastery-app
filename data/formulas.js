/* data/formulas.js — one-page Quant formula and rule sheet (original summary).
   Rendered by js/tools.js. Each row: [rule, note]. */
window.GRE = window.GRE || {};
GRE.formulas = [
  { title: 'Number properties', rows: [
    ['Primes under 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29', '1 is not prime; 2 is the only even prime.'],
    ['Number of factors of p^a·q^b·r^c = (a+1)(b+1)(c+1)', '72 = 2³·3² → 4·3 = 12 factors.'],
    ['GCD × LCM = a × b (for two numbers)', 'GCD: lowest powers of shared primes; LCM: highest powers of all primes.'],
    ['Divisibility: 3 and 9 → digit sum; 4 → last two digits; 8 → last three; 6 → by 2 and 3', ''],
    ['n = dq + r, with 0 ≤ r < d', 'Remainder questions: list numbers that fit (r, r+d, r+2d, …).'],
    ['Odd ± odd = even; odd × odd = odd; even × anything = even', 'Signs: an even count of negatives in a product → positive.'],
    ['Consecutive integers: the product of n consecutive integers is divisible by n!', ''],
    ['|x| < a ⇔ −a < x < a;  |x| > a ⇔ x > a or x < −a', 'Distance from 0 on the number line.']
  ] },
  { title: 'Fractions, percents, ratios', rows: [
    ['1/8 = 12.5%, 1/6 ≈ 16.7%, 1/3 ≈ 33.3%, 3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%', 'Memorise these; they save calculator time.'],
    ['Percent change = (new − old) / old × 100%', 'Always divide by the ORIGINAL value.'],
    ['Successive changes multiply: +a% then −b% → ×(1 + a/100)(1 − b/100)', '+20% then −20% = ×0.96, a 4% loss.'],
    ['"x% more than y" → y(1 + x/100);  "x% of y" → xy/100', ''],
    ['Ratio a : b → parts a and b of a total a + b', 'Multiply by a common factor k when the total is known.'],
    ['Simple interest = Prt;  compound = P(1 + r/n)^(nt)', '']
  ] },
  { title: 'Exponents and roots', rows: [
    ['a^m · a^n = a^(m+n);  a^m / a^n = a^(m−n);  (a^m)^n = a^(mn)', ''],
    ['a^0 = 1;  a^(−n) = 1/a^n;  a^(1/n) = ⁿ√a', ''],
    ['√(ab) = √a·√b, but √(a + b) ≠ √a + √b', ''],
    ['0 < x < 1 → x² < x < √x;  x > 1 → √x < x < x²', 'The classic QC fraction trap.'],
    ['Powers of 2: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024', 'Squares to 25² and cubes to 10³ are worth knowing.']
  ] },
  { title: 'Algebra', rows: [
    ['(a + b)² = a² + 2ab + b²;  (a − b)² = a² − 2ab + b²;  a² − b² = (a + b)(a − b)', ''],
    ['ax² + bx + c = 0 → x = [−b ± √(b² − 4ac)] / 2a', 'Sum of roots = −b/a; product = c/a.'],
    ['Discriminant b² − 4ac: > 0 two roots, = 0 one, < 0 none', ''],
    ['Multiplying or dividing an inequality by a negative flips the sign', 'Never multiply by a variable of unknown sign.'],
    ['Distance = rate × time;  average speed = total distance / total time', 'Not the average of the speeds.'],
    ['Work: combined rate = 1/a + 1/b (jobs per hour)', 'Time together = ab/(a + b).'],
    ['Mixtures: c₁v₁ + c₂v₂ = c(v₁ + v₂)', ''],
    ['Arithmetic sequence aₙ = a₁ + (n − 1)d;  sum = n(a₁ + aₙ)/2', '']
  ] },
  { title: 'Coordinate geometry', rows: [
    ['Slope m = (y₂ − y₁)/(x₂ − x₁);  line y = mx + b', ''],
    ['Parallel lines: equal slopes; perpendicular: slopes multiply to −1', ''],
    ['Distance = √[(x₂ − x₁)² + (y₂ − y₁)²];  midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2)', ''],
    ['Reflect over x-axis: (x, −y); y-axis: (−x, y); line y = x: (y, x)', ''],
    ['Parabola y = a(x − h)² + k has vertex (h, k); opens up if a > 0', '']
  ] },
  { title: 'Geometry', rows: [
    ['Triangle angles sum to 180°; exterior angle = sum of the two remote interior angles', ''],
    ['Triangle inequality: |a − b| < c < a + b', ''],
    ['Right triangles: 3-4-5, 5-12-13, 8-15-17, 7-24-25 (and multiples)', ''],
    ['45-45-90 → x : x : x√2;  30-60-90 → x : x√3 : 2x', ''],
    ['Area: triangle ½bh; equilateral (√3/4)s²; trapezoid ½(b₁ + b₂)h', ''],
    ['Polygon interior angle sum = (n − 2) × 180°', 'Regular hexagon = 6 equilateral triangles.'],
    ['Circle: C = 2πr, A = πr²; arc = (θ/360)·2πr; sector = (θ/360)·πr²', ''],
    ['Inscribed angle = ½ central angle on the same arc; angle in a semicircle = 90°', 'A tangent is perpendicular to the radius at the point of contact.'],
    ['Box V = lwh, SA = 2(lw + lh + wh); cube diagonal = s√3', ''],
    ['Cylinder V = πr²h, SA = 2πr² + 2πrh', ''],
    ['Similar figures: lengths × k → areas × k², volumes × k³', ''],
    ['"Not drawn to scale": trust only the given numbers and stated facts', '']
  ] },
  { title: 'Data analysis', rows: [
    ['Mean = sum / count;  sum = mean × count', 'Adding a value above the mean raises it.'],
    ['Median: middle value (average the two middle values for an even count)', ''],
    ['Weighted average = Σ(weight × value) / Σweights', 'Lies closer to the group with more weight.'],
    ['Range = max − min;  IQR = Q3 − Q1', ''],
    ['Adding a constant to every value: mean shifts, SD unchanged; multiplying by k: SD × |k|', ''],
    ['Normal distribution: about 68% within 1 SD, 95% within 2, 99.7% within 3', 'About 16% lie above +1 SD; about 2.5% above +2 SD.'],
    ['Two sets: Total = A + B − Both + Neither', 'Three sets: A + B + C − (pairs) + all three + neither.']
  ] },
  { title: 'Counting and probability', rows: [
    ['n! ways to arrange n distinct items; nPr = n!/(n − r)!; nCr = n!/[r!(n − r)!]', 'Order matters → permutation; it does not → combination.'],
    ['Identical items: n!/(a!·b!…)', ''],
    ['P(A and B) = P(A)·P(B) if independent;  P(A or B) = P(A) + P(B) − P(A and B)', ''],
    ['P(at least one) = 1 − P(none)', ''],
    ['P(A | B) = P(A and B) / P(B)', ''],
    ['Binomial: P(exactly k of n) = nCk · p^k · (1 − p)^(n − k)', '']
  ] }
];
