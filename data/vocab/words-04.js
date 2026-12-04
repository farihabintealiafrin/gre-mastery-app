/* words-04.js — Lavish, Frugal, Generous, Greedy, Wealth */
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

GRE.addWords('Lavish and wasteful', `
prodigal|adj|wastefully extravagant with money or resources|-|The prodigal heir spent his inheritance in two years.|wasteful, spendthrift, profligate|frugal, thrifty||
profligate|adj|recklessly extravagant; also, immoral|-|Profligate spending left the city unable to pay teachers.|wasteful, prodigal, dissolute|thrifty, frugal||strong
spendthrift|n|a person who spends money wastefully|-|The spendthrift bought a new phone every three months.|squanderer, wastrel, prodigal|miser, saver||
squander|v|to waste in a reckless, foolish way|-|He squandered a two-goal lead in the last ten minutes.|waste, fritter away, dissipate|save, conserve||
dissipate|v|to waste; to disperse or vanish|0|The fog dissipated by noon, and so did his savings.|scatter, squander, disperse|accumulate, gather||
lavish|adj|sumptuously rich; given in great amounts|0|The lavish wedding cost more than their house.|extravagant, opulent, generous|meager, frugal||
extravagant|adj|lacking restraint in spending; exceeding reason|-|An extravagant budget for snacks surprised the auditors.|lavish, profligate, excessive|thrifty, modest||
opulent|adj|ostentatiously rich and luxurious|0|The opulent lobby had marble floors and gold taps.|luxurious, sumptuous, lavish|austere, spartan||
sumptuous|adj|splendid and expensive-looking|0|The sumptuous banquet had twelve courses.|lavish, opulent, luxurious|plain, meager||
ostentatious|adj|designed to impress or attract notice|-|His ostentatious watch was meant to be seen.|showy, flashy, pretentious|modest, understated||
munificent|adj|very generous|+|A munificent donor paid for the new library.|generous, bountiful, lavish|stingy, miserly||strong
profusion|n|abundance; a large quantity|0|A profusion of wildflowers covered the hill.|abundance, plethora, wealth|scarcity, dearth||
plethora|n|an excess; a very large amount|0|A plethora of practice tests cannot replace an error log.|excess, glut, surfeit|dearth, paucity||
surfeit|n|an excessive amount|-|A surfeit of sweets left the children sick.|excess, glut, overabundance|deficiency, shortage||excessive
glut|n|a supply that exceeds demand|-|A glut of oil pushed prices down.|surplus, excess, oversupply|shortage, scarcity||
superfluous|adj|more than needed; unnecessary|-|Cut superfluous adjectives from your essay.|unnecessary, redundant, excess|essential, necessary||
largesse|n|generosity in giving; money given generously|+|The festival depended on the largesse of local businesses.|generosity, munificence, bounty|stinginess, meanness||
bounteous|adj|giving generously; abundant|+|A bounteous harvest filled every barn.|abundant, plentiful, generous|scanty, meager||
copious|adj|abundant in supply|0|She took copious notes during every lecture.|abundant, plentiful, profuse|scant, sparse||
profuse|adj|plentiful; exuberant|0|He offered profuse apologies for being late.|copious, abundant, lavish|meager, scanty||
`);

