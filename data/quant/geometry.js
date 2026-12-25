/* data/quant/geometry.js — original Geometry questions (figures as inline SVG). */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.questions.push(
{
  id: 'Q-GEO-0001', section: 'quant', domain: 'geometry', subtopic: 'not-to-scale', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'Triangle PQR has PQ = 5 and QR = 12. (Figure not drawn to scale.)',
  figure: '<svg viewBox="0 0 220 130" width="220" role="img" aria-label="Triangle PQR with PQ = 5 and QR = 12"><polygon points="30,110 30,30 190,110" fill="none" stroke="currentColor" stroke-width="2"/><text x="16" y="120">Q</text><text x="18" y="28">P</text><text x="194" y="120">R</text><text x="14" y="74">5</text><text x="104" y="126">12</text></svg>',
  figureNote: 'Note: Figure not drawn to scale.',
  quantityA: 'PR', quantityB: '13', answer: 'D',
  explanation: {
    steps: ['PR = 13 only if angle Q is exactly 90° (5-12-13 triple).', 'Nothing states a right angle; the figure only LOOKS right-angled.', 'By the triangle inequality PR can be anywhere between 7 and 17 → D.'],
    fastMethod: 'Imagine squeezing angle Q shut (PR near 7) or opening it wide (PR near 17).',
    takeaway: 'A right angle must be marked or stated; never eyeball it.'
  },
  choiceExplanations: {
    A: 'Wrong. Possible if angle Q > 90°, but not forced.',
    B: 'Wrong. Possible if angle Q < 90°, but not forced.',
    C: 'Wrong. Requires a right angle at Q, which is not given.',
    D: 'Correct. PR can be any value strictly between 7 and 17.'
  },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0002', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'qc', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: 'A circle has area 36π.', quantityA: 'The circumference of the circle', quantityB: '12π', answer: 'C',
  explanation: {
    steps: ['πr² = 36π → r = 6.', 'C = 2πr = 12π → equal.'],
    fastMethod: 'Area 36π → r = 6 → C = 12π. No calculator.',
    takeaway: 'Go area → radius → circumference.'
  },
  choiceExplanations: {
    A: 'Wrong. 12π = 12π.', B: 'Wrong. Same value.', C: 'Correct.', D: 'Wrong. The circle is fully determined.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 45
},
{
  id: 'Q-GEO-0003', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'An isosceles triangle has one angle measuring 40°.', quantityA: 'The measure of the largest angle of the triangle, in degrees', quantityB: '100', answer: 'D',
  explanation: {
    steps: ['Case 1: 40° is the vertex angle → base angles (180 − 40)/2 = 70° each → largest = 70 < 100.', 'Case 2: 40° is a base angle → angles 40, 40, 100 → largest = 100 = B.', 'Two outcomes → D.'],
    fastMethod: 'In isosceles problems, always ask: is the given angle the vertex or a base angle?',
    takeaway: 'An unlabeled angle in an isosceles triangle can play either role.'
  },
  choiceExplanations: {
    A: 'Wrong. The largest angle is never more than 100°.',
    B: 'Wrong. Only in case 1.',
    C: 'Wrong. Only in case 2.',
    D: 'Correct. Both cases are possible.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 75
},
{
  id: 'Q-GEO-0004', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'qc', difficulty: 2, trap: false, trapType: null,
  stem: '', quantityA: 'The sum of the interior angles of a hexagon, in degrees', quantityB: 'Twice the sum of the exterior angles of an octagon, in degrees', answer: 'C',
  explanation: {
    steps: ['Hexagon: (6 − 2) × 180 = 720.', 'Exterior angles of any convex polygon sum to 360 → twice = 720.', 'Equal → C.'],
    fastMethod: 'Exterior sum is always 360 regardless of the number of sides.',
    takeaway: 'Interior sum = (n − 2)180; exterior sum = 360 for every convex polygon.'
  },
  choiceExplanations: {
    A: 'Wrong. Both are 720.', B: 'Wrong. An octagon\'s interior sum (1080) is bigger, but B uses exterior angles.', C: 'Correct.', D: 'Wrong. Both values are fixed.'
  },
  likelyMistakeTags: ['Formula recall', 'Misread constraint'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0005', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'A cube has edge length 4. A right circular cylinder has radius 2 and height 4.', quantityA: 'The volume of the cube', quantityB: 'The volume of the cylinder', answer: 'A',
  explanation: {
    steps: ['Cube: 4³ = 64.', 'Cylinder: π(2²)(4) = 16π ≈ 50.3.', '64 > 50.3 → A.'],
    fastMethod: 'The cylinder fits exactly inside the cube (diameter 4, height 4), so it must have less volume.',
    takeaway: 'Compare 16π with 64 using π < 4.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Wrong. 16π ≈ 50.3 < 64.', C: 'Wrong. Would need π = 4.', D: 'Wrong. All dimensions are given.'
  },
  likelyMistakeTags: ['Formula recall', 'Overused calculator'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0006', section: 'quant', domain: 'geometry', subtopic: 'lines-angles', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'Lines ℓ and m are parallel and are cut by a transversal. Angles x° and y° are same-side interior angles, and x = 2y.', quantityA: 'x', quantityB: '120', answer: 'C',
  explanation: {
    steps: ['Same-side interior angles are supplementary: x + y = 180.', 'x = 2y → 3y = 180 → y = 60, x = 120.', 'Equal → C.'],
    fastMethod: 'Split 180 in the ratio 2 : 1.',
    takeaway: 'Two different angles at a transversal across parallels add to 180°.'
  },
  choiceExplanations: {
    A: 'Wrong. x is exactly 120.', B: 'Wrong. x is exactly 120.', C: 'Correct.', D: 'Wrong. The parallel lines fix the relationship.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0007', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'A square is inscribed in a circle of radius 5.', quantityA: 'The area of the square', quantityB: 'Half the area of the circle', answer: 'A',
  explanation: {
    steps: ['The square\'s diagonal is the circle\'s diameter: 10.', 'Area of a square = d²/2 = 100/2 = 50.', 'Half the circle: 25π/2 ≈ 39.3.', '50 > 39.3 → A.'],
    fastMethod: 'Square/circle area ratio = 2/π ≈ 0.64, which is more than ½.',
    takeaway: 'A square with diagonal d has area d²/2.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Wrong. 25π/2 ≈ 39.3 < 50.', C: 'Wrong. Would need π = 4.', D: 'Wrong. Both values are fixed.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-GEO-0008', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'In a 30°-60°-90° triangle, the hypotenuse has length 12. What is the area of the triangle?',
  choices: ['18', '18√3', '36', '36√3', '72'], answer: 'B',
  explanation: {
    steps: ['Sides are x, x√3, 2x with 2x = 12 → x = 6.', 'Legs 6 and 6√3.', 'Area = ½ × 6 × 6√3 = 18√3.'],
    fastMethod: 'Check with the general formula: area = (√3/8) × hyp² = (√3/8)(144) = 18√3.',
    takeaway: 'Short leg = half the hypotenuse in a 30-60-90.'
  },
  choiceExplanations: {
    A: 'Wrong. Drops the √3.', B: 'Correct.', C: 'Wrong. Uses legs 6 and 12 (hypotenuse used as a leg).', D: 'Wrong. Forgets the ½.', E: 'Wrong. ½ × 12 × 12.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 80
},
{
  id: 'Q-GEO-0009', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'In a circle of radius 9, an arc has length 6π. What is the measure of the central angle that intercepts the arc?',
  choices: ['60°', '90°', '120°', '135°', '150°'], answer: 'C',
  explanation: {
    steps: ['Circumference = 18π.', 'Fraction = 6π/18π = 1/3.', 'Angle = 360 × 1/3 = 120°.'],
    fastMethod: 'Arc/circumference = angle/360.',
    takeaway: 'Arcs and sectors are the same fraction of the whole circle as the central angle.'
  },
  choiceExplanations: {
    A: 'Wrong. A 60° angle would give an arc of 3π (1/6 of 18π).', B: 'Wrong. That is ¼ of the circle.', C: 'Correct.', D: 'Wrong. 3/8 of the circle.', E: 'Wrong. 5/12 of the circle.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 70
},
{
  id: 'Q-GEO-0010', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'mc-single', difficulty: 2, trap: false, trapType: null,
  stem: 'A rectangular box measures 2 by 3 by 6. What is the length of the longest line segment that can be drawn between two corners of the box?',
  choices: ['5', '6', '7', '8', '√47'], answer: 'C',
  explanation: {
    steps: ['Space diagonal = √(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7.'],
    fastMethod: 'Memorize √(l² + w² + h²).',
    takeaway: 'Longest segment in a box = space diagonal.'
  },
  choiceExplanations: {
    A: 'Wrong. 5 is not the space diagonal; the face diagonals are √13, √40 and √45.', B: 'Wrong. That is just the longest edge.', C: 'Correct.', D: 'Wrong. Too long.', E: 'Wrong. Arithmetic slip in summing squares.'
  },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0011', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'mc-single', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: 'Each interior angle of a regular polygon measures 140°. How many sides does the polygon have?',
  choices: ['7', '8', '9', '10', '12'], answer: 'C',
  explanation: {
    steps: ['Exterior angle = 180 − 140 = 40°.', 'n = 360 / 40 = 9.'],
    fastMethod: 'Check: (9 − 2)180/9 = 1260/9 = 140 ✓.',
    takeaway: 'Use exterior angles: n = 360 / exterior.'
  },
  choiceExplanations: {
    A: 'Wrong. Interior ≈ 128.6°.', B: 'Wrong. Interior 135°.', C: 'Correct.', D: 'Wrong. Interior 144°.', E: 'Wrong. Interior 150°.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 55
},
{
  id: 'Q-GEO-0012', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'Two similar triangles have areas in the ratio 4 : 9. The perimeter of the smaller triangle is 20. What is the perimeter of the larger triangle?',
  choices: ['24', '30', '36', '40', '45'], answer: 'B',
  explanation: {
    steps: ['Area ratio 4 : 9 → side (and perimeter) ratio 2 : 3.', 'Larger perimeter = 20 × 3/2 = 30.'],
    fastMethod: 'Take the square root of the area ratio to get the length ratio.',
    takeaway: 'Lengths scale by k, areas by k².'
  },
  choiceExplanations: {
    A: 'Wrong. Arbitrary increase.', B: 'Correct.', C: 'Wrong. Would need a length ratio of 9 : 5, which matches neither the length ratio (2 : 3) nor the area ratio.', D: 'Wrong. Doubles the perimeter.', E: 'Wrong. 20 × 9/4 uses the area ratio for a length.'
  },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 70
},
{
  id: 'Q-GEO-0013', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'Points A, B and C lie on a circle with center O. Inscribed angle ACB measures 35°. What is the measure of central angle AOB (the angle intercepting the same arc AB)?',
  figure: '<svg viewBox="0 0 200 180" width="200" role="img" aria-label="Circle with center O, inscribed angle ACB and central angle AOB"><circle cx="100" cy="90" r="70" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="90" r="2.5" fill="currentColor"/><line x1="40" y1="126" x2="100" y2="20" stroke="currentColor"/><line x1="160" y1="126" x2="100" y2="20" stroke="currentColor"/><line x1="40" y1="126" x2="100" y2="90" stroke="currentColor" stroke-dasharray="4 3"/><line x1="160" y1="126" x2="100" y2="90" stroke="currentColor" stroke-dasharray="4 3"/><text x="26" y="140">A</text><text x="164" y="140">B</text><text x="96" y="14">C</text><text x="104" y="86">O</text></svg>',
  choices: ['17.5°', '35°', '55°', '70°', '145°'], answer: 'D',
  explanation: {
    steps: ['An inscribed angle is half the central angle on the same arc.', 'AOB = 2 × 35 = 70°.'],
    fastMethod: 'Double the inscribed angle.',
    takeaway: 'Central = 2 × inscribed for the same arc.'
  },
  choiceExplanations: {
    A: 'Wrong. Halves instead of doubling.', B: 'Wrong. Treats them as equal.', C: 'Wrong. 90 − 35.', D: 'Correct.', E: 'Wrong. 180 − 35.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 55
},
{
  id: 'Q-GEO-0014', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'Two sides of a triangle have lengths 4 and 9. Which of the following could be the perimeter of the triangle?',
  choices: ['17', '18', '19', '22', '25', '26'], answer: ['C', 'D', 'E'],
  explanation: {
    steps: ['Third side c: 9 − 4 < c < 9 + 4 → 5 < c < 13.', 'Perimeter = 13 + c → 18 < P < 26.', 'Valid: 19, 22, 25.'],
    fastMethod: 'Add 13 to each end of the third-side range; endpoints excluded.',
    takeaway: 'Triangle inequality is strict: the third side cannot equal the sum or difference.'
  },
  choiceExplanations: {
    A: 'Wrong. c = 4 < 5.', B: 'Wrong. c = 5 makes a degenerate (flat) triangle.', C: 'Correct. c = 6.', D: 'Correct. c = 9.', E: 'Correct. c = 12.', F: 'Wrong. c = 13 is degenerate.'
  },
  likelyMistakeTags: ['Misread constraint', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-GEO-0015', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'Which of the following must be true of every rhombus?',
  choices: ['All four sides are equal.', 'The diagonals are perpendicular.', 'The diagonals are equal in length.', 'Opposite angles are equal.', 'Every angle is 90°.', 'The diagonals bisect each other.'], answer: ['A', 'B', 'D', 'F'],
  explanation: {
    steps: ['A rhombus is a parallelogram with four equal sides.', 'Parallelogram facts: opposite angles equal, diagonals bisect each other.', 'Rhombus extra: diagonals are perpendicular.', 'Equal diagonals and right angles happen only when the rhombus is a square.'],
    fastMethod: 'Picture a long thin diamond: its diagonals are clearly unequal and its angles are not 90°.',
    takeaway: 'Rhombus = parallelogram + equal sides + perpendicular diagonals; not necessarily a square.'
  },
  choiceExplanations: {
    A: 'Correct. Definition.', B: 'Correct.', C: 'Wrong. Only for squares.', D: 'Correct. True for all parallelograms.', E: 'Wrong. Only for squares.', F: 'Correct. True for all parallelograms.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-GEO-0016', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'mc-multi', difficulty: 3, trap: false, trapType: null,
  stem: 'The radius of a sphere is doubled. Which of the following statements are true?',
  choices: ['The volume is multiplied by 8.', 'The surface area is multiplied by 4.', 'The volume is multiplied by 4.', 'The diameter is multiplied by 2.', 'The surface area is multiplied by 8.'], answer: ['A', 'B', 'D'],
  explanation: {
    steps: ['Lengths × 2 → diameter × 2.', 'Areas × 2² = 4.', 'Volumes × 2³ = 8.'],
    fastMethod: 'Scale factor k: length k, area k², volume k³.',
    takeaway: 'Doubling the radius multiplies volume by 8, not 2 or 4.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Correct.', C: 'Wrong. That is the area factor.', D: 'Correct.', E: 'Wrong. That is the volume factor.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0017', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'A right triangle has legs of length 9 and 12. What is the length of the altitude drawn from the right angle to the hypotenuse?', answer: 7.2,
  explanation: {
    steps: ['Hypotenuse = 15 (3-4-5 × 3).', 'Area = ½ × 9 × 12 = 54.', 'Also area = ½ × 15 × h → h = 108/15 = 7.2.'],
    fastMethod: 'Altitude to hypotenuse = (leg × leg)/hypotenuse = 108/15 = 7.2.',
    takeaway: 'Compute the area two ways to find a hidden height.'
  },
  choiceExplanations: { correct: '7.2.', commonWrong: '7.5 is half the hypotenuse (the median, not the altitude). 10.5 averages the legs. 54 is the area.' },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 90
},
{
  id: 'Q-GEO-0018', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'numeric', difficulty: 3, trap: false, trapType: null,
  stem: 'A chord of length 24 lies 5 units from the center of a circle. What is the diameter of the circle?', answer: 26,
  explanation: {
    steps: ['The perpendicular from the center bisects the chord: half-chord = 12.', 'r² = 12² + 5² = 169 → r = 13.', 'Diameter = 26.'],
    fastMethod: '5-12-13 triple → r = 13 → d = 26.',
    takeaway: 'Half-chord, distance to center and radius form a right triangle.'
  },
  choiceExplanations: { correct: '26.', commonWrong: '13 is the radius, not the diameter. √(24² + 5²) ≈ 24.5 forgets to halve the chord.' },
  likelyMistakeTags: ['Misread constraint', 'Formula recall'], targetTimeSec: 75
},
{
  id: 'Q-GEO-0019', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'numeric', difficulty: 2, trap: false, trapType: null, mentalMath: true,
  stem: 'The angles of a triangle are in the ratio 2 : 3 : 7. What is the measure, in degrees, of the largest angle?', unitAfter: 'degrees', answer: 105,
  explanation: {
    steps: ['2 + 3 + 7 = 12 parts = 180° → 1 part = 15°.', 'Largest = 7 × 15 = 105°.'],
    fastMethod: 'Check: 30 + 45 + 105 = 180 ✓.',
    takeaway: 'Ratios: find the value of one part first.'
  },
  choiceExplanations: { correct: '105.', commonWrong: '84 comes from 7/15 × 180 (adding the ratio parts wrongly). 75 is 5 parts; 210 uses 360° as the angle sum.' },
  likelyMistakeTags: ['Arithmetic slip'], targetTimeSec: 50
},
{
  id: 'Q-GEO-0020', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'numeric-fraction', difficulty: 4, trap: false, trapType: null,
  stem: 'A 3 × 3 × 3 cube is painted on all six faces and then cut into 27 unit cubes. What fraction of the unit cubes have paint on exactly two faces?', answer: { num: 4, den: 9 },
  explanation: {
    steps: ['Cubes with exactly two painted faces sit on the edges, not at corners.', 'A cube has 12 edges; each edge has 3 − 2 = 1 such cube → 12 cubes.', 'Fraction = 12/27 = 4/9.'],
    fastMethod: 'Check by counting all types: 8 corners (3 faces) + 12 edges (2) + 6 face-centers (1) + 1 core (0) = 27 ✓.',
    takeaway: 'Painted-cube problems: corners 8, edges 12(n − 2), faces 6(n − 2)², interior (n − 2)³.'
  },
  choiceExplanations: { correct: '4/9 (12/27 also accepted).', commonWrong: '8/27 counts corners (3 painted faces). 6/27 = 2/9 counts face centers (1 painted face).' },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 100
},
{
  id: 'Q-GEO-0021', section: 'quant', domain: 'geometry', subtopic: 'lines-angles', format: 'mc-single', difficulty: 2, trap: false, trapType: null,
  stem: 'Parallel lines ℓ and m are cut by a transversal. Two alternate interior angles measure (3x + 15)° and (5x − 25)°. What is x?',
  choices: ['15', '20', '25', '35', '40'], answer: 'B',
  explanation: {
    steps: ['Alternate interior angles are equal: 3x + 15 = 5x − 25.', '40 = 2x → x = 20.'],
    fastMethod: 'Check: 3(20) + 15 = 75 and 5(20) − 25 = 75 ✓.',
    takeaway: 'Alternate interior angles are equal; same-side interior angles are supplementary.'
  },
  choiceExplanations: {
    A: 'Wrong. Angles would be 60 and 50.', B: 'Correct.', C: 'Wrong. x = 25 gives 90° and 100°, which are not equal.', D: 'Wrong. Angles 120 and 150.', E: 'Wrong. 2x = 40 but forgets to divide.'
  },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 55
},
{
  id: 'Q-GEO-0022', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'In triangle ABC, AB = 7 and BC = 3.', quantityA: 'AC', quantityB: '10', answer: 'B',
  explanation: {
    steps: ['Triangle inequality: AC < AB + BC = 10 and AC > 7 − 3 = 4.', 'So 4 < AC < 10: always less than 10 → B.'],
    fastMethod: 'Picture "flattening" the triangle: even a nearly straight angle at B gives AC just under 10, never 10.',
    takeaway: 'The third side lies strictly between the difference and the sum of the other two.'
  },
  choiceExplanations: {
    A: 'Wrong. AC can never reach 10.',
    B: 'Correct. AC < 7 + 3.',
    C: 'Wrong. AC = 10 would make a straight line, not a triangle.',
    D: 'Wrong. Although AC is not fixed, every possible value is below 10.'
  },
  likelyMistakeTags: ['Formula recall', 'Misread constraint'], targetTimeSec: 50
},
{
  id: 'Q-GEO-0023', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A square is inscribed in a circle whose area is 50π. What is the area of the square?',
  choices: ['50', '50\\sqrt{2}', '100', '100\\sqrt{2}', '200'], answer: 'C',
  explanation: {
    steps: ['πr² = 50π → r² = 50.', 'The square\'s diagonal is a diameter: d = 2r.', 'Area of a square = diagonal²/2 = 4r²/2 = 2r² = 100.'],
    fastMethod: 'Second method: side s with s√2 = 2r → s² = 4r²/2 = 2 · 50 = 100.',
    takeaway: 'An inscribed square\'s diagonal is the circle\'s diameter; area = d²/2.'
  },
  choiceExplanations: {
    A: 'Wrong. That is r², not the square\'s area.',
    B: 'Wrong. Mixes side and diagonal.',
    C: 'Correct. 2r² = 100.',
    D: 'Wrong. Multiplies by √2 instead of dividing the squared diagonal by 2.',
    E: 'Wrong. That is the diagonal squared (4r²), the area of a square built on the diameter.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 90
},
{
  id: 'Q-GEO-0024', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'A solid rectangular block measuring 4 by 6 by 10 is cut completely into cubes with edges of length 2. By how much does the total surface area of the cubes exceed the surface area of the original block?', answer: 472,
  explanation: {
    steps: ['Number of cubes: (4/2)(6/2)(10/2) = 2 · 3 · 5 = 30.', 'Each cube has surface area 6 · 2² = 24 → total 720.', 'Block: 2(4·6 + 4·10 + 6·10) = 2(24 + 40 + 60) = 248.', 'Difference: 720 − 248 = 472.'],
    fastMethod: 'Second check: volume 240 / 8 = 30 cubes ✓; then 30 × 24 = 720 and 720 − 248 = 472.',
    takeaway: 'Cutting a solid keeps the volume but adds surface area.'
  },
  choiceExplanations: { correct: '472.', commonWrong: '720 is the cubes\' total, not the increase. 248 is the block alone. 596 uses only three faces of the block (124) instead of six.' },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 110
},
{
  id: 'Q-GEO-0025', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-single', difficulty: 3, trap: false, trapType: null,
  stem: 'In a 30°-60°-90° triangle, the longer leg has length 6. What is the area of the triangle?',
  choices: ['6', '6\\sqrt{3}', '12', '12\\sqrt{3}', '18\\sqrt{3}'], answer: 'B',
  explanation: {
    steps: ['Sides are x : x√3 : 2x, and the longer leg is x√3 = 6 → x = 6/√3 = 2√3.', 'Area = ½ × short leg × long leg = ½ × 2√3 × 6 = 6√3.'],
    fastMethod: 'Check numerically: 2√3 ≈ 3.46; ½ × 3.46 × 6 ≈ 10.4 ≈ 6 × 1.73 ✓.',
    takeaway: 'Label the 30-60-90 sides x, x√3, 2x and solve for x from whichever side is given.'
  },
  choiceExplanations: {
    A: 'Wrong. Drops the √3.',
    B: 'Correct. ½ · 2√3 · 6.',
    C: 'Wrong. ½ × 4 × 6: assumes a short leg of 4 out of a 3-4-5 habit.',
    D: 'Wrong. Forgets the ½ in the area formula.',
    E: 'Wrong. Treats 6 as the SHORT leg (long leg 6√3) and the area as ½ · 6 · 6√3.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 75
},
{
  id: 'Q-GEO-0026', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'qc', difficulty: 3, trap: false, trapType: null,
  stem: 'A regular hexagon has sides of length 2.', quantityA: 'The area of the hexagon', quantityB: '10', answer: 'A',
  explanation: {
    steps: ['A regular hexagon is 6 equilateral triangles with side 2.', 'Each has area (√3/4) · 4 = √3.', 'Total 6√3 ≈ 6 × 1.732 = 10.39 > 10 → A.'],
    fastMethod: 'Second method: area formula (3√3/2)s² = (3√3/2)(4) = 6√3. √3 > 1.7, so 6√3 > 10.2.',
    takeaway: 'Split a regular hexagon into six equilateral triangles.'
  },
  choiceExplanations: {
    A: 'Correct. 6√3 ≈ 10.39.',
    B: 'Wrong. Using √3 ≈ 1.6 or forgetting a triangle gives values below 10.',
    C: 'Wrong. 6√3 is irrational, so it cannot equal 10.',
    D: 'Wrong. A regular hexagon with a given side has a fixed area.'
  },
  likelyMistakeTags: ['Formula recall', 'Arithmetic slip'], targetTimeSec: 70
},
{
  id: 'Q-GEO-0027', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'numeric', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'Each interior angle of a regular polygon measures 156°. How many sides does the polygon have?', answer: 15,
  explanation: {
    steps: ['Each exterior angle = 180° − 156° = 24°.', 'Exterior angles of any polygon sum to 360°, so n = 360/24 = 15.'],
    fastMethod: 'Check with the interior sum: (15 − 2) × 180 = 2340 and 2340/15 = 156 ✓.',
    takeaway: 'For regular polygons, work with the exterior angle: n = 360 ÷ exterior angle.'
  },
  choiceExplanations: { correct: '15.', commonWrong: '13 is n − 2. 24 is the exterior angle. 2.3 comes from 360/156.' },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 60
},
{
  id: 'Q-GEO-0028', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'Points A and B lie on a circle with center O and radius 9. The minor arc AB has length 4π.', quantityA: 'The degree measure of angle AOB', quantityB: '80', answer: 'C',
  explanation: {
    steps: ['Circumference = 2π · 9 = 18π.', 'Arc fraction = 4π/18π = 2/9.', 'Angle = (2/9) × 360° = 80° → C.'],
    fastMethod: 'Radian check: θ = arc / r = 4π/9 radians = (4/9) × 180° = 80°.',
    takeaway: 'Arc length ÷ circumference = central angle ÷ 360°.'
  },
  choiceExplanations: {
    A: 'Wrong. The angle is exactly 80°.',
    B: 'Wrong. Same reason.',
    C: 'Correct. (4π / 18π) × 360 = 80.',
    D: 'Wrong. Radius and arc length fix the central angle.'
  },
  likelyMistakeTags: ['Formula recall'], targetTimeSec: 70
},
{
  id: 'Q-GEO-0029', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'Two sides of a triangle have lengths 5 and 9. Which of the following could be the area of the triangle? Indicate all such values.',
  choices: ['4', '12', '20', '22.5', '25', '45'], answer: ['A', 'B', 'C', 'D'],
  explanation: {
    steps: ['Area = ½ · 5 · 9 · sin(angle between them) = 22.5 · sin θ.', 'sin θ can be any value in (0, 1], reaching 1 when the angle is 90°.', 'So the area can be any value greater than 0 and at most 22.5: 4, 12, 20, 22.5.'],
    fastMethod: 'No trig needed: with 5 as the base, the height to it is at most 9 (when the sides are perpendicular), so area ≤ ½ · 5 · 9 = 22.5, and squeezing the angle makes the area as small as you like.',
    takeaway: 'Two fixed sides give maximum area when they are perpendicular.'
  },
  choiceExplanations: {
    A: 'Correct. A narrow angle gives a small area.',
    B: 'Correct. Between 0 and 22.5.',
    C: 'Correct. Between 0 and 22.5.',
    D: 'Correct. The right-angle case: ½ · 5 · 9.',
    E: 'Wrong. Exceeds the maximum 22.5.',
    F: 'Wrong. 45 forgets the ½.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 100
},
/* ---------- harder set ---------- */
{
  id: 'Q-GEO-0030', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'An equilateral triangle has a height of 9. What is the area of the triangle?',
  choices: ['18√3', '27√3', '40.5', '54√3', '81√3'], answer: 'B',
  explanation: {
    steps: ['The height splits the triangle into two 30-60-90 triangles, and the height is the longer leg.', 'Shorter leg = 9 ÷ √3 = 3√3, so the side is 6√3.', 'Area = ½ × 6√3 × 9 = 27√3.'],
    fastMethod: 'Half the base is 9/√3 = 3√3. Area = half the base × height = 3√3 × 9.',
    takeaway: 'Equilateral height = (side × √3)/2, so side = 2 × height/√3.'
  },
  choiceExplanations: {
    A: 'Wrong. 18√3 is the perimeter.',
    B: 'Correct. 3√3 × 9.',
    C: 'Wrong. Uses 9 as both the side and the height.',
    D: 'Wrong. Forgets the ½.',
    E: 'Wrong. Uses 18 as the side, treating the height as the shorter leg.'
  },
  likelyMistakeTags: ['Formula recall', 'Wrong setup'], targetTimeSec: 90
},
{
  id: 'Q-GEO-0031', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'qc', difficulty: 3, trap: false, trapType: null, mentalMath: true,
  stem: 'The sides of a triangle have lengths 6, 7 and 10.',
  quantityA: 'The measure of the largest angle of the triangle, in degrees', quantityB: '90', answer: 'A',
  explanation: {
    steps: ['The largest angle is opposite the longest side, 10.', 'A right angle would need 6^2 + 7^2 = 10^2, but 36 + 49 = 85.', '100 > 85, so the angle is greater than 90°.'],
    fastMethod: 'Longest side squared is greater than the sum of the other squares → obtuse.',
    takeaway: 'Compare c^2 with a^2 + b^2: greater means obtuse, smaller means acute.'
  },
  choiceExplanations: {
    A: 'Correct. 100 > 85, so the angle opens past 90°.',
    B: 'Wrong. That would need c^2 < 85.',
    C: 'Wrong. That would need c^2 = 85.',
    D: 'Wrong. Three side lengths fix the triangle and its angles.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 70
},
{
  id: 'Q-GEO-0032', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  figure: '<svg viewBox="0 0 230 170" width="230" role="img" aria-label="Triangle ABC with D on AB and E on AC, DE parallel to BC, AD = 4, DB = 6"><polygon points="110,20 20,145 205,145" fill="none" stroke="currentColor" stroke-width="2"/><line x1="74" y1="70" x2="148" y2="70" stroke="currentColor" stroke-width="2"/><text x="105" y="14">A</text><text x="6" y="158">B</text><text x="208" y="158">C</text><text x="58" y="72">D</text><text x="154" y="72">E</text><text x="78" y="44">4</text><text x="34" y="106">6</text></svg>',
  stem: 'In the figure, DE is parallel to BC, AD = 4 and DB = 6. The area of triangle ADE is 12. What is the area of quadrilateral DBCE?', answer: 63,
  explanation: {
    steps: ['DE ∥ BC makes triangles ADE and ABC similar.', 'AB = 4 + 6 = 10, so the length ratio is 4 : 10 = 2 : 5 and the area ratio is 4 : 25.', 'Area of ABC = 12 × 25/4 = 75.', 'DBCE = 75 − 12 = 63.'],
    fastMethod: 'In parts: the small triangle is 4 parts and the whole is 25, so DBCE is 21 parts. Each part is 3, so 63.',
    takeaway: 'Compare with the whole side (AB), not the piece (DB), and square the ratio for areas.'
  },
  choiceExplanations: { correct: '21 parts of 3 each.', commonWrong: '75 is the whole triangle. 27 − 12 = 15 comes from using the ratio 4 : 6 instead of 4 : 10.' },
  likelyMistakeTags: ['Wrong setup', 'Concept gap'], targetTimeSec: 115
},
{
  id: 'Q-GEO-0033', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'A 25-foot ladder leans against a vertical wall with its foot 7 feet from the wall on level ground. The top of the ladder then slides 4 feet down the wall. How many feet does the foot of the ladder move away from the wall?', unitAfter: 'feet', answer: 8,
  explanation: {
    steps: ['Height at first: √(25^2 − 7^2) = 24.', 'New height: 24 − 4 = 20.', 'New distance from the wall: √(25^2 − 20^2) = 15.', 'The foot moves 15 − 7 = 8 feet.'],
    fastMethod: 'Two triples share the hypotenuse 25: 7-24-25 and 15-20-25.',
    takeaway: 'The ladder length never changes, so use it as the hypotenuse both times.'
  },
  choiceExplanations: { correct: '15 − 7 = 8.', commonWrong: '4 assumes the foot moves as far as the top. 15 is the new distance, not the distance moved.' },
  likelyMistakeTags: ['Misread constraint', 'Wrong setup'], targetTimeSec: 95
},
{
  id: 'Q-GEO-0034', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'mc-multi', difficulty: 5, trap: false, trapType: null,
  stem: 'A triangle has sides of length 5, 8 and x. If every angle of the triangle is less than 90°, which of the following could be the value of x? Indicate all such values.',
  choices: ['4', '6', '7', '8', '9', '10'], answer: ['C', 'D', 'E'],
  explanation: {
    steps: ['Every angle is less than 90° when the square of the longest side is less than the sum of the other two squares.', 'If 8 is the longest: 64 < 25 + x^2, so x^2 > 39.', 'If x is the longest: x^2 < 25 + 64 = 89.', 'So 39 < x^2 < 89, which allows 7, 8 and 9.'],
    fastMethod: 'Square each choice and keep those between 39 and 89: 49, 64, 81.',
    takeaway: 'Test both the case where x is the longest side and the case where it is not.'
  },
  choiceExplanations: {
    A: 'Wrong. 4^2 = 16 is below 39, so the angle opposite 8 is obtuse.',
    B: 'Wrong. 6^2 = 36 is just below 39.',
    C: 'Correct. 49 is between 39 and 89.',
    D: 'Correct. 64 is between 39 and 89.',
    E: 'Correct. 81 is between 39 and 89.',
    F: 'Wrong. 100 > 89, so the angle opposite x is obtuse.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 120
},
{
  id: 'Q-GEO-0035', section: 'quant', domain: 'geometry', subtopic: 'triangles', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'In triangle ABC, point D is on side BC, and BD is twice as long as DC.',
  quantityA: 'The area of triangle ABD', quantityB: 'Twice the area of triangle ADC', answer: 'C',
  explanation: {
    steps: ['Triangles ABD and ADC have bases BD and DC on the same line and share the vertex A, so they have the same height.', 'With equal heights, areas are in the ratio of the bases: 2 to 1.', 'So area ABD = 2 × area ADC.'],
    fastMethod: 'Same height, base twice as long, so twice the area.',
    takeaway: 'Triangles that share a height have areas in the ratio of their bases.'
  },
  choiceExplanations: {
    A: 'Wrong. The ratio is exactly 2 to 1.',
    B: 'Wrong. The ratio is exactly 2 to 1.',
    C: 'Correct. The heights are equal.',
    D: 'Wrong. The shape of the triangle changes both areas by the same factor.'
  },
  likelyMistakeTags: ['Concept gap'], targetTimeSec: 75
},
{
  id: 'Q-GEO-0036', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  figure: '<svg viewBox="0 0 180 170" width="180" role="img" aria-label="Circle with center O, radii OA and OB at a right angle, and chord AB"><circle cx="85" cy="85" r="70" fill="none" stroke="currentColor" stroke-width="2"/><path d="M85 15 A70 70 0 0 1 155 85 Z" fill="currentColor" fill-opacity="0.18" stroke="none"/><path d="M85 15 L85 85 L155 85 Z" fill="none" stroke="currentColor" stroke-width="2"/><rect x="85" y="75" width="10" height="10" fill="none" stroke="currentColor"/><text x="70" y="98">O</text><text x="62" y="14">A</text><text x="160" y="90">B</text></svg>',
  stem: 'In the figure, O is the center of a circle of radius 6, and angle AOB measures 90°. What is the area of the region between chord AB and minor arc AB?',
  choices: ['9π − 36', '9π − 18', '36π − 18', '18π − 18', '9π'], answer: 'B',
  explanation: {
    steps: ['The sector AOB is a quarter of the circle: ¼ × 36π = 9π.', 'Triangle AOB has legs 6 and 6: area 18.', 'Region = 9π − 18.'],
    fastMethod: 'Quarter circle minus half of a 6 by 6 square.',
    takeaway: 'Segment = sector − triangle.'
  },
  choiceExplanations: {
    A: 'Wrong. Subtracts the full 6 by 6 square.',
    B: 'Correct. Sector minus triangle.',
    C: 'Wrong. Uses the whole circle.',
    D: 'Wrong. Uses a half circle.',
    E: 'Wrong. The sector only; the triangle must come off.'
  },
  likelyMistakeTags: ['Wrong setup', 'Formula recall'], targetTimeSec: 85
},
{
  id: 'Q-GEO-0037', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 5, trap: false, trapType: null,
  stem: 'Two circles have the same center. A chord of the larger circle has length 16 and touches the smaller circle at exactly one point. What is the area of the region inside the larger circle and outside the smaller circle?',
  choices: ['16π', '32π', '64π', '128π', '256π'], answer: 'C',
  explanation: {
    steps: ['Let the radii be R (large) and r (small). The radius to the point of contact is perpendicular to the chord and cuts it in half.', 'Right triangle: r^2 + 8^2 = R^2, so R^2 − r^2 = 64.', 'Region = πR^2 − πr^2 = 64π.'],
    fastMethod: 'Any sizes that fit must work, so let the small circle shrink to a point. Then the chord is a diameter, R = 8, and the area is 64π.',
    takeaway: 'You may not need each radius; look for R^2 − r^2 directly.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses 16 as if it were the area factor.',
    B: 'Wrong. Half of the right value.',
    C: 'Correct. π(R^2 − r^2) = 64π.',
    D: 'Wrong. Doubles the right value.',
    E: 'Wrong. Uses the whole chord, 16, in place of half of it.'
  },
  likelyMistakeTags: ['Wrong setup', 'Concept gap'], targetTimeSec: 115
},
{
  id: 'Q-GEO-0038', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'A line through point P touches a circle of radius 5 at exactly one point, T. If PT = 12, what is the shortest distance from P to a point on the circle?', answer: 8,
  explanation: {
    steps: ['A tangent is perpendicular to the radius at T, so triangle OTP has a right angle at T.', 'OP = √(5^2 + 12^2) = 13.', 'The nearest point of the circle lies on OP: 13 − 5 = 8.'],
    fastMethod: '5-12-13, then take off the radius.',
    takeaway: 'Shortest distance to a circle = distance to the center − radius.'
  },
  choiceExplanations: { correct: '13 − 5 = 8.', commonWrong: '13 is the distance to the center, 12 is the tangent length and 7 is 12 − 5.' },
  likelyMistakeTags: ['Misread constraint', 'Wrong setup'], targetTimeSec: 90
},
{
  id: 'Q-GEO-0039', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'qc', difficulty: 4, trap: false, trapType: null,
  stem: 'The circumference of a circle is equal to the perimeter of a square.',
  quantityA: 'The area of the circle', quantityB: 'The area of the square', answer: 'A',
  explanation: {
    steps: ['Let the common length be L.', 'Circle: r = L/(2π), area = L^2/(4π).', 'Square: side = L/4, area = L^2/16.', '4π is about 12.6, which is less than 16, so the circle has the greater area.'],
    fastMethod: 'Pick L = 4π: r = 2 gives area 4π ≈ 12.6; the side is π, giving π^2 ≈ 9.9.',
    takeaway: 'For a given perimeter, a circle encloses the most area.'
  },
  choiceExplanations: {
    A: 'Correct. L^2/12.6 > L^2/16.',
    B: 'Wrong. Dividing by 16 gives the smaller number.',
    C: 'Wrong. Equal perimeters do not mean equal areas.',
    D: 'Wrong. The ratio of the areas is the same for every L.'
  },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 80
},
{
  id: 'Q-GEO-0040', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A sector of a circle of radius 10 has a central angle of 72°. What is the perimeter of the sector?',
  choices: ['4π', '2π + 20', '4π + 10', '4π + 20', '20π + 20'], answer: 'D',
  explanation: {
    steps: ['Arc length: 72/360 × 2π × 10 = 4π.', 'The perimeter also includes two radii: 10 + 10 = 20.', 'Total: 4π + 20.'],
    fastMethod: '72° is one fifth of a circle: a fifth of 20π is 4π. Then add both straight edges.',
    takeaway: 'The perimeter of a sector is the arc plus two radii.'
  },
  choiceExplanations: {
    A: 'Wrong. The arc only.',
    B: 'Wrong. Uses πr for the circumference.',
    C: 'Wrong. Adds one radius instead of two.',
    D: 'Correct. 4π + 20.',
    E: 'Wrong. 20π is the sector\'s area (one fifth of 100π), not a length.'
  },
  likelyMistakeTags: ['Misread constraint', 'Formula recall'], targetTimeSec: 80
},
{
  id: 'Q-GEO-0041', section: 'quant', domain: 'geometry', subtopic: 'circles', format: 'mc-single', difficulty: 5, trap: false, trapType: null,
  stem: 'A triangle with sides of length 10, 24 and 26 has all three vertices on a circle. What is the area of the region inside the circle and outside the triangle?',
  choices: ['144π − 120', '169π − 240', '169π − 120', '338π − 120', '676π − 120'], answer: 'C',
  explanation: {
    steps: ['10^2 + 24^2 = 676 = 26^2, so the triangle is a right triangle.', 'A right triangle drawn in a circle has its hypotenuse as a diameter, so the radius is 13.', 'Circle: 169π. Triangle: ½ × 10 × 24 = 120.', 'Region: 169π − 120.'],
    fastMethod: '10-24-26 is twice 5-12-13. Hypotenuse 26 → radius 13 → 169π.',
    takeaway: 'Right angle on a circle ⇔ the side opposite it is a diameter.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses 24 as the diameter.',
    B: 'Wrong. Forgets the ½ in the triangle\'s area.',
    C: 'Correct. 169π − 120.',
    D: 'Wrong. Doubles the circle\'s area.',
    E: 'Wrong. Uses 26 as the radius.'
  },
  likelyMistakeTags: ['Concept gap', 'Formula recall'], targetTimeSec: 105
},
{
  id: 'Q-GEO-0042', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'mc-single', difficulty: 4, trap: false, trapType: null, mentalMath: true,
  stem: 'The radius of a right circular cylinder is increased by 20 percent, and its height is decreased by 25 percent. The volume of the cylinder',
  choices: ['decreases by 10%', 'decreases by 5%', 'does not change', 'increases by 8%', 'increases by 15%'], answer: 'D',
  explanation: {
    steps: ['V = πr^2h, so the radius counts twice.', 'New volume factor: 1.2 × 1.2 × 0.75 = 1.08.', 'The volume increases by 8%.'],
    fastMethod: '1.44 × ¾ = 1.08.',
    takeaway: 'Square the radius factor before you multiply by the height factor.'
  },
  choiceExplanations: {
    A: 'Wrong. Uses 1.2 × 0.75 = 0.90: the radius must be squared.',
    B: 'Wrong. Subtracts the percents, 20 − 25.',
    C: 'Wrong. The factors do not multiply to 1.',
    D: 'Correct. 1.44 × 0.75.',
    E: 'Wrong. Computes 20 + 20 − 25; percents cannot be added.'
  },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 80
},
{
  id: 'Q-GEO-0043', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  stem: 'A right circular cylinder with radius 4 centimeters is partly filled with water. A solid metal ball of radius 3 centimeters is placed in the cylinder and is completely covered by the water, and no water spills. By how many centimeters does the water level rise? (The volume of a sphere of radius r is \\frac{4}{3}πr^3.) Give your answer as a decimal.', unitAfter: 'centimeters', answer: 2.25,
  explanation: {
    steps: ['Volume of the ball: 4/3 × π × 27 = 36π.', 'The water rises by a cylinder of the same volume: π × 4^2 × h = 16πh.', '16πh = 36π, so h = 2.25.'],
    fastMethod: 'Divide the ball\'s volume by the area of the base: 36/16.',
    takeaway: 'Rise = volume put in ÷ area of the base.'
  },
  choiceExplanations: { correct: '36π ÷ 16π = 2.25.', commonWrong: '9 divides by 4 without squaring the radius. 6 is the ball\'s diameter.' },
  likelyMistakeTags: ['Wrong setup', 'Formula recall'], targetTimeSec: 105
},
{
  id: 'Q-GEO-0044', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'qc', difficulty: 5, trap: false, trapType: null,
  stem: 'A rectangular box has a volume of 24, and the length of each edge is an integer.',
  quantityA: 'The surface area of the box', quantityB: '52', answer: 'D',
  explanation: {
    steps: ['List the edges with product 24: (1, 1, 24), (1, 2, 12), (1, 3, 8), (1, 4, 6), (2, 2, 6), (2, 3, 4).', 'For 2, 3, 4: 2(6 + 8 + 12) = 52, equal to B.', 'For 1, 1, 24: 2(1 + 24 + 24) = 98, greater than B.'],
    fastMethod: 'Test the box closest to a cube (2, 3, 4) and the longest one (1, 1, 24).',
    takeaway: 'For a fixed volume, a box near a cube has the least surface area and a long thin box has more.'
  },
  choiceExplanations: {
    A: 'Wrong. The 2 by 3 by 4 box gives exactly 52.',
    B: 'Wrong. No integer box with volume 24 has a surface area below 52.',
    C: 'Wrong. True only for 2 by 3 by 4.',
    D: 'Correct. The areas can be equal, or A can be greater.'
  },
  likelyMistakeTags: ['Concept gap', 'Fraction/zero case skipped'], targetTimeSec: 105
},
{
  id: 'Q-GEO-0045', section: 'quant', domain: 'geometry', subtopic: 'solids', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A right circular cone and a right circular cylinder have equal volumes and equal heights. What is the ratio of the radius of the cone to the radius of the cylinder? (The volume of a cone is \\frac{1}{3}πr^2h.)',
  choices: ['\\frac{1}{3}', '\\frac{√3}{3}', '√3', '3', '9'], answer: 'C',
  explanation: {
    steps: ['Let the radii be c (cone) and y (cylinder), with height h.', '⅓πc^2h = πy^2h, so c^2 = 3y^2.', 'c/y = √3.'],
    fastMethod: 'The cone needs 3 times the base area, so its radius is √3 times as long.',
    takeaway: 'Area factor k means length factor √k.'
  },
  choiceExplanations: {
    A: 'Wrong. The ⅓ belongs to volume, and the cone must be wider, not narrower.',
    B: 'Wrong. This is cylinder to cone, the reverse.',
    C: 'Correct. (c/y)^2 = 3.',
    D: 'Wrong. 3 is the ratio of the base areas.',
    E: 'Wrong. Squares 3 instead of taking its root.'
  },
  likelyMistakeTags: ['Misread constraint', 'Algebra slip'], targetTimeSec: 85
},
{
  id: 'Q-GEO-0046', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'numeric', difficulty: 5, trap: false, trapType: null,
  stem: 'The sum of the measures of the interior angles of a certain convex polygon is 1,800°. How many diagonals does the polygon have? (A diagonal joins two vertices that are not next to each other.)', answer: 54,
  explanation: {
    steps: ['(n − 2) × 180 = 1,800, so n − 2 = 10 and n = 12.', 'Each vertex joins 12 − 3 = 9 others by a diagonal.', '12 × 9 counts every diagonal twice, so there are 108 ÷ 2 = 54.'],
    fastMethod: 'Pairs of vertices minus sides: 66 − 12 = 54.',
    takeaway: 'Diagonals of an n-sided polygon: n(n − 3)/2.'
  },
  choiceExplanations: { correct: '12 × 9 ÷ 2 = 54.', commonWrong: '108 counts each diagonal twice. 66 also counts the 12 sides. 35 comes from using n = 10.' },
  likelyMistakeTags: ['Formula recall', 'Concept gap'], targetTimeSec: 100
},
{
  id: 'Q-GEO-0047', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'mc-single', difficulty: 4, trap: false, trapType: null,
  stem: 'A parallelogram has sides of length 10 and 6, and one of its angles measures 150°. What is the area of the parallelogram?',
  choices: ['15', '30', '30√2', '30√3', '60'], answer: 'B',
  explanation: {
    steps: ['The angle next to 150° is 30°.', 'Drop a height onto the side of length 10. It is opposite 30° in a right triangle with hypotenuse 6, so it is 3.', 'Area = 10 × 3 = 30.'],
    fastMethod: 'A 30° angle halves the slanted side: height 3, area 30.',
    takeaway: 'The height of a parallelogram is not the slanted side. Use the special triangle.'
  },
  choiceExplanations: {
    A: 'Wrong. Takes an extra ½, as for a triangle.',
    B: 'Correct. 10 × 3.',
    C: 'Wrong. That is the area for a 45° angle.',
    D: 'Wrong. That is the area for a 60° angle.',
    E: 'Wrong. Multiplies the sides, which is right only for a rectangle.'
  },
  likelyMistakeTags: ['Formula recall', 'Wrong setup'], targetTimeSec: 85
},
{
  id: 'Q-GEO-0048', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'mc-multi', difficulty: 4, trap: false, trapType: null,
  stem: 'The sides of a rectangle have integer lengths, and the area of the rectangle is 48. Which of the following could be the perimeter of the rectangle? Indicate all such perimeters.',
  choices: ['24', '28', '32', '36', '38', '52'], answer: ['B', 'C', 'E', 'F'],
  explanation: {
    steps: ['Factor pairs of 48: 1 × 48, 2 × 24, 3 × 16, 4 × 12, 6 × 8.', 'Perimeters: 98, 52, 38, 32, 28.', 'So 28, 32, 38 and 52 are possible.'],
    fastMethod: 'Halve each choice and look for two factors of 48 with that sum.',
    takeaway: 'List every factor pair in order, starting with 1.'
  },
  choiceExplanations: {
    A: 'Wrong. The smallest perimeter is 28, from 6 × 8.',
    B: 'Correct. 6 × 8.',
    C: 'Correct. 4 × 12.',
    D: 'Wrong. No factor pair of 48 adds to 18.',
    E: 'Correct. 3 × 16.',
    F: 'Correct. 2 × 24.'
  },
  likelyMistakeTags: ['Misread constraint', 'Arithmetic slip'], targetTimeSec: 95
},
{
  id: 'Q-GEO-0049', section: 'quant', domain: 'geometry', subtopic: 'lines-angles', format: 'numeric', difficulty: 4, trap: false, trapType: null,
  stem: 'In triangle ABC, angle A measures 2x degrees and angle B measures (3x + 10) degrees. The exterior angle of the triangle at C measures 130 degrees. What is the measure, in degrees, of angle B?', unitAfter: 'degrees', answer: 82,
  explanation: {
    steps: ['An exterior angle equals the sum of the two interior angles that are not next to it: 2x + 3x + 10 = 130.', '5x = 120, so x = 24.', 'Angle B = 3 × 24 + 10 = 82.'],
    fastMethod: 'Use the exterior angle rule to skip angle C.',
    takeaway: 'Exterior angle = sum of the two remote interior angles.'
  },
  choiceExplanations: { correct: '48 + 82 = 130.', commonWrong: '24 is x, 48 is angle A and 50 is angle C.' },
  likelyMistakeTags: ['Misread constraint', 'Algebra slip'], targetTimeSec: 80
},
{
  id: 'Q-GEO-0050', section: 'quant', domain: 'geometry', subtopic: 'lines-angles', format: 'qc', difficulty: 4, trap: false, trapType: null, mentalMath: true,
  stem: 'A clock with an hour hand and a minute hand shows exactly 3:30.',
  quantityA: 'The measure, in degrees, of the smaller angle between the two hands', quantityB: '90', answer: 'B',
  explanation: {
    steps: ['The minute hand points at 6, which is 180° from 12.', 'The hour hand is halfway between 3 and 4: 3.5 × 30° = 105° from 12.', 'The angle between them is 180° − 105° = 75°.'],
    fastMethod: 'From 3 to 6 is 90°, but the hour hand has already moved 15° past 3.',
    takeaway: 'The hour hand moves too: half a degree each minute.'
  },
  choiceExplanations: {
    A: 'Wrong. The hour hand has moved toward the minute hand, so the angle is below 90°.',
    B: 'Correct. 75 < 90.',
    C: 'Wrong. That treats the hour hand as if it still pointed at 3.',
    D: 'Wrong. The time fixes both hands.'
  },
  likelyMistakeTags: ['Fraction/zero case skipped', 'Wrong setup'], targetTimeSec: 70
},
{
  id: 'Q-GEO-0051', section: 'quant', domain: 'geometry', subtopic: 'not-to-scale', format: 'qc', difficulty: 4, trap: false, trapType: null,
  figure: '<svg viewBox="0 0 170 160" width="170" role="img" aria-label="Quadrilateral ABCD drawn to look like a square, each side labeled 5"><rect x="35" y="25" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2"/><text x="20" y="22">A</text><text x="140" y="22">B</text><text x="140" y="142">C</text><text x="20" y="142">D</text><text x="81" y="18">5</text><text x="142" y="80">5</text><text x="81" y="144">5</text><text x="20" y="80">5</text></svg>',
  figureNote: 'Note: Figure not drawn to scale.',
  stem: 'In quadrilateral ABCD, all four sides have length 5.',
  quantityA: 'The area of ABCD', quantityB: '25', answer: 'D',
  explanation: {
    steps: ['Four equal sides make a rhombus, not necessarily a square.', 'If the angles are 90°, the area is 25.', 'If the rhombus is squashed, the height drops below 5 and the area drops below 25.'],
    fastMethod: 'Lean the square over: the sides stay 5, but the area shrinks.',
    takeaway: 'Do not trust a right angle that is only drawn. It must be marked or stated.'
  },
  choiceExplanations: {
    A: 'Wrong. The area can never be greater than 25.',
    B: 'Wrong. A square is allowed, and its area is exactly 25.',
    C: 'Wrong. True only if the angles are right angles.',
    D: 'Correct. The area can be 25 or anything between 0 and 25.'
  },
  likelyMistakeTags: ['Concept gap', 'Misread constraint'], targetTimeSec: 65
},
{
  id: 'Q-GEO-0052', section: 'quant', domain: 'geometry', subtopic: 'polygons', format: 'numeric-fraction', difficulty: 3, trap: false, trapType: null,
  stem: 'The midpoints of the sides of a square are joined to form a second square. The midpoints of the sides of the second square are joined to form a third square. The area of the third square is what fraction of the area of the first square?', answer: { num: 1, den: 4 },
  explanation: {
    steps: ['Let the first square have side 4, so its area is 16.', 'The second square has sides √(2^2 + 2^2) = √8 and area 8.', 'Each step halves the area, so the third square has area 4.', '4/16 = 1/4.'],
    fastMethod: 'Joining midpoints cuts off four corners that make up half of the square. Half of a half is ¼.',
    takeaway: 'Joining the midpoints of a square halves its area.'
  },
  choiceExplanations: { correct: '½ × ½ = ¼.', commonWrong: '1/2 is the second square, and 1/16 squares the ratio one time too many.' },
  likelyMistakeTags: ['Misread constraint', 'Concept gap'], targetTimeSec: 80
}
);
