/* words-03.js — Talkative, Terse, Deceptive, Honest */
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

GRE.addWords('Talkative and wordy', `
loquacious|adj|very talkative|0|The loquacious driver narrated every street we passed.|garrulous, voluble, chatty|taciturn, reticent|L. loqui = speak|
garrulous|adj|excessively talkative, especially about trivial things|-|The garrulous neighbor kept us at the gate for an hour.|loquacious, chatty, voluble|taciturn, laconic||excessive
voluble|adj|speaking fluently, readily and at length|0|The voluble guide answered questions before we asked them.|talkative, fluent, loquacious|taciturn, reserved|L. volvere = roll|
prolix|adj|tediously long and wordy|-|The prolix report buried its one useful finding on page 80.|verbose, wordy, long-winded|concise, terse||
verbose|adj|using more words than needed|-|Verbose answers cost time on the AWA without adding points.|wordy, prolix, long-winded|concise, succinct|L. verbum = word|
logorrhea|n|excessive and often incoherent talkativeness|-|The panel's logorrhea left no time for questions.|wordiness, verbosity, prolixity|concision||
effusive|adj|expressing feelings in an unrestrained, gushing way|0|Her effusive thanks embarrassed the shy volunteer.|gushing, lavish, unrestrained|restrained, reserved||
glib|adj|fluent but insincere or shallow|-|The minister gave a glib answer about rising prices.|slick, facile, smooth-talking|sincere, thoughtful||
facile|adj|superficial; achieved too easily|-|The essay offered a facile solution to a hard problem.|simplistic, glib, shallow|profound, thoughtful|L. facilis = easy|
bombastic|adj|high-sounding but with little meaning|-|The bombastic speech promised a "new dawn" with no details.|pompous, grandiloquent, inflated|plain, modest||
grandiloquent|adj|pompous or extravagant in language|-|His grandiloquent toast lasted longer than the wedding vows.|bombastic, pompous, magniloquent|simple, plain||
rhetorical|adj|meant for effect rather than meaning; relating to persuasive speech|0|"Who wants to pay more tax?" was a rhetorical question.|oratorical, stylistic, bombastic|plain||
circumlocution|n|using many words where few would do|-|The memo's circumlocution hid a simple message: layoffs.|periphrasis, wordiness, evasion|directness, concision|L. circum + loqui = talk around|
periphrasis|n|indirect, roundabout expression|0|"The end of one's earthly existence" is periphrasis for death.|circumlocution, euphemism, wordiness|directness||
digress|v|to leave the main subject temporarily|0|The lecturer often digressed into stories about his dog.|deviate, wander, stray|focus||
discursive|adj|moving from topic to topic; rambling|0|The discursive essay never reached a clear thesis.|rambling, digressive, meandering|focused, concise||
tautology|n|needless repetition of the same idea in different words|-|"Free gift" is a tautology.|redundancy, repetition, pleonasm|concision|Gk. tauto = the same|
redundant|adj|not needed; superfluous|-|The second paragraph is redundant because it repeats the first.|superfluous, unnecessary, repetitive|essential, necessary||
expatiate|v|to speak or write at length|0|He expatiated on the history of every coin in his collection.|elaborate, expound, enlarge|summarize, abridge||
`);

