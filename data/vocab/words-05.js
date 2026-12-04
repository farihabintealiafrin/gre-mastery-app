/* words-05.js — Hostile, Peaceable, Angry, Calm, Cruel */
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

GRE.addWords('Hostile and belligerent', `
belligerent|adj|hostile and aggressive; engaged in war|-|The belligerent customer shouted at the cashier.|aggressive, combative, hostile|peaceable, conciliatory|L. bellum = war|
bellicose|adj|eager to fight|-|The general's bellicose speeches alarmed the neighbors.|warlike, belligerent, pugnacious|pacific, peaceable||
pugnacious|adj|eager to argue or fight|-|The pugnacious senator picked a fight in every hearing.|combative, belligerent, quarrelsome|peaceable, docile|L. pugnus = fist|
truculent|adj|eager to argue or fight; defiant|-|The truculent teenager answered every question with "why?"|defiant, aggressive, surly|amiable, cooperative||
combative|adj|ready or eager to fight|-|His combative tone made the negotiation harder.|pugnacious, aggressive, belligerent|conciliatory, peaceable||
contentious|adj|causing or likely to cause argument; quarrelsome|-|Water rights remain a contentious issue in the valley.|controversial, disputed, quarrelsome|uncontroversial, agreeable||
quarrelsome|adj|inclined to argue|-|The quarrelsome neighbors sued each other twice.|argumentative, contentious, combative|easygoing, peaceable||
antagonistic|adj|showing active opposition or hostility|-|The two firms had an antagonistic relationship for decades.|hostile, adversarial, opposed|friendly, cooperative||
inimical|adj|harmful; hostile|-|Constant interruptions are inimical to deep study.|harmful, hostile, adverse|favorable, beneficial|L. inimicus = enemy|
adversarial|adj|involving opposition or conflict|0|The adversarial court system pits two sides against each other.|antagonistic, opposing, conflicting|cooperative||
rancor|n|bitterness or resentment, long-lasting|-|The rancor between the families lasted three generations.|bitterness, resentment, animosity|goodwill, amity||
animosity|n|strong hostility|-|Animosity between the teams spilled into the parking lot.|hostility, antipathy, enmity|friendship, goodwill||
enmity|n|the state of being an enemy; hostility|-|Old enmity made the peace talks fragile.|hostility, antagonism, animosity|amity, friendship||
antipathy|n|a deep-seated feeling of dislike|-|She had an antipathy to group projects.|aversion, hostility, dislike|affinity, liking|Gk. anti + pathos = feeling against|
acrimony|n|bitterness in speech or manner|-|The meeting ended in acrimony.|bitterness, rancor, hostility|goodwill, harmony||
hostile|adj|unfriendly; antagonistic|-|The hostile takeover replaced the whole board.|antagonistic, unfriendly, adversarial|friendly, amicable||
militant|adj|aggressively active in support of a cause|0|Militant activists blocked the port.|aggressive, combative, radical|moderate, peaceful||
jingoism|n|extreme, aggressive patriotism|-|Wartime jingoism drowned out the critics.|chauvinism, nationalism, xenophobia|internationalism||
xenophobia|n|dislike or fear of people from other countries|-|Rising xenophobia hurt migrant workers.|nativism, prejudice, bigotry|tolerance, openness|Gk. xenos = stranger + phobos = fear|
`);

