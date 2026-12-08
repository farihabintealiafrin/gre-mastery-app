/* data/verbal/text-completion.js — original Text Completion questions (1-, 2-, 3-blank).
   Blanks in the stem are written {1}, {2}, {3}. For 2/3 blanks: choices = one array of 3 per blank;
   letters A–C = blank (i), D–F = blank (ii), G–I = blank (iii). */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.questions.push(
{
  id: 'Q-TC-0001', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', format: 'tc-1', difficulty: 2, trap: false, trapType: null,
  stem: 'Though she had expected her proposal to provoke heated debate, the committee\'s response was so {1} that she wondered whether anyone had read it at all.',
  choices: ['vehement', 'tepid', 'hostile', 'effusive', 'meticulous'], answer: 'B',
  explanation: {
    steps: ['Pivot "Though": the response was the opposite of heated debate.', 'Clue: she wondered whether anyone had read it → little reaction.', 'Prediction: "unenthusiastic, lukewarm". Tepid.'],
    fastMethod: 'Contrast with "heated" → "lukewarm" → tepid.',
    takeaway: 'Temperature metaphors are common: heated ↔ tepid.'
  },
  choiceExplanations: {
    A: 'Wrong. Vehement = forceful; that would match the debate she expected, not contrast with it.',
    B: 'Correct. Tepid = lukewarm, unenthusiastic.',
    C: 'Wrong. Hostile is a strong reaction; she wondered if anyone read it.',
    D: 'Wrong. Effusive = gushing; too strong and positive.',
    E: 'Wrong. A meticulous response would show careful reading.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab unknown'], targetTimeSec: 50
},
{
  id: 'Q-TC-0002', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', format: 'tc-1', difficulty: 3, trap: false, trapType: null,
  stem: 'The biographer is careful not to {1} her subject: she records his generosity and his cruelty with the same unhurried, even-handed attention.',
  choices: ['scrutinize', 'lionize', 'misquote', 'contextualize', 'chronicle'], answer: 'B',
  explanation: {
    steps: ['Colon → explanation: she treats good and bad traits equally.', 'So she avoids presenting him as only admirable (or only bad).', 'Among the choices, lionize (treat as a hero) is what an even-handed writer avoids.'],
    fastMethod: 'Predict "glorify" from "records his cruelty too". Lionize.',
    takeaway: 'A colon introduces the evidence that defines the blank.'
  },
  choiceExplanations: {
    A: 'Wrong. She does scrutinize him; careful attention is scrutiny.',
    B: 'Correct. Lionize = idolize; she avoids it by also recording his cruelty.',
    C: 'Wrong. Accuracy of quotation is not the issue described.',
    D: 'Wrong. Nothing suggests she avoids giving context.',
    E: 'Wrong. Recording his traits IS chronicling him; she does this rather than avoiding it.'
  },
  likelyMistakeTags: ['Vocab nuance', 'Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-TC-0003', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 3, trap: false, trapType: null,
  stem: 'Far from being {1}, the new regulations were drafted after years of consultation with the very industries they govern.',
  choices: ['arbitrary', 'stringent', 'comprehensive', 'popular', 'deliberate'], answer: 'A',
  explanation: {
    steps: ['"Far from being X" → the regulations were the opposite of X.', 'Evidence: years of consultation → carefully reasoned.', 'Opposite: "random, unreasoned" → arbitrary.'],
    fastMethod: '"Far from" = reversal. Consulted for years ↔ arbitrary.',
    takeaway: '"Far from" flips the clue.'
  },
  choiceExplanations: {
    A: 'Correct. Arbitrary = based on whim, the opposite of long consultation.',
    B: 'Wrong. Consultation says nothing about strictness.',
    C: 'Wrong. Consultation does not contrast with comprehensiveness.',
    D: 'Wrong. Popularity is not the opposite of consultation.',
    E: 'Wrong. Deliberate matches the clue; "far from" requires the opposite.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 50
},
{
  id: 'Q-TC-0004', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 4, trap: false, trapType: null,
  stem: 'The director\'s public modesty {1} a fierce private ambition: colleagues recall that she memorized the budget of every rival studio.',
  choices: ['reflected', 'belied', 'fostered', 'compensated', 'exaggerated'], answer: 'B',
  explanation: {
    steps: ['Public modesty vs fierce private ambition → the outward trait hides the real one.', 'Prediction: "concealed, contradicted".', 'Belie = give a false impression of, disguise.'],
    fastMethod: 'Outward appearance vs hidden reality → belied.',
    takeaway: '"Belie" means to contradict or disguise; it is itself a contrast word.'
  },
  choiceExplanations: {
    A: 'Wrong. Modesty does not reflect ambition; they are opposites.',
    B: 'Correct.',
    C: 'Wrong. No sign that modesty produced the ambition.',
    D: 'Wrong. Needs "for"; and the relation is disguise, not compensation.',
    E: 'Wrong. Modesty would downplay, not exaggerate, ambition.'
  },
  likelyMistakeTags: ['Vocab unknown', 'Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-TC-0005', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', format: 'tc-1', difficulty: 3, trap: false, trapType: null,
  stem: 'Critics who dismissed the novel as merely {1} overlooked how carefully its apparently random digressions are arranged to echo one another.',
  choices: ['derivative', 'desultory', 'didactic', 'laconic', 'sentimental'], answer: 'B',
  explanation: {
    steps: ['Critics overlooked careful arrangement of "apparently random digressions".', 'So the critics thought the novel was rambling and unplanned.', 'Desultory = lacking a plan, jumping from one thing to another.'],
    fastMethod: 'The thing they overlooked (careful arrangement) is the opposite of what they claimed (random).',
    takeaway: 'What critics "overlooked" usually defines what they wrongly claimed.'
  },
  choiceExplanations: {
    A: 'Wrong. Derivative = unoriginal; the clue is about randomness, not originality.',
    B: 'Correct.',
    C: 'Wrong. Didactic = preachy.',
    D: 'Wrong. Laconic = terse; digressions are the opposite.',
    E: 'Wrong. Nothing about emotion.'
  },
  likelyMistakeTags: ['Vocab unknown', 'Vocab nuance'], targetTimeSec: 60
},
{
  id: 'Q-TC-0006', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', format: 'tc-1', difficulty: 2, trap: false, trapType: null,
  stem: 'The physicist\'s lectures were famously {1}; students who expected a stream of equations instead heard plain stories that made even quantum mechanics seem intuitive.',
  choices: ['accessible', 'esoteric', 'rigorous', 'monotonous', 'erratic'], answer: 'A',
  explanation: {
    steps: ['Semicolon → explanation: plain stories made hard ideas intuitive.', 'Prediction: "easy to understand".'],
    fastMethod: '"Plain stories" + "intuitive" → accessible.',
    takeaway: 'Semicolons and colons continue the same idea.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Wrong. Esoteric = understood by few: the opposite.', C: 'Wrong. Students expected rigor; they got stories.', D: 'Wrong. Stories that made physics intuitive are not dull.', E: 'Wrong. Nothing suggests inconsistency.'
  },
  likelyMistakeTags: ['Vocab unknown'], targetTimeSec: 45
},
{
  id: 'Q-TC-0007', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 5, trap: false, trapType: null,
  stem: 'That the treaty survived for a century is less a tribute to the foresight of its framers than to the {1} of their successors, who repeatedly reinterpreted its clauses to suit circumstances the framers never imagined.',
  choices: ['intransigence', 'adaptability', 'prescience', 'negligence', 'reverence'], answer: 'B',
  explanation: {
    steps: ['"Less X than Y": survival is credited to Y, not to the framers\' foresight.', 'Successors "repeatedly reinterpreted" to fit new circumstances → flexibility.', 'Adaptability.'],
    fastMethod: 'Clue "reinterpreted to suit circumstances" defines the blank directly.',
    takeaway: '"Less a tribute to X than to Y" contrasts X and Y; the clue after "who" defines Y.'
  },
  choiceExplanations: {
    A: 'Wrong. Intransigence = refusal to change; the successors changed things.',
    B: 'Correct.',
    C: 'Wrong. Prescience = foresight, the quality the sentence denies credit for.',
    D: 'Wrong. Reinterpreting clauses is active, not negligent.',
    E: 'Wrong. Reverence would suggest preserving the text as it was.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 75
},
{
  id: 'Q-TC-0008', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'The mayor\'s critics had expected her to {1} the controversial housing plan once the protests began; instead, she {2} it, adding two new sites to the original proposal.',
  choices: [['abandon', 'champion', 'publicize'], ['expanded', 'postponed', 'concealed']], answer: ['A', 'D'],
  explanation: {
    steps: ['"Instead" contrasts what critics expected with what happened.', 'Blank (ii) has the strongest clue: she added two new sites → expanded.', 'Expected the opposite of expanding → abandon.'],
    fastMethod: 'Solve (ii) from "adding two new sites", then reverse it for (i).',
    takeaway: 'Start with the blank whose clue is concrete.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Abandoning is the expected retreat that "instead" contrasts with.',
    B: 'Wrong for (i). Champion matches what she actually did, so no contrast.',
    C: 'Wrong for (i). Publicizing is not the opposite of expanding.',
    D: 'Correct for (ii). Adding sites = expanding.',
    E: 'Wrong for (ii). Adding sites is not postponing.',
    F: 'Wrong for (ii). Adding sites publicly is not concealing.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 70
},
{
  id: 'Q-TC-0009', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'Although the chef\'s early menus were notoriously {1}, crowding a dozen competing flavors onto every plate, her recent work shows a new {2}: some dishes contain only three ingredients.',
  choices: [['austere', 'baroque', 'bland'], ['restraint', 'exuberance', 'ambition']], answer: ['B', 'D'],
  explanation: {
    steps: ['Blank (i): "crowding a dozen competing flavors" → elaborate, overdone → baroque.', '"Although" contrasts early and recent work; "only three ingredients" → simplicity → restraint.'],
    fastMethod: 'Both blanks have clues right next to them; check the contrast fits.',
    takeaway: 'Use the description right after the blank as its definition.'
  },
  choiceExplanations: {
    A: 'Wrong for (i). Austere = plain; the opposite of a dozen flavors.',
    B: 'Correct for (i). Baroque = extravagantly ornate.',
    C: 'Wrong for (i). Bland = lacking flavor; a dozen flavors is not bland.',
    D: 'Correct for (ii). Three ingredients shows restraint.',
    E: 'Wrong for (ii). Exuberance describes the early work.',
    F: 'Wrong for (ii). Ambition is not shown by simplicity.'
  },
  likelyMistakeTags: ['Vocab unknown', 'Pivot/trigger missed'], targetTimeSec: 70
},
{
  id: 'Q-TC-0010', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 4, trap: false, trapType: null,
  stem: 'Scholars once regarded the merchant\'s diary as a {1} source, but the discovery of shipping records that confirm nearly every voyage it describes has made such skepticism look {2}.',
  choices: [['dubious', 'definitive', 'neglected'], ['prudent', 'unwarranted', 'fashionable']], answer: ['A', 'E'],
  explanation: {
    steps: ['"Such skepticism" tells you blank (i) expressed doubt → dubious.', 'Shipping records confirm the diary → the skepticism now looks unjustified → unwarranted.'],
    fastMethod: '"Such skepticism" is a direct label for blank (i).',
    takeaway: 'Phrases like "such skepticism" or "this enthusiasm" summarize an earlier blank.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Definitive is the opposite of skepticism.', C: 'Wrong for (i). Neglected is not skepticism.',
    D: 'Wrong for (ii). The records prove the doubts wrong, not wise.', E: 'Correct for (ii).', F: 'Wrong for (ii). Popularity is not the point; evidence is.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'Vocab nuance'], targetTimeSec: 75
},
{
  id: 'Q-TC-0011', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'Her manner in negotiations was so {1} that opponents often mistook it for weakness, only to discover too late that beneath the gentle tone lay a {2} refusal to concede anything of substance.',
  choices: [['mild', 'abrasive', 'erratic'], ['tentative', 'grudging', 'steely']], answer: ['A', 'F'],
  explanation: {
    steps: ['"Gentle tone" mistaken for weakness → blank (i) = mild.', '"Only to discover too late" → hidden strength → steely refusal.'],
    fastMethod: 'Appearance (mild) vs reality (steely).',
    takeaway: 'Appearance/reality contrasts are a classic two-blank structure.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Abrasive would not be mistaken for weakness.', C: 'Wrong for (i). Erratic is not "gentle".',
    D: 'Wrong for (ii). Tentative supports the weakness reading, which turned out false.', E: 'Wrong for (ii). Grudging implies she eventually conceded.', F: 'Correct for (ii). Steely = firm, unyielding.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 70
},
{
  id: 'Q-TC-0012', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 4, trap: false, trapType: null,
  stem: 'The economist\'s forecasts are rarely {1}; she prefers to hedge each prediction with so many conditions that her critics call her work {2} rather than bold.',
  choices: [['categorical', 'accurate', 'tentative'], ['equivocal', 'incisive', 'inflammatory']], answer: ['A', 'D'],
  explanation: {
    steps: ['She "hedges each prediction" → her forecasts are rarely firm and absolute → categorical.', 'Critics call her work hedged, the opposite of bold → equivocal.'],
    fastMethod: '"Rarely X; she hedges" → X = unhedged = categorical.',
    takeaway: '"Rarely X" + description of the opposite habit defines X.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Categorical = absolute, unqualified.', B: 'Wrong for (i). Hedging is about firmness, not accuracy.', C: 'Wrong for (i). "Rarely tentative" contradicts the hedging.',
    D: 'Correct for (ii). Equivocal = noncommittal.', E: 'Wrong for (ii). Incisive is praise; critics are contrasting with bold.', F: 'Wrong for (ii). Hedged work is not inflammatory.'
  },
  likelyMistakeTags: ['Vocab nuance', 'Pivot/trigger missed'], targetTimeSec: 75
},
{
  id: 'Q-TC-0013', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 2, trap: false, trapType: null,
  stem: 'The old bridge, once {1} by engineers as a model of efficient design, is now {2} as an example of how not to build in an earthquake zone.',
  choices: [['praised', 'ignored', 'feared'], ['cited', 'replaced', 'forgotten']], answer: ['A', 'D'],
  explanation: {
    steps: ['"Once … now" signals a change in reputation.', '"Model of efficient design" → praised.', 'Now it is mentioned as a negative example → cited.'],
    fastMethod: 'Model → praised; "as an example" → cited.',
    takeaway: 'Time pivots (once, now, formerly) signal change.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). A "model" is not ignored.', C: 'Wrong for (i). A model of efficient design was not feared.',
    D: 'Correct for (ii). Cited as an example.', E: 'Wrong for (ii). "Replaced as an example" is unidiomatic.', F: 'Wrong for (ii). It is still being used as an example.'
  },
  likelyMistakeTags: ['Careless/changed right answer'], targetTimeSec: 55
},
{
  id: 'Q-TC-0014', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 5, trap: false, trapType: null,
  stem: 'It would be {1} to describe the reforms as a triumph: they achieved their narrow goals, but the broader {2} their architects promised never materialized.',
  choices: [['facile', 'apt', 'cynical'], ['malaise', 'renewal', 'scrutiny']], answer: ['A', 'E'],
  explanation: {
    steps: ['Colon: the reforms succeeded narrowly but failed broadly → calling them a triumph is too simple → facile.', 'What architects promised that never came: something positive → renewal.'],
    fastMethod: 'Calling a partial success "a triumph" = oversimplified = facile.',
    takeaway: '"It would be ___ to say X: [qualification]" → the blank criticizes X as too simple or inaccurate.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Facile = superficial, too easy.', B: 'Wrong for (i). The colon says the description is NOT fully accurate.', C: 'Wrong for (i). Calling it a triumph is optimistic, not cynical.',
    D: 'Wrong for (ii). Architects would not promise malaise.', E: 'Correct for (ii).', F: 'Wrong for (ii). Scrutiny is not a promised benefit.'
  },
  likelyMistakeTags: ['Vocab nuance', 'Logic/argument structure'], targetTimeSec: 85
},
{
  id: 'Q-TC-0015', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'Because the archive\'s catalog was so {1}, researchers had to {2} each box by hand, often spending a week to find a single letter.',
  choices: [['exhaustive', 'rudimentary', 'digitized'], ['sift through', 'skim past', 'seal off']], answer: ['B', 'D'],
  explanation: {
    steps: ['Cause/effect: the catalog\'s quality caused researchers to search by hand for a week → poor catalog → rudimentary.', 'Search each box by hand → sift through.'],
    fastMethod: '"Because" → the result (a week of hand searching) tells you the cause was a bad catalog.',
    takeaway: 'Cause/effect pivots: the effect defines the cause.'
  },
  choiceExplanations: {
    A: 'Wrong for (i). An exhaustive catalog would save time.', B: 'Correct for (i). Rudimentary = basic, undeveloped.', C: 'Wrong for (i). A digitized catalog would make searching easier.',
    D: 'Correct for (ii).', E: 'Wrong for (ii). Skimming past boxes would not find letters.', F: 'Wrong for (ii). Sealing boxes is the opposite of searching.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-TC-0016', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 4, trap: false, trapType: null,
  stem: 'The reform\'s supporters predicted that it would {1} the agency\'s chronic delays. Instead, the new paperwork only {2} them, and the critics who had warned of exactly this outcome felt thoroughly {3}.',
  choices: [['alleviate', 'document', 'conceal'], ['compounded', 'resolved', 'disguised'], ['vindicated', 'chastened', 'indifferent']], answer: ['A', 'D', 'G'],
  explanation: {
    steps: ['Supporters predicted improvement → alleviate.', '"Instead" → the opposite happened: delays got worse → compounded.', 'Critics warned of exactly this → proven right → vindicated.'],
    fastMethod: 'Skeleton: predicted good → instead worse → critics proven right.',
    takeaway: 'Build the logical skeleton before looking at any column.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Supporters would not predict merely documenting delays.', C: 'Wrong for (i). Concealing delays is not a reform goal.',
    D: 'Correct for (ii). Compounded = made worse.', E: 'Wrong for (ii). "Instead" requires failure.', F: 'Wrong for (ii). Disguised does not fit "only … them" plus the critics being proven right.',
    G: 'Correct for (iii). Vindicated = proven right.', H: 'Wrong for (iii). Chastened = humbled; they were right, not wrong.', I: 'Wrong for (iii). "Thoroughly indifferent" contradicts their earlier warnings.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 90
},
{
  id: 'Q-TC-0017', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 5, trap: false, trapType: null,
  stem: 'For decades the poet was treated as a minor figure, admired for technical {1} but faulted for emotional {2}. Recent critics have reversed this verdict, finding in the very restraint once dismissed as coldness a {3} that more effusive contemporaries lack.',
  choices: [['virtuosity', 'clumsiness', 'eccentricity'], ['excess', 'reticence', 'volatility'], ['gravity', 'frivolity', 'naivety']], answer: ['A', 'E', 'G'],
  explanation: {
    steps: ['"Admired for technical ___" → positive skill → virtuosity.', '"Faulted for emotional ___" and "restraint once dismissed as coldness" → emotional holding back → reticence.', 'Critics now praise the restraint: it carries a seriousness that "effusive" poets lack → gravity.'],
    fastMethod: 'Blank (ii) is defined by "restraint … coldness" later in the passage. Use it first.',
    takeaway: 'Later sentences often define earlier blanks: read the whole passage first.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Virtuosity = great technical skill.', B: 'Wrong for (i). One is not "admired" for clumsiness.', C: 'Wrong for (i). Eccentricity is not technical praise.',
    D: 'Wrong for (ii). Excess is the opposite of restraint.', E: 'Correct for (ii). Reticence = restraint in expression.', F: 'Wrong for (ii). Volatility contradicts "coldness".',
    G: 'Correct for (iii). Gravity = seriousness, a quality effusive writers lack.', H: 'Wrong for (iii). Frivolity is not praise and contradicts restraint.', I: 'Wrong for (iii). Naivety is not something critics would praise here.'
  },
  likelyMistakeTags: ['Vocab nuance', 'Pivot/trigger missed'], targetTimeSec: 100
},
{
  id: 'Q-TC-0018', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 3, trap: false, trapType: null,
  stem: 'The startup\'s founder was {1} about the risks of her strategy; she told investors plainly that the company might fail. That {2} won her more trust than any polished projection could have, and funding {3} as a result.',
  choices: [['candid', 'evasive', 'complacent'], ['candor', 'bravado', 'secrecy'], ['dwindled', 'materialized', 'stalled']], answer: ['A', 'D', 'H'],
  explanation: {
    steps: ['"Told investors plainly that the company might fail" → candid.', '"That ___" refers back to her honesty → candor.', 'Won trust "as a result" → funding came → materialized.'],
    fastMethod: 'Blank (ii) repeats blank (i) in noun form; blank (iii) is a positive effect.',
    takeaway: '"That ___" usually names the quality described just before.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Speaking plainly is not evasive.', C: 'Wrong for (i). Complacent means unconcerned; she clearly saw the risks.',
    D: 'Correct for (ii).', E: 'Wrong for (ii). Bravado is showy confidence, not honesty about failure.', F: 'Wrong for (ii). She was open, not secret.',
    G: 'Wrong for (iii). Trust leads to more funding, not less.', H: 'Correct for (iii).', I: 'Wrong for (iii). Stalled contradicts "won her more trust … as a result".'
  },
  likelyMistakeTags: ['Careless/changed right answer'], targetTimeSec: 80
},
{
  id: 'Q-TC-0019', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 4, trap: false, trapType: null,
  stem: 'The documentary purports to be {1}, yet its selective editing reveals an unmistakable agenda. By omitting every interview that {2} its thesis, the filmmakers produced a work less {3} than propagandistic.',
  choices: [['impartial', 'polemical', 'whimsical'], ['complicated', 'corroborated', 'echoed'], ['tendentious', 'investigative', 'theatrical']], answer: ['A', 'D', 'H'],
  explanation: {
    steps: ['"Purports to be ___, yet … agenda" → claims neutrality → impartial.', 'Omitting interviews that would challenge the thesis → complicated (made it less simple).', '"Less ___ than propagandistic" → contrast with propaganda → investigative.'],
    fastMethod: 'Each blank sits beside its own clue: purports/agenda, omitting, less … than.',
    takeaway: '"Less X than Y" → X contrasts with Y.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). It would not "purport" to be polemical while having an agenda; no contrast.', C: 'Wrong for (i). Whimsy is unrelated to agenda.',
    D: 'Correct for (ii). Omitting interviews that complicated the thesis.', E: 'Wrong for (ii). Filmmakers with an agenda would keep corroborating interviews.', F: 'Wrong for (ii). Same problem: echoing interviews support the thesis.',
    G: 'Wrong for (iii). Tendentious = biased; it matches propagandistic instead of contrasting.', H: 'Correct for (iii).', I: 'Wrong for (iii). Theatrical does not contrast with propaganda.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 95
},
{
  id: 'Q-TC-0020', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 3, trap: false, trapType: null,
  stem: 'Initially {1} by the sheer size of the data set, the team soon devised a method to {2} it into manageable segments, and within a month their once {3} task had become routine.',
  choices: [['daunted', 'emboldened', 'unimpressed'], ['partition', 'inflate', 'obscure'], ['trivial', 'formidable', 'lucrative']], answer: ['A', 'D', 'H'],
  explanation: {
    steps: ['"Initially ___ by the sheer size" → intimidated → daunted.', 'Method into manageable segments → partition.', '"Once ___ task had become routine" → contrast with routine → formidable.'],
    fastMethod: 'Size → daunted; segments → partition; once vs routine → formidable.',
    takeaway: '"Once X, now routine" → X is the opposite of routine.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Sheer size does not embolden.', C: 'Wrong for (i). Contradicts "initially" and the later change.',
    D: 'Correct for (ii).', E: 'Wrong for (ii). Inflating does not create manageable segments.', F: 'Wrong for (ii). Obscuring data does not help.',
    G: 'Wrong for (iii). "Once trivial … had become routine" has no contrast.', H: 'Correct for (iii).', I: 'Wrong for (iii). Profitability is irrelevant.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 75
},
{
  id: 'Q-TC-0021', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', format: 'tc-1', difficulty: 4, trap: false, trapType: null,
  stem: 'The memoir\'s tone is relentlessly {1}: even the author\'s account of her own wedding reads like a list of grievances against the caterer.',
  choices: ['querulous', 'nostalgic', 'whimsical', 'reverent', 'phlegmatic'], answer: 'A',
  explanation: {
    steps: ['Colon → example: even a wedding becomes "a list of grievances".', 'Prediction: "complaining".', 'Querulous = complaining, peevish.'],
    fastMethod: '"Grievances" → complaining → querulous.',
    takeaway: 'An extreme example after a colon defines the blank.'
  },
  choiceExplanations: {
    A: 'Correct.', B: 'Wrong. Nostalgia is fond longing, not complaint.', C: 'Wrong. Whimsical = playful.', D: 'Wrong. Reverent = respectful.', E: 'Wrong. Phlegmatic = calm, unemotional; a list of grievances is not calm.'
  },
  likelyMistakeTags: ['Vocab unknown'], targetTimeSec: 55
},
{
  id: 'Q-TC-0022', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 3, trap: false, trapType: null,
  stem: 'The scientist\'s early papers were models of {1}, but her later work, written for a popular audience, sometimes sacrificed precision for vividness.',
  choices: ['rigor', 'whimsy', 'brevity', 'obscurity', 'flamboyance'], answer: 'A',
  explanation: {
    steps: ['Pivot "but": the early papers were the opposite of the later work.', 'The later work "sacrificed precision", so the early papers were precise and exacting.', 'Prediction: "precision" → rigor.'],
    fastMethod: 'Contrast the blank with "sacrificed precision" → "precision".',
    takeaway: 'With "but", the blank is the opposite of what follows the pivot.'
  },
  choiceExplanations: {
    A: 'Correct. Rigor = strict precision.',
    B: 'Wrong. Whimsy (playfulness) belongs with the vivid popular work, not in contrast to it.',
    C: 'Wrong. Brevity is unrelated to precision vs vividness.',
    D: 'Wrong. Obscurity is a fault; "models of" signals praise.',
    E: 'Wrong. Flamboyance fits the vivid later work, not the contrast.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 50
},
{
  id: 'Q-TC-0023', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 4, trap: false, trapType: null,
  stem: 'Far from being {1}, the negotiator\'s concessions were carefully calibrated: each was offered only after the other side had yielded something of equal value.',
  choices: ['gratuitous', 'strategic', 'reciprocal', 'grudging', 'deliberate'], answer: 'A',
  explanation: {
    steps: ['"Far from being X" → the concessions were the opposite of X.', 'What they actually were: calibrated, given only in exchange for something.', 'Opposite: given freely, for nothing → gratuitous.'],
    fastMethod: 'Three choices (strategic, reciprocal, deliberate) describe what the concessions WERE, so none can be the contrast.',
    takeaway: '"Far from X, Y" means X is the opposite of Y; eliminate choices that restate Y.'
  },
  choiceExplanations: {
    A: 'Correct. Gratuitous = given freely, without return.',
    B: 'Wrong. Strategic describes the calibrated concessions; no contrast.',
    C: 'Wrong. Reciprocal restates "in exchange for something of equal value".',
    D: 'Wrong. Grudging (reluctant) is not the opposite of calibrated exchange.',
    E: 'Wrong. Deliberate agrees with "carefully calibrated".'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 60
},
{
  id: 'Q-TC-0024', section: 'verbal', domain: 'tc', subtopic: 'tc-predict', format: 'tc-1', difficulty: 2, trap: false, trapType: null,
  stem: 'Because the documentary relied almost entirely on interviews with the director\'s close friends, critics found its portrait of him less than {1}.',
  choices: ['impartial', 'flattering', 'lengthy', 'sympathetic', 'intimate'], answer: 'A',
  explanation: {
    steps: ['Cause: only friends were interviewed.', 'Effect: the portrait was "less than" something → it lacked balance.', 'Prediction: "objective" → impartial.'],
    fastMethod: 'Friends-only sources → biased → "less than unbiased".',
    takeaway: '"Less than X" means "not X": predict the quality the cause would destroy.'
  },
  choiceExplanations: {
    A: 'Correct. Friends-only sources make it not impartial.',
    B: 'Wrong. Friends would make it MORE flattering.',
    C: 'Wrong. Length has nothing to do with the sources.',
    D: 'Wrong. Friends would make it more sympathetic.',
    E: 'Wrong. Close friends would make it more intimate.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 45
},
{
  id: 'Q-TC-0025', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'The committee\'s report was {1} in its praise of the program\'s goals but {2} about its results, noting that few of the promised improvements had materialized.',
  choices: [['effusive', 'tepid', 'ambiguous'], ['sanguine', 'skeptical', 'ecstatic']], answer: ['A', 'E'],
  explanation: {
    steps: ['Second blank first (it has the clue): few improvements materialized → doubtful → skeptical.', '"but" → the first blank contrasts with skeptical: warm, generous praise → effusive.'],
    fastMethod: 'Do the blank with the clearest clue first, then use the pivot for the other.',
    takeaway: 'Start with the blank whose clue is explicit.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Effusive = gushing; contrasts with skeptical.', B: 'Wrong for (i). Tepid praise would not contrast with "but … skeptical".', C: 'Wrong for (i). "Ambiguous in its praise" does not set up the contrast.',
    D: 'Wrong for (ii). Sanguine = optimistic; contradicts "few improvements".', E: 'Correct for (ii).', F: 'Wrong for (ii). Ecstatic is the opposite of the clue.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-TC-0026', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 4, trap: false, trapType: null,
  stem: 'Although the novelist is often described as {1}, her letters reveal a writer who {2} every sentence, sometimes revising a single paragraph for weeks.',
  choices: [['facile', 'meticulous', 'reclusive'], ['agonized over', 'dashed off', 'plagiarized']], answer: ['A', 'D'],
  explanation: {
    steps: ['Second blank: revising a paragraph for weeks → she agonized over every sentence.', '"Although" → her reputation is the opposite: writing easily, without effort → facile.'],
    fastMethod: 'Clue for (ii) is explicit ("revising … for weeks"); reverse it for (i).',
    takeaway: 'Trap: "meticulous" fits the letters, but "Although" demands the opposite.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Facile = working with (sometimes superficial) ease.', B: 'Wrong for (i). Meticulous agrees with the letters; no contrast.', C: 'Wrong for (i). Reclusive is unrelated to how she writes.',
    D: 'Correct for (ii).', E: 'Wrong for (ii). Dashing off contradicts weeks of revision.', F: 'Wrong for (ii). Nothing suggests copying.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Vocab nuance'], targetTimeSec: 70
},
{
  id: 'Q-TC-0027', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 4, trap: false, trapType: null,
  stem: 'The new evidence did not so much {1} the theory as {2} it: the core claim survived, but several of its bolder predictions had to be abandoned.',
  choices: [['overturn', 'corroborate', 'obscure'], ['refine', 'vindicate', 'popularize']], answer: ['A', 'D'],
  explanation: {
    steps: ['After the colon: the core survived but parts were dropped → the theory was adjusted, not destroyed.', '"Did not so much X as Y": Y is what happened (refine), X is the stronger thing that did not happen (overturn).'],
    fastMethod: '"Not so much X as Y" → X is too strong, Y is accurate.',
    takeaway: 'The colon gives the evidence; the "not so much … as" frame tells you which blank is the real result.'
  },
  choiceExplanations: {
    A: 'Correct for (i). Overturn is the stronger outcome that did not happen.', B: 'Wrong for (i). Corroborate would not be contrasted with refining.', C: 'Wrong for (i). Obscure is unrelated to the colon\'s description.',
    D: 'Correct for (ii). Keeping the core and dropping parts = refining.', E: 'Wrong for (ii). Abandoned predictions are not a vindication.', F: 'Wrong for (ii). Nothing about popularity.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Logic/argument structure'], targetTimeSec: 70
},
{
  id: 'Q-TC-0028', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 5, trap: false, trapType: null,
  stem: 'The historian\'s thesis is undeniably {1}: it overturns a century of scholarly consensus. Yet her evidence, drawn from a handful of {2} letters by writers unlike most of their contemporaries, is too {3} to bear the weight she places on it.',
  choices: [['iconoclastic', 'derivative', 'modest'], ['representative', 'idiosyncratic', 'voluminous'], ['slender', 'robust', 'technical']], answer: ['A', 'E', 'G'],
  explanation: {
    steps: ['(i) The colon defines it: overturns consensus → iconoclastic.', '(ii) "writers unlike most of their contemporaries" → unusual, personal → idiosyncratic.', '(iii) "a handful" and "too … to bear the weight" → thin → slender.'],
    fastMethod: 'Each blank has its own clue: colon for (i), "unlike most" for (ii), "handful … too … to bear the weight" for (iii).',
    takeaway: 'In 3-blank items, find a separate clue for each blank before checking the whole sentence.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Derivative = unoriginal; the opposite of overturning consensus.', C: 'Wrong for (i). A modest thesis would not overturn a century of consensus.',
    D: 'Wrong for (ii). Contradicts "unlike most of their contemporaries".', E: 'Correct for (ii).', F: 'Wrong for (ii). "A handful" is not voluminous.',
    G: 'Correct for (iii).', H: 'Wrong for (iii). Robust evidence could bear the weight.', I: 'Wrong for (iii). Technicality is not why evidence fails to support a claim.'
  },
  likelyMistakeTags: ['Vocab unknown', 'Pivot/trigger missed'], targetTimeSec: 90
},
{
  id: 'Q-TC-0029', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-3', difficulty: 4, trap: false, trapType: null,
  stem: 'Officials hoped the new regulations would {1} the industry\'s worst abuses without {2} legitimate businesses; critics, however, predicted that the rules would prove so {3} that only the largest firms could afford to comply.',
  choices: [['curb', 'condone', 'publicize'], ['burdening', 'exempting', 'informing'], ['onerous', 'lenient', 'vague']], answer: ['A', 'D', 'G'],
  explanation: {
    steps: ['(i) Regulations aimed at abuses → curb (restrain) them.', '(ii) "without ___ legitimate businesses" → the harm they hoped to avoid → burdening.', '(iii) "only the largest firms could afford to comply" → costly, heavy → onerous.'],
    fastMethod: 'The critics\' prediction (iii) is the feared version of (ii): burden → onerous.',
    takeaway: 'Parallel structure links blanks: the critics predict exactly what the officials hoped to avoid.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Regulations would not be hoped to condone abuses.', C: 'Wrong for (i). Publicizing is not the aim of regulation here.',
    D: 'Correct for (ii).', E: 'Wrong for (ii). Exempting businesses would not be a harm to avoid.', F: 'Wrong for (ii). "Without informing" makes no sense as a hoped-for outcome.',
    G: 'Correct for (iii).', H: 'Wrong for (iii). Lenient rules would be easy for everyone to follow.', I: 'Wrong for (iii). Vagueness does not explain why only large firms could afford compliance.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 80
},
{
  id: 'Q-TC-0030', section: 'verbal', domain: 'tc', subtopic: 'tc-pivots', format: 'tc-1', difficulty: 5, trap: false, trapType: null,
  stem: 'It would be a mistake to read the senator\'s silence on the bill as {1}: she has rarely let a chance to attack a rival\'s proposal pass, so her uncharacteristic restraint more likely signals private approval.',
  choices: ['acquiescence', 'disapproval', 'complicity', 'deference', 'candor'], answer: 'B',
  explanation: {
    steps: ['The author\'s view: the silence signals approval.', '"It would be a mistake to read it as X" → X is the opposite reading: disapproval.', 'Check: she usually attacks proposals she dislikes; silence = no attack = not disapproval.'],
    fastMethod: 'Double negative: "a mistake to read as X" → the author believes not-X. The author believes approval → X = disapproval.',
    takeaway: 'Rephrase double negatives in plain words before predicting.'
  },
  choiceExplanations: {
    A: 'Wrong. Acquiescence (quiet acceptance) is close to the author\'s own reading, not the mistaken one.',
    B: 'Correct. The mistaken reading is that silence means disapproval.',
    C: 'Wrong. Complicity implies wrongdoing; nothing suggests it.',
    D: 'Wrong. Deference is close to approval; it is not the rejected reading.',
    E: 'Wrong. Silence is not candor, and candor is not the issue.'
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Logic/argument structure'], targetTimeSec: 70
},
{
  id: 'Q-TC-0031', section: 'verbal', domain: 'tc', subtopic: 'tc-multi-blank', format: 'tc-2', difficulty: 3, trap: false, trapType: null,
  stem: 'Once dismissed as a {1} pursuit fit only for hobbyists, amateur astronomy has become {2} to professional research: volunteers now discover a significant share of new comets.',
  choices: [['frivolous', 'lucrative', 'rigorous'], ['peripheral', 'integral', 'antithetical']], answer: ['A', 'E'],
  explanation: {
    steps: ['(i) "dismissed … fit only for hobbyists" → unserious → frivolous.', '(ii) Volunteers discover many comets → essential to research → integral.'],
    fastMethod: '"Once dismissed as X, has become Y" → X negative, Y positive.',
    takeaway: 'Time contrasts ("once … now") are pivots too.'
  },
  choiceExplanations: {
    A: 'Correct for (i).', B: 'Wrong for (i). Lucrative is not a reason to dismiss a hobby.', C: 'Wrong for (i). Rigorous is praise, not dismissal.',
    D: 'Wrong for (ii). Peripheral contradicts "significant share".', E: 'Correct for (ii).', F: 'Wrong for (ii). Antithetical (opposed) does not fit contributing discoveries.'
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 55
}
);
