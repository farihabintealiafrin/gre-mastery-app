/* words-02.js — Flattery, Stubborn, Yielding, Rebellious */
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

GRE.addWords('Flattery and servility', `
obsequious|adj|excessively eager to please or obey|-|The obsequious waiter refilled our water every ninety seconds.|servile, fawning, sycophantic|assertive, independent||strong
sycophant|n|a person who flatters the powerful for advantage|-|The CEO surrounded himself with sycophants and missed every warning.|toady, flatterer, yes-man|critic, rebel|Gk. sykophantes = informer
sycophantic|adj|behaving like a sycophant|-|The sycophantic interview asked no hard questions.|fawning, obsequious, servile|critical, candid||
toady|n|a person who flatters to gain favor|-|Only a toady would praise that plan in public.|sycophant, lackey, flunky|independent||
fawn|v|to flatter or please excessively|-|Reporters fawned over the celebrity chef.|grovel, toady, kowtow|disdain, snub||
servile|adj|excessively willing to serve or obey|-|His servile manner with the boss annoyed his colleagues.|subservient, obsequious, slavish|domineering, independent|L. servus = slave|
subservient|adj|prepared to obey others unquestioningly; less important|-|The committee was subservient to the director's wishes.|submissive, servile, deferential|dominant, assertive||
unctuous|adj|excessively flattering in an insincere, oily way|-|The unctuous salesman called everyone "my dear friend."|oily, smarmy, ingratiating|sincere, brusque|L. unguere = anoint|
ingratiate|v|to bring oneself into favor, often by flattery|-|The new hire tried to ingratiate himself with gifts.|curry favor, flatter, toady|alienate, offend||
cajole|v|to persuade by flattery or gentle urging|-|She cajoled her brother into driving her to the airport.|coax, wheedle, sweet-talk|force, coerce||gentle
wheedle|v|to coax using flattery|-|The child wheedled an extra cookie out of her grandmother.|cajole, coax, inveigle|force, demand||
blandishment|n|flattering speech used to persuade|-|Despite the dealer's blandishments, we bought nothing.|flattery, cajolery, coaxing|threat, coercion||
adulation|n|excessive admiration or praise|-|The young star struggled to handle sudden adulation.|worship, idolization, flattery|contempt, criticism||excessive
fulsome|adj|excessively flattering; overdone|-|His fulsome thanks felt more embarrassing than kind.|effusive, excessive, gushing|restrained, sparing||excessive
obeisance|n|deferential respect or a gesture such as a bow|0|Courtiers made obeisance before the queen.|homage, reverence, bow|disrespect, defiance||
kowtow|v|to act in an excessively subservient way|-|Smaller states kowtowed to the empire for trade rights.|grovel, defer, bow|defy, resist|Chinese: knock head|
grovel|v|to act humbly to win favor or forgiveness|-|He groveled for a refund after missing the deadline.|crawl, kowtow, fawn|defy, scorn||
truckle|v|to submit or behave obsequiously|-|She refused to truckle to donors who wanted to edit the report.|submit, yield, kowtow|resist, defy||
deferential|adj|showing respect, often by yielding to another's opinion|0|Junior doctors are deferential to senior surgeons, sometimes dangerously so.|respectful, dutiful, submissive|disrespectful, insolent||neutral to mild
slavish|adj|showing no originality; excessively submissive|-|The film is a slavish copy of its 1970s original.|servile, imitative, unoriginal|original, independent||
`);

