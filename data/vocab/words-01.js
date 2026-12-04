/* words-01.js — Praise, Criticism, Harsh language, Mockery */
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

GRE.addWords('Praise', `
laud|v|to praise highly, often publicly|+|The committee lauded the nurse for working three straight shifts during the flood.|extol, acclaim, commend|censure, disparage|L. laus = praise|strong
extol|v|to praise enthusiastically|+|Her mentor extolled the virtues of reading primary sources before any textbook.|laud, glorify, exalt|denigrate, decry||strong
acclaim|v|to praise publicly and with enthusiasm|+|The novel was acclaimed in three languages before its author turned thirty.|hail, applaud, laud|pan, criticize|L. ad + clamare = shout to
commend|v|to praise formally; also to entrust|+|The auditor commended the team for its unusually clean records.|praise, compliment, applaud|reprimand, criticize||mild
eulogize|v|to praise highly, especially in a speech after someone's death|+|Colleagues eulogized the professor as a patient teacher of hard ideas.|extol, laud, praise|vilify, defame|Gk. eu = good + logos = word
encomium|n|a formal expression of high praise|+|The retirement dinner ended with an encomium from her first student.|tribute, panegyric, eulogy|diatribe, invective||formal
panegyric|n|a public speech or text of elaborate praise|+|The biography reads less like history than a panegyric to its subject.|encomium, eulogy, paean|tirade, philippic||strong
paean|n|a song or expression of joyful praise|+|The documentary is a paean to the city's street food vendors.|hymn, tribute, encomium|condemnation||
accolade|n|an award or expression of praise|+|The highest accolade in the field went to a team of graduate students.|honor, tribute, award|criticism, censure||
plaudit|n|an expression of praise or approval (usually plural)|+|The bridge design earned plaudits from engineers and residents alike.|acclaim, accolade, kudos|criticism, opprobrium|L. plaudere = clap
approbation|n|formal approval or praise|+|The plan needed the board's approbation before any money moved.|approval, sanction, endorsement|disapproval, censure|L. probare = test, approve|formal
venerate|v|to regard with deep respect|+|Villagers still venerate the doctor who founded the first clinic there.|revere, honor, esteem|scorn, despise||strong
revere|v|to feel deep respect or awe for|+|Young economists often revere the founders of their school too uncritically.|venerate, idolize, esteem|disdain, scorn||strong
exalt|v|to raise high in rank or praise; to glorify|+|The poem exalts ordinary labor rather than heroic deeds.|elevate, glorify, extol|debase, abase||
lionize|v|to treat as a celebrity|+|After the rescue, the press lionized the young pilot for weeks.|celebrate, idolize, glorify|vilify, ignore||
deify|v|to treat as a god; to worship excessively|+|Fans tend to deify founders and overlook their failures.|idolize, worship, exalt|vilify, demonize||excessive
apotheosis|n|the highest point or perfect example; elevation to divine status|+|Many critics call the last symphony the apotheosis of his style.|epitome, pinnacle, culmination|nadir, low point|Gk. apo + theos = god
homage|n|public honor or respect shown to someone|+|The film pays homage to the silent comedies of the 1920s.|tribute, honor, respect|disrespect, contempt||
esteem|n|respect and admiration|+|Her peers held her in such esteem that they rarely questioned her data.|regard, respect, admiration|contempt, disdain||
laudable|adj|deserving praise, even if not fully successful|+|The goal was laudable, but the budget made it impossible.|praiseworthy, commendable, admirable|blameworthy, reprehensible||mild
laudatory|adj|expressing praise|+|The laudatory review surprised the author, who expected a harsh one.|complimentary, approving, flattering|critical, derogatory||
estimable|adj|worthy of respect|+|He was an estimable rival who never cheated to win.|admirable, respectable, worthy|contemptible, despicable||
exemplary|adj|serving as an excellent model|+|The firm's exemplary safety record lasted twenty years.|model, ideal, commendable|deplorable, poor||
meritorious|adj|deserving reward or praise|+|The soldier received a medal for meritorious service.|praiseworthy, deserving, worthy|unworthy, discreditable||formal
hagiography|n|a biography that idealizes its subject|-|Critics dismissed the memoir as hagiography with footnotes.|idealization, glorification, eulogy|exposé, critique|Gk. hagios = holy + graphein = write
`);

