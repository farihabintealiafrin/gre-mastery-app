/* words-06.js — Clarity, Obscurity, Learned, Naive, Judicious */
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

GRE.addWords('Clarity', `
lucid|adj|expressed clearly; easy to understand|+|Her lucid explanation of standard deviation finally made it click.|clear, intelligible, limpid|obscure, muddled|L. lux = light|
limpid|adj|completely clear (of water or prose)|+|The essay's limpid prose made a hard topic easy.|clear, transparent, lucid|murky, turbid||
perspicuous|adj|clearly expressed and easily understood|+|A perspicuous diagram replaced three pages of text.|lucid, clear, plain|obscure, opaque||formal
explicit|adj|stated clearly and in detail|0|The contract is explicit about late fees.|clear, express, specific|implicit, vague||
unequivocal|adj|leaving no doubt; unambiguous|0|The data gave an unequivocal answer: the drug worked.|unambiguous, clear, definite|equivocal, ambiguous||
manifest|adj|clear or obvious to the eye or mind|0|Her relief was manifest when the score appeared.|evident, obvious, patent|hidden, latent||
patent|adj|easily recognizable; obvious|0|That is a patent falsehood.|obvious, manifest, blatant|obscure, hidden||
palpable|adj|so intense as to be almost touchable; obvious|0|The tension in the exam hall was palpable.|tangible, obvious, perceptible|imperceptible, intangible|L. palpare = touch|
overt|adj|done or shown openly|0|There was no overt hostility, only cold silence.|open, undisguised, manifest|covert, hidden||
transparent|adj|easy to see through or understand; open|+|The transparent pricing listed every fee.|clear, obvious, open|opaque, murky||
elucidate|v|to make clear; explain|+|The lecturer elucidated the formula with an example.|clarify, explain, illuminate|obscure, confuse|L. lucidus = clear|
explicate|v|to analyze and explain in detail|0|The seminar explicated one poem line by line.|explain, interpret, elucidate|obscure||
illuminate|v|to light up; to clarify|+|The case study illuminates how small errors compound.|clarify, elucidate, enlighten|obscure, darken||
articulate|adj|able to express ideas clearly|+|An articulate witness made the facts easy to follow.|eloquent, fluent, clear|inarticulate, incoherent||
cogent|adj|clear, logical and convincing|+|She made a cogent case for extending the deadline.|compelling, convincing, persuasive|weak, unconvincing||
coherent|adj|logical and consistent|+|A coherent essay links every paragraph to the thesis.|logical, consistent, lucid|incoherent, muddled||
intelligible|adj|able to be understood|0|The recording was barely intelligible.|comprehensible, clear, lucid|unintelligible, garbled||
demystify|v|to make clearer and easier to understand|+|The workshop demystified tax returns for freelancers.|clarify, explain, simplify|obscure, mystify||
`);