GRE.addWords('Stubborn', `
obstinate|adj|stubbornly refusing to change one's opinion|-|The obstinate customer insisted the coupon was valid.|stubborn, headstrong, mulish|compliant, flexible||
intransigent|adj|unwilling to change one's views or compromise|-|Talks failed because both unions were intransigent.|uncompromising, unyielding, obdurate|flexible, amenable|L. in + transigere = not come to terms|strong
recalcitrant|adj|stubbornly uncooperative toward authority|-|The recalcitrant student ignored every warning.|defiant, unruly, intractable|docile, compliant|L. re + calcitrare = kick back|
obdurate|adj|stubbornly refusing to change, often hard-hearted|-|The obdurate official refused to hear the appeal.|unyielding, inflexible, hard-hearted|amenable, compassionate|L. durus = hard|strong
intractable|adj|hard to control or solve|-|Inflation proved intractable despite rate hikes.|unmanageable, stubborn, refractory|tractable, manageable||
refractory|adj|stubborn and unmanageable; resistant to treatment|-|The refractory infection did not respond to antibiotics.|recalcitrant, intractable, unruly|tractable, docile||
pertinacious|adj|holding firmly to a purpose; persistent (sometimes annoyingly)|0|The pertinacious reporter called the ministry daily for a month.|persistent, tenacious, dogged|irresolute, wavering||
tenacious|adj|holding firmly; persistent|+|Her tenacious research uncovered the original contract.|persistent, determined, dogged|irresolute, weak|L. tenere = hold|
dogged|adj|showing persistent effort|+|Dogged practice raised his Quant score by nine points.|tenacious, persistent, resolute|halfhearted, irresolute||
adamant|adj|refusing to be persuaded|0|She was adamant that the numbers were wrong.|insistent, unshakable, firm|flexible, yielding||
implacable|adj|unable to be appeased; relentless|-|The general was an implacable enemy of corruption.|relentless, unappeasable, unforgiving|placable, forgiving|L. in + placare = not appease|strong
inexorable|adj|impossible to stop or persuade|0|The inexorable rise of sea levels threatens the delta.|relentless, unstoppable, inevitable|stoppable, avoidable|L. in + exorare = not move by prayer|
headstrong|adj|energetically willful|-|The headstrong founder ignored her board's advice.|willful, obstinate, rash|docile, obedient||
mulish|adj|stubborn like a mule|-|His mulish refusal to read the instructions cost us an hour.|obstinate, pigheaded, stubborn|amenable, flexible||informal
contumacious|adj|stubbornly disobedient to authority|-|The contumacious witness ignored the court's order.|insubordinate, defiant, rebellious|obedient, submissive||formal
perverse|adj|deliberately contrary to what is expected or reasonable|-|Out of perverse pride, he refused the help he needed.|contrary, wayward, unreasonable|reasonable, accommodating||
hidebound|adj|unwilling to change because of tradition|-|The hidebound firm still faxed its invoices.|conservative, rigid, set in one's ways|progressive, open-minded||
steadfast|adj|resolutely firm and unwavering|+|She was steadfast in her support for the new curriculum.|loyal, resolute, unwavering|fickle, capricious||
resolute|adj|admirably purposeful and determined|+|A resolute student finishes the error log even on busy days.|determined, steadfast, firm|irresolute, hesitant||
`);

GRE.addWords('Yielding and compliant', `
tractable|adj|easily controlled or influenced|+|The puppy was more tractable after a week of training.|docile, manageable, compliant|intractable, unruly|L. trahere = draw|
docile|adj|ready to accept control; easy to manage|0|The docile horse let children ride it without a guide.|tractable, compliant, meek|unruly, defiant||
pliant|adj|easily bent; easily influenced|0|The pliant legislature passed every bill the governor sent.|pliable, flexible, compliant|rigid, stubborn||
malleable|adj|able to be shaped; easily influenced|0|Young voters' views are more malleable than old ones.|pliable, impressionable, adaptable|rigid, intractable|L. malleus = hammer|
amenable|adj|open and responsive to suggestion|+|The landlord was amenable to a shorter lease.|agreeable, receptive, willing|obstinate, resistant||
acquiesce|v|to accept something reluctantly without protest|0|The minority partner acquiesced to the merger.|consent, submit, agree|resist, protest|L. ad + quiescere = rest|passive
accede|v|to agree to a demand or request|0|The company acceded to the union's request for safety gear.|consent, assent, comply|refuse, deny||
capitulate|v|to stop resisting; to surrender|0|After a week of protests, the board capitulated.|surrender, yield, give in|resist, hold out||
submissive|adj|ready to obey others|0|The study found submissive employees rarely raised concerns.|meek, compliant, docile|assertive, defiant||
complaisant|adj|willing to please others; obliging|0|The complaisant host agreed to every request from his guests.|obliging, accommodating, compliant|obstinate, uncooperative||
biddable|adj|meekly ready to obey|0|The biddable trainee never questioned a single instruction.|obedient, docile, compliant|disobedient, willful||
relent|v|to finally agree after refusing; to become less severe|0|The rain relented just before the parade.|yield, soften, give in|persist, intensify||
concede|v|to admit something is true, often reluctantly|0|The candidate conceded defeat at midnight.|admit, acknowledge, yield|deny, dispute|L. con + cedere = yield|
placate|v|to make less angry|0|The airline placated passengers with meal vouchers.|appease, pacify, mollify|provoke, enrage||
appease|v|to calm or satisfy by giving in to demands|0|Appeasing a bully only invites larger demands.|placate, pacify, conciliate|provoke, antagonize||
mollify|v|to soothe anger or anxiety|+|A sincere apology mollified the furious client.|soothe, placate, pacify|enrage, provoke|L. mollis = soft|
propitiate|v|to win or regain favor by pleasing|0|Ancient farmers offered grain to propitiate the gods.|appease, placate, conciliate|provoke, offend||formal
conciliatory|adj|intended to reduce anger or distrust|+|Her conciliatory email ended the feud.|placatory, appeasing, pacifying|antagonistic, hostile||
assent|n|agreement or approval|0|The plan went ahead with the council's assent.|consent, approval, agreement|dissent, refusal||
`);

