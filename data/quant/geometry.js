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
}
);