GRE.addWords('Obscurity', `
obscure|adj|not well known; unclear|0|The quote came from an obscure 18th-century pamphlet.|unclear, arcane, little-known|clear, famous||
abstruse|adj|difficult to understand|0|The abstruse paper required three readings.|recondite, esoteric, obscure|clear, accessible|L. abstrudere = conceal|
recondite|adj|little known; dealing with profound or difficult subjects|0|He loved recondite facts about medieval coins.|abstruse, esoteric, obscure|well-known, simple||
arcane|adj|understood by few; mysterious|0|Tax law is full of arcane exemptions.|esoteric, obscure, recondite|common, familiar||
esoteric|adj|intended for or understood by only a few|0|The lecture was too esoteric for a general audience.|arcane, recondite, specialized|common, popular||
opaque|adj|not able to be seen through; hard to understand|-|The opaque fee structure confused customers.|unclear, murky, impenetrable|transparent, clear||
inscrutable|adj|impossible to understand or interpret|0|Her inscrutable smile gave nothing away.|enigmatic, mysterious, impenetrable|transparent, readable||
enigmatic|adj|difficult to interpret; mysterious|0|The enigmatic final scene divided critics.|mysterious, puzzling, cryptic|clear, straightforward||
cryptic|adj|having a hidden or ambiguous meaning|0|The cryptic note said only "check page nine."|mysterious, enigmatic, obscure|clear, plain|Gk. kryptos = hidden|
ambiguous|adj|open to more than one interpretation|0|The ambiguous question had two defensible answers.|equivocal, unclear, vague|unambiguous, clear||
equivocal|adj|ambiguous, often deliberately|0|The minister's equivocal reply satisfied no one.|ambiguous, evasive, vague|unequivocal, clear||
nebulous|adj|vague or ill-defined|-|The startup had a nebulous plan to "disrupt education."|vague, hazy, indistinct|clear, definite|L. nebula = cloud|
murky|adj|dark and dirty; unclear and suspicious|-|The murky origins of the money worried regulators.|obscure, shady, cloudy|clear, transparent||
turbid|adj|cloudy or muddy; confused|-|After the flood the river ran turbid and brown.|muddy, cloudy, murky|clear, limpid||
convoluted|adj|extremely complex and difficult to follow|-|The convoluted instructions took an hour to decode.|complicated, tortuous, intricate|simple, straightforward||
byzantine|adj|excessively complicated; devious|-|The byzantine approval process took eighteen months.|labyrinthine, convoluted, intricate|simple, straightforward||
labyrinthine|adj|like a maze; very complicated|-|The labyrinthine old city confused every visitor.|mazy, convoluted, byzantine|simple, direct||
impenetrable|adj|impossible to pass through or understand|-|The jargon made the report impenetrable.|incomprehensible, opaque, dense|accessible, clear||
obfuscate|v|to make unclear, often on purpose|-|The footnotes obfuscate rather than explain the losses.|obscure, confuse, muddle|clarify, elucidate||
befuddle|v|to confuse|-|The trick question befuddled half the class.|confuse, bewilder, perplex|enlighten, clarify||
perplex|v|to puzzle or confuse|0|The sudden drop in sales perplexed the analysts.|baffle, puzzle, bewilder|enlighten||
abstract|adj|existing in thought rather than concrete reality|0|Students struggle with abstract proofs before concrete examples.|theoretical, conceptual, notional|concrete, specific||
`);

GRE.addWords('Learned and knowledgeable', `
erudite|adj|having great knowledge from study|+|The erudite historian read twelve languages.|learned, scholarly, knowledgeable|ignorant, unlettered|L. erudire = instruct|
erudition|n|great knowledge gained from study|+|Her erudition showed in every footnote.|learning, scholarship, knowledge|ignorance||
pedantic|adj|overly concerned with minor details or rules|-|The pedantic editor corrected the comma in a quote.|nitpicking, fussy, punctilious|flexible, easygoing||
pedant|n|a person excessively concerned with rules or showing off learning|-|Only a pedant would object to that harmless shorthand.|nitpicker, purist, dogmatist|||
didactic|adj|intended to teach, often in a preachy way|0|The novel's didactic tone weakened its story.|instructive, educational, preachy|entertaining||
pedagogy|n|the method and practice of teaching|0|Good pedagogy starts with what students already know.|teaching, instruction, education|||
cognizant|adj|having knowledge or awareness|0|Be cognizant of the time limit on every section.|aware, conscious, mindful|ignorant, unaware||
au courant|adj|aware of current developments|0|She stays au courant with central bank policy.|up to date, informed, abreast|out of touch||
polymath|n|a person of wide-ranging knowledge|+|The polymath wrote on music, physics and law.|Renaissance person, scholar, sage|ignoramus|Gk. poly + manthanein = much learning|
savant|n|a learned person|+|The chess savant could replay any game from memory.|scholar, sage, expert|ignoramus, fool||
sage|n|a profoundly wise person|+|Villagers asked the old sage to settle disputes.|wise person, guru, oracle|fool||
sagacious|adj|having keen judgment|+|The sagacious investor sold before the crash.|wise, shrewd, astute|foolish, obtuse||
astute|adj|clever at assessing situations|+|An astute reader notices the shift in tone.|shrewd, perceptive, sharp|obtuse, dull||
shrewd|adj|having sharp judgment, especially practical|+|A shrewd negotiator, she waited for their offer.|astute, canny, sharp|naive, gullible||
perspicacious|adj|having keen insight|+|A perspicacious critic spotted the influence at once.|perceptive, astute, discerning|obtuse, dull|L. perspicere = see through|
discerning|adj|having good judgment|+|Discerning readers noticed the ghostwriter's style.|perceptive, discriminating, astute|undiscriminating, indiscriminate||
acumen|n|the ability to make good judgments quickly|+|Her business acumen doubled the firm's profits.|shrewdness, insight, judgment|stupidity, ineptitude||
judicious|adj|having or showing good judgment|+|Judicious use of the calculator saves time.|wise, prudent, sensible|injudicious, rash||
prescient|adj|knowing about events before they happen|+|Her prescient warning about the bubble was ignored.|prophetic, farsighted, visionary|shortsighted|L. prae + scire = know before|
omniscient|adj|knowing everything|0|The novel's omniscient narrator knows every character's thoughts.|all-knowing, all-seeing|ignorant|L. omnis + scire = know all|
`);