GRE.addWords('Peaceable and calm', `
placid|adj|not easily upset; calm|+|The placid lake reflected the hills.|calm, tranquil, serene|agitated, turbulent||
serene|adj|calm, peaceful and untroubled|+|She stayed serene while the server crashed.|tranquil, placid, composed|agitated, flustered||
tranquil|adj|free from disturbance; calm|+|A tranquil corner of the library is best for timed sets.|peaceful, serene, calm|noisy, turbulent||
equanimity|n|mental calmness, especially in difficult situations|+|She took the score report with equanimity.|composure, calm, poise|agitation, anxiety|L. aequus + animus = even mind|
composure|n|the state of being calm and in control|+|He kept his composure after missing the first three questions.|calm, equanimity, poise|agitation, panic||
imperturbable|adj|unable to be upset or excited|+|The imperturbable pilot landed in the storm.|unflappable, composed, serene|excitable, nervous|L. in + perturbare = not disturb|
unflappable|adj|having or showing calmness in a crisis|+|An unflappable proctor reset the frozen screen.|imperturbable, cool, composed|excitable, flustered||
stoic|adj|enduring pain or hardship without showing feelings|0|The stoic farmer said nothing about the lost crop.|impassive, uncomplaining, long-suffering|emotional, demonstrative|Gk. Stoa = porch where Zeno taught|
phlegmatic|adj|having an unemotional, calm disposition|0|The phlegmatic engineer never raised his voice.|calm, impassive, unexcitable|excitable, emotional||
sanguine|adj|optimistic, especially in a bad situation|+|The minister was sanguine about the economy despite the data.|optimistic, hopeful, confident|pessimistic, gloomy||
pacific|adj|peaceful in nature or intent|+|The pacific tone of the letter calmed both sides.|peaceful, conciliatory, peaceable|belligerent, hostile|L. pax = peace|
pacify|v|to calm someone's anger; to bring peace to|0|The guide tried to pacify the angry tourists.|placate, calm, appease|enrage, agitate||
irenic|adj|aiming at peace|+|The irenic speech sought common ground.|conciliatory, peaceable, pacific|polemical, combative|Gk. eirene = peace|formal
amicable|adj|friendly and without serious disagreement|+|The divorce was surprisingly amicable.|friendly, cordial, harmonious|hostile, acrimonious|L. amicus = friend|
amity|n|friendly relations|+|A trade deal restored amity between the neighbors.|friendship, harmony, goodwill|enmity, hostility||
cordial|adj|warm and friendly|+|The ambassadors exchanged cordial greetings.|friendly, genial, warm|hostile, frosty||
affable|adj|friendly and easy to talk to|+|The affable professor knew every student's name.|genial, amiable, cordial|unfriendly, surly||
amiable|adj|friendly and pleasant|+|An amiable roommate makes study weeks easier.|friendly, affable, genial|hostile, disagreeable||
genial|adj|friendly and cheerful|+|The genial host greeted guests at the door.|affable, amiable, cordial|unfriendly, cold||
congenial|adj|pleasant because of shared qualities; agreeable|+|The café was a congenial place to work.|pleasant, agreeable, compatible|disagreeable, uncongenial||
rapprochement|n|the re-establishment of friendly relations|+|The handshake signaled a rapprochement between the rivals.|reconciliation, detente, reunion|estrangement, rift||
detente|n|the easing of hostility between countries|+|Detente lowered the risk of war for a decade.|relaxation, thaw, rapprochement|hostility, tension||
`);

