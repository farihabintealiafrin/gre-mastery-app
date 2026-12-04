/* words-09.js — Increase, Decrease, Beginning, Old, Ending, Helping */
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

GRE.addWords('Increase and intensify', `
exacerbate|v|to make a problem worse|-|Cramming the night before exacerbates test anxiety.|aggravate, worsen, compound|alleviate, mitigate||
aggravate|v|to make worse; (informally) to annoy|-|Running on the injury aggravated it.|worsen, exacerbate, inflame|alleviate, ease||
compound|v|to make a problem worse; to combine|-|A sign error compounded the misread constraint.|aggravate, exacerbate, intensify|lessen, alleviate||
escalate|v|to increase rapidly|0|The dispute escalated into a lawsuit.|intensify, increase, mount|de-escalate, diminish||
augment|v|to make greater by adding to|0|She augmented her income by tutoring.|increase, supplement, enlarge|decrease, reduce|L. augere = increase|
amplify|v|to increase volume or detail|0|Social media can amplify small mistakes.|magnify, enlarge, intensify|reduce, diminish||
burgeon|v|to grow or increase rapidly|+|The burgeoning tech sector attracted graduates.|flourish, boom, proliferate|wither, decline||
proliferate|v|to increase rapidly in number|0|Prep apps proliferated after the test changed.|multiply, mushroom, burgeon|dwindle, decrease||
accrue|v|to accumulate over time|0|Interest accrues monthly on the loan.|accumulate, build up, amass|dissipate||
amass|v|to gather together a large amount|0|He amassed a fortune in shipping.|accumulate, collect, hoard|scatter, disperse||
aggrandize|v|to increase power, status or wealth|-|The general aggrandized himself with new titles.|exalt, enhance, magnify|diminish, belittle||
inflate|v|to fill with air; to exaggerate or raise artificially|-|The company inflated its revenue figures.|exaggerate, overstate, expand|deflate, understate||
intensify|v|to become or make more intense|0|Drills intensify in weeks 4 to 6.|heighten, escalate, strengthen|diminish, weaken||
heighten|v|to make more intense|0|Music heightened the film's suspense.|intensify, increase, enhance|lessen, reduce||
bolster|v|to support or strengthen|+|New data bolstered her hypothesis.|reinforce, strengthen, support|undermine, weaken||
buttress|v|to provide support for|+|Examples buttress the thesis of a strong essay.|support, reinforce, bolster|undermine, weaken||
fortify|v|to strengthen|+|The city fortified its walls.|strengthen, reinforce, bolster|weaken, undermine||
corroborate|v|to confirm or give support to|+|A second witness corroborated her account.|confirm, substantiate, verify|refute, contradict|L. robur = strength|
substantiate|v|to provide evidence to support|+|Can you substantiate that claim with data?|support, verify, corroborate|refute, disprove||
wax|v|to grow larger (of the moon) or become|0|The moon waxes and wanes each month.|increase, grow, swell|wane, diminish||
`);

GRE.addWords('Decrease and lessen', `
mitigate|v|to make less severe|+|Flood barriers mitigated the damage.|alleviate, lessen, reduce|aggravate, exacerbate||
alleviate|v|to make suffering or a problem less severe|+|Short breaks alleviate fatigue during study.|relieve, ease, mitigate|aggravate, worsen||
assuage|v|to make an unpleasant feeling less intense|+|Her apology assuaged his anger.|ease, soothe, relieve|aggravate, intensify||
allay|v|to diminish or put at rest (fear, suspicion)|+|The report allayed fears of a recession.|calm, alleviate, assuage|arouse, intensify||
palliate|v|to make less severe without curing; to excuse|0|The drug palliates pain but does not cure the disease.|alleviate, ease, soften|aggravate||
attenuate|v|to reduce the force or effect of|0|Thick walls attenuate street noise.|weaken, reduce, diminish|strengthen, amplify|L. tenuis = thin|
abate|v|to become less intense|0|The storm abated after midnight.|subside, lessen, decrease|intensify, increase||
wane|v|to decrease in strength or size|0|Interest in the fad waned within a year.|decline, diminish, fade|wax, grow||
ebb|v|to recede; to diminish|0|His confidence ebbed with each wrong answer.|recede, decline, wane|flow, increase||
dwindle|v|to diminish gradually|0|Savings dwindled during the long strike.|decline, shrink, diminish|grow, increase||
diminish|v|to make or become less|0|Practice diminishes careless errors.|lessen, reduce, decrease|increase, enlarge||
curtail|v|to reduce or restrict|0|The airline curtailed winter flights.|reduce, cut back, restrict|extend, expand||
truncate|v|to shorten by cutting off|0|The chart truncates the y-axis to exaggerate change.|shorten, abbreviate, cut|lengthen, extend||
abridge|v|to shorten a text without losing meaning|0|An abridged edition runs 200 pages.|shorten, condense, abbreviate|expand, lengthen||
retrench|v|to reduce costs or spending|0|The firm retrenched after the downturn.|economize, cut back, reduce|expand||
deplete|v|to use up the supply of|-|Overfishing depleted the stocks.|exhaust, drain, use up|replenish, restore||
attrition|n|gradual reduction through wear or loss|0|Staff attrition left the team short.|erosion, wearing down, loss|growth, increase||
erode|v|to wear away gradually|-|Inflation erodes savings.|wear away, undermine, corrode|build up||
temper|v|to moderate or tone down|0|She tempered her criticism with praise.|moderate, soften, mitigate|intensify||
quell|v|to put an end to by force; to subdue|0|Police quelled the riot.|suppress, crush, subdue|incite, provoke||
quash|v|to reject or void; to suppress|0|The court quashed the conviction.|annul, overturn, suppress|uphold, validate||
stanch|v|to stop a flow, especially of blood|0|The bank tried to stanch withdrawals.|stem, stop, staunch|release||
stem|v|to stop or restrict the flow of|0|New rules stemmed the flood of fake reviews.|stop, check, curb|encourage, increase||
curb|v|to restrain or keep in check|0|The city curbed traffic near schools.|restrain, check, limit|encourage, unleash||
`);

