/* data/lessons/awa.js — Analytical Writing (Analyze an Issue) lessons. */
window.GRE = window.GRE || {};
GRE.lessons = GRE.lessons || [];
GRE.lessons.push(
{
  id: 'L-AWA-01', section: 'awa', domain: 'awa', subtopic: 'awa-structure', title: 'The 30-minute Issue essay: 5 plan / 22 write / 3 proofread',
  definition: 'The GRE has **one** Analytical Writing task, "Analyze an Issue", always first, **30 minutes**. You get a short claim plus specific instructions and write a response arguing your position.',
  explanation: 'Graders read quickly and holistically. They reward a clear position, logical development with specific examples, and control of language. A fixed structure saves you from inventing one under time pressure.\n\n**Minute 0-5 (plan):** read the instructions twice, choose a qualified position, and fill the outline: thesis, 2-3 reasons with one concrete example each, the strongest counterargument and your rebuttal.\n**Minute 5-27 (write):** intro (3-4 sentences ending in the thesis), 2-3 body paragraphs (claim → example → analysis → link to the instructions), a concession + rebuttal paragraph, a 2-3 sentence conclusion.\n**Minute 27-30 (proofread):** fix missing words, unclear pronouns and errors that change meaning.',
  rules: [
    'Always plan for 5 minutes; an unplanned essay drifts and loses its thesis.',
    'One idea per body paragraph, opened by a topic sentence that supports the thesis.',
    'Each body paragraph: claim, specific example, analysis (why the example supports the claim), link back to the task.',
    'Write a separate concession + rebuttal paragraph.',
    'Stop writing new content at minute 27; proofreading prevents meaning errors.'
  ],
  examples: [
    { problem: 'You have 30 minutes on: "Students learn more from struggling with a difficult problem than from being shown how to solve it." How do you spend the first 5?',
      steps: ['Read the instructions: they ask for circumstances where the claim would or would not be advantageous.', 'Position: struggle helps when students have basics and get feedback soon after.', 'Reasons: (1) retrieval builds durable memory; (2) novices without basics flounder; (3) struggle-then-explanation beats either alone.', 'Examples: a hard probability problem worked before checking the answer; a first-week accounting student; medical residents.', 'Counter: explicit instruction is faster. Rebuttal: fast coverage is fast forgetting.'],
      fast: 'Write the outline as a 6-line skeleton in the scratch box: T / R1+E / R2+E / R3+E / C / Reb.' },
    { problem: 'At minute 20 you have two body paragraphs and no concession. What now?',
      steps: ['Skip a third body paragraph.', 'Write the concession + rebuttal paragraph (5-6 sentences) by minute 25.', 'Write a 2-sentence conclusion by minute 27.', 'Proofread.'],
      fast: 'A complete essay with two reasons and a concession beats an incomplete essay with three reasons.' }
  ],
  traps: ['Starting to write without a thesis and "finding" one in the conclusion.', 'Spending 10 minutes on the introduction.', 'Running out of time before the counterargument.', 'Writing a long conclusion that repeats the introduction.'],
  ets: 'Read the official Issue topic pool and scored sample essays with rater commentary on the ETS website. They show the exact instructions and what each score looks like.',
  takeaway: '5 plan / 22 write / 3 proofread: outline first, one idea per paragraph, always a concession.'
},
{
  id: 'L-AWA-02', section: 'awa', domain: 'awa', subtopic: 'awa-thesis', title: 'A nuanced, qualified thesis',
  definition: 'A **qualified thesis** takes a clear side but states the conditions under which it holds. It avoids both total agreement and total disagreement with a prompt that is deliberately one-sided.',
  explanation: 'Issue prompts are written as broad, absolute claims. A thoughtful writer notices where the claim is true and where it breaks. Your thesis should do three things in one sentence: take a side, name the condition, and hint at why.\n\nUseful frames: "X is true **only when** ...", "X is **largely** right, **but** ...", "X confuses A with B: it holds for A but not for B." The last frame (splitting the key term) is often the insight that separates a 5 from a 6.',
  rules: [
    'Take a side; "it depends" without a condition is not a position.',
    'Name the condition: when, for whom, in what kind of situation.',
    'Attack absolute words in the prompt: "only", "always", "never", "surest", "best".',
    'Split a vague term in the prompt into two meanings (facts → trivia vs core knowledge).',
    'Keep the thesis to one or two sentences, at the end of the introduction.'
  ],
  examples: [
    { problem: 'Prompt: "Governments should fund scientific research only when it promises clear practical benefits." Write a thesis.',
      steps: ['Spot the absolute word: "only".', 'Find the condition: practical benefits often come from research without obvious use.', 'Thesis: "Governments should weight funding toward mission-driven research, but limiting support only to work with clear practical benefits would cut off the basic research from which the most valuable applications have historically come."'],
      fast: 'Circle the absolute word, then write "not only ... because ...".' },
    { problem: 'Prompt: "The best leaders make decisions quickly rather than wait for complete information." Write a thesis that adds insight.',
      steps: ['The prompt sets up a false choice: speed vs completeness.', 'Split decisions into reversible and irreversible.', 'Thesis: "Speed serves leaders well on reversible decisions, where delay costs more than error, but the best leaders deliberately slow down for irreversible ones; what matters is recognizing which kind of decision they face."'],
      fast: 'Ask: "What two kinds of X does this prompt lump together?"' }
  ],
  traps: ['Fence-sitting: "There are good arguments on both sides."', 'Total agreement with an absolute claim, which forces you to defend extreme cases.', 'A thesis that only restates the prompt.', 'Changing position halfway through the essay.'],
  takeaway: 'Take a side, name the condition, and split the prompt\'s vague term if you can.'
},
{
  id: 'L-AWA-03', section: 'awa', domain: 'awa', subtopic: 'awa-examples', title: 'Concrete examples, not vague generalizations',
  definition: 'A **concrete example** names a specific person, place, event, organization, number or personal situation and is then analyzed to show how it supports the claim.',
  explanation: 'The most common reason good writers score 4 instead of 5 is generic support: "many companies", "throughout history", "studies show". Graders want evidence that you can reason with particulars.\n\nBuild an **examples bank** before test day, with 2-3 items in each of four categories: personal (your own studies, work, family business), historical, current events, business/finance. Most can be adapted to many prompts. You do not need exact dates or statistics; you need specific, plausible detail and analysis.\n\nPattern: **example → so what?** After each example, write one or two sentences explaining exactly how it supports your paragraph\'s claim.',
  rules: [
    'Every body paragraph needs at least one specific example.',
    'Follow each example with analysis: "This shows that ..., because ...".',
    'Prefer one developed example over three listed ones.',
    'Personal examples are allowed; make them specific (a course, a project, a decision).',
    'Do not invent precise statistics and present them as fact; describe the case accurately and plainly.'
  ],
  examples: [
    { problem: 'Upgrade this support: "Many companies have failed because they made decisions too quickly."',
      steps: ['Pick a specific case type: a retailer that entered a new country rapidly with hundreds of stores and withdrew within two years.', 'Add the mechanism: it skipped testing local shopping habits and pricing.', 'Analysis: "Because the expansion was irreversible and costly, speed multiplied the damage of a wrong guess; a small pilot would have revealed the problem cheaply."'],
      fast: 'Replace "many X" with "one X that did Y, which led to Z, which shows W."' },
    { problem: 'Build a personal example for "personal experience changes behavior more than statistics".',
      steps: ['Specific situation: missing three Quantitative Comparison questions in one practice set because you never tested zero.', 'Behavior change: you now test 0, 1, −1, ½ on every QC.', 'Contrast: reading that "most students miss zero cases" had not changed the habit.', 'Analysis: personal cost made the lesson vivid and memorable.'],
      fast: 'Personal example = situation + what changed + why.' }
  ],
  traps: ['Listing examples without analysis.', 'Hypothetical examples only ("Imagine a student who...") when real ones are available.', 'Examples that support a different claim than your paragraph\'s topic sentence.', 'Relying on a single famous example for every essay.'],
  takeaway: 'Specific example, then "so what": one analyzed case beats three listed ones.'
},
{
  id: 'L-AWA-04', section: 'awa', domain: 'awa', subtopic: 'awa-counter', title: 'Concession and rebuttal',
  definition: 'A **concession** fairly states the strongest objection to your position; the **rebuttal** explains why your position survives it, often by narrowing or refining your claim.',
  explanation: 'Addressing the other side shows the grader you understand the issue\'s complexity, which is exactly what the higher score bands reward. Several instruction variants explicitly require you to "address the most compelling reasons that could be used to challenge your position."\n\nStructure: (1) "Admittedly / Critics might argue that ..." stating the objection in its strongest form; (2) "This point has merit: ..." granting what is true; (3) "However, ..." showing the limit of the objection; (4) "Therefore ..." linking back to your thesis.',
  rules: [
    'Choose the strongest objection, not a weak one that is easy to knock down.',
    'Grant what is genuinely true in it.',
    'Rebut by showing its limit or by applying your thesis\'s condition.',
    'Place it as the last body paragraph, or weave it into each paragraph if you are confident.',
    'Link back to your thesis at the end of the paragraph.'
  ],
  examples: [
    { problem: 'Thesis: corporations must avoid harming society but should not replace governments in setting social goals. Write the concession + rebuttal.',
      steps: ['Objection: managers owe their duty to shareholders; spending their money on social causes is a tax without a vote.', 'Grant: for discretionary charity, this is persuasive.', 'Rebut: it fails for harm-avoidance, since no shareholder has a right to profits earned by shifting costs onto others, such as polluting a river.', 'Link: so the duty not to harm goes beyond profit, while broader social priorities belong to elected governments.'],
      fast: 'Admittedly → has merit → however → therefore.' },
    { problem: 'Weak vs strong concession for "Societies should preserve traditions even when they conflict with modern values."',
      steps: ['Weak: "Some people say traditions are boring." No one serious argues this.', 'Strong: "Modern values also change; reforming traditions to fit them may destroy valuable culture for passing fashions."', 'Rebuttal: true for matters of taste, but basic rights are not passing fashions, so the test should be harm, not modernity.'],
      fast: 'If the objection is easy to dismiss, it is the wrong objection.' }
  ],
  traps: ['A straw-man objection.', 'Conceding so much that you abandon your thesis.', 'Rebutting with a mere restatement of your view.', 'Forgetting the concession entirely when the instructions require it.'],
  takeaway: 'Steelman the strongest objection, grant its truth, then show where it stops.'
},
{
  id: 'L-AWA-05', section: 'awa', domain: 'awa', subtopic: 'awa-rubric', title: 'How Issue essays are scored: 4 vs 5 vs 6',
  definition: 'Essays are scored holistically on a 0-6 scale in half-point steps by trained raters and an automated scoring engine; the final AWA score is reported from 0 to 6.',
  explanation: 'Think of the bands as a ladder.\n**4 (adequate):** a clear position with relevant reasons, but examples are general and development uneven; language conveys meaning with some imprecision.\n**5 (strong):** a thoughtful, qualified position; logically organized; specific, relevant examples; generally precise language with minor errors.\n**6 (outstanding):** everything in 5 plus insight: a distinction or condition that the prompt did not hand you, compelling examples that are analyzed, and fluent, precise language.\n\nFor a 5.0+ target the biggest levers are, in order: (1) follow the specific instructions in every paragraph; (2) specific examples with analysis; (3) a qualified thesis; (4) a real concession and rebuttal. Length helps only because development needs space.',
  rules: [
    'Address the specific task instructions, not just the topic.',
    'A 4 → 5 jump usually comes from specific examples and a real concession.',
    'A 5 → 6 jump usually comes from insight: a precise distinction that organizes the whole essay.',
    'Minor grammar errors do not cap you at 4; errors that obscure meaning do.',
    'Use the self-grading checklist after every timed essay and note one fix.'
  ],
  examples: [
    { problem: 'An essay agrees with "memorizing facts matters less now", gives two personal anecdotes, and ends with "in conclusion, both sides have points." Estimate the band and the fix.',
      steps: ['Position is unclear at the end (fence-sitting): weakens the score.', 'Examples are personal but generic; no counterargument.', 'Estimate: about 3.5-4.', 'Fix: qualified thesis (trivia vs core knowledge), one specific example per paragraph, a concession paragraph.'],
      fast: 'No clear thesis + no concession → rarely above 4.' },
    { problem: 'An essay has a qualified thesis, three specific examples with analysis and a concession, but no real insight. Estimate and fix.',
      steps: ['This is solid 5 territory.', 'To reach 6: find the distinction (reversible vs irreversible, harm vs charity) and organize every paragraph around it.', 'Polish language: precise verbs, varied sentences.'],
      fast: 'For a 6, ask "What does the prompt lump together?" and build the essay on that split.' }
  ],
  traps: ['Writing a long essay of generalities and expecting length to carry it.', 'Ignoring the instruction variant (circumstances vs challenges vs consequences).', 'Memorized templates that do not fit the prompt.', 'Self-scoring generously: be strict when you use the checklist.'],
  ets: 'ETS publishes the scoring guide and scored sample responses with rater commentary for the Issue task. Compare your essays with those; they are the real calibration.',
  takeaway: 'Follow the instructions, be specific, qualify the thesis, concede fairly; insight earns the 6.'
}
);
