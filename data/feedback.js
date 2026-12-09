/* data/feedback.js — where the in-app Feedback page sends comments and suggestions.
   The app has no backend, so feedback becomes a GitHub issue on the repository below
   (public; anyone with a free GitHub account can post, and the owner gets notified).
   On GitHub Pages (owner.github.io/repo) the app detects its own repository automatically,
   so a friend who forks the project gets feedback on their fork without editing this file. */
window.GRE = window.GRE || {};
GRE.feedbackConfig = {
  repo: 'farihabintealiafrin/gre-mastery-app', // fallback when opened from file:// or another host
  types: [
    { id: 'suggestion', label: 'Suggestion or idea' },
    { id: 'bug', label: 'Something is broken' },
    { id: 'question-error', label: 'Wrong answer or unclear explanation' },
    { id: 'content', label: 'Request more content (topic, question type, words)' },
    { id: 'praise', label: 'What works well' },
    { id: 'other', label: 'Other' }
  ]
};