GRE.addWords('Frugal and stingy', `
frugal|adj|sparing with money or food; not wasteful|+|A frugal student, she cooked lentils for the whole week.|thrifty, economical, prudent|extravagant, prodigal||neutral to positive
thrifty|adj|using money carefully|+|Thrifty families saved through the downturn.|frugal, economical, sparing|wasteful, spendthrift||
parsimonious|adj|extremely unwilling to spend; stingy|-|The parsimonious landlord refused to fix the heater.|stingy, miserly, tightfisted|generous, lavish||negative, excessive
penurious|adj|extremely poor; also, stingy|-|The penurious writer lived on bread and tea.|impoverished, destitute, miserly|wealthy, generous||
miserly|adj|hoarding wealth and spending as little as possible|-|The miserly old man left a fortune but no friends.|stingy, parsimonious, niggardly|generous, liberal||
niggardly|adj|ungenerous with money or time|-|The niggardly raise insulted the staff.|stingy, miserly, mean|generous, munificent||
penny-pinching|adj|unwilling to spend money|-|Penny-pinching on safety gear cost the firm far more later.|stingy, tight, cheap|generous||informal
tightfisted|adj|not willing to spend or give|-|The tightfisted sponsor cut the prize money.|stingy, miserly, closefisted|open-handed||
austere|adj|severe or strict; without luxury|0|The monks lived in austere cells with one chair each.|spartan, severe, plain|luxurious, lavish||
austerity|n|sternness; reduced public spending|0|Years of austerity closed many rural clinics.|severity, belt-tightening, frugality|luxury, extravagance||
spartan|adj|showing simplicity and lack of comfort|0|Their spartan dorm had a bed, a desk and nothing else.|austere, bare, simple|luxurious, opulent||
abstemious|adj|moderate in eating and drinking; self-restrained|+|The abstemious athlete skipped dessert for months.|temperate, moderate, self-denying|gluttonous, indulgent||
ascetic|adj|practicing severe self-discipline and avoiding pleasure|0|The ascetic monk owned only a bowl and a robe.|austere, self-denying, abstinent|hedonistic, indulgent||
stint|v|to be sparing with something|0|Don't stint on sleep the week before the test.|skimp, economize, scrimp|lavish, squander||
scrimp|v|to be very sparing with money|0|They scrimped for years to pay for college.|economize, save, stint|squander, splurge||
economical|adj|giving good value; careful with resources|+|The economical car used half the fuel.|thrifty, frugal, efficient|wasteful, extravagant||
prudent|adj|acting with care for the future|+|A prudent investor keeps an emergency fund.|wise, careful, judicious|reckless, imprudent||
`);

GRE.addWords('Greedy and covetous', `
avaricious|adj|extremely greedy for wealth|-|Avaricious lenders charged triple-digit interest.|greedy, grasping, acquisitive|generous, unselfish|L. avarus = greedy|strong
avarice|n|extreme greed for wealth|-|Avarice drove the banker to falsify loan files.|greed, cupidity, rapacity|generosity, liberality||strong
cupidity|n|greed for money or possessions|-|Their cupidity blinded them to the scheme's risks.|greed, avarice, acquisitiveness|generosity||
rapacious|adj|aggressively greedy|-|Rapacious logging companies stripped the hills bare.|grasping, predatory, avaricious|generous, giving|L. rapere = seize|very strong
voracious|adj|wanting great quantities of food or something else|0|A voracious reader, she finished a book a day.|insatiable, ravenous, greedy|sated, apathetic|L. vorare = devour|
insatiable|adj|impossible to satisfy|0|His insatiable appetite for data slowed the project.|voracious, unquenchable, greedy|satisfied, sated||
acquisitive|adj|excessively interested in acquiring things|-|The acquisitive collector bought every rare stamp he saw.|grasping, avaricious, materialistic|generous||
covet|v|to want something that belongs to someone else|-|He coveted his neighbor's corner office.|crave, desire, envy|renounce||
grasping|adj|eager for money or wealth|-|The grasping heirs fought over every spoon.|greedy, acquisitive, avaricious|generous||
mercenary|adj|primarily motivated by money|-|The mercenary lawyer took any case that paid.|greedy, venal, money-oriented|altruistic, idealistic||
venal|adj|open to bribery; corruptible|-|Venal inspectors approved unsafe buildings for cash.|corrupt, bribable, mercenary|honest, incorruptible|L. venum = sale|
gluttonous|adj|excessively greedy, especially for food|-|The gluttonous feast left half the food uneaten.|greedy, voracious, insatiable|abstemious, temperate||
`);

