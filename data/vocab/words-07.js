/* words-07.js — Arrogant, Humble, Brave, Timid, Cautious, Reckless */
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

GRE.addWords('Arrogant and haughty', `
haughty|adj|arrogantly superior|-|The haughty clerk ignored customers who looked poor.|arrogant, proud, disdainful|humble, modest||
supercilious|adj|behaving as though one is superior|-|His supercilious smile annoyed the panel.|condescending, haughty, disdainful|humble, modest|L. supercilium = eyebrow|
condescending|adj|showing a patronizing attitude of superiority|-|The condescending tutor explained addition to a math major.|patronizing, superior, supercilious|respectful, humble||
patronize|v|to treat with apparent kindness that shows superiority; to be a customer|-|Don't patronize me; I know how to use a calculator.|talk down to, condescend to|respect||
imperious|adj|arrogant and domineering|-|The imperious director never asked, only ordered.|domineering, overbearing, high-handed|humble, meek|L. imperium = command|
overbearing|adj|unpleasantly domineering|-|Her overbearing manager edited every sentence.|domineering, bossy, imperious|meek, unassertive||
peremptory|adj|insisting on immediate obedience; brusque|-|The peremptory notice gave tenants one day to leave.|imperious, brusque, dictatorial|polite, accommodating||
arrogate|v|to claim or take without justification|-|The committee arrogated powers that belonged to the council.|usurp, seize, appropriate|relinquish, surrender||
hubris|n|excessive pride or self-confidence|-|The founder's hubris led him to skip testing.|arrogance, conceit, overconfidence|humility, modesty|Gk. hybris = insolence|
conceited|adj|excessively proud of oneself|-|The conceited player blamed teammates for every loss.|vain, arrogant, egotistical|modest, humble||
vain|adj|excessively proud of one's looks or abilities; futile|-|The vain actor checked every mirror; his efforts to hide it were vain.|conceited, narcissistic, futile|modest; effective||
vainglorious|adj|excessively boastful|-|The vainglorious general built statues of himself.|boastful, conceited, bragging|modest, self-effacing||
pompous|adj|affectedly grand or self-important|-|The pompous speaker quoted himself twice.|self-important, pretentious, bombastic|modest, unassuming||
pretentious|adj|trying to seem more important or cultured than is the case|-|The menu was pretentious, with French names for fries.|affected, showy, pompous|unpretentious, modest||
smug|adj|irritatingly pleased with oneself|-|He gave a smug grin after solving the easy question.|complacent, self-satisfied, conceited|humble, modest||
insolent|adj|rude and disrespectful|-|The insolent reply earned him a detention.|impertinent, rude, impudent|respectful, polite||
impudent|adj|not showing due respect; cheeky|-|An impudent question about her age silenced the room.|impertinent, insolent, brazen|polite, respectful||
impertinent|adj|not showing proper respect; irrelevant|-|It was impertinent to ask about his salary.|rude, insolent, impudent|polite, relevant||
brazen|adj|bold and without shame|-|The brazen thief waved at the camera.|shameless, bold, barefaced|shy, timid||
presumptuous|adj|failing to observe limits; taking too much for granted|-|It was presumptuous to book the venue before she agreed.|overconfident, forward, audacious|modest, diffident||
egotistical|adj|excessively self-centered|-|The egotistical author talked only about his own books.|self-absorbed, conceited, vain|modest, altruistic||
bumptious|adj|irritatingly self-assertive|-|The bumptious new hire corrected the CEO's slides.|self-assertive, pushy, cocky|modest, unassuming||
cavalier|adj|showing arrogant disregard|-|His cavalier attitude toward safety caused the accident.|offhand, indifferent, dismissive|careful, considerate||
disdain|n|the feeling that something is unworthy of respect|-|She looked at the cheap wine with disdain.|contempt, scorn, derision|respect, admiration||
`);

