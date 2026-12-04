/* words-11.js — Trivial, Huge, Support and refute, Secret, Skeptical, Tact, Virtue */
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

GRE.addWords('Small and trivial', `
trivial|adj|of little value or importance|0|The difference is trivial; both answers round to 4.|insignificant, minor, negligible|important, significant||
negligible|adj|so small as to be not worth considering|0|The calculator's rounding error is negligible here.|insignificant, trivial, minimal|significant, substantial||
paltry|adj|small or meager; petty|-|The paltry raise did not cover inflation.|meager, measly, trifling|substantial, generous||
meager|adj|lacking in quantity or quality|-|A meager budget limited the study.|scant, sparse, paltry|abundant, ample||
scant|adj|barely sufficient|-|The theory has scant evidence behind it.|meager, little, limited|ample, abundant||
paucity|n|the presence of something in small quantities|-|A paucity of data made the forecast unreliable.|scarcity, dearth, lack|abundance, plethora|L. paucus = few|
dearth|n|a scarcity or lack|-|A dearth of nurses closed the ward.|lack, scarcity, paucity|abundance, glut||
modicum|n|a small quantity, especially of something desirable|0|With a modicum of planning, the trip went smoothly.|bit, iota, scrap|abundance||
iota|n|an extremely small amount|0|There is not one iota of evidence for it.|bit, jot, scintilla|lot||
scintilla|n|a tiny trace or spark|0|Not a scintilla of doubt remained.|trace, iota, hint|abundance||
minuscule|adj|extremely small|0|A minuscule error in the decimal changed the answer.|tiny, minute, microscopic|huge, enormous||
infinitesimal|adj|extremely small|0|The chance of that outcome is infinitesimal.|tiny, minuscule, negligible|enormous, vast||
diminutive|adj|extremely or unusually small|0|The diminutive gymnast had enormous strength.|small, tiny, petite|huge, gigantic||
frivolous|adj|not having any serious purpose|-|The court dismissed the frivolous lawsuit.|trivial, silly, trifling|serious, important||
inconsequential|adj|not important|0|The typo was inconsequential.|insignificant, trivial, minor|important, significant||
picayune|adj|petty; of little value|-|They argued over picayune details of the menu.|trivial, petty, trifling|important||
nugatory|adj|of no value; useless|-|The concession was nugatory: it changed nothing.|worthless, futile, trivial|valuable, important||formal
`);

GRE.addWords('Large and excessive', `
colossal|adj|extremely large|0|The project ran a colossal budget deficit.|huge, enormous, gigantic|tiny, minute||
prodigious|adj|remarkably great in size or degree|+|She had a prodigious memory for dates.|enormous, extraordinary, remarkable|small, ordinary||
gargantuan|adj|enormous|0|A gargantuan meal left everyone sleepy.|huge, enormous, colossal|tiny||
mammoth|adj|huge|0|Sorting the archive was a mammoth task.|massive, enormous, giant|tiny||
copiously|adv|in large amounts|0|She annotated the passage copiously.|abundantly, plentifully, profusely|sparingly||
immoderate|adj|not sensible or controlled; excessive|-|Immoderate spending emptied the account.|excessive, extreme, inordinate|moderate, restrained||
inordinate|adj|unusually or disproportionately large|-|He spent an inordinate amount of time on question one.|excessive, disproportionate, undue|moderate, reasonable||
exorbitant|adj|unreasonably high (of a price)|-|The exorbitant fee shocked the tourists.|excessive, extortionate, outrageous|reasonable, moderate||
egregious|adj|outstandingly bad; shocking|-|An egregious error in the key misled hundreds of students.|flagrant, glaring, outrageous|minor, slight||strong
flagrant|adj|conspicuously or obviously offensive|-|The flagrant foul led to a red card.|blatant, glaring, egregious|subtle, hidden||
blatant|adj|done openly and unashamedly|-|The blatant copying was easy to detect.|flagrant, obvious, barefaced|subtle, inconspicuous||
rampant|adj|flourishing or spreading unchecked|-|Rampant inflation wiped out savings.|unchecked, uncontrolled, widespread|controlled, restrained||
pervasive|adj|spreading widely throughout an area|0|A pervasive smell of coffee filled the library.|ubiquitous, widespread, prevalent|limited, rare||
ubiquitous|adj|present everywhere|0|Smartphones are ubiquitous on campus.|omnipresent, pervasive, universal|rare, scarce|L. ubique = everywhere|
prevalent|adj|widespread in a particular area or time|0|Misread constraints are the most prevalent Quant error.|common, widespread, pervasive|rare, uncommon||
myriad|adj|countless; extremely great in number|0|The city offers myriad options for study spaces.|countless, innumerable, numerous|few||
replete|adj|filled or well supplied with|0|The passage is replete with contrast words.|full, packed, abundant|lacking, empty||
inundate|v|to overwhelm with things to be dealt with; to flood|-|Applicants inundated the office with emails.|flood, swamp, overwhelm|trickle||
`);

