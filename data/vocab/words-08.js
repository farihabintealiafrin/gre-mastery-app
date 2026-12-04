/* words-08.js — Lazy, Energetic, Fickle, Stable, Hesitant */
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

GRE.addWords('Lazy and sluggish', `
indolent|adj|wanting to avoid activity or effort|-|The indolent manager let his team do everything.|lazy, idle, slothful|industrious, diligent||
slothful|adj|lazy; inactive|-|A slothful weekend left her behind schedule.|lazy, indolent, idle|energetic, industrious||
lethargic|adj|sluggish and lacking energy|-|The heat made everyone lethargic.|sluggish, listless, torpid|energetic, lively||
torpid|adj|mentally or physically inactive|-|The torpid economy barely grew.|sluggish, inert, lethargic|lively, vigorous|L. torpere = be numb|
torpor|n|a state of physical or mental inactivity|-|The long lecture put the class into a torpor.|lethargy, sluggishness, inertia|vigor, energy||
languid|adj|relaxed and slow; lacking energy|0|A languid afternoon by the river.|relaxed, unhurried, listless|energetic, vigorous||
languor|n|pleasant tiredness or inactivity|0|The languor of summer slowed the town.|lethargy, idleness, listlessness|vigor, energy||
listless|adj|lacking energy or enthusiasm|-|The team looked listless after the long flight.|lethargic, languid, apathetic|energetic, enthusiastic||
inert|adj|lacking the ability to move; chemically inactive|0|Argon is an inert gas.|inactive, motionless, static|active, reactive||
inertia|n|a tendency to do nothing or to remain unchanged|0|Institutional inertia kept the old system for decades.|inactivity, apathy, sluggishness|activity, momentum||
sluggish|adj|slow-moving or inactive|-|Sluggish sales forced a price cut.|slow, lethargic, torpid|brisk, lively||
somnolent|adj|sleepy; drowsy|0|The somnolent audience perked up at the demo.|drowsy, sleepy, soporific|alert, awake|L. somnus = sleep|
soporific|adj|tending to cause sleep|-|The soporific speech lasted an hour.|sleep-inducing, sedative, boring|stimulating, invigorating||
apathetic|adj|showing no interest or enthusiasm|-|Apathetic voters stayed home.|indifferent, uninterested, unconcerned|enthusiastic, passionate|Gk. a + pathos = without feeling|
indifferent|adj|having no particular interest; mediocre|-|He was indifferent to praise; the food was indifferent at best.|apathetic, unconcerned; mediocre|interested, concerned||
phlegm|n|calmness; unemotional temperament|0|He met the bad news with phlegm.|composure, impassivity, calm|excitability||
dilatory|adj|slow to act; intended to cause delay|-|The dilatory contractor missed three deadlines.|slow, tardy, procrastinating|prompt, punctual||
tardy|adj|late; slow|-|Tardy filings incur a penalty.|late, belated, dilatory|punctual, prompt||
procrastinate|v|to delay doing something|-|Students who procrastinate on vocab cram badly.|delay, postpone, dawdle|act, expedite|L. cras = tomorrow|
dawdle|v|to waste time; to move slowly|-|Don't dawdle on the first easy question.|linger, loiter, dally|hurry, rush||
`);

