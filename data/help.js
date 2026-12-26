/* data/help.js — text for the Help page. */
window.GRE = window.GRE || {};
GRE.helpContent = {
  sections: [
    { title: 'The current GRE at a glance',
      body: 'Total time is about 1 hour 58 minutes with no scheduled breaks. Scores: Verbal 130–170, Quant 130–170 (1-point steps), Writing 0–6 (half-point steps).',
      list: [
        '**Analytical Writing**: one "Analyze an Issue" task, 30 minutes, always first.',
        '**Verbal Reasoning**: Section 1 = 12 questions / 18 minutes; Section 2 = 15 questions / 23 minutes (≈1:30 per question).',
        '**Quantitative Reasoning**: Section 1 = 12 questions / 21 minutes; Section 2 = 15 questions / 26 minutes (≈1:45 per question).',
        '**Section-level adaptive**: Section 1 of each measure is average difficulty. Your Section 1 performance decides whether Section 2 is easier or harder. In this app, 65%+ in Section 1 sends you to the harder pool.',
        'Inside a section you can skip, go back, change answers, mark questions and use the Review screen. The Quant sections give you a basic on-screen calculator.'
      ] },
    { title: 'Test Mode buttons and shortcuts',
      body: 'Test Mode mirrors the real screen: section name, "Question X of N", a countdown you can hide, and buttons for Mark, Review, Back, Next, Help and Calculator (Quant only). You get no feedback until you submit the section.',
      list: [
        '<kbd>N</kbd> Next · <kbd>B</kbd> Back · <kbd>M</kbd> Mark / unmark · <kbd>R</kbd> Review screen (shortcuts are off while you type in a box).',
        'You get a warning at 5:00 and 1:00 remaining; at 0:00 the section is submitted automatically.',
        '"Select all that apply" questions use square checkboxes and give no partial credit.',
        'Sentence Equivalence: pick exactly two. Text Completion: one choice per blank; no partial credit.',
        'Numeric entry: type an integer or decimal. Fraction entry has two boxes; fractions need not be reduced (3/6 is accepted for ½).',
        '"I guessed" toggle: tick it whenever you were not sure. Guessed questions go to your error log even when correct.'
      ] },
    { title: 'Calculator',
      body: 'A basic GRE-style calculator: digits, + − × ÷, decimal, √, ±, parentheses, memory (MR, MC, M+), C (clear all) and CE (clear entry). It follows the order of operations, shows up to 8 digits and gives an error on division by zero. **Transfer Display** copies the result into a numeric-entry box (enabled only on numeric-entry questions). Drag it by its title bar. Keyboard: digits, + - * /, ( ), Enter, Backspace, Esc.',
      list: ['The app counts how often you open the calculator on each question. On easy mental-math questions you get a "Could you do this by hand faster?" nudge. Analytics flag calculator overuse.'] },
    { title: 'The pacing engine',
      body: 'A silent timer records your time on every question in every mode. Benchmarks: Quant ≈1:45, Verbal ≈1:30 (TC/SE ≈1:00, RC ≈1:45–2:00 including reading).',
      list: [
        '**2-minute rule**: past 2:00 on a question a small prompt asks "Flag it and move on?". The app records whether you moved on. Change the threshold in Progress/Backup → Settings.',
        'After each set: time vs benchmark chart, time sinks (over 2× benchmark), and an accuracy-vs-time grid: fast & wrong = careless, slow & right = needs speed, slow & wrong = concept gap.'
      ] },
    { title: 'Section strategy: Section 1 first, three passes',
      body: 'Each measure is adaptive by section: how well you do in Section 1 decides whether Section 2 is the easier or the harder version, and only the harder version reaches the top of the 130–170 scale. So **Section 1 accuracy matters most**: slow down there, re-check QC cases and reread TC sentences before you submit. ETS does not publish the exact cut-off (numbers quoted online are estimates; the app uses 65%).',
      list: [
        '**Pass 1**: go through the whole section answering everything you can do with confidence (about 1 minute each). Anything that will take more than about 2 minutes: pick a provisional answer, Mark it and move on.',
        '**Pass 2**: open the Review screen and return to the marked questions, easiest-looking first.',
        '**Pass 3** (last 1–2 minutes): make sure no question is blank. There is no penalty for wrong answers, so a blank is always a lost point.',
        'Every question in a section is worth the same. A hard question you skip costs no more than an easy one you rush and miss.',
        'Use the calculator only when arithmetic is truly messy; estimation and number sense are faster on most GRE questions.'
      ] },
    { title: 'My books and calibration',
      body: 'Tick the prep books you own in **Progress → Settings → My books** (or at first-run setup). The plan then adds "Book" tasks naming the chapter to do on that day: a drill-book chapter for each Quant topic, the matching ETS Math Review section, ETS practice-question chapters as calibration, verbal method chapters, and mixed sets in the mock weeks. Nothing from the books is copied into the app. Log every book or ETS miss under **Error Log → Log a miss from official ETS material or a book** so it shows up in your mistake patterns. Pre-2023 books are marked: skip their Argument-essay chapters and ignore their old section lengths and timings.' },
    { title: 'Feedback',
      body: 'The **Feedback** page (and "Report a problem with this question" under each explanation) turns your comment into a public GitHub issue on the app\'s repository, so the person who shared the app sees it. You need a free GitHub account to post; otherwise use **Copy text** and send it to them directly. Leave out anything private.' },
    { title: 'Error log and mistake tags',
      body: 'Every miss and every "I guessed" question goes to the Error Log. Tag each one in one or two clicks with WHY it happened. The Error Log shows your top 3 mistake tags over the last 10/25/50 misses with a concrete fix, and a retry queue: each miss comes back after 3 days and again 7 days later. ★ marks reasons your timing or answer points to. Mistake patterns show where each reason happens and how many misses were avoidable.' },
    { title: 'Weekly mistake review',
      body: 'Once a week the app prompts you on the Dashboard, Plan, Practice and Error Log pages. The review takes about 15 minutes: tag what is left, find the pattern, redo the misses, set one rule for next week. The rule stays on your dashboard and shows when you start a practice set. Choose the day in the Error Log, or press **Add to my calendar** for a reminder when the app is closed.' },
    { title: 'Vocab quizzer and your own word groups',
      body: 'One spaced-repetition deck, three ways to answer: pick the meaning, flip and grade, or type the word. New words are shown once before you are tested. With a test date set, every word comes back at least once in the last 10 days.',
      list: ['<kbd>Enter</kbd> starts. <kbd>1</kbd>–<kbd>4</kbd> answer or grade, <kbd>Space</kbd> flips or continues, <kbd>U</kbd> undoes, <kbd>E</kbd> adds a memory hook, <kbd>Esc</kbd> finishes.',
        '**My words**: paste a GregMat group or any other list, one word per line. The quizzer teaches your groups first, then the app\'s words. Your lists stay in this browser and your backup.',
        'Drilling a group early is safe: right answers do not change the schedule, forgotten words reset.'] },
    { title: 'App vs official ETS material',
      body: '**App = build mastery and error-free habits; ETS = calibrate on exact phrasing and difficulty.** All questions here are original. Use the ETS Official Guide and PowerPrep Online tests where the plan marks them (ETS tag). Enter your PowerPrep scores on the Simulator page so your score history is in one place.' },
    { title: 'Setup, plan length and themes',
      body: 'On first open the app asks for a plan length (1 to 6 months), a start date, an optional test date and optional target scores. Change any of these in **Progress → Settings**, or the plan length and start date on the Plan page; ticked tasks are kept by day number. The ◐ button in the top bar cycles through 10 colour themes; pick one directly in Settings.' },
    { title: 'Tools and free resources',
      body: '**Tools** has a printable formula sheet (tick "Hide notes" to self-test), a 3-minute mental-math sprint, search across lessons, words and questions, and your saved questions (press ☆ Save for later under any explanation in learning mode). **Free resources** links to the official ETS material (2 free POWERPREP tests, Math Review, Issue topic pool) and other free sources, with when to use each.' },
    { title: 'Backups',
      body: 'Progress is stored in this browser\'s localStorage, which disappears if you clear site data or switch browsers. Use Progress/Backup → Export progress at least weekly (a banner reminds you after 7 days). Import accepts the same file, with Merge or Replace.' },
    { title: 'Test-day checklist',
      body: 'Read this two days before the test.', list: [
        'The day before: no full mock. Light vocab only, then rest. Check the test-centre address (or home-test setup), travel time and start time.',
        'Bring an accepted, valid photo ID whose name matches your registration exactly. Check the current ETS ID and test-day rules for your country before you go.',
        'Arrive early. Eat beforehand and bring water for outside the room: there are no scheduled breaks in the shorter GRE (about 1 h 58 min).',
        'Order: Analytical Writing (30 min) first, then the Verbal and Quant sections (12 Q / 18 min and 15 Q / 23 min Verbal; 12 Q / 21 min and 15 Q / 26 min Quant).',
        'AWA: 5 plan / 22 write / 3 proofread. Qualified thesis, specific examples, a concession.',
        'Quant: test 0, 1, −1, ½, −½, 10 on every QC with variables; underline constraints; estimate before using the calculator.',
        'Verbal: predict before reading choices; check both SE answers give the same meaning; reject extreme RC answers.',
        'Pacing: past about 2:00, mark and move on. Never leave a question blank: there is no penalty for guessing.'
      ] },
    { title: 'Scoring estimates',
      body: 'Simulator scores are rough estimates from raw accuracy and the Section 2 difficulty pool. They are for tracking trends only. PowerPrep Online scores are the best predictor of your real score.' }
  ]
};