GRE.addWords('Terse and quiet', `
taciturn|adj|habitually silent or reserved in speech|0|My taciturn grandfather said more with a nod than most people say in a speech.|reticent, uncommunicative, laconic|loquacious, garrulous|L. tacere = be silent|habitual
reticent|adj|not revealing thoughts or feelings readily|0|She was reticent about her salary but open about everything else.|reserved, restrained, tight-lipped|forthcoming, candid||topic-specific
laconic|adj|using very few words|0|His laconic reply, "No," ended the discussion.|terse, curt, pithy|verbose, prolix|from Laconia (Sparta)|
terse|adj|sparing in words; sometimes abrupt|0|The terse email said only "See me."|concise, brief, curt|wordy, verbose||
curt|adj|rudely brief|-|The clerk's curt reply made us feel unwelcome.|brusque, abrupt, terse|polite, expansive||rude
brusque|adj|abrupt or offhand in speech or manner|-|The surgeon's brusque manner hid real concern.|curt, blunt, abrupt|courteous, gracious||
succinct|adj|clearly expressed in few words|+|Her succinct summary fit on one slide.|concise, pithy, compact|verbose, rambling||
pithy|adj|concise and full of meaning|+|The book ends with a pithy rule: "test zero first."|succinct, terse, epigrammatic|verbose, wordy||
concise|adj|giving much information clearly in few words|+|A concise thesis earns more than a long vague one.|succinct, brief, compact|wordy, prolix||
aphorism|n|a short, memorable statement of a general truth|0|"Measure twice, cut once" is a carpenter's aphorism.|maxim, adage, saying|||
epigram|n|a short, witty saying|0|The novel's opening epigram became famous.|witticism, quip, aphorism|||
reserved|adj|slow to reveal emotion or opinions|0|The reserved candidate warmed up after the first question.|reticent, restrained, aloof|outgoing, effusive||
mum|adj|silent; not saying anything|0|The witness kept mum about what she had seen.|silent, quiet, tight-lipped|talkative||informal
inarticulate|adj|unable to express ideas clearly|-|Nervous and inarticulate, he failed the interview.|tongue-tied, incoherent, faltering|articulate, eloquent||
mute|adj|silent; refraining from speech|0|The company stayed mute on the lawsuit.|silent, wordless, speechless|vocal, talkative||
reticence|n|reluctance to reveal thoughts or feelings|0|Her reticence about the deal made investors nervous.|reserve, restraint, discretion|candor, openness||
`);

GRE.addWords('Deceptive', `
duplicitous|adj|deceitful; double-dealing|-|The duplicitous broker sold the same plot to two buyers.|deceitful, two-faced, treacherous|honest, candid|L. duplex = double|strong
disingenuous|adj|not sincere; pretending to know less than one does|-|It was disingenuous of him to claim he had never seen the email.|insincere, dishonest, artful|sincere, candid||
mendacious|adj|lying; untruthful|-|The mendacious report blamed the weather for a staffing failure.|lying, deceitful, untruthful|honest, veracious|L. mendax = liar|
mendacity|n|untruthfulness|-|The scandal revealed years of mendacity at the top.|lying, dishonesty, deceit|honesty, veracity||
prevaricate|v|to speak evasively to avoid the truth|-|When asked about the losses, the CEO prevaricated.|equivocate, hedge, dodge|state plainly||
equivocate|v|to use ambiguous language to hide the truth|-|The witness equivocated about where he had been.|prevaricate, hedge, fudge|be direct||
dissemble|v|to hide one's true motives or feelings|-|She dissembled her anger behind a polite smile.|feign, pretend, disguise|reveal, disclose||
feign|v|to pretend to be affected by|-|He feigned illness to skip the quiz.|fake, simulate, sham|reveal||
guile|n|sly or cunning intelligence|-|The fox in the fable wins by guile, not strength.|cunning, craftiness, deceit|honesty, candor||
wily|adj|skilled at gaining advantage through tricks|-|The wily negotiator let the other side speak first.|cunning, crafty, artful|naive, ingenuous||
artful|adj|clever in a cunning way; skillful|0|An artful lawyer can make a weak case look strong.|crafty, cunning, skillful|artless, naive||
artifice|n|clever trickery; skillful contrivance|-|The novel's charm comes without obvious artifice.|trickery, deception, cunning|candor, sincerity||
chicanery|n|the use of trickery to achieve a goal|-|The election was won through legal chicanery.|trickery, deception, sharp practice|honesty, probity||
subterfuge|n|deceit used to achieve a goal|-|The inspectors entered the factory by subterfuge.|trickery, deception, ruse|openness, honesty|L. subter + fugere = flee secretly|
ruse|n|an action meant to deceive|0|The "free trial" was a ruse to collect card numbers.|trick, ploy, stratagem|||
stratagem|n|a plan or scheme to outwit an opponent|0|The general's stratagem drew the enemy into the valley.|ploy, scheme, ruse|||
specious|adj|seemingly plausible but actually wrong|-|The argument was specious: it confused correlation with cause.|misleading, deceptive, fallacious|valid, sound||
spurious|adj|false or fake; not what it appears|-|The study found a spurious link between ice cream and crime.|false, bogus, counterfeit|genuine, authentic||
sophistry|n|clever but false reasoning|-|His defense of the price rise was pure sophistry.|casuistry, fallacy, speciousness|sound reasoning||
casuistry|n|clever but unsound reasoning, especially about morals|-|Lawyers used casuistry to justify breaking the spirit of the rule.|sophistry, equivocation, rationalization|sound reasoning||
fraudulent|adj|obtained or done by deception|-|The fraudulent invoices totaled two million dollars.|bogus, counterfeit, deceitful|genuine, honest||
charlatan|n|a person falsely claiming special skill|-|The charlatan sold "memory pills" to anxious students.|fraud, quack, impostor|expert, professional||
mountebank|n|a swindler who deceives with clever talk|-|The mountebank promised cures for every illness.|charlatan, quack, swindler|||
impostor|n|a person pretending to be someone else|-|The impostor held a medical license that was not his.|fraud, pretender, fake|||
counterfeit|adj|made in exact imitation to deceive|-|The counterfeit notes were nearly perfect.|fake, forged, sham|genuine, authentic||
sham|n|a thing that is not what it claims to be|-|The public hearing was a sham; the decision had been made.|pretense, fake, fraud|reality||
apocryphal|adj|of doubtful authenticity, though widely repeated|0|The story that he failed math is apocryphal.|unverified, legendary, dubious|authentic, verified||
canard|n|an unfounded rumor or story|-|The canard that vaccines cause the illness still circulates.|rumor, falsehood, hoax|truth, fact||
hoodwink|v|to deceive or trick|-|Investors were hoodwinked by fake sales figures.|dupe, swindle, deceive|enlighten||
dupe|v|to deceive; trick|-|They duped tourists into paying for "official" tours.|trick, con, hoodwink|||
bilk|v|to cheat out of money|-|The scheme bilked retirees of their savings.|swindle, defraud, cheat|||
mislead|v|to give the wrong idea to|-|A graph with a cut-off axis can mislead readers.|deceive, delude, misinform|inform, enlighten||
`);