GRE.addWords('Angry and irritable', `
irascible|adj|easily made angry|-|The irascible chef threw out any dish he disliked.|irritable, testy, cantankerous|even-tempered, placid|L. ira = anger|
choleric|adj|bad-tempered or irritable|-|His choleric outbursts frightened the interns.|irascible, short-tempered, testy|calm, placid||
cantankerous|adj|bad-tempered and argumentative|-|The cantankerous old man complained about every delivery.|grumpy, irascible, crotchety|good-natured, amiable||
testy|adj|easily irritated; impatient|-|She grew testy after the third interruption.|irritable, touchy, peevish|patient, easygoing||
peevish|adj|easily irritated, especially by unimportant things|-|Hunger made the toddler peevish.|irritable, petulant, querulous|good-humored, cheerful||mild
petulant|adj|childishly sulky or bad-tempered|-|The petulant star refused to sign autographs.|sulky, peevish, sullen|good-humored, gracious||
querulous|adj|complaining in a whining manner|-|His querulous emails about parking filled our inboxes.|complaining, whining, peevish|uncomplaining, content||
splenetic|adj|bad-tempered; spiteful|-|The splenetic critic hated every film that year.|irritable, spiteful, peevish|good-natured||
surly|adj|bad-tempered and unfriendly|-|The surly guard ignored our questions.|sullen, gruff, churlish|friendly, pleasant||
churlish|adj|rude in a mean-spirited way|-|It would be churlish to refuse such a kind offer.|rude, boorish, impolite|polite, gracious||
sullen|adj|bad-tempered and sulky|-|The sullen teenager stared at his phone.|sulky, morose, resentful|cheerful, sunny||
dyspeptic|adj|irritable; also, having indigestion|-|The dyspeptic columnist found fault with everything.|irritable, grumpy, crabby|cheerful, genial||
ire|n|anger|-|The fare hike drew the ire of commuters.|anger, wrath, fury|calm, pleasure||
wrath|n|extreme anger|-|The decision invited the wrath of voters.|anger, fury, rage|calm, forgiveness||strong
indignant|adj|angry at something unfair|-|She was indignant that her work was credited to someone else.|resentful, offended, aggrieved|pleased, content||
indignation|n|anger caused by unfair treatment|-|The verdict sparked public indignation.|outrage, resentment, anger|contentment||
livid|adj|furiously angry; dark bluish|-|He was livid when the deadline moved up a week.|furious, enraged, irate|calm, pleased||very strong
irate|adj|feeling great anger|-|Irate passengers crowded the desk.|angry, furious, livid|calm, pleased||strong
apoplectic|adj|overcome with anger|-|The owner was apoplectic about the damage.|furious, enraged, livid|calm, composed||extreme
vexation|n|the state of being annoyed|-|To her vexation, the printer jammed again.|annoyance, irritation, exasperation|pleasure, delight||mild
exasperate|v|to irritate intensely|-|His constant lateness exasperated his team.|infuriate, irritate, annoy|please, soothe||
nettle|v|to irritate or annoy|-|The reviewer's tone nettled the author.|irritate, annoy, vex|soothe, please||mild
rankle|v|to cause lasting annoyance or bitterness|-|The unfair bonus still rankled years later.|irk, gall, embitter|please, gratify||lingering
`);

GRE.addWords('Cruel and malicious', `
malevolent|adj|wishing to do evil to others|-|A malevolent rumor spread through the office.|malicious, spiteful, hostile|benevolent, kind|L. male + volens = wishing ill|strong
malicious|adj|intending to cause harm|-|The malicious software deleted backup files first.|spiteful, malevolent, vicious|benevolent, kind||
malice|n|the intention to do harm|-|The judge found no malice, only carelessness.|ill will, spite, malevolence|goodwill, benevolence||
spiteful|adj|showing a desire to hurt or annoy|-|A spiteful reviewer gave one star to every rival.|malicious, vindictive, mean|kind, charitable||
vindictive|adj|having a strong desire for revenge|-|The vindictive ex-partner leaked private emails.|vengeful, spiteful, unforgiving|forgiving, magnanimous||
vengeful|adj|seeking revenge|-|The vengeful villain waited twenty years.|vindictive, revengeful, unforgiving|forgiving, merciful||
rancorous|adj|full of bitterness and resentment|-|The rancorous debate ended without a vote.|bitter, resentful, acrimonious|amicable, cordial||
callous|adj|insensitive and cruel to others|-|His callous joke about the layoffs offended everyone.|heartless, unfeeling, insensitive|compassionate, sensitive||
ruthless|adj|having no pity|-|The ruthless competitor cut prices to bankrupt small shops.|merciless, pitiless, cruel|merciful, compassionate||
draconian|adj|excessively harsh and severe (of laws or measures)|-|Draconian fines for late library books drove readers away.|harsh, severe, punitive|lenient, mild|from Draco, Athenian lawgiver|strong
punitive|adj|inflicting punishment|0|The court awarded punitive damages.|penal, disciplinary, harsh|rewarding, lenient||
sadistic|adj|taking pleasure in cruelty|-|The sadistic guard mocked the prisoners.|cruel, vicious, brutal|kind, humane||extreme
barbarous|adj|savagely cruel; uncivilized|-|The barbarous attack was condemned worldwide.|savage, brutal, cruel|civilized, humane||
truculence|n|eagerness to fight or argue|-|The diplomat's truculence derailed the talks.|aggressiveness, belligerence, hostility|amiability||
pernicious|adj|having a harmful effect, especially gradually|-|Pernicious myths about "math people" discourage students.|harmful, insidious, destructive|benign, beneficial|L. pernicies = destruction|
virulent|adj|extremely severe or harmful; bitterly hostile|-|A virulent strain of flu closed the schools.|severe, toxic, vicious|mild, harmless||strong
`);
