/* words-12.js — Reasoning, Speech acts, Movement, Essentials */
window.GRE = window.GRE || {};
GRE.vocab = GRE.vocab || [];
/* Row format (one word per line, fields separated by |):
   word | pos (v, n, adj, adv) | definition | connotation (+ positive, - negative, 0 neutral) |
   original example sentence | synonyms (comma-separated) | antonyms (comma-separated, may be empty) |
   root note (optional) | intensity note (optional)
   GRE.addWords(cluster, text) turns the rows into word objects (schema: docs/CONTENT_GUIDE.md). */
GRE.addWords = GRE.addWords || function (cluster, text) {
  var C = { '+': 'positive', '-': 'negative', '0': 'neutral' }, P = { v: 'verb', n: 'noun', adj: 'adjective', adv: 'adverb' };
  text.split('\n').forEach(function (line) {
    line = line.trim(); if (!line) return;
    var f = line.split('|').map(function (s) { return s.trim(); });
    GRE.vocab.push({ word: f[0], pos: P[f[1]] || f[1], def: f[2], connotation: C[f[3]] || f[3], example: f[4],
      synonyms: f[5] ? f[5].split(/\s*,\s*/) : [], antonyms: f[6] ? f[6].split(/\s*,\s*/) : [], cluster: cluster, roots: f[7] || '', intensity: f[8] || '' });
  });
};

GRE.addWords('Reasoning and argument', `
infer|v|to deduce from evidence|0|From the rising costs, we can infer that margins fell.|deduce, conclude, derive|imply||
imply|v|to suggest without stating directly|0|The tone of the passage implies disapproval.|suggest, hint, insinuate|state explicitly||
premise|n|a statement assumed to be true and used to draw a conclusion|0|Attack the premise, not the conclusion.|assumption, proposition, basis|conclusion||
corollary|n|a proposition that follows from one already proved; a natural consequence|0|A corollary of higher prices is lower demand.|consequence, result, upshot|cause||
axiom|n|a statement accepted as true without proof|0|It is an axiom that a+b=b+a.|principle, postulate, truism|||
postulate|v|to assume as a basis for reasoning|0|The model postulates rational buyers.|hypothesize, assume, posit|prove, verify||
posit|v|to put forward as fact or as a basis for argument|0|The author posits that habits drive success.|assert, propose, postulate|deny||
conjecture|n|an opinion formed on incomplete information|0|Without data, that claim is mere conjecture.|speculation, guess, hypothesis|fact, certainty||
empirical|adj|based on observation or experiment|0|The claim needs empirical support.|observational, experimental, factual|theoretical, conjectural|Gk. empeiria = experience|
a priori|adj|based on theory rather than experience|0|An a priori argument does not need a survey.|deductive, theoretical, presumptive|a posteriori, empirical||
fallacious|adj|based on a mistaken belief|-|The fallacious argument assumed correlation meant cause.|false, erroneous, specious|valid, sound||
tenuous|adj|very weak or slight|-|The link between the two events is tenuous.|weak, flimsy, shaky|strong, solid|L. tenuis = thin|
tenable|adj|able to be maintained or defended|+|Her position is tenable only if costs stay low.|defensible, justifiable, sound|untenable, indefensible||
untenable|adj|not able to be maintained or defended|-|The argument became untenable after the new data.|indefensible, unsound, unsupportable|tenable, defensible||
plausible|adj|seeming reasonable or probable|0|The explanation is plausible but unproven.|credible, reasonable, believable|implausible, unlikely||
credible|adj|able to be believed; convincing|+|The witness gave a credible account.|believable, plausible, convincing|incredible, implausible||
dichotomy|n|a division into two contrasting things|0|The essay rejects the dichotomy between work and play.|division, split, contrast|unity||
paradox|n|a seemingly contradictory statement that may be true|0|The paradox: more choices made shoppers less happy.|contradiction, puzzle, anomaly|||
paradigm|n|a typical example or model; a framework of thought|0|The discovery forced a paradigm shift in physics.|model, framework, pattern|||
extrapolate|v|to extend known data to estimate unknown values|0|Don't extrapolate a trend from two data points.|project, infer, extend|||
generalize|v|to make a broad statement from specific cases|0|One bad mock does not justify generalizing about your ability.|extrapolate, universalize, infer|specify||
caveat|n|a warning or proviso|0|The study came with a caveat: the sample was small.|warning, proviso, qualification|||
qualify|v|to make a statement less absolute|0|Strong essays qualify their thesis.|modify, limit, temper|exaggerate||
`);