GRE.addWords('Naive and foolish', `
naive|adj|showing lack of experience or judgment|-|It was naive to expect the landlord to return the deposit.|innocent, credulous, gullible|worldly, sophisticated||
credulous|adj|too ready to believe things|-|Credulous investors believed the 50% monthly return.|gullible, naive, trusting|skeptical, suspicious|L. credere = believe|
gullible|adj|easily persuaded to believe something|-|The gullible tourist paid for a "map to the treasure."|credulous, naive, trusting|skeptical, wary||
callow|adj|inexperienced and immature|-|The callow intern presented a draft full of guesses.|immature, inexperienced, green|mature, experienced||
jejune|adj|naive and simplistic; dull|-|The critic found the essay jejune and unconvincing.|simplistic, naive, insipid|sophisticated, interesting||
unsophisticated|adj|lacking refined worldly knowledge|0|The unsophisticated model ignored inflation entirely.|naive, simple, crude|sophisticated, worldly||
obtuse|adj|slow to understand; (of angles) between 90 and 180 degrees|-|He was obtuse about the hints that the meeting was over.|dense, dull, slow|astute, sharp||
fatuous|adj|silly and pointless|-|The fatuous ad promised "infinite savings."|silly, foolish, inane|sensible, intelligent||
inane|adj|silly; lacking sense|-|The inane debate about the logo took an hour.|silly, vacuous, fatuous|sensible, meaningful||
vacuous|adj|showing a lack of thought or intelligence|-|The vacuous slogan meant nothing on inspection.|empty, inane, mindless|thoughtful, profound|L. vacuus = empty|
asinine|adj|extremely stupid|-|Sending the email to everyone was an asinine mistake.|foolish, idiotic, stupid|sensible, wise||strong
benighted|adj|in a state of ignorance|-|Earlier critics called the region benighted; the archives say otherwise.|ignorant, unenlightened, backward|enlightened||
unwitting|adj|not aware of the full facts|0|She was an unwitting carrier of the virus.|unknowing, unaware, unconscious|aware, deliberate||
inadvertent|adj|not resulting from planning; accidental|0|An inadvertent click deleted the draft.|accidental, unintentional, unwitting|deliberate, intentional||
myopic|adj|nearsighted; lacking foresight|-|A myopic focus on quarterly profit hurt the brand.|shortsighted, narrow, unimaginative|farsighted, visionary||
injudicious|adj|showing poor judgment|-|An injudicious remark cost him the promotion.|unwise, imprudent, rash|judicious, prudent||
imprudent|adj|not showing care for the consequences|-|It is imprudent to take a loan to buy lottery tickets.|unwise, rash, reckless|prudent, sensible||
`);
