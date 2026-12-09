/* data/resources.js — legitimate free (and a few clearly-marked paid) GRE resources.
   Links checked December 2026. The app never copies questions from these sources; use them
   for calibration (official ETS) or extra practice. Edit this list without touching app code. */
window.GRE = window.GRE || {};
GRE.resourcesChecked = 'December 2026';
GRE.resources = [
  { group: 'Official ETS (the real calibration)', items: [
    { name: 'POWERPREP Online practice tests', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html', cost: 'Free (2 tests)', what: 'Two full-length official practice tests that use the same software and section-adaptive format as the real test. Sign in with a free ETS account. Save them for the mock phase; take one as an optional second baseline early on.', when: 'Day 2 (optional baseline) and the mock weeks' },
    { name: 'POWERPREP PLUS Online', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/powerprep.html', cost: 'Paid (about $45 per test)', what: 'Additional official full tests with scored essays. Only worth buying for the final weeks once the two free tests are used.', when: 'Optional, mock weeks' },
    { name: 'GRE Mini Quiz', url: 'https://www.ets.org/gre/gre-mini-quiz.html', cost: 'Free', what: 'A short official quiz (about 10 questions) to see real question phrasing.', when: 'Week 1' },
    { name: 'Math Review (PDF)', url: 'https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-math-review.pdf', cost: 'Free', what: 'The official review of every Quant topic, with worked examples and exercises. The best free source for filling a concept gap the Error Log shows.', when: 'Foundations, alongside each Learn module' },
    { name: 'Mathematical Conventions (PDF)', url: 'https://www.ets.org/content/dam/ets-org/pdfs/gre/gre-math-conventions.pdf', cost: 'Free', what: 'How the GRE uses notation and figures (what "not drawn to scale" allows, how numbers and sets are written). Read once; it prevents misread-constraint errors.', when: 'Week 1' },
    { name: 'Khan Academy videos mapped to the Math Review', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/khan-prep-videos.html', cost: 'Free', what: 'ETS\'s table linking each Math Review section to free Khan Academy videos. Use it when a lesson here is not enough and you want a video.', when: 'Any time a Quant topic stays under 80%' },
    { name: 'Analytical Writing: Issue task, topic pool and scored sample essays', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/content/analytical-writing/issue.html', cost: 'Free', what: 'The published pool of Issue topics (the real test draws from it) and sample essays at each score with rater commentary.', when: 'Outline practice and timed essays' },
    { name: 'Test structure overview', url: 'https://www.ets.org/gre/test-takers/general-test/prepare/test-structure.html', cost: 'Free', what: 'Official description of the current shorter test: sections, timing and order.', when: 'Before your first timed section' },
    { name: 'All official prep materials', url: 'https://www.ets.org/gre/test-takers/general-test/prepare.html', cost: 'Free and paid', what: 'ETS\'s hub: sample questions by section, the Official Guide and official Verbal/Quant practice books (paid), and accessible-format materials.', when: 'Reference' }
  ] },
  { group: 'Free practice from other providers', items: [
    { name: 'Khan Academy', url: 'https://www.khanacademy.org/', cost: 'Free', what: 'General math courses (pre-algebra to statistics). Not GRE-specific, but excellent for rebuilding a weak foundation topic.', when: 'Concept gaps' },
    { name: 'GregMat', url: 'https://www.gregmat.com/', cost: 'Free account; GregMat+ $11.99/month (Dec 2026)', what: 'Free full-length practice test, a free day-by-day study plan, "Vocab Mountain", and many free strategy videos on the YouTube channel (youtube.com/@gregmattesting).', when: 'Strategy videos and extra vocab' },
    { name: 'Magoosh vocabulary flashcards', url: 'https://gre.magoosh.com/flashcards/vocabulary', cost: 'Free', what: 'About 1,000 GRE words as online flashcards. A second deck if you finish the one here.', when: 'Vocab, any phase' },
    { name: 'Magoosh free practice test', url: 'https://gre.magoosh.com/practice_tests/free', cost: 'Free', what: 'A free full-length practice test with explanations.', when: 'Extra mock if you run out of official tests' },
    { name: 'Manhattan Prep free practice test', url: 'https://www.manhattanprep.com/gre/free-gre-practice-test/', cost: 'Free with an account', what: 'One free full-length adaptive test plus free flashcards. Known for being harder than the real Quant; good for stamina, not for predicting your score.', when: 'Mock phase, optional' }
  ] },
  { group: 'Community', items: [
    { name: 'r/GRE on Reddit', url: 'https://www.reddit.com/r/GRE/', cost: 'Free', what: 'Debriefs from recent test takers, study plans and resource reviews. Treat score claims with care.', when: 'Any time' }
  ] }
];
GRE.resourceNotes = [
  'Official ETS material is the only reliable score predictor. Third-party tests are useful practice, but their scores are often lower (Manhattan) or calibrated differently.',
  'Save the two free POWERPREP tests for the mock phase so they are fresh when they matter most.',
  'Log every miss from outside material in the Error Log ("Log a miss from official ETS material") so your mistake patterns include it.',
  'This app writes all of its questions originally; it never copies questions from ETS or commercial courses.'
];