GRE.addWords('Essentials: speech and expression', `
eloquent|adj|fluent and persuasive in speaking or writing|+|The eloquent closing speech won over the jury.|articulate, expressive, persuasive|inarticulate||
euphemism|n|a mild word substituted for a harsh one|0|"Let go" is a euphemism for fired.|understatement, polite term, circumlocution|dysphemism||
hyperbole|n|exaggerated statements not meant literally|0|"I've told you a million times" is hyperbole.|exaggeration, overstatement, embellishment|understatement||
understatement|n|presenting something as less than it is|0|Calling the flood "a bit of rain" was an understatement.|litotes, minimization, restraint|exaggeration, hyperbole||
irony|n|expression of meaning by using language that signifies the opposite|0|The irony was that the safety inspector tripped.|sarcasm, paradox, incongruity|||
polemic|n|a strong verbal or written attack on someone or something|0|The book is less history than polemic.|diatribe, invective, criticism|praise||
polemical|adj|strongly critical or controversial|0|The polemical essay invited fierce replies.|controversial, contentious, critical|conciliatory, irenic||
rhetoric|n|persuasive language, often insincere|0|Behind the rhetoric, the policy changed little.|oratory, bombast, grandiloquence|||
exhort|v|to strongly encourage or urge|+|The coach exhorted the team to finish strong.|urge, encourage, press|discourage, deter||
enjoin|v|to instruct or urge; to prohibit by court order|0|The court enjoined the company from selling the drug.|order, command, prohibit|allow, permit||
implore|v|to beg someone earnestly|0|She implored him to see a doctor.|beg, plead, entreat|command||
entreat|v|to ask earnestly or anxiously|0|The villagers entreated the governor for help.|implore, beg, plead|demand||
beseech|v|to ask urgently and fervently|0|"I beseech you, reconsider," he wrote.|implore, beg, entreat|command||
cajolery|n|persuasion by flattery|0|No amount of cajolery would change her vote.|flattery, coaxing, blandishments|coercion||
expound|v|to explain in detail|0|The professor expounded on the theory for an hour.|explain, elaborate, explicate|summarize||
reiterate|v|to say again for emphasis|0|Let me reiterate: test zero in every QC.|repeat, restate, recapitulate|||
allude|v|to suggest or refer to indirectly|0|She alluded to problems without naming them.|refer, hint, suggest|state explicitly||
insinuate|v|to suggest something bad in an indirect way|-|He insinuated that she had cheated.|imply, hint, intimate|state||
intimate|v|to imply or hint|0|The minister intimated that a deal was close.|suggest, hint, imply|state openly||
aver|v|to state as a fact; assert|0|The witness averred that she saw the car.|assert, declare, affirm|deny||
`);