GRE.addWords('Generous and kind', `
magnanimous|adj|generous or forgiving, especially toward a rival|+|In a magnanimous speech, the winner praised her opponent.|generous, big-hearted, charitable|petty, vindictive|L. magnus + animus = great soul|
benevolent|adj|well-meaning and kindly|+|A benevolent uncle paid for her test fees.|kind, charitable, compassionate|malevolent, cruel|L. bene + volens = wishing well|
beneficent|adj|actively doing good; generous|+|The beneficent foundation funds free clinics.|charitable, benevolent, generous|maleficent, harmful||
altruistic|adj|unselfishly concerned for others|+|Altruistic volunteers rebuilt the school after the storm.|selfless, unselfish, philanthropic|selfish, egoistic||
philanthropic|adj|seeking to promote others' welfare, especially by donating|+|Her philanthropic work funded 200 scholarships.|charitable, benevolent, humanitarian|misanthropic, selfish|Gk. philein + anthropos = love humans|
philanthropist|n|a person who donates to good causes|+|A philanthropist endowed the chair in economics.|benefactor, donor, patron|misanthrope||
benefactor|n|a person who gives help, especially money|+|An anonymous benefactor paid the hospital bills.|patron, sponsor, donor|enemy||
patron|n|a person who gives financial support; a customer|+|Patrons of the arts kept the theater alive.|sponsor, benefactor, backer|||
eleemosynary|adj|relating to charity|0|The trust has a strictly eleemosynary purpose.|charitable, philanthropic, benevolent|||formal, rare
charitable|adj|generous; also, lenient in judging others|+|The charitable reading of his email is that he was tired.|generous, benevolent, lenient|uncharitable, harsh||
clement|adj|merciful; mild (of weather)|+|The clement judge reduced the sentence.|merciful, lenient, mild|harsh, inclement||
lenient|adj|permissive or merciful|0|Lenient grading hides weaknesses until the real test.|tolerant, merciful, indulgent|strict, severe||
indulgent|adj|showing excessive leniency or generosity|0|Indulgent parents rarely said no.|permissive, lenient, tolerant|strict, stern||
humane|adj|compassionate and kind|+|The shelter adopted more humane policies.|compassionate, kind, merciful|cruel, inhumane||
solicitous|adj|showing care or concern for someone|+|The solicitous nurse checked on him every hour.|attentive, caring, considerate|neglectful, indifferent||
`);

GRE.addWords('Wealth and poverty', `
affluent|adj|wealthy|0|Affluent suburbs had the best-funded schools.|wealthy, prosperous, rich|poor, impoverished|L. affluere = flow toward|
opulence|n|great wealth or luxury|0|The opulence of the palace shocked the visitors.|luxury, affluence, splendor|poverty, austerity||
indigent|adj|poor; needy|0|Free legal aid is available to indigent defendants.|needy, impoverished, destitute|wealthy, affluent||
destitute|adj|without the basic necessities of life|-|The war left thousands destitute.|penniless, impoverished, indigent|wealthy, rich||extreme
impecunious|adj|having little or no money|0|The impecunious student worked two jobs.|penniless, poor, needy|wealthy, solvent|L. in + pecunia = without money|
penury|n|extreme poverty|-|The family lived in penury after the factory closed.|poverty, destitution, indigence|wealth, affluence||extreme
solvent|adj|able to pay debts; also, a liquid that dissolves|0|The bank stayed solvent through the crisis.|financially sound, creditworthy, in the black|insolvent, bankrupt||
insolvent|adj|unable to pay debts|-|The insolvent airline sold its planes to pay creditors.|bankrupt, broke, ruined|solvent||
pecuniary|adj|relating to money|0|He had a pecuniary interest in the outcome.|financial, monetary, fiscal|||
fiscal|adj|relating to government revenue or finances|0|Fiscal policy uses taxes and spending; monetary policy uses rates.|financial, budgetary, monetary|||
remunerative|adj|financially rewarding|0|Tutoring proved more remunerative than retail.|lucrative, profitable, gainful|unprofitable||
lucrative|adj|producing much money|0|The patent became a lucrative source of royalties.|profitable, remunerative, gainful|unprofitable||
`);
