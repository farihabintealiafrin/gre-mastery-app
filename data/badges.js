/* data/badges.js — badge definitions. metric names are computed in GRE.State.checkBadges. */
window.GRE = window.GRE || {};
GRE.badges = [
  { id: 'first-steps', icon: '🌱', name: 'First Steps', desc: 'Answer 10 questions correctly.', metric: 'correct', count: 10 },
  { id: 'century', icon: '💯', name: 'Century', desc: 'Answer 100 questions correctly.', metric: 'correct', count: 100 },
  { id: 'trap-spotter', icon: '🪤', name: 'Trap Spotter', desc: 'Answer 10 trap QC questions correctly.', metric: 'trapCorrect', count: 10 },
  { id: 'trap-master', icon: '🦅', name: 'Trap Master', desc: 'Answer 30 trap questions correctly.', metric: 'trapCorrect', count: 30 },
  { id: 'level-five', icon: '🏔️', name: 'Level-5 Climber', desc: 'Answer 25 difficulty 4–5 questions correctly.', metric: 'hardCorrect', count: 25 },
  { id: 'speedster', icon: '⚡', name: 'Speedster', desc: '50 correct answers under target time.', metric: 'fastCorrect', count: 50 },
  { id: 'streak-7', icon: '🔥', name: 'One-Week Streak', desc: 'Study 7 days in a row.', metric: 'streak', count: 7 },
  { id: 'streak-30', icon: '🌋', name: 'Thirty-Day Streak', desc: 'Study 30 days in a row.', metric: 'streak', count: 30 },
  { id: 'honest-logger', icon: '🏷️', name: 'Honest Logger', desc: 'Tag 25 misses with a mistake reason.', metric: 'tagged', count: 25 },
  { id: 'redeemer', icon: '🔁', name: 'Redeemer', desc: 'Redo 10 missed questions correctly.', metric: 'redo', count: 10 },
  { id: 'word-collector', icon: '📚', name: 'Word Collector', desc: 'Start 300 vocab words in SRS.', metric: 'wordsSeen', count: 300 },
  { id: 'word-master', icon: '🧠', name: 'Word Master', desc: '200 words reach a 3-week interval.', metric: 'words', count: 200 },
  { id: 'nuance-ninja', icon: '🎯', name: 'Nuance Ninja', desc: 'Get 60 nuance or confusable items right.', metric: 'nuance', count: 60 },
  { id: 'essayist', icon: '✍️', name: 'Essayist', desc: 'Write 5 timed AWA essays.', metric: 'essays', count: 5 },
  { id: 'scholar', icon: '🎓', name: 'Scholar', desc: 'Read 20 lessons.', metric: 'lessons', count: 20 },
  { id: 'section-runner', icon: '⏱️', name: 'Section Runner', desc: 'Finish 10 timed sections.', metric: 'sections', count: 10 },
  { id: 'baseline', icon: '📍', name: 'Baseline Set', desc: 'Finish the diagnostic.', metric: 'diagnostic', count: 1 },
  { id: 'mock-veteran', icon: '🏁', name: 'Mock Veteran', desc: 'Finish 2 full in-app simulations.', metric: 'mocks', count: 2 }
];