GRE.addWords('Honest and candid', `
candid|adj|truthful and straightforward|+|My tutor gave a candid assessment of my essay.|frank, open, forthright|guarded, evasive|L. candidus = white|
candor|n|the quality of being open and honest|+|Her candor about her mistakes earned the team's trust.|frankness, openness, honesty|evasiveness, deceit||
forthright|adj|direct and outspoken|+|The forthright auditor named the problem in the first line.|frank, direct, blunt|evasive, devious||
frank|adj|open, honest and direct|+|Let me be frank: the plan is too expensive.|candid, blunt, direct|evasive, guarded||
ingenuous|adj|innocent and unsuspecting; naively candid|0|The ingenuous intern believed every rumor.|naive, innocent, artless|disingenuous, wily||naive
artless|adj|without guile; natural and simple|+|Her artless honesty charmed the jury.|guileless, natural, sincere|artful, cunning||
guileless|adj|innocent and without deception|+|A guileless child said what everyone was thinking.|ingenuous, artless, sincere|wily, duplicitous||
veracious|adj|truthful; accurate|+|Historians found the diary veracious in every checkable detail.|truthful, honest, accurate|mendacious, untruthful|L. verus = true|
veracity|n|conformity to facts; truthfulness|+|Journalists must check the veracity of every claim.|truthfulness, accuracy, honesty|falsity, mendacity||
probity|n|strong moral principles; honesty|+|The judge's probity was never in question.|integrity, honesty, rectitude|corruption, dishonesty|L. probus = good|
rectitude|n|morally correct behavior|+|He prized rectitude above profit.|righteousness, integrity, probity|immorality, corruption|L. rectus = straight|
integrity|n|honesty and strong moral principles; wholeness|+|The bridge's structural integrity was tested after the quake.|honesty, probity, soundness|dishonesty, corruption||
scrupulous|adj|diligent and careful to avoid doing wrong|+|A scrupulous accountant traced every cent.|meticulous, conscientious, honest|careless, unscrupulous||
sincere|adj|free from pretense or deceit|+|His sincere apology was accepted.|genuine, heartfelt, honest|insincere, feigned||
unvarnished|adj|plain and straightforward; not embellished|0|She gave the unvarnished truth about the startup's finances.|plain, stark, unadorned|embellished, sugarcoated||
bona fide|adj|genuine; real|+|The museum confirmed the letter was bona fide.|genuine, authentic, real|fake, bogus|L. = in good faith|
forthcoming|adj|willing to share information; about to appear|+|The minister was not forthcoming about the deal.|communicative, open, candid|reticent, secretive||
outspoken|adj|frank in stating opinions, even if offensive|0|An outspoken critic of the plan, she voted against it.|candid, vocal, forthright|reticent, reserved||
`);
