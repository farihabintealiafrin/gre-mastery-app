/* data/lessons/quant-geometry.js — Geometry lessons. */
window.GRE = window.GRE || {};
GRE.lessons = GRE.lessons || [];
GRE.lessons.push(
{
  id: 'L-GEO-01', section: 'quant', domain: 'geometry', subtopic: 'lines-angles', title: 'Lines & angles',
  definition: 'Angles are measured in degrees. A straight line is 180°, a full turn 360°. When a line (transversal) crosses two parallel lines, it creates equal angle pairs.',
  explanation: 'Most angle questions reduce to three facts: angles on a line sum to 180°, vertical angles are equal, and a transversal across parallel lines makes only two different angle sizes (which add to 180°).',
  rules: [
    'Angles on a straight line sum to 180°; around a point, 360°.',
    'Vertical (opposite) angles are equal.',
    'Parallel lines cut by a transversal: corresponding and alternate interior angles are equal; co-interior (same-side) angles sum to 180°.',
    'Only two angle values appear at a transversal across parallels: x and 180° − x.',
    'Perpendicular lines meet at 90°.'
  ],
  examples: [
    { problem: 'Two parallel lines are cut by a transversal. One angle is 3x + 10 and its same-side interior partner is 5x − 30. Find x.',
      steps: ['Same-side interior angles sum to 180: 8x − 20 = 180.', '**x = 25** (angles 85° and 95°).'],
      fast: 'Two different-looking angles at parallels → they sum to 180.' },
    { problem: 'Three lines meet at a point, forming six angles. Four of them are 40°, 40°, 70°, 70°. What are the other two?',
      steps: ['Total around the point = 360°.', '360 − 220 = 140, split into two equal vertical angles → **70° and 70°**.'],
      fast: 'Three lines through a point make three pairs of vertical angles; one of each pair sums to 180.' }
  ],
  traps: ['Assuming lines are parallel because they look parallel (must be stated).', 'Setting supplementary angles equal.'],
  takeaway: 'Look for the straight line (180°) and the parallel-line pairs (equal or supplementary).'
},
{
  id: 'L-GEO-02', section: 'quant', domain: 'geometry', subtopic: 'triangles', title: 'Triangles',
  definition: 'A triangle has three sides and interior angles summing to 180°. Special right triangles and Pythagorean triples appear constantly on the GRE.',
  explanation: 'Know the right-triangle toolkit cold: the Pythagorean theorem, the triples (and their multiples), and the 45-45-90 and 30-60-90 side ratios. The triangle inequality bounds the third side. Similar triangles have equal angles and proportional sides; areas scale with the square of the ratio.',
  rules: [
    'Angle sum = 180°. The largest angle is opposite the longest side.',
    'Area = ½ × base × height (height is perpendicular to the base).',
    'Pythagoras: a² + b² = c². Triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25 (and multiples like 6-8-10).',
    '45-45-90: sides x, x, x√2. 30-60-90: sides x, x√3, 2x (short leg opposite 30°).',
    'Triangle inequality: |a − b| < c < a + b.',
    'Similar triangles with side ratio k have area ratio k².',
    'Equilateral triangle with side s: area = (s²√3)/4.'
  ],
  examples: [
    { problem: 'A triangle has sides 7 and 11. How many integer lengths are possible for the third side?',
      steps: ['11 − 7 < c < 11 + 7 → 4 < c < 18.', 'Integers 5 through 17: **13** values.'],
      fast: 'Strict inequalities: count (a + b − 1) − (|a − b| + 1) + 1.' },
    { problem: 'In a 30-60-90 triangle the hypotenuse is 10. What is the area?',
      steps: ['Short leg = 5, long leg = 5√3.', 'Area = ½ × 5 × 5√3 = **(25√3)/2**.'],
      fast: 'Hypotenuse = 2x → x = 5, then legs x and x√3.' },
    { problem: 'Two similar triangles have corresponding sides 4 and 6. The smaller has area 12. Area of the larger?',
      steps: ['Ratio k = 6/4 = 3/2 → area ratio 9/4.', '12 × 9/4 = **27**.'],
      fast: 'Square the side ratio for areas, cube it for volumes.' }
  ],
  traps: ['Using a slanted side as the height.', 'Putting √3 on the wrong leg of a 30-60-90.', 'Scaling area by k instead of k².', 'Assuming a triangle is right because it looks right.'],
  takeaway: 'Look for triples and special triangles before computing anything.'
},
{
  id: 'L-GEO-03', section: 'quant', domain: 'geometry', subtopic: 'polygons', title: 'Quadrilaterals & polygons',
  definition: 'A **polygon** is a closed figure of straight sides. Quadrilaterals have 4 sides; special ones are parallelograms, rectangles, rhombuses, squares and trapezoids.',
  explanation: 'Interior angle sum depends only on the number of sides. Break odd shapes into rectangles and triangles. Know the area formulas and which properties each special quadrilateral has (diagonals, sides, angles).',
  rules: [
    'Sum of interior angles of an n-gon = (n − 2) × 180°. Each angle of a regular n-gon = (n − 2)180/n.',
    'Exterior angles of any convex polygon sum to 360°.',
    'Parallelogram: opposite sides equal and parallel, opposite angles equal; area = base × height.',
    'Rectangle diagonals are equal; rhombus diagonals are perpendicular; area of rhombus = (d₁ × d₂)/2.',
    'Trapezoid area = ½(b₁ + b₂) × h.',
    'Square with side s: diagonal s√2.'
  ],
  examples: [
    { problem: 'Each interior angle of a regular polygon is 150°. How many sides?',
      steps: ['Exterior angle = 180 − 150 = 30°.', 'n = 360/30 = **12**.'],
      fast: 'Use exterior angles: 360 ÷ exterior.' },
    { problem: 'A rhombus has diagonals 10 and 24. What is its perimeter?',
      steps: ['Diagonals bisect each other at right angles: half-lengths 5 and 12.', 'Side = 13 (5-12-13).', 'Perimeter = **52**.'],
      fast: 'Half-diagonals form a right triangle with the side as hypotenuse.' }
  ],
  traps: ['Using (n − 2)180 for a single angle (that is the total).', 'Assuming a parallelogram is a rectangle.', 'Using a slanted side as the height of a parallelogram.'],
  takeaway: 'Angle sums come from (n − 2)180; areas come from splitting into rectangles and triangles.'
},
{
  id: 'L-GEO-04', section: 'quant', domain: 'geometry', subtopic: 'circles', title: 'Circles',
  definition: 'A **circle** is all points at distance r (radius) from a center. Diameter d = 2r.',
  explanation: 'Arcs and sectors are fractions of the whole circle: fraction = central angle / 360. An inscribed angle is half the central angle on the same arc; an angle inscribed in a semicircle is 90°. A tangent is perpendicular to the radius at the point of tangency.',
  rules: [
    'Circumference C = 2πr = πd. Area = πr².',
    'Arc length = (θ/360) × 2πr; sector area = (θ/360) × πr².',
    'Inscribed angle = ½ × central angle subtending the same arc.',
    'A triangle inscribed with one side a diameter is a right triangle.',
    'Tangent ⊥ radius at the point of tangency.',
    'A perpendicular from the center bisects a chord.'
  ],
  examples: [
    { problem: 'A sector has central angle 72° in a circle of radius 10. Find its area and arc length.',
      steps: ['Fraction 72/360 = 1/5.', 'Area = (1/5)(100π) = **20π**; arc = (1/5)(20π) = **4π**.'],
      fast: 'Turn the angle into a fraction of the circle first.' },
    { problem: 'A chord of length 16 is 6 units from the center. Radius?',
      steps: ['The perpendicular bisects the chord: half-chord 8.', 'r² = 8² + 6² → **r = 10**.'],
      fast: 'Half-chord, distance, radius form a right triangle (6-8-10).' }
  ],
  traps: ['Using diameter in place of radius.', 'Confusing inscribed and central angles.', 'Forgetting that arc length and sector area use different formulas.'],
  takeaway: 'Arcs and sectors are fractions θ/360 of the whole; inscribed angles are half of central ones.'
},
{
  id: 'L-GEO-05', section: 'quant', domain: 'geometry', subtopic: 'solids', title: '3D solids',
  definition: 'Common solids: cube, rectangular solid (box), cylinder, sphere, cone. Volume measures capacity; surface area measures the outside.',
  explanation: 'Volume of any prism or cylinder = base area × height. The space diagonal of a box is the 3D Pythagorean theorem. Scaling all lengths by k multiplies surface area by k² and volume by k³.',
  rules: [
    'Cube side s: V = s³, SA = 6s², space diagonal s√3.',
    'Box l × w × h: V = lwh, SA = 2(lw + wh + lh), diagonal √(l² + w² + h²).',
    'Cylinder: V = πr²h, SA = 2πr² + 2πrh.',
    'Sphere: V = (4/3)πr³, SA = 4πr². Cone: V = (1/3)πr²h.',
    'Scale lengths by k → area × k², volume × k³.'
  ],
  examples: [
    { problem: 'A box is 3 × 4 × 12. What is the longest straight rod that fits inside?',
      steps: ['Diagonal = √(9 + 16 + 144) = √169 = **13**.'],
      fast: 'Chain triples: 3-4-5, then 5-12-13.' },
    { problem: 'A cylinder has radius 3 and volume 72π. What is its height?',
      steps: ['π(9)h = 72π → **h = 8**.'],
      fast: 'Cancel π first.' }
  ],
  traps: ['Using diameter for r in πr²h.', 'Scaling volume by k² instead of k³.', 'Forgetting the two circular ends in cylinder surface area.'],
  takeaway: 'Volume = base area × height; scale area by k² and volume by k³.'
},
{
  id: 'L-GEO-06', section: 'quant', domain: 'geometry', subtopic: 'not-to-scale', title: 'Figures not drawn to scale',
  definition: 'GRE figures are NOT necessarily drawn to scale unless stated. You may trust what is **given** (labels, stated facts) and the **order of points** on a line, but not lengths or angle sizes that only look true.',
  explanation: 'This is a QC favorite: the figure looks like a right angle or an isosceles triangle, but nothing says so. Ask: what can I prove from the labels? If a quantity can change while all given facts stay true, the answer is "cannot be determined". Mentally redraw the figure in extreme shapes to test.',
  rules: [
    'Trust: stated measures, right-angle marks, points on a line staying on that line, and the order of points.',
    'Do not trust: apparent right angles, equal-looking sides, parallel-looking lines, relative sizes.',
    'Redraw the figure stretched or squashed; if the comparison changes, the answer is D.',
    'Coordinate figures and number lines: positions are reliable only where labeled.'
  ],
  examples: [
    { problem: 'In triangle ABC (not drawn to scale) AB = AC and angle A = 50°. Compare angle B with 60°.',
      steps: ['AB = AC → angles B and C are equal.', 'B = (180 − 50)/2 = 65° → B > 60°.'],
      fast: 'Use only the given facts; the picture is irrelevant.' },
    { problem: 'Point D lies on side BC of triangle ABC. The figure shows AD looking like an altitude. Can you assume AD ⊥ BC?',
      steps: ['No right-angle mark and no statement → **no**.', 'Any conclusion that needs AD ⊥ BC → cannot be determined.'],
      fast: 'If it is not marked or stated, imagine D sliding along BC.' }
  ],
  traps: ['Eyeballing a 90° angle.', 'Assuming two sides are equal because they look equal.', 'Assuming a point is a midpoint.'],
  takeaway: 'Trust labels, not looks: stretch the figure in your head before answering.'
}
);
