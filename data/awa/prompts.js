/* data/awa/prompts.js — 10 original "Analyze an Issue" prompts, each annotated with a model
   outline, the nuance to aim for, a counterargument example and notes on what scores 4 vs 5 vs 6.
   Written for this app; not ETS prompts. Practise on the official ETS pool for exact phrasing. */
window.GRE = window.GRE || {};
GRE.awaPrompts = GRE.awaPrompts || [];
GRE.awaPrompts.push(
{
  id: 'AWA-01', theme: 'Education',
  prompt: 'Students learn more from struggling with a difficult problem on their own than from being shown how to solve it.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, describe specific circumstances in which adopting the claim would or would not be advantageous, and explain how these examples shape your position.',
  outline: {
    position: 'Productive struggle builds deeper understanding, but only when the learner already has the basic tools and gets feedback soon after; struggle without those conditions mostly teaches frustration.',
    reasons: ['Struggle forces retrieval and connection-making, which makes knowledge durable (a student who derives the 30-60-90 ratios remembers them).', 'Novices without foundations flounder: a first-week accounting student cannot "discover" double-entry bookkeeping.', 'Timing matters: struggle first, then explicit explanation, beats either alone.'],
    counter: 'Explicit instruction is more efficient; time spent struggling could cover more material.',
    rebuttal: 'Efficiency in coverage is not efficiency in learning: material that is covered quickly is forgotten quickly. The fix is to ration struggle to the core ideas, not to abandon it.',
    examples: { personal: 'Working a hard probability question for 15 minutes before checking the explanation, then remembering the method weeks later.', historical: 'Apprenticeship models in medieval guilds combined attempt-and-correction under a master.', current: 'Medical residents attempt diagnoses before attending physicians explain, under supervision.', business: 'Analysts at banks build a model from scratch once before using firm templates.' }
  },
  nuance: 'Name the conditions: prior knowledge, a solvable level of difficulty, and timely feedback. That turns "agree" into a precise claim.',
  counter: 'The strongest opposing point is efficiency: a teacher can show in five minutes what a student might take an hour to find. Concede that for procedures, then argue that concepts need struggle.',
  scoring: { '4': 'Agrees or disagrees with general reasons ("struggle builds character") and generic examples; the circumstances requirement is mentioned only at the end.', '5': 'Qualified position with specific examples in each paragraph, each linked to when struggle helps or hurts; a real concession paragraph.', '6': 'Adds an insight, such as distinguishing productive from unproductive struggle by feedback timing, and uses it to organize the whole essay; vivid, analyzed examples.' }
},
{
  id: 'AWA-02', theme: 'Government',
  prompt: 'Governments should fund scientific research only when it promises clear practical benefits.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the recommendation and explain your reasoning for the position you take. In developing and supporting your position, describe specific circumstances in which adopting the recommendation would or would not be advantageous, and explain how these examples shape your position.',
  outline: {
    position: 'Disagree with "only": public money should favor a portfolio, mostly mission-driven research plus a protected share for basic research, because the most valuable practical benefits often come from research with no obvious use.',
    reasons: ['Many breakthroughs came from curiosity-driven work (number theory later enabled internet encryption).', 'Private firms underinvest in basic research because they cannot capture its benefits; only governments will fund it.', 'But public funds are limited, so accountability and some mission focus are reasonable (vaccine development during an epidemic).'],
    counter: 'Taxpayers deserve visible returns; funding obscure research is hard to justify while hospitals need money.',
    rebuttal: 'The return is real but delayed and unpredictable; a small protected share is the price of the next big practical benefit. Accountability can be about research quality, not immediate usefulness.',
    examples: { personal: 'A finance student whose spreadsheet tools rest on decades of "useless" mathematics.', historical: 'Research on bacteria in hot springs produced the enzyme that made fast DNA testing possible.', current: 'Rapid mRNA vaccines built on decades of basic research that had no clear application at first.', business: 'Corporate labs focused on next-quarter products rarely produce fundamental advances.' }
  },
  nuance: 'Attack the word "only" and propose a portfolio. The 6-level move is separating who should fund what: firms fund applied work, governments fund what firms will not.',
  counter: 'Opportunity cost is the best opposing point. Concede that urgent needs deserve mission-driven funding, then show a small basic-research share is still worth it.',
  scoring: { '4': 'Says research is important and gives "inventions like the internet" with no detail.', '5': 'Qualified position with two specific examples of basic research paying off, plus a fair concession about opportunity cost.', '6': 'Explains why markets underfund basic research and uses that reasoning to set the condition for government action; precise and memorable examples.' }
},
{
  id: 'AWA-03', theme: 'Business and leadership',
  prompt: 'The best leaders are those who make decisions quickly rather than those who wait for complete information.',
  instructions: 'Write a response in which you discuss your views on the claim and the reasoning used to support it.',
  outline: {
    position: 'Speed is valuable when decisions are reversible or delay is costly; for irreversible, high-stakes decisions, the best leaders deliberately slow down. Great leaders know which kind of decision they face.',
    reasons: ['Reversible decisions: waiting costs more than an occasional mistake (pricing tests, product features).', 'Irreversible decisions: a fast wrong choice can be fatal (a merger, a factory closure).', '"Complete information" never arrives; the real skill is knowing when information is good enough.'],
    counter: 'Markets reward speed; slow companies lose to fast ones.',
    rebuttal: 'They lose on reversible bets, but many fast-moving firms also failed through hasty irreversible bets. Speed is a tool, not a trait.',
    examples: { personal: 'In a GRE section, guessing and moving on after 2 minutes is a reversible, low-cost decision; choosing a test date is not.', historical: 'Military commanders who waited for perfect intelligence often missed windows of opportunity; others who rushed lost armies.', current: 'Central banks that acted early in a crisis limited damage, while hasty rate changes at other times caused volatility.', business: 'A retailer that overexpanded quickly into a new country and withdrew within two years.' }
  },
  nuance: 'Reframe the false choice as reversible vs irreversible decisions. That single distinction is the insight that lifts a 5 to a 6.',
  counter: 'Speed wins markets. Grant it for reversible decisions, then show the cost of speed on one-way decisions.',
  scoring: { '4': 'Picks a side ("quick is better") with anecdotes about famous CEOs and no analysis of when.', '5': 'Qualified position, a concrete example each for speed and for patience, logical organization.', '6': 'Introduces a framework (reversibility, cost of delay) and evaluates the claim\'s reasoning, including its false dichotomy, with precise examples.' }
},
{
  id: 'AWA-04', theme: 'Technology',
  prompt: 'As technology makes information easier to find, the ability to memorize facts becomes less important.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the statement and explain your reasoning for the position you take. In developing and supporting your position, you should consider ways in which the statement might or might not hold true and explain how these considerations shape your position.',
  outline: {
    position: 'Memorizing isolated trivia matters less, but memorized core knowledge matters more, because you cannot judge, search well or think quickly about what you do not already know.',
    reasons: ['Search helps only if you know what to ask and can judge the answer; experts search better because they know more.', 'Speed and fluency: a doctor or a test-taker cannot look up basics mid-task (GRE vocabulary, multiplication facts).', 'For rarely used details (dates, formulas you use once a year), lookup is efficient.'],
    counter: 'Memory is a waste when every fact is a click away; schools should teach searching instead.',
    rebuttal: 'Searching is a skill built on knowledge: without core concepts, a student cannot recognize a misleading result. Teach both, but do not replace one with the other.',
    examples: { personal: 'Knowing 1,000 GRE words lets you read passages at speed; looking each up would make the test impossible.', historical: 'Oral cultures memorized vast amounts; printing reduced rote memory but raised the value of understanding.', current: 'Misinformation spreads among people who cannot check a claim against basic knowledge.', business: 'A financial analyst who knows typical margins spots an error in a model that a search would never flag.' }
  },
  nuance: 'Split "facts" into trivia vs core knowledge. The statement holds for the first and fails for the second.',
  counter: 'Lookup is cheap. Concede it for rare details, then argue that judging what you find requires knowledge.',
  scoring: { '4': 'Argues "memory still matters" with general statements about the brain.', '5': 'Distinguishes types of knowledge, gives specific examples on both sides, answers the counterargument.', '6': 'Shows that search depends on knowledge, a non-obvious link, and organizes the essay around it with vivid examples.' }
},
{
  id: 'AWA-05', theme: 'Society',
  prompt: 'People are more likely to change their behavior because of personal experience than because of statistics.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, be sure to address the most compelling reasons and/or examples that could be used to challenge your position.',
  outline: {
    position: 'Largely agree as a description of human psychology, but statistics change behavior when they are translated into vivid, personal terms or built into rules and defaults.',
    reasons: ['A single crash witnessed changes driving more than accident tables.', 'Vivid stories drive charitable giving far more than numbers of victims.', 'Yet statistics shape behavior indirectly: seatbelt laws, food labels and default pension enrollment rest on data.'],
    counter: 'Public-health successes such as falling smoking rates came from statistics, not personal experience.',
    rebuttal: 'Those campaigns succeeded largely by turning statistics into personal images (graphic warnings, personal testimonies) and laws; this supports the claim\'s psychology while showing data matters through design.',
    examples: { personal: 'Missing three QC questions on zero changes my habit more than reading that "most students miss zero cases."', historical: 'Graphic warning labels and testimonies in anti-smoking campaigns.', current: 'Automatic enrollment in retirement plans raises saving rates without anyone reading the data.', business: 'Firms change safety culture after one serious accident more than after years of incident reports.' }
  },
  nuance: 'Separate direct persuasion (experience wins) from system design (statistics win through rules and defaults).',
  counter: 'The smoking decline is the strongest challenge. Address it head-on, as the instructions require.',
  scoring: { '4': 'Agrees with personal anecdotes only and mentions statistics briefly.', '5': 'Qualified agreement, addresses the smoking or seatbelt counterexample with specific detail.', '6': 'Explains the mechanism (vividness, defaults) and turns the strongest challenge into support for a refined thesis.' }
},
{
  id: 'AWA-06', theme: 'Arts and culture',
  prompt: 'Public money should not be spent on the arts when there are unmet basic needs in a society.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the recommendation and explain your reasoning for the position you take. In developing and supporting your position, describe specific circumstances in which adopting the recommendation would or would not be advantageous, and explain how these examples shape your position.',
  outline: {
    position: 'Disagree as stated: basic needs come first in budget priority, but a small, well-targeted arts budget often serves basic needs too (jobs, education, community cohesion), so "not at all" is a false economy.',
    reasons: ['Every society always has some unmet needs; the rule would end arts funding permanently.', 'Arts spending can support livelihoods and tourism (craft traditions, festivals).', 'In a true emergency (famine, war), temporary suspension is justified.'],
    counter: 'It is morally wrong to fund a theater while children go hungry.',
    rebuttal: 'In an emergency, yes. But in normal times the trade-off is rarely theater vs food; it is a tiny share of the budget vs a cultural life that also creates jobs and identity.',
    examples: { personal: 'A local craft revival program that gave rural women income and preserved traditional embroidery.', historical: 'Public works programs during the Great Depression employed artists and left lasting murals and records.', current: 'Cultural festivals that bring tourism revenue to smaller cities.', business: 'Creative industries as a significant source of export earnings in several economies.' }
  },
  nuance: 'Accept the priority principle but reject the absolute rule. Show the circumstances (emergency vs normal times) where each applies, as the instructions demand.',
  counter: 'The hungry-children argument is emotionally strongest; meet it with the emergency concession.',
  scoring: { '4': 'Defends the arts as "important for the soul" with no specific case or budget reasoning.', '5': 'Specific examples of arts spending with tangible returns, plus an emergency concession.', '6': 'Exposes the hidden assumption that every need must be met before any culture is funded and shows the absurd consequence; balanced and precise.' }
},
{
  id: 'AWA-07', theme: 'Work and success',
  prompt: 'Specializing early in one field is the surest path to professional success.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, be sure to address the most compelling reasons and/or examples that could be used to challenge your position.',
  outline: {
    position: 'Early specialization wins in fields with stable rules and clear feedback (classical music, chess, some sports); in changing, complex fields, broad early experience followed by later specialization produces more durable success.',
    reasons: ['Stable "kind" environments reward early deep practice.', 'Changing environments reward transferable skills and the ability to connect fields.', 'Many successful people found their field only after sampling several.'],
    counter: 'Elite performers in music and sport almost all started young and specialized early.',
    rebuttal: 'True, and those are exactly the stable, rule-bound fields; the claim says "surest path" for all professions, which fails in fields like entrepreneurship or policy.',
    examples: { personal: 'A finance graduate who also learned programming adapts faster to fintech roles than a pure specialist.', historical: 'Inventors who combined art and engineering produced unusual designs.', current: 'Rapid technological change makes narrow job skills obsolete within a decade.', business: 'Founders who worked across sales, operations and product before starting companies.' }
  },
  nuance: 'The condition is the nature of the field: stable vs changing. That turns a yes/no question into a precise answer.',
  counter: 'The prodigy example is the most compelling challenge; concede it for stable fields.',
  scoring: { '4': 'Disagrees using one famous generalist and vague claims.', '5': 'Field-dependent position with examples from both kinds of fields and a fair treatment of prodigies.', '6': 'Explains why field stability changes the answer and applies that reasoning consistently; examples are specific and analyzed.' }
},
{
  id: 'AWA-08', theme: 'Ethics and responsibility',
  prompt: 'Corporations have a responsibility to society that goes beyond making a profit for their shareholders.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the statement and explain your reasoning for the position you take. In developing and supporting your position, you should consider ways in which the statement might or might not hold true and explain how these considerations shape your position.',
  outline: {
    position: 'Agree, with a limit: corporations must not shift costs onto society (pollution, unsafe products, misleading customers) and should obey the spirit of the law, but they should not replace governments in deciding broad social priorities.',
    reasons: ['Firms that impose hidden costs on others are not truly profitable; society pays the bill.', 'Long-term profit and responsibility often align (trust, talent, licence to operate).', 'Where they conflict, democratic governments, not executives, should set social goals.'],
    counter: 'A manager\'s duty is to shareholders; spending their money on social causes is a kind of tax without a vote.',
    rebuttal: 'That argument is strong for discretionary charity but weak for avoiding harm: no shareholder has a right to profits made by poisoning a river.',
    examples: { personal: 'A garment supplier that loses buyers after unsafe factory conditions come to light.', historical: 'Industrial pollution that later required public cleanup funds.', current: 'Banks fined for mis-selling products to customers who did not understand them.', business: 'Companies whose ethical sourcing raised long-term brand value.' }
  },
  nuance: 'Separate duties not to harm (strong) from duties to do good (limited). That distinction answers the shareholder objection cleanly.',
  counter: 'Shareholder primacy is the classic challenge; address it in its strongest form.',
  scoring: { '4': 'Agrees because "companies should be good" with generic examples.', '5': 'Distinguishes harm-avoidance from charity, uses specific cases, answers the shareholder argument.', '6': 'Builds the essay on the harm vs good distinction and the role of government, with precise, varied examples and fluent prose.' }
},
{
  id: 'AWA-09', theme: 'Media and information',
  prompt: 'The widespread availability of opinions online has made people less able to think for themselves.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the claim. In developing and supporting your position, describe specific circumstances in which adopting the claim would or would not be advantageous, and explain how these examples shape your position.',
  outline: {
    position: 'Agree partly: abundant opinion makes it easier to outsource judgment and to stay in comfortable bubbles, but it also gives motivated people more viewpoints than ever. The effect depends on habits, not on availability.',
    reasons: ['Algorithms reward agreement, narrowing what many people see.', 'Quick verdicts (star ratings, hot takes) replace one\'s own evaluation.', 'Yet curious users can compare more perspectives than any previous generation.'],
    counter: 'People have always followed authorities; the internet only changed which ones.',
    rebuttal: 'Partly true, but speed and volume matter: constant opinion leaves less time for one\'s own reasoning. The remedy is habits (reading primary sources, delaying judgment), which supports a qualified thesis.',
    examples: { personal: 'Reading a full study before its headline summary changes my view of what it found.', historical: 'Pamphlet wars during periods of political upheaval also spread opinion quickly, with mixed results.', current: 'Viral misreadings of statistics that spread faster than corrections.', business: 'Investors who followed online stock tips into bubbles versus those who read company filings.' }
  },
  nuance: 'Locate the cause in habits and incentives, not in availability itself. That makes your position precise and testable.',
  counter: 'The "always followed authorities" point is strong; use it to sharpen, not abandon, your position.',
  scoring: { '4': 'Agrees with general complaints about social media.', '5': 'Qualified position with specific examples on both sides and a clear answer to the counterargument.', '6': 'Identifies the mechanism (speed, volume, incentives) and draws a nuanced conclusion about when availability helps; vivid examples.' }
},
{
  id: 'AWA-10', theme: 'Tradition and progress',
  prompt: 'Societies should preserve their traditions even when those traditions conflict with modern values.',
  instructions: 'Write a response in which you discuss the extent to which you agree or disagree with the recommendation and explain your reasoning for the position you take. In developing and supporting your position, describe specific circumstances in which adopting the recommendation would or would not be advantageous, and explain how these examples shape your position.',
  outline: {
    position: 'Disagree as an absolute rule: traditions deserve respect and preservation when they carry identity and wisdom, but those that harm people\'s basic rights should be reformed, and many traditions can be adapted rather than kept or discarded whole.',
    reasons: ['Traditions transmit identity and practical knowledge (festivals, crafts, family obligations).', 'Some traditions conflict with basic rights (exclusion from education or property); preserving them preserves harm.', 'Adaptation is common: many festivals and customs have changed form while keeping meaning.'],
    counter: '"Modern values" change too; reforming tradition to fit them may erase valuable culture for passing fashions.',
    rebuttal: 'Agreed for matters of taste; but basic rights are not passing fashions. The test is harm, not modernity.',
    examples: { personal: 'Family festivals in Bangladesh that keep their meaning while adapting to city life.', historical: 'Reform of customs that denied women inheritance or education.', current: 'Language revival programs that preserve heritage without excluding anyone.', business: 'Traditional craft brands that modernize design while keeping methods.' }
  },
  nuance: 'Replace "modern vs traditional" with a harm test, and add the option of adaptation. Both moves avoid a false choice.',
  counter: 'The changing-values objection is the strongest; answer it by grounding your test in basic rights.',
  scoring: { '4': 'Takes a side with general statements about culture and progress.', '5': 'Gives a clear test (harm), with specific traditions on each side and a fair counterargument.', '6': 'Adds the third path of adaptation and uses precise, well-analyzed examples; reasoning is subtle and fluent.' }
}
);