GRE.addWords('Energetic and diligent', `
diligent|adj|showing care and effort in work|+|Diligent review of every miss raised her score.|industrious, assiduous, hardworking|lazy, negligent||
industrious|adj|hardworking|+|The industrious students formed a 6 a.m. study group.|diligent, hardworking, busy|lazy, indolent||
sedulous|adj|showing dedication and diligence|+|A sedulous researcher, she checked every primary source.|diligent, assiduous, persevering|careless, lazy||
indefatigable|adj|persisting tirelessly|+|The indefatigable volunteer worked every weekend.|tireless, untiring, unflagging|lazy, flagging|L. in + de + fatigare = not tire out|strong
tireless|adj|having great effort or energy|+|Her tireless campaigning paid off.|indefatigable, untiring, energetic|lazy, lethargic||
vigorous|adj|strong, healthy and full of energy|+|A vigorous debate followed the lecture.|energetic, robust, forceful|weak, feeble||
vivacious|adj|attractively lively|+|The vivacious host kept the party going.|lively, spirited, bubbly|dull, listless|L. vivax = lively|
ebullient|adj|cheerful and full of energy|+|The ebullient coach hugged every player.|exuberant, buoyant, enthusiastic|depressed, subdued|L. ebullire = boil over|
exuberant|adj|full of energy and excitement|+|Exuberant fans flooded the streets.|ebullient, buoyant, lively|apathetic, subdued||
zealous|adj|having great energy or enthusiasm for a cause|0|The zealous inspector cited every tiny violation.|fervent, passionate, ardent|apathetic, indifferent||
zeal|n|great energy for a cause|0|She studied vocabulary with real zeal.|passion, fervor, ardor|apathy, indifference||
fervent|adj|having intense feeling|+|A fervent supporter of public libraries.|ardent, passionate, zealous|apathetic, indifferent|L. fervere = boil|
ardent|adj|very enthusiastic or passionate|+|An ardent reader of history.|passionate, fervent, keen|indifferent, apathetic||
ardor|n|great enthusiasm or passion|+|His ardor for chess never faded.|passion, fervor, zeal|apathy, indifference||
alacrity|n|brisk and cheerful readiness|+|She accepted the offer with alacrity.|eagerness, readiness, willingness|reluctance, apathy||
avid|adj|having keen interest or enthusiasm|+|An avid cyclist, he rode to class daily.|keen, eager, enthusiastic|indifferent, apathetic||
spry|adj|active and lively, especially of an older person|+|The spry ninety-year-old climbed the stairs.|nimble, agile, sprightly|doddering, frail||
robust|adj|strong and healthy; vigorous|+|A robust result holds up under different assumptions.|strong, sturdy, vigorous|frail, weak||
dynamic|adj|characterized by constant change or activity|+|Pricing in a dynamic market changes hourly.|energetic, active, vibrant|static, inactive||
galvanize|v|to shock or excite into action|+|The bad mock score galvanized her into daily drills.|stimulate, spur, energize|discourage, deter||
invigorate|v|to give strength or energy to|+|A short walk invigorated her before the second section.|energize, revitalize, refresh|exhaust, enervate||
enervate|v|to weaken or drain energy from|-|The humid heat enervated the runners.|weaken, exhaust, debilitate|invigorate, energize|L. e + nervus = out of sinew|
`);

GRE.addWords('Fickle and changeable', `
capricious|adj|given to sudden changes of mood or behavior|-|A capricious boss changed the deadlines weekly.|fickle, erratic, mercurial|steady, consistent||
fickle|adj|changing frequently, especially in loyalties|-|Fickle fans left as soon as the team lost.|capricious, inconstant, unreliable|loyal, steadfast||
mercurial|adj|subject to sudden changes of mood|-|The mercurial star could be charming or cruel within an hour.|volatile, capricious, temperamental|stable, steady|from Mercury|
volatile|adj|liable to change rapidly and unpredictably|-|Volatile prices made planning impossible.|unstable, erratic, explosive|stable, steady||
erratic|adj|not even or regular in pattern|-|His erratic pacing left the last five questions blank.|inconsistent, irregular, unpredictable|consistent, steady||
vacillate|v|to waver between opinions|-|She vacillated between two answer choices for three minutes.|waver, dither, oscillate|decide, commit||
waver|v|to be undecided; to move unsteadily|0|His support never wavered.|vacillate, falter, hesitate|persist, stand firm||
oscillate|v|to move back and forth|0|The needle oscillated around zero.|swing, fluctuate, vacillate|stabilize||
fluctuate|v|to rise and fall irregularly|0|Exchange rates fluctuate daily.|vary, oscillate, swing|stabilize||
inconstant|adj|frequently changing; unfaithful|-|An inconstant ally is no ally.|fickle, changeable, unreliable|constant, faithful||
protean|adj|able to change form or do many different things|+|The protean actor played villains and heroes equally well.|versatile, adaptable, changeable|inflexible, rigid|from Proteus|
mutable|adj|liable to change|0|Fashion is mutable; principles should not be.|changeable, variable, fluid|immutable, fixed|L. mutare = change|
labile|adj|liable to change; unstable|0|Her labile mood made her hard to read.|unstable, changeable, volatile|stable||technical
whimsical|adj|playfully quaint; acting on whims|0|The whimsical garden had painted rocks and tiny doors.|playful, fanciful, capricious|serious, sensible||
quixotic|adj|exceedingly idealistic; unrealistic|0|Their quixotic plan was to end traffic with poetry.|idealistic, impractical, romantic|practical, realistic|from Don Quixote|
ephemeral|adj|lasting a very short time|0|Social media fame is ephemeral.|fleeting, transient, short-lived|permanent, enduring|Gk. ephemeros = lasting a day|
transient|adj|lasting only a short time|0|The pain was transient and gone by morning.|temporary, fleeting, momentary|permanent, lasting||
evanescent|adj|soon passing out of sight or memory|0|The evanescent glow faded within seconds.|fleeting, vanishing, ephemeral|permanent||
fleeting|adj|lasting a very short time|0|A fleeting smile crossed his face.|brief, transient, momentary|lasting, enduring||
transitory|adj|not permanent|0|Market panics are usually transitory.|temporary, fleeting, ephemeral|permanent||
`);