GRE.addWords('Beginning and new', `
nascent|adj|just coming into existence|0|The nascent industry needed government support.|emerging, budding, incipient|mature, developed|L. nasci = be born|
incipient|adj|beginning to happen or develop|0|Doctors caught the incipient infection early.|nascent, emerging, inchoate|full-blown, developed||
inchoate|adj|just begun and not fully formed|0|Her ideas were inchoate until she outlined them.|undeveloped, rudimentary, embryonic|developed, mature||
embryonic|adj|in a very early stage|0|The project is still embryonic.|nascent, rudimentary, budding|mature, developed||
rudimentary|adj|basic; undeveloped|0|He had only a rudimentary grasp of statistics.|basic, elementary, primitive|advanced, sophisticated||
fledgling|adj|new and inexperienced|0|The fledgling company had six employees.|budding, emerging, nascent|established, experienced||
novel|adj|new and original|+|The researchers found a novel use for the old drug.|new, original, innovative|familiar, hackneyed||
novice|n|a person new to an activity|0|Novices often skip the plug-in check in QC.|beginner, neophyte, tyro|expert, veteran||
neophyte|n|a beginner|0|The neophyte coder pushed to production on day one.|novice, beginner, tyro|expert, veteran|Gk. neos + phytos = newly planted|
tyro|n|a beginner or novice|0|A tyro at chess, he lost in eight moves.|novice, neophyte, beginner|expert, master||
genesis|n|the origin or mode of formation|0|The genesis of the idea was a late-night argument.|origin, beginning, inception|end, conclusion||
inception|n|the beginning of an institution or activity|0|Since its inception, the program has trained 5,000 nurses.|beginning, start, genesis|end, termination||
advent|n|the arrival of a notable person or thing|0|The advent of calculators changed math teaching.|arrival, coming, emergence|departure, end||
harbinger|n|a sign of something to come|0|The first robin is a harbinger of spring.|herald, forerunner, omen|aftermath||
precursor|n|a person or thing that comes before another|0|The abacus was a precursor of the calculator.|forerunner, predecessor, antecedent|successor||
herald|v|to signal the coming of|0|The new policy heralded a shift in strategy.|announce, signal, foreshadow|follow||
germinate|v|to begin to grow or develop|0|The idea germinated during a long walk.|sprout, develop, originate|wither||
instigate|v|to bring about or initiate|0|She instigated a review of the grading policy.|initiate, start, provoke|halt, stop||
inaugurate|v|to begin or introduce formally|0|The mayor inaugurated the new bridge.|launch, initiate, open|close, end||
innovative|adj|introducing new ideas; original|+|An innovative app made vocab practice into a game.|original, novel, inventive|traditional, conventional||
`);