GRE.addWords('Humble and modest', `
humble|adj|having a modest view of one's importance|+|The humble champion thanked her coach first.|modest, unassuming, self-effacing|arrogant, proud||
self-effacing|adj|not claiming attention for oneself|+|The self-effacing scientist let students present the results.|modest, humble, retiring|conceited, boastful||
unassuming|adj|not pretentious or arrogant|+|The unassuming café served the best coffee in town.|modest, humble, unpretentious|pretentious, arrogant||
diffident|adj|modest or shy because of a lack of confidence|0|The diffident student rarely raised her hand, though she knew the answers.|shy, timid, unassertive|confident, assertive|L. dis + fidere = not trust|
demure|adj|reserved, modest and shy|0|The demure guest barely spoke at dinner.|modest, reserved, shy|brash, bold||
meek|adj|quiet, gentle and easily imposed on|0|The meek clerk accepted the blame.|submissive, docile, timid|assertive, bold||
abase|v|to behave in a way that lowers one's dignity|-|He refused to abase himself by begging for the job.|humble, demean, degrade|exalt, elevate||
demean|v|to lower the dignity of|-|Rude jokes demean both the speaker and the target.|degrade, debase, humiliate|dignify, honor||
humility|n|a modest view of one's own importance|+|Humility helps you learn from the error log.|modesty, meekness, self-effacement|arrogance, pride||
deference|n|humble submission and respect|0|In deference to her experience, we followed her plan.|respect, submission, regard|disrespect, defiance||
contrite|adj|feeling remorse|+|The contrite driver apologized to the family.|remorseful, penitent, repentant|unrepentant, defiant||
penitent|adj|feeling sorrow for wrongdoing|0|The penitent official returned the bribe.|contrite, remorseful, repentant|unrepentant||
`);

GRE.addWords('Brave and bold', `
intrepid|adj|fearless; adventurous|+|Intrepid explorers crossed the ice on foot.|fearless, bold, dauntless|timid, cowardly||
dauntless|adj|showing fearlessness and determination|+|The dauntless reporter went back into the war zone.|fearless, intrepid, undaunted|fearful, timid||
undaunted|adj|not discouraged by difficulty|+|Undaunted by a low first score, she rebuilt her plan.|unafraid, unflinching, resolute|discouraged, dismayed||
valiant|adj|showing courage|+|The valiant firefighters saved the whole block.|brave, courageous, heroic|cowardly, craven||
valor|n|great courage in the face of danger|+|The medal honors valor in battle.|courage, bravery, heroism|cowardice||
audacious|adj|showing willingness to take bold risks; also, rude|0|The audacious plan was to finish the course in one month.|bold, daring, brazen|timid, cautious|L. audax = bold|
audacity|n|bold or arrogant disregard of normal restraints|0|He had the audacity to ask for a raise on his first day.|boldness, nerve, temerity|timidity, caution||
temerity|n|excessive confidence or boldness|-|She had the temerity to correct the professor in public.|audacity, nerve, gall|caution, timidity||
mettle|n|a person's ability to cope well with difficulties|+|The final section tested her mettle.|spirit, courage, resilience|cowardice||
fortitude|n|courage in pain or adversity|+|She showed fortitude through months of treatment.|courage, endurance, resilience|weakness, cowardice||
stalwart|adj|loyal, reliable and hardworking|+|A stalwart supporter, he attended every game.|loyal, steadfast, staunch|disloyal, unreliable||
staunch|adj|very loyal and committed|+|She was a staunch defender of free speech.|steadfast, loyal, stalwart|disloyal, unfaithful||
plucky|adj|having determined courage|+|The plucky underdog team reached the final.|brave, spirited, gutsy|timid, cowardly||informal
gallant|adj|brave; courteous to women (dated)|+|The gallant rescuer refused any reward.|brave, chivalrous, heroic|cowardly, rude||
doughty|adj|brave and persistent|+|The doughty campaigner fought the case for a decade.|brave, determined, intrepid|cowardly||
`);

GRE.addWords('Timid and cowardly', `
timorous|adj|showing nervousness or a lack of confidence|-|The timorous intern whispered her answer.|timid, fearful, shy|bold, confident|L. timor = fear|
pusillanimous|adj|showing a lack of courage|-|The pusillanimous council postponed the vote again.|cowardly, timid, fainthearted|brave, courageous|L. pusillus + animus = small spirit|strong
craven|adj|contemptibly lacking courage|-|The craven official blamed his staff for his decision.|cowardly, spineless, pusillanimous|brave, valiant||strong
recreant|adj|cowardly; unfaithful to a belief|-|The recreant knight fled the battle.|cowardly, disloyal, craven|brave, loyal||
fainthearted|adj|lacking courage or determination|-|The plan is not for the fainthearted.|timid, timorous, cowardly|bold, brave||
trepidation|n|a feeling of fear about something that may happen|-|She opened the score report with trepidation.|apprehension, dread, anxiety|confidence, calm||
apprehensive|adj|anxious that something bad will happen|-|Many students feel apprehensive before the Quant section.|anxious, worried, nervous|confident, calm||
skittish|adj|nervous and easily frightened|-|Skittish investors sold at the first bad headline.|nervous, jumpy, edgy|calm, relaxed||
quail|v|to feel or show fear|-|He quailed at the sight of the proctor's stopwatch.|cower, flinch, shrink|face, brave||
cower|v|to crouch down in fear|-|The dog cowered under the table during the storm.|cringe, quail, shrink|stand up to||
`);

