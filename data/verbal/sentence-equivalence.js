/* data/verbal/sentence-equivalence.js — original Sentence Equivalence questions (6 choices, pick 2). */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.questions.push(
{
  id: 'Q-SE-0001', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 3, trap: false, trapType: null,
  stem: 'Despite his reputation for ______, the minister answered every question at length and with surprising candor.',
  choices: ['taciturnity', 'loquacity', 'garrulousness', 'reticence', 'eloquence', 'duplicity'], answer: ['A', 'D'],
  explanation: {
    steps: ['"Despite" + "answered at length with candor" → his reputation was for the opposite: keeping quiet.', 'Reticence and taciturnity both mean reluctance to speak.'],
    fastMethod: 'Predict "being quiet" → find the pair.',
    takeaway: 'The pair that matches the prediction wins; the other synonym pair is the trap.'
  },
  choiceExplanations: {
    A: 'Correct. Taciturnity = habitual silence.',
    B: 'Wrong. Loquacity = talkativeness; no contrast with answering at length.',
    C: 'Wrong. Garrulousness pairs with loquacity: a trap pair that contradicts "despite".',
    D: 'Correct. Reticence = reluctance to speak.',
    E: 'Wrong. Eloquence has no synonym here and does not contrast with long answers.',
    F: 'Wrong. Duplicity (deceit) contrasts with candor, but has no partner among the choices.'
  
  },
  likelyMistakeTags: ['Trap synonym pair', 'Pivot/trigger missed'], targetTimeSec: 60
},
{
  id: 'Q-SE-0002', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 3, trap: false, trapType: null,
  stem: 'The committee\'s report was deliberately ______, giving each faction enough room to claim victory.',
  choices: ['concise', 'ambiguous', 'exhaustive', 'belligerent', 'lucid', 'equivocal'], answer: ['B', 'F'],
  explanation: {
    steps: ['Each faction could claim victory → the report could be read in different ways.', 'Equivocal and ambiguous.'],
    fastMethod: 'Prediction: "open to multiple readings".',
    takeaway: '"Deliberately" vague documents = equivocal/ambiguous.'
  },
  choiceExplanations: { A: 'Wrong. Brevity does not create multiple readings.', B: 'Correct.', C: 'Wrong. Thoroughness is unrelated to letting both sides win.', D: 'Wrong. A belligerent report would provoke, not satisfy, factions.', E: 'Wrong. Lucid = clear; clarity would not let every side claim victory.', F: 'Correct.' 
  },
  likelyMistakeTags: ['Vocab nuance'], targetTimeSec: 55
},
{
  id: 'Q-SE-0003', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 2, trap: false, trapType: null,
  stem: 'Known for her ______ habits, the professor reused envelopes, repaired her own shoes and had not bought a new coat in fifteen years.',
  choices: ['lavish', 'prodigal', 'thrifty', 'eccentric', 'frugal', 'slovenly'], answer: ['C', 'E'],
  explanation: {
    steps: ['Examples: reusing, repairing, not buying → careful with money.', 'Frugal and thrifty.'],
    fastMethod: 'Predict "economical".',
    takeaway: 'A list of examples after the blank defines it.'
  },
  choiceExplanations: { A: 'Wrong. Lavish = extravagant: the opposite.', B: 'Wrong. Prodigal = wasteful; pairs with lavish as a trap pair.', C: 'Correct.', D: 'Wrong. Eccentric = odd; no partner and not the point of the examples.', E: 'Correct.', F: 'Wrong. Slovenly = messy; repairing shoes is not messiness.' 
  },
  likelyMistakeTags: ['Vocab unknown', 'Trap synonym pair'], targetTimeSec: 45
},
{
  id: 'Q-SE-0004', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 4, trap: false, trapType: null,
  stem: 'The historian\'s new book is less a work of scholarship than an act of ______: page after page praises the general without a single critical word.',
  choices: ['revisionism', 'iconoclasm', 'polemic', 'censure', 'hagiography', 'adulation'], answer: ['E', 'F'],
  explanation: {
    steps: ['Colon → the book only praises the general.', 'Prediction: "uncritical praise".', 'Hagiography (idealizing biography) and adulation (excessive admiration) produce sentences alike in meaning.'],
    fastMethod: 'Praise without criticism → hagiography/adulation.',
    takeaway: 'SE answers need not be dictionary synonyms; they must produce the same meaning.'
  },
  choiceExplanations: { A: 'Wrong. Revisionism reinterprets history; nothing about praise.', B: 'Wrong. Iconoclasm attacks revered figures: the opposite.', C: 'Wrong. A polemic attacks; this book only praises.', D: 'Wrong. Censure = harsh criticism; pairs with polemic/iconoclasm, all opposite to the clue.', E: 'Correct. Hagiography = biography that treats its subject as a saint.', F: 'Correct. Adulation = excessive admiration.' 
  },
  likelyMistakeTags: ['Vocab unknown', 'Vocab nuance'], targetTimeSec: 70
},
{
  id: 'Q-SE-0005', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 3, trap: false, trapType: null,
  stem: 'Although the evidence for the theory remains ______, its proponents speak as though every question had been settled.',
  choices: ['inconclusive', 'overwhelming', 'compelling', 'fabricated', 'abundant', 'equivocal'], answer: ['A', 'F'],
  explanation: {
    steps: ['"Although" contrasts the evidence with "every question settled".', 'So the evidence is NOT settled: inconclusive, equivocal.'],
    fastMethod: 'Predict "not decisive".',
    takeaway: 'Contrast pivots point the blank away from the clue.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. Pairs with compelling as the trap pair; no contrast.', C: 'Wrong. Compelling evidence would not contrast with "settled".', D: 'Wrong. Too extreme; nothing suggests fraud, and it has no partner.', E: 'Wrong. Abundant is about quantity, not decisiveness.', F: 'Correct. Equivocal evidence points both ways.' 
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Trap synonym pair'], targetTimeSec: 55
},
{
  id: 'Q-SE-0006', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 4, trap: false, trapType: null,
  stem: 'Rather than ______ the dissenters, the chair invited them to present their case at length, a gesture that disarmed even her fiercest critics.',
  choices: ['silencing', 'placating', 'consulting', 'flattering', 'muzzling', 'indulging'], answer: ['A', 'E'],
  explanation: {
    steps: ['"Rather than" → the opposite of inviting them to present at length.', 'Opposite = preventing them from speaking: silencing, muzzling.'],
    fastMethod: 'Opposite of "let them speak at length".',
    takeaway: '"Rather than X, Y" → X is the opposite of Y.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. Placating is close to what she actually did (it disarmed critics); no contrast.', C: 'Wrong. Consulting is close to what she did.', D: 'Wrong. Flattering is not the opposite of inviting them to speak.', E: 'Correct. Muzzling = preventing from speaking.', F: 'Wrong. Indulging pairs loosely with placating but matches her action rather than contrasting with it.' 
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Trap synonym pair'], targetTimeSec: 60
},
{
  id: 'Q-SE-0007', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 2, trap: false, trapType: null,
  stem: 'The new manager\'s ______ instructions left the team unsure what was expected of them.',
  choices: ['vague', 'detailed', 'nebulous', 'curt', 'generous', 'explicit'], answer: ['A', 'C'],
  explanation: {
    steps: ['Unsure what was expected → unclear instructions → vague, nebulous.'],
    fastMethod: 'Predict "unclear".',
    takeaway: 'Effects (unsure) define causes (unclear instructions).'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. Detailed pairs with explicit: the opposite.', C: 'Correct. Nebulous = hazy, ill-defined.', D: 'Wrong. Curt = rudely brief; brief instructions can still be clear, and it has no partner.', E: 'Wrong. Irrelevant.', F: 'Wrong. Explicit instructions would remove doubt.' 
  },
  likelyMistakeTags: ['Vocab unknown'], targetTimeSec: 40
},
{
  id: 'Q-SE-0008', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 5, trap: false, trapType: null,
  stem: 'Her critique of the policy was ______ rather than wholesale: she accepted its aims and objected only to a few specific provisions.',
  choices: ['scathing', 'limited', 'trenchant', 'qualified', 'perfunctory', 'unstinting'], answer: ['B', 'D'],
  explanation: {
    steps: ['"Rather than wholesale" + "objected only to a few provisions" → partial criticism.', 'Qualified (restricted, not total) and limited.'],
    fastMethod: 'Predict "partial".',
    takeaway: '"Qualified" on the GRE often means limited or restricted, not "competent".'
  },
  choiceExplanations: { A: 'Wrong. Scathing = severe; contradicts "only a few provisions".', B: 'Correct.', C: 'Wrong. Trenchant = sharp and incisive; describes force, not scope.', D: 'Correct. Secondary meaning: restricted.', E: 'Wrong. Perfunctory = done without care; nothing says she was careless.', F: 'Wrong. Unstinting = unlimited: the opposite.' 
  },
  likelyMistakeTags: ['Vocab nuance', 'Trap synonym pair'], targetTimeSec: 70
},
{
  id: 'Q-SE-0009', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 2, trap: false, trapType: null,
  stem: 'Years of conflicting directives had made the staff ______: they now greeted every announcement from headquarters with raised eyebrows.',
  choices: ['jubilant', 'dubious', 'gullible', 'diligent', 'skeptical', 'credulous'], answer: ['B', 'E'],
  explanation: {
    steps: ['Conflicting directives + raised eyebrows → doubt.', 'Skeptical and dubious.'],
    fastMethod: 'Predict "doubtful".',
    takeaway: 'Body-language clues (raised eyebrows) are fair clues.'
  },
  choiceExplanations: { A: 'Wrong. No reason for joy.', B: 'Correct. Dubious = doubtful.', C: 'Wrong. Gullible pairs with credulous: trap pair.', D: 'Wrong. Diligence is unrelated to raised eyebrows.', E: 'Correct.', F: 'Wrong. Credulous = too ready to believe; the opposite.' 
  },
  likelyMistakeTags: ['Trap synonym pair'], targetTimeSec: 45
},
{
  id: 'Q-SE-0010', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 3, trap: false, trapType: null,
  stem: 'The negotiator\'s ______ manner, so different from the bluster of her predecessor, reassured both delegations that progress was possible.',
  choices: ['brusque', 'bombastic', 'imperturbable', 'placid', 'mercurial', 'officious'], answer: ['C', 'D'],
  explanation: {
    steps: ['"So different from the bluster" → calm, steady.', 'Placid and imperturbable.'],
    fastMethod: 'Opposite of bluster = calm.',
    takeaway: '"So different from X" → the blank contrasts with X.'
  },
  choiceExplanations: { A: 'Wrong. Brusque = abrupt; not reassuring.', B: 'Wrong. Bombastic = blustering: the predecessor\'s style.', C: 'Correct. Imperturbable = unshakably calm.', D: 'Correct. Placid = calm.', E: 'Wrong. Mercurial = unpredictable; not reassuring.', F: 'Wrong. Officious = meddling.' 
  },
  likelyMistakeTags: ['Vocab unknown', 'Pivot/trigger missed'], targetTimeSec: 55
},
{
  id: 'Q-SE-0011', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 3, trap: false, trapType: null,
  stem: 'Although the plot is ______, the film succeeds because its performances give familiar scenes unexpected depth.',
  choices: ['novel', 'trite', 'innovative', 'intricate', 'implausible', 'hackneyed'], answer: ['B', 'F'],
  explanation: {
    steps: ['"Although" contrasts the plot with the film\'s success; "familiar scenes" → the plot is unoriginal.', 'Hackneyed and trite.'],
    fastMethod: '"Familiar" defines the blank.',
    takeaway: 'Look for a word later in the sentence that restates the blank.'
  },
  choiceExplanations: { A: 'Wrong. Novel = new; contradicts "familiar".', B: 'Correct.', C: 'Wrong. Innovative pairs with novel: trap pair.', D: 'Wrong. Intricacy is not about familiarity.', E: 'Wrong. Implausible has no partner, and the clue is "familiar", not unbelievable.', F: 'Correct.' 
  },
  likelyMistakeTags: ['Trap synonym pair', 'Vocab unknown'], targetTimeSec: 50
},
{
  id: 'Q-SE-0012', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 5, trap: false, trapType: null,
  stem: 'The essayist has a gift for the ______ phrase: a single sentence of hers can do the work of a paragraph.',
  choices: ['pedantic', 'florid', 'pithy', 'ornate', 'succinct', 'prolix'], answer: ['C', 'E'],
  explanation: {
    steps: ['A sentence doing the work of a paragraph → brief but full of meaning.', 'Pithy and succinct.'],
    fastMethod: 'Predict "short and meaningful".',
    takeaway: 'Pithy = brief and forceful; prolix = wordy.'
  },
  choiceExplanations: { A: 'Wrong. Pedantic = showing off learning.', B: 'Wrong. Florid = flowery, the opposite of economical.', C: 'Correct.', D: 'Wrong. Ornate pairs with florid: trap pair.', E: 'Correct.', F: 'Wrong. Prolix = long-winded.' 
  },
  likelyMistakeTags: ['Vocab nuance', 'Trap synonym pair'], targetTimeSec: 50
},
{
  id: 'Q-SE-0013', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 4, trap: false, trapType: null,
  stem: 'Far from ______ the rumors, the company\'s vague and delayed statement only lent them credibility.',
  choices: ['ignoring', 'circulating', 'confirming', 'refuting', 'dispelling', 'fueling'], answer: ['D', 'E'],
  explanation: {
    steps: ['"Far from" → opposite of "lent them credibility".', 'Opposite = showing the rumors false: dispelling, refuting.'],
    fastMethod: 'Far from X → X is the opposite of what happened.',
    takeaway: 'Fueling/confirming is the trap pair: it describes what actually happened.'
  },
  choiceExplanations: { A: 'Wrong. Ignoring is not the opposite of lending credibility, and it has no partner.', B: 'Wrong. Circulating = spreading; matches the outcome.', C: 'Wrong. Pairs with fueling; matches rather than contrasts.', D: 'Correct.', E: 'Correct.', F: 'Wrong. Fueling is what the statement did; no contrast.' 
  },
  likelyMistakeTags: ['Pivot/trigger missed', 'Trap synonym pair'], targetTimeSec: 55
},
{
  id: 'Q-SE-0014', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 2, trap: false, trapType: null,
  stem: 'The young violinist\'s technique was ______, but critics agreed that her interpretations still lacked emotional depth.',
  choices: ['expressive', 'faltering', 'flawless', 'soulful', 'erratic', 'impeccable'], answer: ['C', 'F'],
  explanation: {
    steps: ['"But … still lacked emotional depth" → contrast with a strength.', 'Technique was excellent: impeccable, flawless.'],
    fastMethod: 'Strength vs weakness structure: technique (+) but emotion (−).',
    takeaway: '"But" with "still lacked" signals the blank is positive.'
  },
  choiceExplanations: { A: 'Wrong. Expressive contradicts "lacked emotional depth".', B: 'Wrong. A weak technique would not contrast with weak emotion.', C: 'Correct.', D: 'Wrong. Soulful pairs with expressive: contradicts the clue.', E: 'Wrong. Pairs with faltering: no contrast.', F: 'Correct.' 
  },
  likelyMistakeTags: ['Pivot/trigger missed'], targetTimeSec: 45
},
{
  id: 'Q-SE-0015', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 4, trap: false, trapType: null,
  stem: 'Long considered an ______ of the region\'s cuisine, the dish turns out to have been introduced by traders only a century ago.',
  choices: ['innovation', 'import', 'anomaly', 'exemplar', 'archetype', 'aberration'], answer: ['D', 'E'],
  explanation: {
    steps: ['"Turns out to have been introduced … only a century ago" contrasts with what it was "long considered".', 'It was considered a classic, representative example: archetype, exemplar.'],
    fastMethod: 'Surprise structure: considered X, actually recent import → X = classic model.',
    takeaway: '"Long considered X, it turns out Y" → X contrasts with Y.'
  },
  choiceExplanations: { A: 'Wrong. Being introduced recently fits innovation; no contrast.', B: 'Wrong. Import is what it actually was.', C: 'Wrong. Pairs with aberration: no contrast.', D: 'Correct.', E: 'Correct.', F: 'Wrong. Aberration (deviation) does not contrast with being imported.' 
  },
  likelyMistakeTags: ['Vocab nuance', 'Trap synonym pair'], targetTimeSec: 60
},
{
  id: 'Q-SE-0016', section: 'verbal', domain: 'se', subtopic: 'se-pairs', format: 'se', difficulty: 2, trap: false, trapType: null,
  stem: 'The hikers grew ______ as the storm clouds gathered and the trail markers disappeared one by one.',
  choices: ['exultant', 'nonchalant', 'uneasy', 'lethargic', 'apprehensive', 'complacent'], answer: ['C', 'E'],
  explanation: {
    steps: ['Storm clouds + disappearing markers → worry.', 'Apprehensive and uneasy.'],
    fastMethod: 'Predict "worried".',
    takeaway: 'Setting details define mood.'
  },
  choiceExplanations: { A: 'Wrong. Exultant = joyful.', B: 'Wrong. Pairs with complacent: the opposite of worry.', C: 'Correct.', D: 'Wrong. Lethargic = sluggish; not caused by danger signs.', E: 'Correct.', F: 'Wrong. Complacent = smugly unconcerned.' 
  },
  likelyMistakeTags: ['Vocab unknown'], targetTimeSec: 40
}
);