GRE.addWords('Old and outdated', `
antiquated|adj|old-fashioned or outdated|-|The office still used antiquated software.|outdated, obsolete, archaic|modern, up-to-date||
archaic|adj|very old or old-fashioned|0|"Thou" is an archaic pronoun.|antiquated, obsolete, ancient|modern, current||
obsolete|adj|no longer in use|0|Fax machines are nearly obsolete.|outdated, defunct, antiquated|current, modern||
anachronism|n|something out of its proper time|0|A wristwatch in a Roman film is an anachronism.|misplacement, solecism, relic|||
anachronistic|adj|belonging to a different period|0|The anachronistic rule dated from the 1920s.|outdated, out of place, obsolete|contemporary||
antediluvian|adj|ridiculously old-fashioned|-|His antediluvian views on women shocked the interns.|antiquated, archaic, prehistoric|modern, progressive|L. ante + diluvium = before the flood|strong, humorous
superannuated|adj|too old to be useful; retired|-|The superannuated equipment broke daily.|outdated, obsolete, decrepit|new, modern||
outmoded|adj|no longer in style or use|0|Outmoded methods slowed the factory.|old-fashioned, outdated, passé|modern, current||
passé|adj|no longer fashionable|0|Shoulder pads are passé.|outdated, unfashionable, outmoded|fashionable, trendy||
defunct|adj|no longer existing or functioning|0|The defunct airline's logo is now a collector's item.|extinct, obsolete, dead|active, operational||
vestige|n|a trace of something that no longer exists|0|A vestige of the old wall remains.|trace, remnant, relic|||
vestigial|adj|remaining as a trace; rudimentary|0|The vestigial tail serves no function.|residual, rudimentary, remaining|developed, functional||
venerable|adj|accorded great respect because of age or wisdom|+|The venerable institution was founded in 1821.|respected, esteemed, revered|disreputable||
hoary|adj|grayish-white; old and trite|0|The hoary joke still drew laughs.|ancient, gray, hackneyed|fresh, new||
primordial|adj|existing at the beginning of time; primeval|0|Life emerged from the primordial ocean.|primeval, primitive, original|modern||
primeval|adj|of the earliest ages|0|They hiked through primeval forest.|ancient, primordial, prehistoric|modern||
atavistic|adj|relating to the return of ancestral traits|0|Fear of the dark may be atavistic.|primitive, ancestral, throwback|modern||
decrepit|adj|worn out by age or use|-|The decrepit bus broke down on the hill.|dilapidated, run-down, feeble|sturdy, new||
dilapidated|adj|in a state of disrepair because of age or neglect|-|The dilapidated house had no roof.|run-down, decrepit, crumbling|restored, pristine||
`);

GRE.addWords('Ending and stopping', `
culminate|v|to reach a climax or point of highest development|0|Weeks of review culminate in the final mock.|climax, peak, conclude|begin||
terminate|v|to bring to an end|0|The contract terminates in June.|end, conclude, cease|begin, start||
cessation|n|the fact of ending|0|The cessation of hostilities brought relief.|end, halt, termination|continuation, commencement||
desist|v|to stop doing something|0|The firm was ordered to cease and desist.|stop, cease, refrain|continue, persist||
abolish|v|to formally put an end to|0|The country abolished the death penalty.|eliminate, end, eradicate|establish, institute||
abrogate|v|to repeal or do away with a law or agreement|0|The new government abrogated the treaty.|repeal, revoke, annul|enact, ratify|L. ab + rogare = ask away|
rescind|v|to revoke or cancel|0|The university rescinded the admission offer.|revoke, cancel, repeal|enact, confirm||
annul|v|to declare invalid|0|The court annulled the election result.|invalidate, nullify, void|validate, confirm||
nullify|v|to make legally null; to cancel out|0|A second error nullified the first.|annul, invalidate, cancel|validate||
moratorium|n|a temporary prohibition of an activity|0|The city imposed a moratorium on new hotels.|freeze, suspension, ban|continuation||
expunge|v|to erase or remove completely|0|The conviction was expunged from his record.|erase, delete, obliterate|add, insert||
obliterate|v|to destroy utterly; to wipe out|-|The flood obliterated the village.|destroy, annihilate, erase|create, preserve||
eradicate|v|to destroy completely|+|The vaccine eradicated smallpox.|eliminate, abolish, wipe out|establish, cultivate|L. e + radix = root out|
extirpate|v|to root out and destroy completely|-|The regime tried to extirpate all dissent.|eradicate, exterminate, eliminate|establish, plant||strong
quench|v|to satisfy thirst; to extinguish|0|Water quenched the fire and their thirst.|extinguish, satisfy, slake|ignite, stoke||
consummate|v|to complete; (adj) highly skilled|0|The deal was consummated at midnight; she is a consummate professional.|complete, finalize; skilled, accomplished|begin; amateur||
denouement|n|the final part of a story where things are resolved|0|The denouement revealed the narrator was lying.|climax, resolution, finale|exposition, introduction||
moribund|adj|at the point of death; in decline|-|The moribund industry lost half its jobs.|dying, declining, stagnant|thriving, flourishing|L. mori = to die|
`);