GRE.addWords('Cautious and careful', `
circumspect|adj|careful to consider all risks|+|The circumspect banker read every clause.|cautious, wary, prudent|reckless, rash|L. circum + specere = look around|
wary|adj|cautious about possible problems|0|Be wary of answer choices with "always" or "never."|cautious, careful, chary|trusting, careless||
chary|adj|cautiously reluctant|0|She was chary of giving out her phone number.|wary, cautious, leery|heedless, trusting||
leery|adj|cautious because of suspicion|0|Voters were leery of yet another promise.|suspicious, wary, chary|trusting, gullible||
vigilant|adj|keeping careful watch for danger|+|Stay vigilant for sign errors in inequalities.|watchful, alert, attentive|careless, inattentive||
meticulous|adj|very careful and precise|+|Her meticulous notes listed every miss by type.|precise, scrupulous, painstaking|careless, sloppy||
punctilious|adj|very attentive to detail and proper behavior|+|The punctilious butler set every fork at the same angle.|meticulous, scrupulous, precise|careless, lax||
fastidious|adj|very attentive to accuracy and detail; hard to please|0|The fastidious editor checked every source.|meticulous, finicky, particular|careless, slovenly||
assiduous|adj|showing great care and persistence|+|Assiduous review of misses is the fastest way to improve.|diligent, industrious, sedulous|negligent, lazy||
painstaking|adj|done with great care|+|The painstaking restoration took ten years.|meticulous, thorough, careful|careless, slapdash||
conscientious|adj|wishing to do one's work well and thoroughly|+|A conscientious student tags every miss.|diligent, careful, scrupulous|careless, negligent||
discreet|adj|careful in speech to avoid offense or to keep confidence|+|The discreet assistant never repeated what she heard.|tactful, prudent, careful|indiscreet, tactless||
hedge|v|to avoid committing oneself; to protect against loss|0|Investors hedge currency risk with futures.|equivocate, protect, insure|commit||
`);

GRE.addWords('Reckless and rash', `
rash|adj|acting without careful thought|-|A rash decision to skip lunch hurt his afternoon focus.|reckless, impetuous, hasty|cautious, prudent||
reckless|adj|without thinking about consequences|-|Reckless driving caused the pileup.|careless, rash, heedless|careful, cautious||
impetuous|adj|acting quickly without thought|-|The impetuous buyer ordered before reading the reviews.|impulsive, rash, hasty|cautious, deliberate||
precipitate|adj|done suddenly without careful thought|-|The precipitate withdrawal of troops caused chaos.|hasty, rash, abrupt|considered, deliberate||
heedless|adj|showing reckless lack of care|-|Heedless of the warnings, they hiked into the storm.|careless, oblivious, reckless|careful, mindful||
foolhardy|adj|recklessly bold|-|Swimming across the bay at night was foolhardy.|reckless, rash, daredevil|prudent, cautious||
temerarious|adj|reckless; rash|-|The temerarious pilot flew under the bridge.|reckless, foolhardy, rash|cautious||rare
impulsive|adj|acting without forethought|0|An impulsive guess on question one set a bad tone.|rash, hasty, spontaneous|cautious, deliberate||
hasty|adj|done with excessive speed|-|A hasty reading missed the word "not."|hurried, rushed, rash|careful, deliberate||
cursory|adj|hasty and therefore not thorough|-|A cursory glance at the chart missed the units.|perfunctory, superficial, hasty|thorough, painstaking||
perfunctory|adj|carried out with minimum effort|-|He gave a perfunctory apology and left.|cursory, superficial, token|thorough, careful||
desultory|adj|lacking a plan or enthusiasm|-|His desultory studying produced no improvement.|halfhearted, aimless, random|focused, methodical||
negligent|adj|failing to take proper care|-|The negligent landlord ignored the gas leak.|careless, neglectful, remiss|careful, diligent||
remiss|adj|lacking care in duty|-|I would be remiss not to thank the volunteers.|negligent, careless, lax|careful, diligent||
slipshod|adj|careless and sloppy|-|Slipshod work on the bridge led to a recall.|careless, sloppy, slapdash|meticulous, careful||
`);