GRE.addWords('Support and refute', `
advocate|v|to publicly recommend or support|+|She advocates testing zero on every QC.|champion, support, promote|oppose, criticize||
espouse|v|to adopt or support a cause or belief|0|He espoused free trade in every speech.|embrace, adopt, champion|reject, oppose||
champion|v|to support or defend|+|The senator championed the education bill.|advocate, defend, promote|oppose, attack||
endorse|v|to declare public approval|+|Several economists endorsed the plan.|support, back, approve|oppose, reject||
vindicate|v|to clear of blame; to justify|+|Later data vindicated her early warning.|exonerate, justify, absolve|incriminate, discredit|L. vindicare = claim, avenge|
exonerate|v|to absolve from blame|+|DNA evidence exonerated the prisoner.|acquit, absolve, clear|incriminate, convict|L. ex + onus = burden|
absolve|v|to set free from blame or obligation|+|The inquiry absolved the pilots of fault.|exonerate, acquit, pardon|condemn, blame||
validate|v|to check or prove the accuracy of|+|Run the script to validate the data.|verify, confirm, substantiate|invalidate, refute||
refute|v|to prove a statement to be wrong|0|One counterexample refutes "all primes are odd."|disprove, rebut, invalidate|confirm, prove||
rebut|v|to claim or prove that something is false|0|Your essay should rebut the strongest counterargument.|refute, counter, contradict|support, confirm||
gainsay|v|to deny or contradict|0|No one can gainsay her results.|deny, dispute, contradict|confirm, affirm||
controvert|v|to deny the truth of; to argue against|0|The new study controverts the old finding.|dispute, contradict, refute|confirm||
belie|v|to give a false impression of; to show to be false|0|His calm face belied his anxiety.|contradict, misrepresent, disguise|reveal, confirm||
undermine|v|to weaken gradually or secretly|-|Careless errors undermine an otherwise strong score.|weaken, sabotage, erode|strengthen, support||
debunk|v|to expose the falseness of|0|The article debunked the myth that we use 10% of our brains.|discredit, refute, expose|confirm, prove||
discredit|v|to harm the good reputation of; to cause to seem false|-|The leak discredited the official story.|disprove, debunk, undermine|validate, confirm||
invalidate|v|to make unsound or erroneous|0|One unstated assumption invalidates the argument.|nullify, refute, negate|validate, confirm||
repudiate|v|to refuse to accept; to deny the truth of|0|The party repudiated the candidate's comments.|reject, disown, renounce|accept, embrace||
renounce|v|to formally give up a claim or belief|0|She renounced her citizenship.|give up, relinquish, abandon|keep, assert||
recant|v|to withdraw a statement or belief formally|0|Under pressure, the witness recanted his testimony.|retract, withdraw, renounce|maintain, reaffirm||
`);

GRE.addWords('Secret and hidden', `
clandestine|adj|kept secret, often because illicit|-|They held clandestine meetings in a basement.|secret, covert, surreptitious|open, overt||
surreptitious|adj|kept secret because it would not be approved|-|He took a surreptitious look at his phone during the test.|stealthy, furtive, secret|open, overt||
furtive|adj|attempting to avoid notice, often from guilt|-|The furtive glance gave him away.|stealthy, secretive, sly|open, forthright||
covert|adj|not openly acknowledged or displayed|0|The covert operation lasted two years.|secret, clandestine, hidden|overt, open||
latent|adj|existing but not yet developed or visible|0|The test revealed her latent talent for geometry.|dormant, hidden, potential|manifest, active||
dormant|adj|temporarily inactive|0|The volcano has been dormant for a century.|inactive, latent, quiescent|active, awake||
quiescent|adj|in a state of inactivity|0|The disease stayed quiescent for years.|dormant, inactive, latent|active||
cache|n|a hidden store of things|0|Police found a cache of stolen phones.|hoard, stockpile, store|||
cloistered|adj|secluded; sheltered from the world|0|A cloistered academic life left him naive about money.|sheltered, secluded, isolated|worldly, exposed||
recluse|n|a person who lives alone and avoids others|0|The novelist became a recluse after her success.|hermit, loner, solitary|socialite||
secluded|adj|sheltered and private|0|They found a secluded corner to study.|isolated, private, hidden|public, busy||
sequester|v|to isolate or hide away|0|The jury was sequestered during the trial.|isolate, seclude, separate|release||
abscond|v|to leave hurriedly and secretly, often to avoid arrest|-|The treasurer absconded with the funds.|flee, escape, bolt|stay, remain||
stealthy|adj|cautious and surreptitious|0|A stealthy cat crept toward the bird.|furtive, sly, secretive|open, obvious||
cryptogram|n|a text written in code|0|The puzzle book ended with a cryptogram.|code, cipher, puzzle|||
`);