GRE.addWords('Essentials: frequent GRE words', `
ameliorate|v|to make something bad better|+|New lighting ameliorated the dim reading room.|improve, enhance, alleviate|worsen, exacerbate|L. melior = better|
anomie|n|lack of usual social or ethical standards|-|The novel portrays the anomie of a city without community.|alienation, normlessness, isolation|community, belonging||
complacent|adj|smugly satisfied, unaware of dangers|-|After two good mocks, he grew complacent and skipped review.|smug, self-satisfied, unconcerned|vigilant, concerned||
eminent|adj|famous and respected in a field|+|An eminent statistician reviewed the paper.|distinguished, prominent, renowned|unknown, obscure||
imminent|adj|about to happen|0|With the test imminent, she switched to light review.|impending, approaching, near|distant, remote||
ingenious|adj|clever, original and inventive|+|An ingenious shortcut cut the problem to one step.|clever, inventive, resourceful|unimaginative, dull||
tortuous|adj|full of twists and turns; excessively complex|0|The tortuous mountain road took three hours.|winding, twisting, convoluted|straight, direct||
torturous|adj|characterized by pain or suffering|-|The torturous wait for results lasted two weeks.|agonizing, painful, excruciating|pleasant||
discrete|adj|individually separate and distinct|0|The data falls into discrete categories.|separate, distinct, individual|continuous, connected||
prodigy|n|a young person with exceptional talent|+|The chess prodigy beat a grandmaster at twelve.|genius, wonder, talent|||
equivocation|n|the use of ambiguous language to conceal the truth|-|After an hour of equivocation, the CEO admitted the losses.|prevarication, evasion, hedging|directness||
ostensible|adj|stated or appearing to be true, but not necessarily so|0|The ostensible reason was cost; the real reason was politics.|apparent, seeming, professed|real, actual||
ostensibly|adv|apparently or purportedly, but perhaps not actually|0|Ostensibly a vacation, the trip was really a job interview.|apparently, seemingly, supposedly|actually, genuinely||
lacuna|n|a gap or missing part|0|The study has a lacuna: no data on women.|gap, omission, hiatus|completeness||
hiatus|n|a pause or gap in a series or activity|0|After a two-year hiatus, the band returned.|break, pause, interruption|continuation||
juxtapose|v|to place close together for contrasting effect|0|The essay juxtaposes two cities to show inequality.|compare, contrast, set side by side|separate||
dogmatic|adj|asserting opinions as undeniably true|-|A dogmatic critic never revisits his views.|opinionated, doctrinaire, rigid|open-minded, flexible||
doctrinaire|adj|seeking to impose a doctrine without regard to practical concerns|-|The doctrinaire planner ignored local conditions.|dogmatic, rigid, inflexible|pragmatic, flexible||
partisan|adj|prejudiced in favor of a particular cause|-|Partisan reviewers praised only their side's books.|biased, one-sided, factional|impartial, neutral||
impartial|adj|treating all rivals equally|+|An impartial judge listens to both sides.|unbiased, neutral, objective|biased, partisan||
disinterested|adj|not influenced by personal interest; impartial|+|A disinterested referee has no stake in the match.|impartial, neutral, objective|biased, partial||
uninterested|adj|not interested; indifferent|0|He was uninterested in the details.|indifferent, bored, apathetic|interested, curious||
quandary|n|a state of uncertainty over what to do|0|She was in a quandary over which test date to choose.|dilemma, predicament, plight|certainty||
exigent|adj|pressing; demanding|0|Exigent circumstances allowed the search without a warrant.|urgent, pressing, critical|unimportant||
exigency|n|an urgent need or demand|0|The exigencies of war changed the factory's output.|urgency, necessity, emergency|||
`);

GRE.addWords('Essentials: change and movement', `
metamorphosis|n|a change of form or nature|0|The town's metamorphosis from mill to tech hub took a decade.|transformation, transfiguration, change|stasis||
transmute|v|to change in form or nature|0|Alchemists tried to transmute lead into gold.|transform, convert, change|preserve||
permeate|v|to spread throughout|0|Optimism permeated the office after the launch.|pervade, saturate, suffuse|||
suffuse|v|to gradually spread through or over|0|Warm light suffused the room.|permeate, pervade, bathe|||
diffuse|adj|spread out; not concentrated|0|The essay's diffuse argument lacked a thesis.|scattered, spread out, wordy|concentrated, concise||
disseminate|v|to spread widely|0|The ministry disseminated the new guidelines to all schools.|spread, circulate, distribute|suppress, contain||
meander|v|to follow a winding course|0|The river meanders across the plain.|wind, wander, zigzag|go straight||
peripatetic|adj|traveling from place to place|0|The peripatetic teacher worked in five villages.|itinerant, nomadic, wandering|settled, stationary||
itinerant|adj|traveling from place to place|0|Itinerant workers followed the harvest.|wandering, nomadic, roving|settled, resident||
sedentary|adj|tending to spend much time seated; settled|0|A sedentary job made exercise essential.|inactive, seated, desk-bound|active, mobile||
precipitous|adj|dangerously steep; sudden|0|The precipitous drop in sales alarmed investors.|steep, sheer, abrupt|gradual, gentle||
expedite|v|to make something happen sooner|+|The extra fee expedites delivery.|accelerate, hasten, speed up|delay, impede||
impede|v|to delay or prevent by obstructing|-|Poor lighting impeded the search.|hinder, obstruct, hamper|facilitate, expedite||
hamper|v|to hinder or impede movement or progress|-|Missing data hampered the analysis.|hinder, impede, obstruct|help, facilitate||
stymie|v|to prevent or hinder progress|-|A lack of funds stymied the project.|thwart, frustrate, hinder|assist, enable||
thwart|v|to prevent someone from accomplishing something|-|The goalkeeper thwarted every attack.|foil, frustrate, stymie|assist, facilitate||
obviate|v|to remove a need or difficulty|+|A good plan obviates last-minute cramming.|preclude, prevent, avert|necessitate, require||
preclude|v|to prevent from happening; to make impossible|0|The rule precludes students from using phones.|prevent, rule out, prohibit|allow, enable||
facilitate|v|to make easier|+|Flashcards facilitate spaced repetition.|ease, enable, expedite|impede, hinder||
`);
