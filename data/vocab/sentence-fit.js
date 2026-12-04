/* sentence-fit.js — nuance drill: two close words, only one fits the sentence's tone,
   intensity or logic. Row: id | sentence with ___ | option 1 | option 2 | answer | why */
window.GRE = window.GRE || {};
GRE.sentenceFit = GRE.sentenceFit || [];
(function () {
  `
SF-001|The Senate voted to formally ___ the member, an official rebuke entered into the record.|censure|reprimand|censure|Censure is formal and official, often by a body; a reprimand is usually a scolding from a superior. "Formally" and "entered into the record" point to censure.
SF-002|Her manager called her in to ___ her privately for missing the client call.|reprimand|censure|reprimand|A private scolding by a boss is a reprimand; censure implies formal, often public, condemnation by an official body.
SF-003|Raised by parents who lived through hard years, she was ___ but never mean: she saved carefully and still gave generously.|frugal|parsimonious|frugal|Frugal is careful and positive; parsimonious is stingy to a fault. "Never mean" and "gave generously" rule out the negative word.
SF-004|The ___ landlord refused to repair the heater even in January.|parsimonious|frugal|parsimonious|Refusing a necessary repair is stinginess, not prudent saving. Parsimonious carries the negative charge.
SF-005|Normally chatty, he became ___ when asked about his salary.|reticent|taciturn|reticent|Reticent describes reluctance to reveal something specific; taciturn is a habitual trait. "Normally chatty" means silence is topic-specific.
SF-006|My ___ grandfather spoke perhaps twenty words a day, whatever the subject.|taciturn|reticent|taciturn|A habitual, general silence is taciturn. Reticent is reserve about a particular matter.
SF-007|The critic did more than disagree; she ___ the film as a cynical, lazy cash grab.|excoriated|criticized|excoriated|"Did more than disagree" signals an intensity upgrade. Excoriate is very harsh; criticize is too mild.
SF-008|The editor ___ the intern for a small citation slip, then helped her fix it.|admonished|excoriated|admonished|A small slip followed by help calls for a mild warning. Excoriate is far too strong.
SF-009|Though the plan was ___, it failed because no one funded it.|laudable|lauded|laudable|Laudable means deserving praise (whether or not it got any); lauded means it was praised. The sentence is about merit despite failure.
SF-010|Investors who believed the 40% monthly return were ___, not merely optimistic.|credulous|credible|credulous|The people believed too easily: credulous. Credible describes a believable claim, not a gullible person.
SF-011|His ___ smile suggested he found the whole hearing absurd.|sardonic|sanguine|sardonic|Finding something absurd and mocking it is sardonic. Sanguine means hopeful, which does not fit.
SF-012|Despite three straight losses, the coach remained ___ about the season.|sanguine|sardonic|sanguine|"Despite losses ... remained" sets up optimism in the face of bad news: sanguine.
SF-013|The ___ speech promised a "new dawn" but offered no details.|bombastic|eloquent|bombastic|"But offered no details" is a negative contrast: grand words, little substance. Eloquent is positive.
SF-014|The ___ closing argument moved several jurors to tears.|eloquent|bombastic|eloquent|A genuinely moving speech is eloquent; bombastic is inflated and empty.
SF-015|Far from being ___, the reform was decades overdue.|precipitate|tardy|precipitate|"Far from ... overdue" contrasts with hasty. Precipitate means rash or too quick; tardy agrees with "overdue" instead of contrasting.
SF-016|After the scandal, the senator's once-loyal supporters ___ him in public.|repudiated|recanted|repudiated|You repudiate a person or idea (reject it); you recant your own earlier statement. Supporters are rejecting him.
SF-017|Under questioning, the witness ___ his earlier testimony and admitted he had seen nothing.|recanted|repudiated|recanted|Withdrawing one's own statement is recanting.
SF-018|The professor's ___ lecture wandered from tax law to fishing to his childhood.|discursive|cogent|discursive|Wandering across topics is discursive; cogent means clear and convincing.
SF-019|The diplomat's ___ reply avoided offending either side.|tactful|tactless|tactful|Avoiding offense requires tact.
SF-020|What began as mild irritation grew into outright ___ after the third delay.|indignation|vexation|indignation|"Grew into outright" signals an intensity increase. Vexation is mild annoyance; indignation is strong anger at unfairness.
SF-021|A cheerful host, he greeted every guest with ___ warmth.|genial|jocular|genial|Genial is friendly warmth; jocular is joking. "Warmth" fits genial.
SF-022|His ___ remarks kept the long meeting light, though some found the jokes ill-timed.|jocular|genial|jocular|"Jokes" points to jocular, which is about joking specifically.
SF-023|The ___ tone of the obituary suited the solemn occasion.|elegiac|ebullient|elegiac|A solemn obituary is mournful: elegiac. Ebullient is bubbly and excited.
SF-024|Rather than ___ the rule, she followed it to the letter.|flout|flaunt|flout|To disregard a rule is to flout it; to flaunt is to show off.
SF-025|He liked to ___ his new watch at every meeting.|flaunt|flout|flaunt|Showing off an object is flaunting.
SF-026|The report did not merely question the data; it ___ the researchers' honesty.|impugned|queried|impugned|"Did not merely question" signals stronger: impugn attacks honesty or validity. Queried is just asking.
SF-027|The new evidence ___ her earlier claim, proving she had been right all along.|vindicated|validated|vindicated|Vindicate implies clearing someone who was doubted or blamed. "Proving she had been right all along" fits vindicate best.
SF-028|Run the script to ___ the data before publishing.|validate|vindicate|validate|Checking accuracy is validation; vindicate is about clearing someone of blame.
SF-029|Even a ___ apology would have been better than none.|perfunctory|profuse|perfunctory|"Even ... better than none" implies a minimal apology, so perfunctory. A profuse apology would obviously be better.
SF-030|He offered ___ apologies, repeating "I'm so sorry" for five minutes.|profuse|perfunctory|profuse|Five minutes of apologizing is abundant: profuse.
SF-031|The pilot's ___ calm in the storm reassured the passengers.|imperturbable|apathetic|imperturbable|Calm under pressure that reassures is a virtue: imperturbable. Apathetic means not caring, which would not reassure.
SF-032|Voters seemed ___, not calm: turnout fell to a record low.|apathetic|imperturbable|apathetic|Low turnout signals indifference, so apathetic. "Not calm" rules out imperturbable.
SF-033|The once-thriving mill town became ___, its factories shuttered and its young people gone.|moribund|nascent|moribund|Decline and closure mean dying: moribund. Nascent means just beginning.
SF-034|The ___ industry needed government help to survive its first five years.|nascent|moribund|nascent|"First five years" signals a beginning: nascent.
SF-035|The essay was ___: it stated the obvious and offered nothing new.|banal|esoteric|banal|Stating the obvious is banal. Esoteric means understood by few, the opposite.
SF-036|The lecture was too ___ for a general audience; only specialists followed it.|esoteric|banal|esoteric|Understood only by specialists is esoteric.
SF-037|Her ___ thanks felt excessive and slightly insincere.|fulsome|grateful|fulsome|Excessive, insincere praise or thanks is fulsome; grateful is neutral and sincere.
SF-038|The settlement was ___: both sides walked away as friends.|amicable|acrimonious|amicable|"Walked away as friends" fits amicable; acrimonious means bitter.
SF-039|The ___ divorce dragged through the courts for three bitter years.|acrimonious|amicable|acrimonious|"Bitter" points to acrimonious.
SF-040|Although he called himself a skeptic, he was actually ___, believing every online rumor.|gullible|cynical|gullible|"Although ... actually" sets up a contrast with skeptic. Gullible is the opposite of skeptical; cynical is close to skeptical.
SF-041|The ___ official accepted bribes to approve unsafe buildings.|venal|venial|venal|Taking bribes is venal (corrupt). Venial means forgivable.
SF-042|Forgetting to reply to one email is a ___ fault, not a firing offense.|venial|venal|venial|Minor and pardonable is venial.
SF-043|The witness's account was ___, so the jury believed her.|credible|credulous|credible|A believable account is credible.
SF-044|Her research was not merely careful but ___, checking every figure three times.|meticulous|adequate|meticulous|"Not merely careful but" signals a stronger word: meticulous.
SF-045|The chef was ___ about ingredients, rejecting any tomato with a blemish.|fastidious|indifferent|fastidious|Rejecting tiny flaws shows exacting standards: fastidious.
SF-046|Although the evidence was ___, the prosecutor pressed ahead as if it were conclusive.|tenuous|compelling|tenuous|"Although ... as if it were conclusive" contrasts with weak evidence: tenuous.
SF-047|The argument was so ___ that even its opponents conceded the point.|cogent|tenuous|cogent|Convincing opponents requires a cogent argument.
SF-048|Rather than speak plainly, the spokesperson ___, giving answers that could mean anything.|equivocated|elucidated|equivocated|Answers that could mean anything are equivocal: equivocated. Elucidate means to clarify.
SF-049|The teacher ___ the concept with three examples until everyone understood.|elucidated|equivocated|elucidated|Making a concept clear is elucidating.
SF-050|Her ___ remarks about the budget were brief but devastatingly accurate.|trenchant|garrulous|trenchant|Brief and incisive is trenchant; garrulous means long-winded.
SF-051|The ___ tour guide talked nonstop, mostly about his cat.|garrulous|laconic|garrulous|Nonstop talk about trivia is garrulous.
SF-052|His reply was ___: a single word, "No."|laconic|garrulous|laconic|A one-word reply is laconic.
SF-053|The small loan was ___ compared with the company's billions in debt.|negligible|egregious|negligible|Tiny relative to billions is negligible.
SF-054|The accountant's error was not a minor slip but an ___ blunder that cost millions.|egregious|negligible|egregious|"Not a minor slip but" signals a severe word: egregious.
SF-055|The once-___ critic now praises everything the studio releases.|censorious|sycophantic|censorious|"Once ... now praises everything" sets up a contrast: she used to be harshly critical, censorious.
SF-056|Surrounded by ___ aides, the president never heard bad news.|sycophantic|censorious|sycophantic|Aides who hide bad news to please the boss are sycophantic.
SF-057|The medicine ___ her pain but did not cure the disease.|palliated|eradicated|palliated|Relieving without curing is palliating; eradicate means remove completely.
SF-058|The vaccine campaign ___ the disease from the region entirely.|eradicated|palliated|eradicated|"Entirely" points to complete removal.
SF-059|He was ___ about the risks, shrugging off every warning.|cavalier|circumspect|cavalier|Shrugging off warnings is cavalier; circumspect means cautious.
SF-060|A ___ investor, she read every clause before signing.|circumspect|cavalier|circumspect|Reading every clause shows caution.
SF-061|The bill's opponents tried to ___ its passage with endless amendments.|stymie|expedite|stymie|Endless amendments block progress: stymie.
SF-062|An extra clerk was hired to ___ the processing of visa applications.|expedite|stymie|expedite|Hiring help to speed things up: expedite.
SF-063|The director was ___ about the budget, admitting freely that the costs had doubled.|candid|reticent|candid|"Admitting freely" signals openness: candid.
SF-064|Her ___ personality made her the life of every party.|gregarious|egregious|gregarious|Sociable is gregarious; egregious means shockingly bad.
SF-065|The ___ manager demanded instant obedience and tolerated no questions.|imperious|imperial|imperious|Domineering behavior is imperious; imperial relates to empires.
SF-066|Not one to ___, she chose an answer in ten seconds and moved on.|vacillate|deliberate|vacillate|"Not one to ... chose in ten seconds" means she did not waver: vacillate. Deliberate would not contrast as sharply with quick choice and is not a flaw.
  `.split('\n').forEach(function (line) {
    line = line.trim(); if (!line) return;
    var f = line.split('|');
    GRE.sentenceFit.push({ id: f[0], sentence: f[1], options: [f[2], f[3]], answer: f[4], why: f[5] });
  });
})();