GRE.addWords('Criticism', `
censure|v|to express strong formal disapproval|-|The senate censured the member for misusing campaign funds.|condemn, rebuke, reprimand|commend, praise||formal, official
reprimand|v|to scold formally, usually by someone in authority|-|The manager reprimanded the clerk for skipping the audit checklist.|rebuke, admonish, reprove|praise, commend||mild to moderate
rebuke|v|to express sharp disapproval|-|The judge rebuked the lawyer for interrupting the witness.|reprimand, reproach, scold|praise, laud||moderate
reproach|v|to express disappointment in someone's conduct|-|She reproached herself for not checking the units.|criticize, upbraid, blame|commend, approve||mild, disappointed
reprove|v|to correct or criticize gently|-|The coach reproved the runner for starting too fast.|admonish, chide, reprimand|praise, encourage||mild
admonish|v|to warn or reprimand firmly but mildly|-|The guide admonished visitors not to touch the paintings.|caution, warn, reprove|commend, praise|L. ad + monere = warn|mild
chide|v|to scold mildly|-|My aunt chided me for answering emails at dinner.|scold, reprove, admonish|praise, compliment||mild
upbraid|v|to scold severely|-|The editor upbraided the reporter for printing an unchecked rumor.|berate, castigate, scold|praise, laud||strong
berate|v|to scold angrily and at length|-|The fans berated the referee long after the match ended.|upbraid, harangue, scold|praise, applaud||strong
castigate|v|to criticize or punish severely|-|The report castigated regulators for ignoring early warnings.|chastise, excoriate, censure|praise, commend|L. castigare = correct|strong
chastise|v|to criticize severely; formerly, to punish physically|-|The memo chastised staff for missing deadlines again.|castigate, scold, discipline|praise, reward||strong
excoriate|v|to criticize very harshly (literally, to strip off skin)|-|Reviewers excoriated the sequel as lazy and cynical.|lambaste, savage, castigate|extol, laud|L. ex + corium = skin|very strong
lambaste|v|to criticize harshly|-|Columnists lambasted the airline for its refund policy.|excoriate, berate, castigate|praise, laud||very strong
pillory|v|to expose to public ridicule or scorn|-|The scientist was pilloried online for an honest error.|ridicule, denounce, attack|praise, honor||strong, public
vilify|v|to speak or write about in an abusive, damaging way|-|Campaign ads vilified the candidate as a traitor.|defame, malign, demonize|eulogize, praise|L. vilis = cheap|strong
disparage|v|to speak of as having little value|-|He disparaged his rival's degree as worthless.|belittle, denigrate, deprecate|praise, extol||
denigrate|v|to criticize unfairly; to belittle|-|It is easy to denigrate work you have not tried to do yourself.|disparage, belittle, defame|praise, acclaim|L. de + niger = blacken|
deprecate|v|to express disapproval of; to play down|-|She deprecated her own role, crediting the whole team.|disparage, belittle, deplore|approve, endorse||mild
decry|v|to publicly denounce|-|Economists decried the tariff as a tax on consumers.|denounce, condemn, criticize|praise, extol||
denounce|v|to publicly declare to be wrong or evil|-|Several scientists denounced the study's methods in a joint letter.|condemn, decry, censure|praise, defend||strong, public
impugn|v|to dispute the truth or honesty of|-|The defense tried to impugn the witness's motives.|challenge, question, attack|support, vindicate|L. in + pugnare = fight|
malign|v|to speak harmful untruths about|-|The rumor maligned a teacher who had done nothing wrong.|slander, defame, vilify|praise, defend||
defame|v|to damage a reputation with false statements|-|The newspaper paid damages for defaming the shop owner.|slander, libel, malign|honor, praise|L. de + fama = reputation|
calumny|n|a false statement made to damage someone's reputation|-|The campaign descended into calumny on both sides.|slander, defamation, libel|praise, vindication||
aspersion|n|an attack on someone's reputation (often "cast aspersions")|-|He cast aspersions on her integrity without any evidence.|slur, smear, insult|compliment, praise||
reprehensible|adj|deserving strong blame|-|Falsifying the trial data was reprehensible.|deplorable, shameful, culpable|laudable, praiseworthy||strong
censorious|adj|severely critical; quick to find fault|-|His censorious tone made junior staff afraid to share ideas.|hypercritical, captious, judgmental|approving, lenient||
captious|adj|tending to find fault over trivial things|-|A captious reviewer listed every comma he disliked.|carping, nitpicking, hypercritical|tolerant, easygoing||petty
carp|v|to complain or find fault constantly, especially about trifles|-|Critics carped about the font while ignoring the argument.|cavil, nitpick, quibble|praise, approve||petty
cavil|v|to raise trivial objections|-|Few will cavil at a plan that saves money and lives.|carp, quibble, nitpick|accept, approve||petty
remonstrate|v|to protest forcefully; to argue in objection|-|Residents remonstrated with the council over the new road.|protest, object, expostulate|agree, accept||
inveigh|v|to protest or complain bitterly (usually "inveigh against")|-|He inveighed against corruption in every speech.|rail, fulminate, protest|praise, support||strong
rail|v|to complain bitterly (often "rail against")|-|Farmers railed against the delayed subsidy payments.|inveigh, rant, protest|praise||strong
fulminate|v|to protest loudly and violently|-|The senator fulminated against the treaty for an hour.|rage, rail, thunder|praise, applaud|L. fulmen = lightning|very strong
opprobrium|n|harsh public criticism; disgrace|-|The company faced international opprobrium after the spill.|condemnation, censure, disgrace|praise, honor||strong
obloquy|n|strong public condemnation; the disgrace that results|-|He endured years of obloquy before the court cleared him.|vilification, disgrace, opprobrium|praise, esteem||strong
animadversion|n|a critical comment|-|The editor's margin was full of animadversions on my logic.|criticism, censure, remark|praise, approval||formal
`);