GRE.addWords('Stable and constant', `
immutable|adj|unchanging over time|0|The laws of arithmetic are immutable.|unchangeable, fixed, permanent|mutable, changeable||
invariable|adj|never changing|0|Her invariable routine began with vocabulary.|constant, unchanging, consistent|variable, changeable||
steady|adj|firmly fixed; regular|+|Steady practice beats occasional cramming.|stable, constant, consistent|unsteady, erratic||
perennial|adj|lasting a long time; recurring|0|Parking is a perennial complaint on campus.|enduring, recurring, perpetual|ephemeral, temporary|L. per + annus = through the year|
perpetual|adj|never ending; occurring repeatedly|0|The perpetual noise of traffic.|everlasting, eternal, constant|temporary, intermittent||
enduring|adj|lasting over time|+|The novel's enduring appeal crosses generations.|lasting, abiding, durable|fleeting, transient||
abiding|adj|lasting a long time; enduring|+|Her abiding interest in history began in childhood.|enduring, lasting, permanent|fleeting, short-lived||
indelible|adj|impossible to remove|0|The war left an indelible mark on the town.|permanent, ineradicable, lasting|erasable, temporary||
inveterate|adj|having a habit unlikely to change|-|An inveterate gambler, he lost the house.|habitual, chronic, confirmed|occasional, reformed||
chronic|adj|persisting for a long time|-|Chronic underfunding hurt the schools.|persistent, long-standing, habitual|acute, temporary||
entrenched|adj|firmly established and difficult to change|0|Entrenched habits are hard to break.|ingrained, rooted, established|superficial, shallow||
ingrained|adj|firmly fixed or established|0|Ingrained bias affects hiring decisions.|entrenched, deep-rooted, inveterate|superficial||
static|adj|lacking movement or change|0|The static population hid big internal shifts.|stationary, unchanging, fixed|dynamic, changing||
equilibrium|n|a state of balance|0|The market returned to equilibrium.|balance, stability, poise|imbalance, instability||
stasis|n|a period or state of inactivity or equilibrium|0|The negotiations were in stasis for months.|stagnation, standstill, equilibrium|change, progress||
`);

GRE.addWords('Hesitant and reluctant', `
reluctant|adj|unwilling and hesitant|0|She was reluctant to change her answer.|unwilling, hesitant, loath|eager, willing||
loath|adj|unwilling; reluctant|0|He was loath to admit the mistake.|reluctant, unwilling, averse|eager, willing||
averse|adj|having a strong dislike of|0|Risk-averse investors prefer bonds.|opposed, disinclined, loath|keen, eager||
disinclined|adj|unwilling|0|I am disinclined to accept the offer.|reluctant, unwilling, loath|willing, inclined||
hesitant|adj|tentative or slow in acting or speaking|0|A hesitant answer often means a misread question.|uncertain, tentative, reluctant|decisive, confident||
tentative|adj|not certain or fixed; hesitant|0|They reached a tentative agreement.|provisional, hesitant, uncertain|definite, confident||
irresolute|adj|uncertain how to act|-|The irresolute committee delayed again.|indecisive, hesitant, vacillating|resolute, decisive||
ambivalent|adj|having mixed feelings|0|She felt ambivalent about moving abroad.|conflicted, uncertain, torn|certain, decided|L. ambi + valere = strong both ways|
dither|v|to be indecisive|-|Don't dither between two choices; eliminate and move on.|hesitate, vacillate, waver|decide||
balk|v|to hesitate or refuse to proceed|0|Buyers balked at the price.|refuse, recoil, hesitate|accept, agree||
demur|v|to raise doubts or objections; to hesitate|0|When asked to lead, she demurred.|object, protest, hesitate|accept, agree||
scruple|n|a feeling of doubt about whether an action is right|0|He had no scruples about copying the design.|qualm, misgiving, compunction|||
qualm|n|an uneasy feeling of doubt|0|She had qualms about the plan's cost.|misgiving, doubt, scruple|certainty||
compunction|n|a feeling of guilt preventing a bad action|0|He lied without compunction.|guilt, remorse, scruple|shamelessness||
misgiving|n|a feeling of doubt or apprehension|0|Investors expressed misgivings about the merger.|doubt, qualm, reservation|confidence, trust||
`);
