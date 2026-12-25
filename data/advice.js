/* data/advice.js — text for the Advice page: what helps, what does not, and where to study with others.
   General advice for any learner; nothing personal. `next` items are chosen by js/advice.js from the
   learner's own progress (the `when` key names a test there). Links checked December 2026. */
window.GRE = window.GRE || {};
GRE.advice = {
  checked: 'December 2026',
  next: [
    { when: 'noDiagnostic', text: 'Take the 20-question diagnostic. Without a baseline, you are guessing what to study.', link: '#/plan/diagnostic', label: 'Start' },
    { when: 'reviewDue', text: 'Do your weekly mistake review. It is the best 15 minutes of the week.', link: '#/errors/review', label: 'Review' },
    { when: 'untagged', text: 'Tag your untagged misses while you still remember why you missed them.', link: '#/errors', label: 'Tag' },
    { when: 'retry', text: 'Clear your retry queue. Getting an old miss right today proves you learned it.', link: '#/errors', label: 'Retry' },
    { when: 'vocabDue', text: 'Your vocab reviews are piling up. Clear them before you add new words.', link: '#/vocab/quiz?scope=due', label: 'Quiz' },
    { when: 'officialMock', text: 'Your test is within five weeks and no official mock score is logged. Take a free POWERPREP test this week.', link: '#/resources', label: 'Find it' },
    { when: 'noTiming', text: 'You have practised without a clock so far. Try one exact section to see your real pace.', link: '#/simulator', label: 'Time it' },
    { when: 'noEssay', text: 'Write one timed essay. Most people leave writing until it is too late to improve.', link: '#/awa/write', label: 'Write' },
    { when: 'noTestDate', text: 'Pick a test date, even a provisional one. The plan and vocab reviews then time themselves to it.', link: '#/progress', label: 'Set it' },
    { when: 'always', text: 'You are on track. Follow today\'s plan and stop when it is done.', link: '#/plan', label: 'Open plan' }
  ],
  groups: [
    { title: 'What helps most', kind: 'good', items: [
      { t: 'Test yourself instead of rereading', d: 'In a well-known review of ten study methods, self-testing and spreading practice over time came out on top. Rereading and highlighting came out near the bottom.', url: 'https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html', src: 'Association for Psychological Science' },
      { t: 'Spend as long on review as on the questions', d: 'A set you never review mostly shows what you already knew. For each miss, find the exact line where it went wrong and write what you will do next time.', link: '#/errors', label: 'Error Log' },
      { t: 'Redo misses days later, not minutes later', d: 'Solving it right after reading the answer only shows you can remember the answer.', link: '#/errors', label: 'Retry queue' },
      { t: 'Accuracy first, then speed', d: 'Get a topic right without a clock, then time it. Timing something you cannot do yet only teaches you to guess faster.', link: '#/practice', label: 'Practice' },
      { t: 'Short daily sessions', d: 'Ninety minutes a day beats one ten-hour Sunday, especially for vocab. Keep one lighter day a week.', link: '#/plan', label: 'Plan' },
      { t: 'Use official questions to judge your level', d: 'Only ETS writes real GRE questions. Practise anywhere, but trust POWERPREP for your score.', link: '#/resources', label: 'Free resources' }
    ] },
    { title: 'What does not help', kind: 'bad', items: [
      { t: 'Collecting resources', d: 'One main course, one question source and official tests are enough. A sixth book will not fix a mistake you have not looked at.' },
      { t: 'Counting questions', d: 'Five hundred rushed questions repeat the same mistakes five hundred times. Count mistakes fixed.' },
      { t: 'Memorising words without sentences', d: 'The test asks which word fits, not what it means. Learn the tone and one example with each word.', link: '#/vocab/nuance', label: 'Nuance drill' },
      { t: 'A mock test every few days', d: 'Mocks measure; they do not teach. Take one, spend a full day reviewing it, then drill what it showed.' },
      { t: 'Using up the official tests early', d: 'There are only two free ones. Keep at least one for the last month.' },
      { t: 'Finishing one hard question at any cost', d: 'Every question in a section counts the same. Three minutes on one can cost you two easier ones.' },
      { t: 'Cramming the night before', d: 'You will not learn much, and tiredness costs careless points. Sleep instead.' }
    ] },
    { title: 'Aiming for 165+ in Quant', kind: 'info', items: [
      { t: 'Hunt careless mistakes, not harder maths', d: 'At this level most lost points are questions you could do. Watch the "avoidable" number in your Error Log.', link: '#/errors', label: 'Mistake patterns' },
      { t: 'Protect the first section', d: 'Doing well there gives you the harder second section, which you need for a top score. Recheck Quantitative Comparison answers before you submit.' },
      { t: 'Say what the question asks before you answer', d: 'Look for "integer", "positive", "distinct" and "except" one last time. It takes five seconds.' },
      { t: 'Try zero, negatives and fractions', d: 'Run 0, 1, −1, ½, −½ and 10 on every comparison with a variable.', link: '#/practice?go=1&mode=learn&trap=1&format=qc&count=15&title=QC%20trap%20set', label: 'Trap set' }
    ] },
    { title: 'Aiming for 160+ in Verbal', kind: 'info', items: [
      { t: 'Fill the blank in your own words first', d: 'Then look at the choices. It stops a familiar-sounding wrong word from pulling you in.', link: '#/learn?s=verbal', label: 'Verbal lessons' },
      { t: 'Prove every reading answer', d: 'Point to the line that supports it. If you cannot, the answer goes too far.' },
      { t: 'Read difficult prose for ten minutes a day', d: 'Science, history or arts essays in serious magazines. After each paragraph, say its point in one sentence.' },
      { t: 'Start vocab on day one', d: 'It is the slowest part to build and the easiest to spread out.', link: '#/vocab/quiz', label: 'Quizzer' }
    ] },
    { title: 'Booking and test day', kind: 'info', items: [
      { t: 'Book early enough to retake', d: 'You can take the GRE once every 21 days, up to five times in any 12 months. Leave at least a month before your first application deadline.', url: 'https://www.ets.org/gre/test-takers/schedule.html', src: 'ETS' },
      { t: 'One bad day is not final', d: 'ScoreSelect lets you choose which test scores schools see. Check whether your programmes ask for all of them.', url: 'https://www.ets.org/gre/test-takers/general-test/scores/send-scores.html', src: 'ETS' },
      { t: 'Rehearse at your real test time', d: 'Do your last two mocks at the same hour, in one sitting, with no phone.', link: '#/simulator', label: 'Simulator' },
      { t: 'Never leave a blank', d: 'Wrong answers cost nothing, so guess and move on.' }
    ] }
  ],
  together: {
    title: 'Study with other people',
    intro: 'Company helps you start and keep going. It does not replace solving things alone first.',
    places: [
      { name: 'Focusmate', url: 'https://www.focusmate.com/', cost: '3 free sessions a week', video: 'One-to-one video call', d: 'Book 25, 50 or 75 minutes. You are paired with someone, each say your goal, work quietly, and check in at the end. Best if you struggle to start.' },
      { name: 'StudyStream', url: 'https://www.studystream.live/', cost: 'Free to join, some limits', video: 'Group video rooms', d: 'Rooms open all day where everyone studies with cameras on and microphones off. StudyTogether has now joined it. Best for long quiet sessions.' },
      { name: 'r/GRE on Reddit', url: 'https://www.reddit.com/r/GRE/', cost: 'Free', video: 'Meet partners by post', d: 'The place to look for a GRE partner with a similar date and target, then set up your own call.' }
    ],
    recipeTitle: 'A 60-minute GRE call that works',
    recipe: ['5 minutes: each person says one goal.', '20 minutes: same timed set, cameras on, microphones off.', '25 minutes: explain your misses to each other. If you cannot explain it, you have not fixed it.', '10 minutes: quiz each other on ten words and agree the next call.'],
    note: 'Keep groups to two to four people near your level. With strangers, share your study goal and nothing personal.'
  }
};
