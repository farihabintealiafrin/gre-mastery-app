/* data/books.js — prep books a learner may own, and where each fits in the study plan.
   Only titles, chapter names and section numbers are listed here (as in any study guide's
   reading list). No questions, passages or word lists from these books are copied into the app.
   Tick the books you own in Progress → Settings (or at first-run setup); GRE.buildPlan then adds
   "Book" tasks that point to the matching chapter on the right days.
   Order inside each group = priority: the first owned book in a list is the one the plan uses. */
window.GRE = window.GRE || {};

GRE.books = [
  { id: 'ets-og', short: 'ETS Official Guide', title: 'The Official Guide to the GRE General Test (ETS, 3rd ed. or later)', group: 'Official ETS (calibration)', role: 'Calibration: real questions written by the test maker. Use its practice sets in the hard-drill weeks and its practice test(s) in the mock weeks.', warn: 'Editions before the 2023 shorter test include the removed Argument essay and longer sections: use the questions, ignore the old timings.' },
  { id: 'ets-qpq', short: 'ETS Quant Practice Questions', title: 'Official GRE Quantitative Reasoning Practice Questions, Vol. 1 (ETS)', group: 'Official ETS (calibration)', role: 'Calibration for Quant: ch. 3 Arithmetic, ch. 4 Algebra, ch. 5 Geometry, ch. 6 Data Analysis, ch. 7 Mixed Practice Sets, Appendix A Math Review.', warn: '' },
  { id: 'ets-vpq', short: 'ETS Verbal Practice Questions', title: 'Official GRE Verbal Reasoning Practice Questions, 2nd ed. (ETS)', group: 'Official ETS (calibration)', role: 'Calibration for Verbal: ch. 3 Reading Comprehension, ch. 4 Text Completion, ch. 5 Sentence Equivalence (each with Easy / Medium / Hard sets), ch. 6 Mixed Practice Sets.', warn: 'Chapter 7 covers the Argument essay, which was removed from the GRE in 2023. Skip it.' },
  { id: 'ets-mr', short: 'ETS Math Review', title: 'GRE Math Review (free ETS PDF)', group: 'Official ETS (calibration)', role: 'Short official review of every Quant topic, with exercises. Read the matching section before each Quant module.', warn: '' },
  { id: 'm5lb', short: 'Manhattan 5 lb', title: 'Manhattan Prep 5 lb. Book of GRE Practice Problems (4th ed.)', group: 'Drill books', role: 'Best drill book for Quant volume. Its verbal chapters are good extra practice too.', warn: '' },
  { id: 'kpp', short: 'Kaplan Prep Plus', title: 'Kaplan GRE Prep Plus 2024', group: 'Drill books', role: 'Strategy plus practice in the current (shorter) format. Good for method chapters (QC, TC, SE, RC) and its practice test.', warn: 'Chapter 23 (Argument essay) is no longer on the test. Skip it.' },
  { id: 'kmw', short: 'Kaplan Math Workbook', title: 'Kaplan GRE Math Workbook (2018)', group: 'Drill books', role: 'Topic exercises with answer keys; chapter 10 has high-difficulty sets.', warn: 'Pre-2023 edition: section lengths and timings in its practice sets are outdated. The math itself is fine.' },
  { id: 'kvw', short: 'Kaplan Verbal Workbook', title: 'Kaplan GRE Verbal Workbook (2018)', group: 'Drill books', role: 'TC, SE and RC method chapters with practice sets.', warn: 'Pre-2023 edition: skip chapter 8 (Argument essay); section lengths and timings are outdated.' },
  { id: 'magoosh', short: 'Magoosh book', title: 'GRE Prep by Magoosh (2017)', group: 'Drill books', role: 'Readable strategy overview for Quant, Verbal and AWA. Use as a second explanation when a lesson does not click.', warn: 'Pre-2023 format: ignore its section counts, timings and the Argument essay.' },
  { id: 'gmb', short: 'GRE Math Book', title: 'GRE Math Book v0.2 (unofficial PDF)', group: 'Drill books', role: 'Extra worked examples by topic: ch. 1 Arithmetic, ch. 2 Algebra, ch. 3 Geometry, ch. 4 Coordinate Geometry, ch. 5 Data Analysis.', warn: 'Unofficial, author and accuracy unknown: if an answer looks wrong, trust the ETS material.' },
  { id: 'wordsmart', short: 'Word Smart', title: 'Word Smart I / II (Princeton Review)', group: 'Vocabulary', role: 'Extra reading for words that keep coming up. The app\'s flashcards already cover the core GRE list.', warn: 'Older books: some words are rare on today\'s GRE. Prioritise the app\'s list and words you meet in ETS questions.' }
];

/* Where each book fits. Keys match the books above.
   quant[i] matches QUANT_MODULES[i] in data/plan.js (same order). */