GRE.addWords('Skeptical and doubtful', `
skeptical|adj|not easily convinced; having doubts|0|Be skeptical of answer choices that use "proves."|doubtful, dubious, incredulous|credulous, convinced||
incredulous|adj|unwilling or unable to believe|0|She was incredulous when told she had scored 170.|disbelieving, skeptical, doubtful|credulous, convinced||
dubious|adj|hesitating or doubting; of questionable value|-|The dubious statistic came from an unnamed source.|doubtful, questionable, suspect|certain, reliable||
cynical|adj|believing people act only out of self-interest|-|The cynical voter assumed every promise was a lie.|distrustful, skeptical, sardonic|idealistic, trusting||
agnostic|adj|having no definite belief either way|0|The study is agnostic about the cause.|noncommittal, uncertain, undecided|certain, convinced||
dubiety|n|a feeling of doubt|0|There was some dubiety about the source.|doubt, uncertainty, skepticism|certainty||formal
`);

GRE.addWords('Tactful and tactless', `
tactful|adj|showing sensitivity in dealing with others|+|A tactful reviewer points out errors without humiliation.|diplomatic, discreet, considerate|tactless, blunt||
diplomatic|adj|skilled at handling people with tact|+|Her diplomatic reply avoided a fight.|tactful, politic, discreet|tactless, undiplomatic||
politic|adj|wise and prudent, especially in a social situation|+|It was not politic to criticize the host.|prudent, judicious, diplomatic|impolitic, unwise||
tactless|adj|having or showing poor sensitivity to others|-|The tactless remark ended the dinner.|insensitive, blunt, undiplomatic|tactful, diplomatic||
indiscreet|adj|having or showing too great a readiness to reveal things|-|An indiscreet email leaked the plan.|tactless, careless, imprudent|discreet, careful||
gauche|adj|socially awkward|-|The gauche guest asked everyone their salary.|awkward, tactless, clumsy|tactful, sophisticated||
boorish|adj|rough and bad-mannered|-|His boorish behavior embarrassed his friends.|rude, uncouth, crude|refined, polite||
uncouth|adj|lacking good manners|-|The uncouth customer shouted at the waiter.|crude, boorish, coarse|refined, polite||
urbane|adj|elegant, refined and courteous|+|The urbane diplomat spoke five languages.|suave, sophisticated, polished|boorish, uncouth||
suave|adj|charming and elegant (sometimes superficially)|0|The suave salesman closed every deal.|charming, urbane, smooth|gauche, awkward||
decorum|n|behavior in keeping with good taste|+|The ceremony was conducted with decorum.|propriety, dignity, etiquette|impropriety, indecorum||
propriety|n|conformity to accepted standards of behavior|+|Questions of propriety stopped him from accepting the gift.|decorum, correctness, appropriateness|impropriety||
`);

GRE.addWords('Virtue and morality', `
virtuous|adj|having high moral standards|+|The virtuous judge refused the bribe.|moral, righteous, upright|wicked, immoral||
upright|adj|honest and responsible; vertical|+|An upright citizen reported the error.|honest, honorable, principled|dishonest, corrupt||
scrupulously|adv|very carefully and honestly|+|She was scrupulously fair in grading.|meticulously, carefully, conscientiously|carelessly||
ethical|adj|morally good or correct|+|The study passed ethical review.|moral, principled, honorable|unethical, immoral||
sanctimonious|adj|making a show of being morally superior|-|The sanctimonious lecture ignored his own failures.|self-righteous, holier-than-thou, preachy|humble, modest||
self-righteous|adj|convinced of one's own moral superiority|-|His self-righteous tone alienated allies.|sanctimonious, smug, pious|humble||
pious|adj|devoutly religious; making a hypocritical display of virtue|0|The pious villagers prayed daily.|devout, religious, sanctimonious|impious, irreverent||
hypocrisy|n|claiming moral standards one does not follow|-|The hypocrisy of preaching thrift while splurging was obvious.|insincerity, duplicity, sanctimony|sincerity||
unscrupulous|adj|having no moral principles|-|Unscrupulous landlords ignored the safety code.|dishonest, unprincipled, corrupt|scrupulous, honest||
amoral|adj|lacking a moral sense; unconcerned with right and wrong|-|The amoral trader cared only about profit.|unprincipled, unethical, unscrupulous|moral, ethical||
paragon|n|a model of excellence|+|She is a paragon of patience.|model, epitome, exemplar|||
exemplar|n|a typical or excellent example|+|The essay is an exemplar of clear argument.|model, paragon, archetype|||
epitome|n|a perfect example of a quality or type|0|The firm was the epitome of 1980s excess.|embodiment, personification, paragon|||
`);
