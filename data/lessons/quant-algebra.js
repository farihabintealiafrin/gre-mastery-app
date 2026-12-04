/* data/lessons/quant-algebra.js — Algebra lessons. */
window.GRE = window.GRE || {};
GRE.lessons = GRE.lessons || [];
GRE.lessons.push(
{
  id: 'L-ALG-01', section: 'quant', domain: 'algebra', subtopic: 'linear-equations', title: 'Linear equations',
  definition: 'A **linear equation** has variables only to the first power, e.g. 3x − 7 = 11. One linear equation in one variable has exactly one solution (unless it is an identity or a contradiction).',
  explanation: 'Isolate the variable by doing the same operation to both sides. Clear fractions early by multiplying by the LCD. GRE twists: the question may ask for an expression (like 2x + 1) rather than x, or the equation may simplify to 0 = 0 (infinitely many solutions) or 0 = 5 (none).',
  rules: [
    'Do the same operation to both sides; undo addition before multiplication.',
    'Multiply by the LCD to clear fractions.',
    'If the question asks for an expression, look for a way to get it directly without solving for each variable.',
    'ax + b = cx + d has one solution unless a = c.'
  ],
  examples: [
    { problem: 'If (x − 2)/3 + x/4 = 3, what is x?',
      steps: ['Multiply by 12: 4(x − 2) + 3x = 36.', '7x − 8 = 36 → 7x = 44 → **x = 44/7**.'],
      fast: 'Clear the denominators first; never add fractions with variables.' },
    { problem: 'If 3a + 6b = 21, what is a + 2b?',
      steps: ['Divide both sides by 3: a + 2b = **7**.'],
      fast: 'Look for the requested expression inside the given one.' }
  ],
  traps: ['Distributing a negative sign to only the first term.', 'Solving for x when the question asks for 2x or x + 1.'],
  takeaway: 'Clear fractions first, and solve for exactly what the question asks.'
},
{
  id: 'L-ALG-02', section: 'quant', domain: 'algebra', subtopic: 'quadratics', title: 'Quadratics',
  definition: 'A **quadratic** has the form ax² + bx + c = 0 (a ≠ 0). It has at most two real roots.',
  explanation: 'On the GRE, factor first; the quadratic formula is rarely needed. Memorize the three special products, which appear constantly in disguise. The discriminant b² − 4ac tells you how many real roots exist without solving.',
  rules: [
    '(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b².',
    'x² + bx + c = (x + p)(x + q) where p + q = b and pq = c.',
    'Zero-product property: if (x − 3)(x + 5) = 0, then x = 3 or x = −5.',
    'Sum of roots = −b/a; product of roots = c/a.',
    'Discriminant D = b² − 4ac: D > 0 two real roots, D = 0 one repeated root, D < 0 none.',
    'Never divide both sides by a variable (you may lose the root x = 0).'
  ],
  examples: [
    { problem: 'Solve x² − x − 12 = 0.',
      steps: ['Find p, q with pq = −12 and p + q = −1: −4 and 3.', '(x − 4)(x + 3) = 0 → **x = 4 or −3**.'],
      fast: 'Sum of roots = 1, product = −12 → 4 and −3.' },
    { problem: 'If x² = 5x, what are the possible values of x?',
      steps: ['x² − 5x = 0 → x(x − 5) = 0.', '**x = 0 or 5**.'],
      fast: 'Move everything to one side and factor; do not divide by x.' },
    { problem: 'If a + b = 7 and a − b = 3, what is a² − b²?',
      steps: ['a² − b² = (a + b)(a − b) = 7 × 3 = **21**.'],
      fast: 'Recognize the difference of squares; no need to find a and b.' }
  ],
  traps: ['Dividing by x and losing the root 0.', 'Writing (a + b)² = a² + b².', 'Forgetting that x² = 9 gives x = ±3.'],
  takeaway: 'Factor, set each factor to zero, and watch for the three special products.'
},
{
  id: 'L-ALG-03', section: 'quant', domain: 'algebra', subtopic: 'inequalities', title: 'Inequalities',
  definition: 'An **inequality** compares expressions with <, >, ≤ or ≥. Its solution is usually a range of values.',
  explanation: 'Solve inequalities like equations, with one big exception: multiplying or dividing by a negative number flips the sign. You can never multiply by a variable unless you know its sign. Squaring is safe only when both sides are nonnegative.',
  rules: [
    'Multiply/divide by a negative → **flip** the inequality sign.',
    'Do not multiply or divide by a variable of unknown sign; move terms and factor instead.',
    'Squaring: if 0 ≤ a < b then a² < b². If signs are unknown, squaring can break the inequality (−3 < 2 but 9 > 4).',
    'Compound: a < x < b; apply each operation to all three parts.',
    '|x − a| < k ⇔ a − k < x < a + k; |x − a| > k ⇔ x < a − k or x > a + k.',
    'You may add inequalities that point the same way; never subtract them.'
  ],
  examples: [
    { problem: 'Solve −3x + 5 > 17.',
      steps: ['−3x > 12.', 'Divide by −3 and flip: **x < −4**.'],
      fast: 'Every time you divide by a negative, flip immediately.' },
    { problem: 'If −2 < x < 3 and −1 < y < 4, what is the range of x − y?',
      steps: ['−y ranges over −4 < −y < 1.', 'Add: −2 + (−4) < x − y < 3 + 1 → **−6 < x − y < 4**.'],
      fast: 'Smallest x minus largest y; largest x minus smallest y.' },
    { problem: 'For which x is x² < x?',
      steps: ['x² − x < 0 → x(x − 1) < 0.', 'The product is negative between the roots: **0 < x < 1**.'],
      fast: 'Only fractions between 0 and 1 shrink when squared.' }
  ],
  traps: ['Forgetting to flip with a negative multiplier.', 'Dividing x² < x by x (unknown sign).', 'Subtracting inequalities directly.'],
  takeaway: 'Flip on negatives, never divide by an unknown-sign variable, and test boundary values.'
},
{
  id: 'L-ALG-04', section: 'quant', domain: 'algebra', subtopic: 'systems', title: 'Systems of equations',
  definition: 'A **system** is a set of equations that must hold at the same time. Two independent linear equations in two variables have exactly one solution.',
  explanation: 'Use elimination (add or subtract equations) or substitution. GRE systems often ask for x + y or x − y: adding or subtracting the equations gives that directly. Watch for systems with no solution (parallel lines) or infinitely many (same line).',
  rules: [
    'Elimination: scale equations so one variable cancels, then add/subtract.',
    'Substitution: solve one equation for a variable and plug into the other.',
    'If asked for x + y, try adding the equations first.',
    'a₁x + b₁y = c₁ and a₂x + b₂y = c₂ have no solution if a₁/a₂ = b₁/b₂ ≠ c₁/c₂, infinitely many if all three ratios are equal.'
  ],
  examples: [
    { problem: '3x + 2y = 16 and x − 2y = 0. Find x and y.',
      steps: ['Add: 4x = 16 → x = 4.', 'Then 4 − 2y = 0 → y = 2. **(4, 2)**'],
      fast: 'The y-coefficients are already opposites: add.' },
    { problem: '5x + 3y = 29 and 3x + 5y = 27. Find x + y.',
      steps: ['Add: 8x + 8y = 56 → **x + y = 7**.'],
      fast: 'Symmetric coefficients → add (gives x + y) or subtract (gives x − y).' }
  ],
  traps: ['Solving for both variables when only a combination is asked (wastes time).', 'Sign errors when subtracting equations.'],
  takeaway: 'Look at what the question wants; adding or subtracting the equations often gives it in one step.'
},
{
  id: 'L-ALG-05', section: 'quant', domain: 'algebra', subtopic: 'functions-symbols', title: 'Functions & custom symbols',
  definition: 'A **function** f assigns each input x exactly one output f(x). GRE **custom symbols** (like a ◆ b = a² − b) are functions with unusual notation.',
  explanation: 'Treat the definition as a recipe: substitute exactly what is inside the parentheses (or around the symbol) for the variable. For nested expressions, work inside out. For compositions f(g(x)), compute g(x) first.',
  rules: [
    'f(a) means: replace every x in the rule with a (use parentheses!).',
    'f(g(x)): evaluate the inner function first.',
    'Custom operation a ◆ b: plug in by position; the operation need not be commutative.',
    'For "f(x) = f(−x) for all x" (even functions) test a value and its negative.'
  ],
  examples: [
    { problem: 'If f(x) = 2x² − 3x, what is f(−2)?',
      steps: ['2(−2)² − 3(−2) = 2(4) + 6 = **14**.'],
      fast: 'Wrap the input in parentheses before squaring.' },
    { problem: 'For all numbers, a ◆ b = ab − b. What is (3 ◆ 2) ◆ 4?',
      steps: ['3 ◆ 2 = 6 − 2 = 4.', '4 ◆ 4 = 16 − 4 = **12**.'],
      fast: 'Work inside out, one operation at a time.' }
  ],
  traps: ['Writing −2² = −4 instead of (−2)² = 4.', 'Assuming a custom operation is commutative.', 'Computing f(g(x)) as g(f(x)).'],
  takeaway: 'Substitute with parentheses and work from the inside out.'
},
{
  id: 'L-ALG-06', section: 'quant', domain: 'algebra', subtopic: 'coordinate-geometry', title: 'Coordinate geometry',
  definition: 'The **coordinate plane** locates points by (x, y). Lines have the form y = mx + b, with slope m and y-intercept b.',
  explanation: 'Slope is rise over run. Parallel lines share a slope; perpendicular slopes multiply to −1. Distance is the Pythagorean theorem in disguise. For parabolas y = a(x − h)² + k, the vertex is (h, k). Reflections swap or negate coordinates.',
  rules: [
    'Slope m = (y₂ − y₁)/(x₂ − x₁). Horizontal line: m = 0; vertical line: undefined.',
    'Parallel: equal slopes. Perpendicular: m₁ × m₂ = −1 (negative reciprocals).',
    'Distance = √((x₂ − x₁)² + (y₂ − y₁)²). Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
    'x-intercept: set y = 0. y-intercept: set x = 0.',
    'Reflect over x-axis: (x, y) → (x, −y); over y-axis: (−x, y); over y = x: (y, x); through the origin: (−x, −y).',
    'Parabola y = ax² + bx + c opens up if a > 0; vertex x = −b/(2a).'
  ],
  examples: [
    { problem: 'Line L passes through (1, 3) and (4, 9). What is the slope of a line perpendicular to L?',
      steps: ['m = (9 − 3)/(4 − 1) = 2.', 'Perpendicular slope = **−½**.'],
      fast: 'Flip and negate.' },
    { problem: 'Distance between (−2, 1) and (4, 9)?',
      steps: ['Δx = 6, Δy = 8.', '√(36 + 64) = **10**.'],
      fast: 'Spot the 6-8-10 triple.' },
    { problem: 'Where does y = x² − 6x + 5 reach its minimum?',
      steps: ['x = −b/(2a) = 6/2 = 3.', 'y = 9 − 18 + 5 = −4 → vertex **(3, −4)**.'],
      fast: 'The vertex is halfway between the roots 1 and 5.' }
  ],
  traps: ['Reversing the order of subtraction in only one part of the slope formula.', 'Using the reciprocal without changing the sign for perpendicular lines.', 'Reflecting over the wrong axis.'],
  takeaway: 'Slope = rise/run; perpendicular slopes are negative reciprocals; distance is Pythagoras.'
},
{
  id: 'L-ALG-07', section: 'quant', domain: 'algebra', subtopic: 'word-rates', title: 'Word problems: rates, distance & work',
  definition: '**Rate problems** use Distance = Rate × Time. **Work problems** use Work = Rate × Time, where rates are "jobs per hour".',
  explanation: 'Organize with an RTD table. For two movers toward each other, rates add; moving the same direction, subtract. Average speed is total distance / total time, never the average of the speeds. In work problems, add the rates (1/a + 1/b), not the times.',
  rules: [
    'D = R × T. Keep units consistent (minutes vs hours).',
    'Approaching each other: closing speed = r₁ + r₂. Same direction: r₁ − r₂.',
    'Average speed = total distance ÷ total time. For equal distances at speeds a and b: 2ab/(a + b).',
    'Combined work: 1/T = 1/a + 1/b → T = ab/(a + b).',
    'If a machine does the job in t hours, its rate is 1/t job per hour.'
  ],
  examples: [
    { problem: 'Ana drives to a town at 40 mph and back at 60 mph. Average speed for the round trip?',
      steps: ['Let distance each way be 120 miles.', 'Times: 3 h and 2 h → total 5 h for 240 miles.', 'Average = 240/5 = **48 mph**.'],
      fast: '2ab/(a + b) = 2(40)(60)/100 = 48.' },
    { problem: 'Pipe A fills a tank in 6 hours, pipe B in 3 hours. Together?',
      steps: ['Rates: 1/6 + 1/3 = 1/2 tank per hour.', 'Time = **2 hours**.'],
      fast: 'ab/(a + b) = 18/9 = 2.' }
  ],
  traps: ['Averaging speeds (50 mph) instead of using total distance/time.', 'Adding times instead of rates in work problems.', 'Mixing minutes and hours.'],
  takeaway: 'Make an R × T = D (or W) table and add rates, never times.'
},
{
  id: 'L-ALG-08', section: 'quant', domain: 'algebra', subtopic: 'word-other', title: 'Word problems: mixtures, interest, ages, profit',
  definition: 'Translation problems turn sentences into equations. The common families are mixtures, simple/compound interest, ages and profit.',
  explanation: 'Define variables clearly (write what x means), translate phrase by phrase, then solve. Mixtures track the amount of pure substance. Interest: simple grows linearly; compound multiplies. Age problems shift every person by the same number of years. Profit = revenue − cost; markup is a percent of cost.',
  rules: [
    'Mixture: (amount₁ × concentration₁) + (amount₂ × concentration₂) = total amount × final concentration.',
    'Simple interest: I = Prt. Compound: A = P(1 + r/n)^{nt}.',
    'Ages: "in 5 years" adds 5 to every person; "5 years ago" subtracts 5 from every person.',
    'Profit = revenue − cost; profit margin = profit/revenue; markup = (price − cost)/cost.',
    '"is" → =, "of" → ×, "more than" → +, "less than" → reverse order subtraction (5 less than x = x − 5).'
  ],
  examples: [
    { problem: 'How many liters of a 20% salt solution must be added to 10 L of a 50% solution to get a 30% solution?',
      steps: ['0.2x + 0.5(10) = 0.3(x + 10).', '0.2x + 5 = 0.3x + 3 → 0.1x = 2 → **x = 20 L**.'],
      fast: 'Alligation: distances 30−20 = 10 and 50−30 = 20 → ratio 20% : 50% = 20 : 10 = 2 : 1 → 20 L.' },
    { problem: '$2,000 at 10% compounded annually for 2 years earns how much more than simple interest?',
      steps: ['Compound: 2000 × 1.1² = 2420 → interest 420.', 'Simple: 2000 × 0.1 × 2 = 400.', 'Difference **$20**.'],
      fast: 'The extra is interest on the first year\'s interest: 10% of 200 = 20.' },
    { problem: 'A mother is 3 times as old as her son. In 12 years she will be twice as old. How old is the son now?',
      steps: ['M = 3s; M + 12 = 2(s + 12).', '3s + 12 = 2s + 24 → **s = 12**.'],
      fast: 'Add the same 12 years to both people.' }
  ],
  traps: ['Translating "5 less than x" as 5 − x.', 'Adding years to only one person in age problems.', 'Using margin and markup interchangeably.'],
  takeaway: 'Write what each variable means, translate phrase by phrase, and check the answer in the story.'
}
);