GRE.bookMap = {
  quant: [
    /* 0 QC strategy & formats */ { 'kpp': 'ch. 16 Quantitative Comparison (method + practice)', 'kmw': 'ch. 2 Quantitative Comparison', 'magoosh': 'ch. 3, the Quantitative Comparison part', 'ets-mr': '', 'm5lb': '', 'gmb': '' },
    /* 1 primes, divisibility */ { 'm5lb': 'ch. 13 Divisibility & Primes, first half', 'kpp': 'ch. 10 Arithmetic & Number Properties (number properties part)', 'kmw': 'ch. 6 Arithmetic: Number Properties exercises', 'gmb': 'ch. 1 Arithmetic (primes and divisibility)', 'ets-mr': '§1.1 Integers' },
    /* 2 remainders, GCD/LCM */ { 'm5lb': 'ch. 13 Divisibility & Primes, second half (remainders, GCD/LCM)', 'kpp': 'ch. 10 Arithmetic & Number Properties (remainders, factors)', 'kmw': 'ch. 6 Arithmetic: Number Operations exercises', 'gmb': 'ch. 1 Arithmetic (remainders, GCD/LCM)', 'ets-mr': '§1.1 Integers (remainders, multiples)' },
    /* 3 odd/even, signs, abs */ { 'm5lb': 'ch. 15 Number Properties + the absolute-value half of ch. 9', 'kpp': 'ch. 10 Arithmetic & Number Properties (odd/even, signs)', 'kmw': 'ch. 6 Arithmetic: Real Numbers', 'gmb': 'ch. 1 Arithmetic (number line, absolute value)', 'ets-mr': '§1.5 Real Numbers' },
    /* 4 fractions, percents */ { 'm5lb': 'ch. 11 Fractions & Decimals + ch. 12 Percents', 'kpp': 'ch. 11 Ratios & Math Formulas (percents part)', 'kmw': 'ch. 6 Arithmetic: Percents exercises', 'gmb': 'ch. 1 Arithmetic (fractions, percents)', 'ets-mr': '§1.2 Fractions, §1.4 Decimals, §1.7 Percent' },
    /* 5 ratios, exponents */ { 'm5lb': 'ch. 20 Ratios + ch. 14 Exponents & Roots', 'kpp': 'ch. 11 Ratios & Math Formulas (ratios) + ch. 10 (exponents, roots)', 'kmw': 'ch. 6 Arithmetic: Ratios + Powers and Roots exercises', 'gmb': 'ch. 1 Arithmetic (ratios, exponents)', 'ets-mr': '§1.6 Ratio, §1.3 Exponents and Roots, §2.2 Rules of Exponents' },
    /* 6 linear, systems */ { 'm5lb': 'ch. 8 Algebra (linear equations) + ch. 17 Two-Variable Word Problems', 'kpp': 'ch. 12 Algebra (linear equations, systems)', 'kmw': 'ch. 7 Algebra: Solving Linear Equations exercises', 'gmb': 'ch. 2 Algebra (linear equations, systems)', 'ets-mr': '§2.1 Algebraic Expressions, §2.3 Linear Equations' },
    /* 7 quadratics, inequalities */ { 'm5lb': 'ch. 8 Algebra (quadratics) + ch. 9 Inequalities & Absolute Values', 'kpp': 'ch. 12 Algebra (quadratics, inequalities)', 'kmw': 'ch. 7 Algebra: Quadratic Equations + Solving Inequalities exercises', 'gmb': 'ch. 2 Algebra (quadratics, inequalities)', 'ets-mr': '§2.4 Quadratic Equations, §2.5 Linear Inequalities' },
    /* 8 functions, sequences */ { 'm5lb': 'ch. 10 Functions, Formulas & Sequences', 'kpp': 'ch. 12 Algebra (functions, symbolism) + ch. 11 (formulas)', 'kmw': 'ch. 7 Algebra: Functions exercises', 'gmb': 'ch. 2 Algebra (functions)', 'ets-mr': '§2.6 Functions, §2.9 Graphs of Functions' },
    /* 9 coordinate geometry */ { 'm5lb': 'ch. 28 Coordinate Geometry', 'kpp': 'ch. 15 Geometry (coordinate geometry part)', 'kmw': 'ch. 7 Algebra: Coordinate Geometry + Graphs of Functions exercises', 'gmb': 'ch. 4 Coordinate Geometry', 'ets-mr': '§2.8 Coordinate Geometry' },
    /* 10 word problems */ { 'm5lb': 'ch. 16 Word Problems + ch. 18 Rates & Work', 'kpp': 'ch. 12 Algebra (word problems) + ch. 11 (rates, interest)', 'kmw': 'ch. 7 Algebra: Translation into Algebra exercises', 'gmb': 'ch. 2 Algebra (word problems)', 'ets-mr': '§2.7 Applications' },
    /* 11 lines, triangles */ { 'm5lb': 'ch. 27 Triangles', 'kpp': 'ch. 15 Geometry (lines, angles, triangles)', 'kmw': 'ch. 8 Geometry: Lines and Angles + Triangles exercises', 'gmb': 'ch. 3 Geometry (lines, triangles)', 'ets-mr': '§3.1 Lines and Angles, §3.3 Triangles' },
    /* 12 polygons, circles, solids */ { 'm5lb': 'ch. 25 Polygons & Rectangular Solids + ch. 26 Circles & Cylinders', 'kpp': 'ch. 15 Geometry (polygons, circles, solids)', 'kmw': 'ch. 8 Geometry: Polygons, Circles, Multiple Figures, Three-Dimensional Figures', 'gmb': 'ch. 3 Geometry (polygons, circles, solids)', 'ets-mr': '§3.2 Polygons, §3.4 Quadrilaterals, §3.5 Circles, §3.6 Three-Dimensional Figures' },
    /* 13 statistics, SD */ { 'm5lb': 'ch. 21 Averages, Weighted Averages, Median & Mode + ch. 22 Standard Deviation & Normal Distribution', 'kpp': 'ch. 13 Statistics', 'kmw': 'ch. 6 Arithmetic: Averages exercises', 'gmb': 'ch. 5 Data Analysis (statistics)', 'ets-mr': '§4.2 Numerical Methods, §4.5 Distributions of Data' },
    /* 14 weighted avg, sets, counting */ { 'm5lb': 'ch. 23 Probability, Combinatorics & Overlapping Sets (sets and counting parts)', 'kpp': 'ch. 14 Counting', 'kmw': '', 'gmb': 'ch. 5 Data Analysis (counting, sets)', 'ets-mr': '§4.3 Counting Methods' },
    /* 15 probability, DI */ { 'm5lb': 'ch. 23 (probability part) + ch. 24 Data Interpretation', 'kpp': 'ch. 13 Statistics (probability) + ch. 18 Data Interpretation', 'kmw': 'ch. 4 + ch. 9 Data Interpretation', 'gmb': 'ch. 5 Data Analysis (probability, charts)', 'ets-mr': '§4.4 Probability, §4.1 Graphical Methods, §4.6 Data Interpretation Examples' }
  ],
  // Verbal skills: tc, se, rc, arg (argument / logic-based RC)
  verbal: {
    tc: { 'kvw': 'ch. 2 Text Completion', 'kpp': 'ch. 5 Text Completion', 'm5lb': 'ch. 3 Text Completions', 'magoosh': 'ch. 4, the Text Completion part' },
    se: { 'kvw': 'ch. 3 Sentence Equivalence', 'kpp': 'ch. 6 Sentence Equivalence', 'm5lb': 'ch. 4 Sentence Equivalence', 'magoosh': 'ch. 4, the Sentence Equivalence part' },
    rc: { 'kvw': 'ch. 4 Reading Comprehension', 'kpp': 'ch. 7 Reading Comprehension', 'm5lb': 'ch. 5 Reading Comprehension', 'magoosh': 'ch. 4, the Reading Comprehension part' },
    arg: { 'm5lb': 'ch. 6 Logic-Based Reading Comprehension', 'kpp': 'ch. 7 Reading Comprehension (argument questions)', 'kvw': 'ch. 4 Reading Comprehension (logic questions)', 'magoosh': 'ch. 4, the paragraph-argument part' }
  },
  // ETS Quant PQ chapter for each module (calibration, done when a whole content area is finished)
  etsQuantAreaEnd: { 5: 'ch. 3 Arithmetic', 10: 'ch. 4 Algebra', 12: 'ch. 5 Geometry', 15: 'ch. 6 Data Analysis' },
  // Hard-drill extras, rotated through the hard-drill weeks
  hardQuant: {
    'm5lb': ['ch. 19 Variables-in-the-Choices', 'ch. 29 Mixed Geometry', 'ch. 30 Advanced Quant', 'Appendix B: 10 of the 100 Math Drills (mental math)', 'ch. 33 Math Practice Sections: one section, timed'],
    'kmw': ['ch. 10 High-Difficulty Question Sets: one set', 'ch. 5 Quantitative Reasoning Practice: one set'],
    'kpp': ['ch. 17 Problem Solving: practice set', 'ch. 19 Quantitative Reasoning Practice: one set']
  },
  hardVerbal: {
    'kpp': ['ch. 8 Verbal Reasoning Practice Sets: one set'],
    'kvw': ['ch. 5 Verbal Reasoning Practice: one set'],
    'm5lb': ['ch. 32 Verbal Practice Sections: one section, timed']
  },
  awa: { 'kpp': 'ch. 22 The Issue Essay (skip ch. 23)', 'kvw': 'ch. 7 The Issue Essay (skip ch. 8)', 'magoosh': 'ch. 5 Analytical Writing (Issue part only)' },
  vocab: { 'kvw': 'ch. 6 Vocabulary', 'wordsmart': 'one Word Smart chapter: read, then add unknown words that also appear in ETS questions to your notes' }
};
GRE.bookPriority = {
  quantDrill: ['m5lb', 'kmw', 'kpp', 'gmb'],
  quantRead: ['ets-mr'],
  verbal: ['kvw', 'kpp', 'm5lb', 'magoosh'],
  awa: ['kpp', 'kvw', 'magoosh'],
  vocab: ['kvw', 'wordsmart']
};