GRE.addWords('Rebellious', `
defiant|adj|showing open resistance|0|The defiant child refused to apologize.|insubordinate, rebellious, recalcitrant|obedient, compliant||
insubordinate|adj|defiant of authority; disobedient|-|The insubordinate officer was relieved of command.|disobedient, defiant, mutinous|obedient, submissive||
mutinous|adj|rebellious against authority, especially among sailors or soldiers|-|After months without pay, the crew grew mutinous.|rebellious, insurgent, seditious|obedient, loyal||
seditious|adj|inciting rebellion against the state|-|The pamphlet was banned as seditious.|subversive, rebellious, inflammatory|loyal, patriotic||strong
subversive|adj|seeking to undermine an established system|-|The regime treated poetry as subversive.|seditious, insurrectionary, disruptive|conformist, loyal|L. sub + vertere = turn from below|
insurgent|n|a person fighting against an established government|0|Insurgents held the northern roads for a year.|rebel, revolutionary, guerrilla|loyalist||
iconoclast|n|a person who attacks cherished beliefs or institutions|0|The iconoclast questioned whether the classic model fit any real market.|rebel, nonconformist, heretic|conformist, traditionalist|Gk. eikon + klastes = image breaker|
heretic|n|a person whose views differ from accepted doctrine|0|In his field, the economist was a heretic for doubting rational markets.|dissenter, nonconformist, apostate|believer, conformist||
apostate|n|a person who abandons a religion or cause|-|To the party faithful, the former leader was an apostate.|defector, renegade, deserter|loyalist, adherent||
renegade|n|a person who deserts a group for an opposing one|-|The renegade engineer leaked the designs to a rival.|traitor, defector, turncoat|loyalist||
maverick|n|an independent-minded person|0|A maverick in the lab, she ignored the usual protocol and found the bug.|nonconformist, individualist, rebel|conformist||
dissent|n|disagreement with an accepted opinion|0|Two judges wrote in dissent.|disagreement, objection, protest|assent, agreement||
flout|v|to openly disregard a rule or convention|-|Drivers who flout the speed limit face higher fines.|defy, disobey, scorn|observe, obey||
contravene|v|to violate a law or rule; to conflict with|-|The new policy contravenes the privacy act.|violate, breach, infringe|obey, uphold||
transgress|v|to go beyond a moral or legal limit|-|The athlete transgressed the rules by taking a banned drug.|violate, infringe, overstep|obey, respect|L. trans + gradi = step across|
unruly|adj|disorderly and hard to control|-|The unruly crowd pushed past the barriers.|disorderly, rowdy, wild|orderly, docile||
fractious|adj|irritable and hard to control; quarrelsome|-|The fractious coalition collapsed within a year.|unruly, quarrelsome, contentious|docile, cooperative||
obstreperous|adj|noisy and difficult to control|-|The obstreperous fans had to be removed by security.|unruly, boisterous, rowdy|quiet, docile||
`);
