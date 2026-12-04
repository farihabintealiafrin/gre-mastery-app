/* data/lessons/verbal.js — Verbal Reasoning lessons (TC, SE, RC). */
window.GRE = window.GRE || {};
GRE.lessons = GRE.lessons || [];
GRE.lessons.push(
{
  id: 'L-TC-01', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', title: 'Text Completion: predict the blank & use clue words',
  definition: '**Text Completion** gives a passage of one to five sentences with one to three blanks. Each blank has its own column of choices (5 choices for one blank, 3 per blank for two or three blanks). There is no partial credit.',
  explanation: 'Every blank is defined by a **clue** somewhere else in the sentence: a phrase that tells you what the blank must mean. The method: (1) cover the choices; (2) find the clue and the pivot words; (3) predict the blank in your own simple words; (4) only then look at the choices and pick the closest match; (5) reread the whole sentence with your choice.\n\nYour prediction does not need to be a fancy word. "Something like: stubborn" is enough to eliminate three choices.',
  rules: [
    'Cover the choices first; read the whole sentence before predicting.',
    'Find the clue: the description, example or restatement that the blank must agree with.',
    'Predict in plain English, then match.',
    'Words the GRE likes as clues: colons and semicolons (restatement), "in fact", "indeed", "that is".',
    'Check secondary meanings: "qualified" can mean limited, "temper" can mean moderate, "flag" can mean weaken.'
  ],
  examples: [
    { problem: 'The critic\'s review was so {1} that even the film\'s director admitted he could find nothing unfair in its many objections. (A) laudatory (B) evenhanded (C) scathing (D) perfunctory (E) ambiguous',
      steps: ['Clue: "many objections" that are not unfair → harsh but fair.', 'Prediction: "very critical".', 'Scathing = harshly critical → **(C)**.'],
      fast: 'Find "many objections" and predict "harsh" before reading choices. Evenhanded is a trap: fair, but not critical.' },
    { problem: 'Far from being {1}, the senator\'s remarks were carefully hedged, each claim qualified by a cautious exception. (A) circumspect (B) dogmatic (C) tentative (D) measured (E) sincere',
      steps: ['"Far from" = reversal: the remarks were the OPPOSITE of the blank.', 'Remarks were hedged and cautious → blank = "absolutely certain, unqualified".', 'Dogmatic → **(B)**.'],
      fast: '"Far from being X, they were Y" → X is the opposite of Y.' }
  ],
  traps: ['Picking a word that "sounds GRE" without checking it against the clue.', 'Choosing a word that is related to the topic but has the wrong charge (positive vs negative).', 'Ignoring secondary meanings.'],
  takeaway: 'Cover the choices, find the clue, predict in your own words, then match.'
},
{
  id: 'L-TC-02', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', title: 'Pivot / trigger words: contrast, support, cause & effect',
  definition: '**Pivot (trigger) words** show how the parts of a sentence relate: whether the blank continues the same direction as the clue or reverses it.',
  explanation: 'Classify each pivot into one of three families. **Contrast** (although, yet, but, despite, however, while, nevertheless, far from, rather than, surprisingly) reverses the direction. **Support** (and, moreover, indeed, in fact, also, likewise, ;, :) keeps the direction. **Cause/effect** (because, since, therefore, thus, consequently, so) means one part explains the other.\n\nDouble negatives cancel: "not unlike" = like; "hardly unremarkable" = remarkable.',
  rules: [
    'Contrast: although, though, yet, but, despite, however, while, whereas, nevertheless, notwithstanding, paradoxically, surprisingly, belie.',
    'Support: and, moreover, indeed, in fact, furthermore, similarly, not only…but also, semicolon, colon.',
    'Cause/effect: because, since, therefore, thus, hence, consequently, so…that, as a result.',
    'Time contrasts: "once", "formerly", "until recently" imply the situation has changed.',
    'Count negatives: two negatives make a positive.'
  ],
  examples: [
    { problem: 'Although the scientist\'s early papers were {1}, her later work was marked by an almost obsessive precision. (A) meticulous (B) slapdash (C) influential (D) controversial (E) celebrated',
      steps: ['"Although" → contrast with "obsessive precision".', 'Prediction: "careless".', 'Slapdash → **(B)**.'],
      fast: 'Contrast pivot + clue "precision" → opposite of precise.' },
    { problem: 'The new policy did not so much {1} the problem as move it elsewhere: complaints dropped in one district only to rise in the next. (A) displace (B) resolve (C) publicize (D) worsen (E) describe',
      steps: ['"Not so much X as Y" contrasts X with Y = moving the problem.', 'X must be the real fix: "solve". Resolve → **(B)**.', 'Displace is the trap: it means move, which is the Y side.'],
      fast: '"Not so much X as Y" → X is the opposite of Y.' }
  ],
  traps: ['Missing a contrast hidden in a word like "belies" or "ostensibly".', 'Forgetting that a colon introduces an explanation (same direction).', 'Picking the word that matches the Y side in "not X but Y" for the X blank.'],
  takeaway: 'Circle the pivot first: contrast reverses, support continues, cause/effect explains.'
},
{
  id: 'L-TC-03', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', title: '2- and 3-blank strategy',
  definition: 'Multi-blank Text Completions have 2 or 3 blanks, each with its own column of 3 choices. You must get every blank right to get credit.',
  explanation: 'Do not start with blank (i) by default. Start with the blank that has the **strongest clue** (often the last one). Fix it, then use it as the clue for the others. When clues are thin, use **charge** (+/−): decide whether each blank is positive or negative and eliminate choices with the wrong charge. Finally, reread the entire passage with all choices plugged in; multi-blank traps often make sense blank by blank but not together.',
  rules: [
    'Solve the easiest blank first, wherever it is.',
    'Use each solved blank as a new clue for the rest.',
    'Charge strategy: mark each blank + or −; eliminate mismatches.',
    'Expect the three choices in a column to include one right answer, one opposite trap and one "topic" trap.',
    'Reread the whole text with all blanks filled before moving on.'
  ],
  examples: [
    { problem: 'Her reputation for (i) ____ was well earned: in thirty years she never once (ii) ____ a deadline. (i) punctuality / volatility / generosity (ii) met / missed / extended',
      steps: ['Blank (ii) and blank (i) depend on each other, but "well earned" + "never once" suggests a positive habit.', 'Punctuality + never once missed → consistent.', 'Answer: **punctuality, missed**.'],
      fast: 'Try the logical pair: a reputation for X, proved by never doing the opposite of X.' },
    { problem: 'The reform\'s supporters predicted it would (i) ____ the agency\'s chronic delays; instead, the new paperwork only (ii) ____ them, leaving critics feeling (iii) ____. (i) alleviate / document / conceal (ii) compounded / resolved / disguised (iii) vindicated / chastened / indifferent',
      steps: ['"Instead" contrasts the prediction with the result.', 'Prediction was good: (i) alleviate. Result bad: (ii) compounded.', 'Critics were proven right: (iii) vindicated.'],
      fast: 'Find the contrast skeleton first: predicted good, got worse, critics proven right.' }
  ],
  traps: ['Filling blank (i) first when its clue depends on later blanks.', 'Choosing a word that fits one blank but makes the whole passage illogical.', 'Partial confidence: there is no partial credit, so recheck every blank.'],
  takeaway: 'Start with the blank that has the strongest clue, then reread everything together.'
},
{
  id: 'L-SE-01', section: 'verbal', domain: 'se', subtopic: 'se-pairs', title: 'Sentence Equivalence: synonym pairs & trap pairs',
  definition: '**Sentence Equivalence** gives one sentence with one blank and six choices. You must pick the **two** choices that each complete the sentence and produce sentences alike in meaning. No partial credit.',
  explanation: 'Predict the blank first exactly as in Text Completion. Then look for two choices that both match your prediction. Most questions contain one correct pair plus a **trap pair**: two words that are synonyms of each other but do not fit the sentence. Some contain a single word that fits perfectly but has no partner; it cannot be right, because the two answers must produce the same meaning.',
  rules: [
    'Predict first; do not start by hunting for any synonym pair.',
    'The answer pair must (1) fit the sentence and (2) give the same meaning.',
    'A good-fitting word with no synonym among the choices is a trap.',
    'A synonym pair that does not fit the clue is a trap.',
    'Words need not be perfect synonyms; they must produce sentences with the same meaning.'
  ],
  examples: [
    { problem: 'Despite his reputation for ____, the minister answered every question at length and with surprising candor. (A) loquacity (B) reticence (C) eloquence (D) taciturnity (E) duplicity (F) garrulousness',
      steps: ['"Despite" + "answered at length and with candor" → reputation for the opposite: silence.', 'Reticence and taciturnity both mean reluctance to speak → **(B) and (D)**.', 'Loquacity/garrulousness is the trap pair (they match each other but contradict "despite").'],
      fast: 'Predict "keeping quiet", then find the pair. Ignore the pair that means "talkative".' },
    { problem: 'The committee\'s report was deliberately ____, giving each faction enough room to claim victory. (A) equivocal (B) lucid (C) ambiguous (D) concise (E) thorough (F) belligerent',
      steps: ['Each faction could claim victory → the report could be read more than one way.', 'Equivocal and ambiguous → **(A) and (C)**.'],
      fast: 'Prediction "open to several readings" eliminates lucid and concise at once.' }
  ],
  traps: ['Picking the first synonym pair you see.', 'Choosing one perfect word plus its closest neighbour that changes the meaning (e.g., "frugal" and "stingy" differ in charge).', 'Forgetting that you need exactly two answers.'],
  takeaway: 'Predict first, then find the pair that matches the prediction, not just any pair.'
},
{
  id: 'L-RC-01', section: 'verbal', domain: 'rc', subtopic: 'rc-mapping', title: 'Passage mapping',
  definition: '**Passage mapping** is a quick written summary of each paragraph\'s purpose and the author\'s view, made while reading.',
  explanation: 'GRE passages are about structure more than facts. While reading, note for each paragraph: what it DOES (introduces a view, criticizes it, gives evidence, offers an alternative) and where the author stands. Watch for keywords: contrast (however, yet), emphasis (crucially, indeed), opinion words (unfortunately, persuasive, flawed). Your map lets you answer main-idea and function questions without rereading and tells you where to look for detail questions.',
  rules: [
    'Write 3–6 words per paragraph: "P1: old view – X", "P2: author doubts – new data".',
    'Mark the author\'s attitude: +, −, or neutral, and how strong.',
    'Note keywords: contrast, emphasis, conclusion, example.',
    'Distinguish the author\'s view from views the author reports.',
    'Read for the main point first; details can be looked up later.'
  ],
  examples: [
    { problem: 'A passage begins: "Historians long attributed the decline of the port to silting. Recent excavations, however, suggest that trade had shifted inland decades before the harbor became unusable." Map it.',
      steps: ['S1: traditional view (silting caused decline).', 'S2: "however" → new evidence challenges it: trade shifted earlier.', 'Map: "Old view: silting. Author (+ new evidence): trade shift came first."'],
      fast: 'Every "however" usually marks the author\'s turn.' },
    { problem: 'Why map instead of memorizing details?',
      steps: ['Most RC questions ask about purpose, main idea, function or the author\'s view.', 'Detail questions give line references or keywords you can scan for.', 'A map answers the first group instantly and locates the second.'],
      fast: 'Read for structure; scan for details.' }
  ],
  traps: ['Treating a view the author reports as the author\'s own.', 'Getting lost in technical details on the first read.', 'Ignoring a one-word attitude marker ("ostensibly", "admittedly").'],
  takeaway: 'Map what each paragraph does and where the author stands; look up details only when asked.'
},
{
  id: 'L-RC-02', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', title: 'Main idea & primary purpose',
  definition: '**Main-idea** questions ask what the passage as a whole argues; **primary-purpose** questions ask what the author is doing (e.g., "challenge a theory", "describe a phenomenon").',
  explanation: 'The right answer covers the WHOLE passage, not one paragraph, and matches the author\'s tone. Purpose answers start with verbs: check that the verb fits (does the author really "refute", or just "question"?). Eliminate answers that are too narrow (one detail), too broad (beyond the passage) or too strong.',
  rules: [
    'Use your passage map: combine the paragraph purposes.',
    'Check the verb: describe, explain, argue, challenge, compare, reconcile.',
    'Too narrow = covers one paragraph. Too broad = covers more than the passage. Too strong = "prove", "refute", "demonstrate conclusively".',
    'The author\'s tone must match the verb (a cautious author does not "denounce").'
  ],
  examples: [
    { problem: 'A passage presents a common explanation for bird migration routes, then describes experiments that suggest magnetic sensing also matters, and ends by noting open questions. Best primary purpose?',
      steps: ['Not "refute the common explanation" (too strong).', 'Not "describe magnetic sensing in detail" (too narrow).', 'Best: "to suggest that an accepted explanation is incomplete".'],
      fast: 'Match the verb to the structure: present view → add evidence → open questions = "suggest incomplete".' },
    { problem: 'Which verb is safest when the author mainly reports findings without taking sides?',
      steps: ['"Describe" or "discuss" fits a neutral author.', '"Advocate", "criticize", "refute" imply a stance.'],
      fast: 'Neutral author → neutral verb.' }
  ],
  traps: ['Choosing an answer about the most memorable detail.', 'Choosing an extreme verb.', 'Choosing an answer true of the topic in general but not of this passage.'],
  takeaway: 'The main idea covers every paragraph, with a verb as strong as the author, no stronger.'
},
{
  id: 'L-RC-03', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', title: 'Detail & inference questions',
  definition: '**Detail** questions ask what the passage states. **Inference** questions ask what must be true based on the passage, even though it is not stated directly.',
  explanation: 'For details, go back to the text and find the exact line; the right answer is usually a paraphrase. For inferences, the GRE means "must be true", not "might be true": the right answer is a small, safe step from the text. Prefer modest answers ("some", "may", "not entirely") over sweeping ones.',
  rules: [
    'Detail: locate the line, read a sentence before and after, paraphrase.',
    'Inference: must be true from the text, with no outside knowledge.',
    'Prefer answers with qualified language.',
    'Beware answers that are true in the real world but not supported by the passage.',
    'If you cannot point to supporting text, eliminate.'
  ],
  examples: [
    { problem: 'Passage: "Unlike its rivals, the firm did not cut prices during the downturn." Which can be inferred? (A) The firm\'s rivals cut prices during the downturn. (B) The firm lost market share.',
      steps: ['"Unlike its rivals, the firm did not cut prices" → the rivals DID cut prices. (A) must be true.', '(B) might be true but is not stated or forced.'],
      fast: 'A "must be true" inference often rephrases a contrast.' },
    { problem: 'Passage: "Few scholars now accept the theory." Safe inference?',
      steps: ['Some scholars may still accept it; most do not.', 'Safe: "The theory is not widely accepted among scholars today." Unsafe: "No scholar accepts it."'],
      fast: 'Keep the inference as narrow as the text.' }
  ],
  traps: ['Picking an answer that uses passage words but changes their relation.', 'Using outside knowledge.', 'Choosing a "could be true" answer.'],
  takeaway: 'Detail = find the line; inference = smallest step that must be true.'
},
{
  id: 'L-RC-04', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', title: 'Tone, function of a sentence & vocabulary in context',
  definition: '**Tone** questions ask the author\'s attitude. **Function** questions ask why the author included a sentence or phrase. **Vocabulary-in-context** asks what a word means as used in the passage.',
  explanation: 'GRE authors are usually moderate: "qualified admiration", "measured skepticism". Extreme tones (contempt, rapturous) are rarely right. For function questions, ask what the sentence DOES for the paragraph: example, concession, counterargument, evidence, transition. For vocabulary in context, cover the word, predict a replacement from the sentence, and expect a secondary meaning.',
  rules: [
    'Tone: look for opinion words; expect mild or mixed attitudes.',
    'Function: describe the role (illustrates, qualifies, contrasts, supports), not the content.',
    'Vocab in context: predict a replacement; the common meaning is often the trap.',
    'Check that the tone answer fits the whole passage, not just one sentence.'
  ],
  examples: [
    { problem: 'The author calls a study "ingenious, if limited in scope". Tone?',
      steps: ['Praise ("ingenious") plus a reservation ("limited").', 'Best: "qualified approval".'],
      fast: 'Positive + "if/though" reservation = qualified approval.' },
    { problem: 'Passage: "The committee\'s findings were tempered by its own admission of incomplete data." Meaning of "tempered"?',
      steps: ['Not "made angry" or "hardened (steel)".', 'In context: moderated, softened.'],
      fast: 'Replace the word with your own: "softened".' }
  ],
  traps: ['Choosing an extreme tone.', 'Describing what a sentence says instead of what it does.', 'Choosing the most common meaning of a word in vocab-in-context.'],
  takeaway: 'Tones are moderate, functions are roles, and vocab-in-context uses the secondary meaning.'
},
{
  id: 'L-RC-05', section: 'verbal', domain: 'rc', subtopic: 'rc-select', title: 'Select-in-passage & select-all-that-apply',
  definition: '**Select-in-passage** asks you to click the sentence that does something specific. **Select all that apply** (3 choices) requires choosing every correct choice: one, two or all three; no partial credit.',
  explanation: 'For select-in-passage, translate the task into a function ("the sentence that offers a counterexample"), then check each sentence in the given range one by one. Most sentences can be eliminated quickly by function. For select-all, treat each choice as a separate true/false question and look for evidence for each; do not assume there must be exactly one or two answers.',
  rules: [
    'Select-in-passage: define the target function, then test each sentence in the range.',
    'Eliminate sentences that only partly do the job.',
    'Select-all: judge each choice independently; any number from 1 to 3 can be correct.',
    'Each chosen answer needs its own evidence in the passage.'
  ],
  examples: [
    { problem: 'Task: "Select the sentence in which the author concedes a weakness in her own argument." What to look for?',
      steps: ['Look for concession words: admittedly, to be sure, granted, although.', 'Check that the weakness is in the AUTHOR\'S argument, not an opponent\'s.'],
      fast: 'Concession keywords + the author\'s own view.' },
    { problem: 'A select-all question has choices (A) supported, (B) supported, (C) not supported. Answer?',
      steps: ['Pick A and B only. Picking C too, or only A, earns no credit.'],
      fast: 'True/false each choice; no partial credit.' }
  ],
  traps: ['Clicking a sentence about the right topic that performs the wrong function.', 'Assuming select-all must have more than one answer.', 'Adding a "probably true" choice.'],
  takeaway: 'Translate the task into a function, test every sentence or choice independently.'
},
{
  id: 'L-RC-06', section: 'verbal', domain: 'rc', subtopic: 'rc-wrong-answers', title: 'Wrong-answer patterns',
  definition: 'GRE wrong answers fall into recognizable patterns. Learning them speeds up elimination on every RC question.',
  explanation: 'Most RC errors come from five traps. **Too extreme**: always, never, entirely, proves. **Out of scope**: brings in topics the passage never discusses. **Half-right**: the first half matches, the second half does not. **Reversed**: swaps cause and effect or the author\'s view. **True but irrelevant**: accurate per the passage but does not answer the question asked.',
  rules: [
    'Too extreme: absolute words without absolute support.',
    'Out of scope: new subjects, comparisons, predictions.',
    'Half-right: read every word of the answer.',
    'Reversed: check direction of cause/effect and who believes what.',
    'True but irrelevant: matches the passage but not the question\'s task.'
  ],
  examples: [
    { problem: 'Passage says a drug "reduced symptoms in most patients". Answer choice: "The drug cures the disease." Pattern?',
      steps: ['"Cures" is far stronger than "reduced symptoms in most" → too extreme.'],
      fast: 'Compare the strength of the verb.' },
    { problem: 'Question asks why the author mentions a 1920 survey. Choice: "The 1920 survey covered only urban areas" (stated in the passage). Pattern?',
      steps: ['True per the passage but it does not say WHY the author mentions it → true but irrelevant.'],
      fast: 'Ask: does this answer the question I was asked?'}
  ],
  traps: ['Picking the answer with the most passage words.', 'Reading only the first half of each choice.'],
  takeaway: 'Kill answers that are extreme, out of scope, half-right, reversed or irrelevant.'
},
{
  id: 'L-RC-07', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', title: 'Arguments: strengthen, weaken, assumption',
  definition: 'Argument (critical-reasoning) passages present a **conclusion** supported by **evidence**. The gap between them is the **assumption**. Questions ask what strengthens, weakens or is assumed.',
  explanation: 'First, find the conclusion (often after "therefore", "thus", or a recommendation) and the evidence. Then state the gap: what must be true for the evidence to prove the conclusion? Common gaps: alternative causes, unrepresentative samples, comparing unlike things, assuming a plan will work. **Strengthen** = close the gap; **weaken** = widen it (e.g., an alternative cause); **assumption** = a necessary link. Negation test for assumptions: if the negated choice destroys the argument, it is the assumption.',
  rules: [
    'Identify conclusion → evidence → gap before reading choices.',
    'Weakeners: alternative causes, reverse causation, unrepresentative data, plan side effects.',
    'Strengtheners: rule out alternatives, confirm the data are representative.',
    'Assumption: necessary, not sufficient; use the negation test.',
    'New information is allowed in strengthen/weaken answers; it must affect the gap.'
  ],
  examples: [
    { problem: 'After a town installed brighter streetlights, burglaries fell 20%. The council concludes the lights caused the drop. Weakener?',
      steps: ['Gap: nothing else caused the drop.', 'Weakener: "Burglaries fell by 20% in neighbouring towns without new lights during the same period" (alternative cause).'],
      fast: 'Causal conclusion → look for another cause.' },
    { problem: 'Same argument. Necessary assumption?',
      steps: ['"The drop was not caused entirely by some other factor." Negate it: if another factor caused the whole drop, the conclusion fails.'],
      fast: 'Negation test.' }
  ],
  traps: ['Choosing an answer that merely repeats the evidence.', 'Choosing a strengthener that is about the topic but not the gap.', 'Confusing "sufficient" and "necessary" assumptions.'],
  takeaway: 'State the gap between evidence and conclusion before reading the choices.'
},
{
  id: 'L-RC-08', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', title: 'Arguments: boldface, paradox, evaluate, inference',
  definition: '**Boldface** questions ask what role two bolded portions play. **Paradox** questions ask what resolves an apparent contradiction. **Evaluate** questions ask what information would help judge the argument. **Inference** questions ask what must follow from the statements.',
  explanation: 'Boldface: label each sentence first: conclusion (main or intermediate), evidence, opposing view, or the author\'s counter. Paradox: the right answer explains how BOTH facts can be true; it does not deny either. Evaluate: the right answer is a question whose two possible answers would push the argument in opposite directions. Inference: as in RC, pick the safest must-be-true statement.',
  rules: [
    'Boldface: find the main conclusion first; then label each bold part.',
    'Paradox: accept both facts; look for a difference between the two situations.',
    'Evaluate: test "yes" and "no" answers; both must matter.',
    'Argument inference: no new assumptions; avoid extreme language.'
  ],
  examples: [
    { problem: 'Paradox: A store cut prices 10%, yet revenue rose 15%. What resolves it?',
      steps: ['Both facts are true. Need: more units sold.', 'Answer type: "The lower prices attracted many new customers who bought more items."'],
      fast: 'Look for the hidden factor that makes both facts compatible.' },
    { problem: 'Boldface: "**Some argue that remote work lowers productivity.** But a survey of 2,000 firms found output rose. **Thus remote work does not harm productivity.**" Roles?',
      steps: ['First bold: a view the argument opposes.', 'Second bold: the main conclusion.'],
      fast: 'Find the conclusion ("thus") first, then label the other bold.' }
  ],
  traps: ['Denying one of the facts in a paradox question.', 'Labeling evidence as the conclusion in boldface.', 'Evaluate answers whose answer would not change anything.'],
  takeaway: 'Label roles first; for paradoxes keep both facts true; for evaluate, both answers must matter.'
}
);