GRE.addWords('Harsh language', `
diatribe|n|a bitter, abusive verbal attack|-|The letter was a diatribe against modern architecture.|tirade, harangue, invective|eulogy, encomium||strong
tirade|n|a long, angry speech|-|The coach's tirade did not improve the team's defense.|diatribe, rant, harangue|praise, eulogy||
harangue|n|a long, aggressive lecture or speech|-|We sat through a harangue about punctuality.|tirade, lecture, diatribe|compliment||
invective|n|insulting, abusive language|-|The debate sank into invective instead of evidence.|abuse, vituperation, vitriol|praise, flattery||strong
philippic|n|a bitter verbal attack, especially a political one|-|Her philippic against the bill went viral.|diatribe, tirade, denunciation|encomium, panegyric||
vituperative|adj|bitter and abusive in language|-|The vituperative comments were removed by moderators.|abusive, scathing, venomous|complimentary, laudatory||strong
vitriolic|adj|filled with bitter criticism or malice|-|His vitriolic review read like a personal grudge.|caustic, venomous, scathing|kind, gentle||very strong
scathing|adj|severely critical|-|A scathing audit led to the director's resignation.|withering, caustic, devastating|mild, approving||strong
caustic|adj|sarcastic in a hurtful way; able to burn chemically|-|Her caustic wit made meetings short but tense.|acerbic, biting, mordant|mild, gentle||
acerbic|adj|sharp and forthright, often in a sour way|-|The acerbic columnist rarely praised anyone.|caustic, sharp, sardonic|sweet, gentle||
mordant|adj|sharply sarcastic|-|Her mordant humor kept the satire from turning preachy.|caustic, biting, incisive|bland, kind|L. mordere = bite|
trenchant|adj|vigorous and incisive in expression; sharply clear|+|The reviewer's trenchant analysis exposed the flaw in one sentence.|incisive, penetrating, keen|vague, woolly||sharp but admired
withering|adj|intended to make someone feel humiliated|-|She gave the heckler a withering look.|scornful, scathing, devastating|admiring||strong
acrimonious|adj|angry and bitter (of arguments or relationships)|-|The partners' acrimonious split took three years in court.|bitter, rancorous, hostile|amicable, cordial|L. acer = sharp|
pejorative|adj|expressing contempt or disapproval|-|"Bureaucrat" is often used as a pejorative term.|derogatory, disparaging, insulting|complimentary, approving||
derogatory|adj|showing a critical or disrespectful attitude|-|The coach apologized for his derogatory remarks.|disparaging, pejorative, insulting|complimentary, flattering||
contumely|n|insulting treatment or language arising from arrogance|-|He met the newcomers with contumely rather than help.|insolence, scorn, contempt|respect, courtesy||formal
`);

GRE.addWords('Mockery', `
deride|v|to mock or ridicule|-|Early critics derided the painting that now hangs in the national gallery.|ridicule, mock, scoff at|praise, respect||
derision|n|contemptuous ridicule|-|The proposal was met with derision from the back benches.|mockery, scorn, ridicule|respect, admiration||
scoff|v|to speak of with scorn|-|Investors scoffed at the idea of selling books online.|sneer, mock, jeer|respect, admire||
jeer|v|to shout rude, mocking remarks|-|The crowd jeered when the referee reversed the call.|heckle, taunt, boo|cheer, applaud||
lampoon|v|to publicly criticize through satire|-|The magazine lampooned the minister as a sleepwalker.|satirize, parody, mock|praise, honor||
satirize|v|to use humor or exaggeration to criticize|-|The play satirizes the vanity of the art world.|lampoon, parody, mock|praise, glorify||
parody|n|an imitation that exaggerates for comic effect|0|The sketch was a clever parody of a cooking show.|spoof, caricature, lampoon|original||
travesty|n|an absurd or shocking misrepresentation|-|The rushed trial was a travesty of justice.|mockery, distortion, sham|ideal||strong
burlesque|n|a comic imitation that exaggerates serious work|0|The opera burlesque mocked every heroic aria.|parody, caricature, spoof|||
caricature|n|a depiction exaggerating features for comic effect|0|The cartoonist drew a caricature with enormous eyebrows.|cartoon, parody, exaggeration|portrait, likeness||
sardonic|adj|grimly mocking or cynical|-|He gave a sardonic smile when told the budget would rise.|mocking, cynical, wry|sincere, earnest||
sarcastic|adj|using irony to mock|-|Her sarcastic "great job" made the intern blush.|ironic, mocking, sardonic|sincere, earnest||
wry|adj|using dry, mildly mocking humor|0|He made a wry remark about the train being "on time for once."|dry, ironic, sardonic|earnest||mild
sneer|v|to smile or speak scornfully|-|The critic sneered at anything popular.|scoff, mock, deride|admire, respect||
taunt|v|to provoke with insulting remarks|-|The bullies taunted him about his accent.|tease, mock, jeer|praise, encourage||
gibe|n|an insulting or mocking remark|-|The speech included a gibe at the opposition's math.|jibe, taunt, dig|compliment||
`);
