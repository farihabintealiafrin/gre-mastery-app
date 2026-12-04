/* data/verbal/reading-comprehension.js — original RC passages (GRE.passages) and their questions.
   Passages are arrays of paragraphs; each paragraph is an array of sentences, so that
   select-in-passage questions can refer to sentence indexes (0-based across the passage). */
window.GRE = window.GRE || {};
GRE.questions = GRE.questions || [];
GRE.passages = GRE.passages || [];

GRE.passages.push(
{ id: 'P-RC-01', title: 'Island tameness', type: 'long', paragraphs: [
  ['Visitors to remote islands have long remarked on the apparent fearlessness of the native animals: lizards that allow a person to approach within arm\'s reach, birds that will not take flight until nearly stepped on.',
   'Biologists call this trait "island tameness," and the standard explanation for it is one of relaxed selection.',
   'Vigilance and flight are costly, consuming time and energy that could otherwise be spent feeding or mating; where predators are absent, individuals that waste fewer resources on wariness should leave more offspring, and over many generations the population should become steadily bolder.'],
  ['The explanation is elegant, but it rests on an assumption that has rarely been tested: that tameness is a fixed, inherited trait rather than a response each animal adjusts during its own lifetime.',
   'Recent field experiments complicate that picture.',
   'When researchers introduced a predatory lizard to several small islands that had been free of predators for only a few decades, the resident lizards began fleeing at greater distances within a single season, far too quickly for the change to reflect natural selection alone.',
   'Yet on islands where predators had been absent for thousands of years, some species showed no such adjustment, even after repeated attacks.'],
  ['These findings suggest that island tameness is not one phenomenon but two.',
   'In populations isolated only briefly, wariness appears to be held in reserve, ready to be expressed when danger returns; in populations isolated for very long periods, the capacity to recognize predators may itself have been lost.',
   'The distinction matters for conservation, since the second kind of population is far more vulnerable to the cats, rats and snakes that humans have carried to islands worldwide.',
   'It also suggests that the classic account, though not wrong, describes only the final stage of a longer process.']
] },
{ id: 'P-RC-02', title: 'Printing and readers', type: 'short', paragraphs: [
  ['It is commonly said that the printing press created a reading public in early modern Europe.',
   'Yet recent studies of booksellers\' inventories suggest that the causal arrow may run partly in the other direction.',
   'In several cities, demand for cheap devotional pamphlets and almanacs was already substantial before local presses were established, and printers appear to have set up shop precisely where a market of readers awaited them.',
   'None of this denies that printing, once established, accelerated the spread of literacy; it suggests only that the press was as much a response to readers as their cause.']
] },
{ id: 'P-RC-03', title: 'A painter\'s late palette', type: 'short', paragraphs: [
  ['The muted palette of the painter\'s final decade has usually been read as a symptom of failing eyesight.',
   'Letters recently found in a family archive make that reading harder to sustain.',
   'In them, the painter describes mixing grays "as carefully as a pharmacist measures poison" and complains that dealers keep urging him back to the bright colors that once sold so well.',
   'Far from a loss of control, the late canvases may record a deliberate renunciation, one the market was slow to forgive.']
] },
{ id: 'P-RC-04', title: 'Paying for good deeds', type: 'long', paragraphs: [
  ['Economists traditionally assume that paying people to do something will lead them to do more of it.',
   'For many market activities the assumption holds well enough, but a growing body of research on volunteering and civic duties suggests important exceptions.',
   'In one widely discussed study, offering a small payment to students who collected charitable donations door to door reduced the amount they collected compared with students who were paid nothing; only a substantially larger payment restored, and then exceeded, the original effort.'],
  ['Researchers describe this pattern as "motivation crowding": an external reward can displace the internal satisfaction people take in acting from duty or generosity.',
   'A payment, on this view, does not merely add to the reasons for acting; it changes what the act means, turning a gift into a transaction.',
   'Small rewards are especially risky because they signal that the act is worth little while still removing its character as a gift.'],
  ['Critics caution that the effect has been demonstrated mainly in short experiments and may fade once people grow accustomed to payments.',
   'Still, policymakers who design incentive schemes for blood donation, recycling or community service would be unwise to assume that more money always buys more participation.']
] },
{ id: 'P-ARG-01', title: 'Bike lanes in Marlow', type: 'argument', paragraphs: [
  ['The city of Marlow installed protected bike lanes on Grand Street last year.',
   'Since then, the number of cyclists injured on Grand Street has fallen by 30 percent.',
   'Therefore, to reduce cycling injuries citywide, Marlow should install protected bike lanes on all of its major streets.']
] },
{ id: 'P-ARG-02', title: 'Brand T coffee', type: 'argument', paragraphs: [
  ['Sales of Brand T\'s premium coffee fell 12 percent in the year after the company switched to recyclable packaging.',
   'Company executives conclude that customers dislike the new packaging, and they plan to return to the old design.']
] },
{ id: 'P-ARG-03', title: 'The four-day school week', type: 'argument', paragraphs: [
  ['**Critics of the four-day school week argue that it will harm student achievement, since students will spend fewer days in class.**',
   'Yet the districts that adopted the schedule lengthened each remaining school day, so total instructional time barely changed.',
   'Moreover, teacher absences in those districts fell sharply after the switch.',
   '**It is therefore unlikely that the shorter week will reduce achievement, and it may even improve it.**']
] },
{ id: 'P-ARG-04', title: 'Libraries and bookstores in Esk', type: 'argument', paragraphs: [
  ['In the decade after the town of Esk opened a large new public library, the number of books borrowed per resident rose substantially.',
   'Over the same decade, however, the number of bookstores in Esk also increased, even though bookstores in comparable towns without new libraries were closing.']
] },
{ id: 'P-ARG-05', title: 'Safety course at Halvorsen', type: 'argument', paragraphs: [
  ['Every Halvorsen employee who completed the advanced safety course last year has had no workplace accidents since completing it.',
   'Some employees in Halvorsen\'s warehouse division completed the advanced safety course last year.',
   'The warehouse division had more workplace accidents last year than any other division.']
] }
);

GRE.questions.push(
/* ---------- P-RC-01 Island tameness (long) ---------- */
{
  id: 'Q-RC-0001', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-01',
  stem: 'The primary purpose of the passage is to',
  choices: ['explain why vigilance is costly for animals in predator-free environments', 'describe an experiment in which predators were introduced to small islands', 'refute the claim that predators shape the behavior of island animals', 'argue that a standard explanation of a phenomenon is incomplete by distinguishing two forms of that phenomenon', 'advocate the removal of introduced predators from islands worldwide'], answer: 'D',
  explanation: {
    steps: ['Map: P1 standard explanation (relaxed selection). P2 untested assumption + experiments complicate it. P3 two kinds of tameness; classic account describes only the final stage.', 'The whole passage argues the classic account is incomplete and splits the phenomenon in two.'],
    fastMethod: 'Final sentence: "the classic account, though not wrong, describes only the final stage" = incomplete, not wrong.',
    takeaway: 'Main idea answers cover every paragraph and match the author\'s strength of claim.'
  },
  choiceExplanations: {
    A: 'Wrong. Too narrow: this is part of the standard explanation in paragraph 1.',
    B: 'Wrong. Too narrow: the experiment is one piece of evidence in paragraph 2.',
    C: 'Wrong. Too extreme and reversed: the passage accepts that predators matter; it does not refute anything.',
    D: 'Correct. Matches the structure: standard view → complication → two forms → "not wrong" but partial.',
    E: 'Wrong. Out of scope: conservation is mentioned as an implication, not advocated as a program.'
  
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 120
},
{
  id: 'Q-RC-0002', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-01',
  stem: 'Based on the passage, which of the following can be inferred about lizard populations on islands that had been free of predators for only a few decades?',
  choices: ['They are likely less vulnerable to introduced predators than populations isolated for thousands of years.', 'Their increased flight distances developed too quickly to be explained by natural selection alone.', 'They had lost the capacity to recognize predators.'], answer: ['A', 'B'],
  explanation: {
    steps: ['A: paragraph 2 says the change happened "within a single season, far too quickly for the change to reflect natural selection alone" ✓.', 'B: losing the capacity to recognize predators is attributed to LONG-isolated populations ✗.', 'C: paragraph 3 says the long-isolated kind is "far more vulnerable", so the briefly isolated kind is less vulnerable ✓.'],
    fastMethod: 'Sort each choice into "briefly isolated" vs "long isolated" using paragraph 3\'s two-part sentence.',
    takeaway: 'In select-all questions, evaluate each choice on its own evidence.'
  },
  choiceExplanations: {
    A: 'Correct. Follows from "the second kind of population is far more vulnerable".',
    B: 'Correct. Directly supported by paragraph 2.',
    C: 'Wrong. Reversed: this describes populations isolated for very long periods.'
  
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 120
},
{
  id: 'Q-RC-0003', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-01',
  stem: 'Select the sentence in the passage that identifies a premise of the traditional explanation that has seldom been examined.', answer: 3,
  explanation: {
    steps: ['Look for language about an assumption that is untested.', 'Sentence 4 (start of paragraph 2): "it rests on an assumption that has rarely been tested: that tameness is a fixed, inherited trait…".'],
    fastMethod: 'Keywords "assumption" + "rarely been tested" = premise seldom examined.',
    takeaway: 'Translate the task into keywords, then scan.'
  },
  choiceExplanations: {
    S1: 'Wrong. Describes the phenomenon, not an assumption.',
    S2: 'Wrong. Names the explanation but not an untested premise.',
    S3: 'Wrong. Explains the reasoning of the standard view; no claim that it is untested.',
    S4: 'Correct. Identifies the rarely tested assumption.',
    S5: 'Wrong. A transition announcing new evidence.',
    S6: 'Wrong. Evidence that challenges the assumption, not the assumption itself.',
    S7: 'Wrong. Further evidence.',
    S8: 'Wrong. A conclusion drawn from the evidence.',
    S9: 'Wrong. Describes the two kinds of tameness.',
    S10: 'Wrong. A conservation implication.',
    S11: 'Wrong. Evaluates the classic account but does not identify the premise.'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 110
},
{
  id: 'Q-RC-0004', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 2, trap: false, trapType: null, passageId: 'P-RC-01',
  stem: 'The author mentions "the cats, rats and snakes that humans have carried to islands worldwide" primarily in order to',
  choices: ['suggest that introduced predators have made all island animals wary', 'list the predators used in the field experiments', 'illustrate why the distinction between the two kinds of tameness has practical importance', 'criticize researchers for introducing predators to islands', 'explain why island tameness first evolved'], answer: 'C',
  explanation: {
    steps: ['The sentence begins "The distinction matters for conservation, since…".', 'The examples show which real threats make the distinction matter.'],
    fastMethod: 'Function = role: "illustrates practical importance".',
    takeaway: 'Function questions ask why, not what.'
  },
  choiceExplanations: { A: 'Wrong. The passage says long-isolated species may not adjust at all.', B: 'Wrong. The experiments used a predatory lizard.', C: 'Correct.', D: 'Wrong. Out of scope: no criticism of researchers.', E: 'Wrong. Origins are covered in paragraph 1.' 
  },
  likelyMistakeTags: ['RC detail misread', 'RC scope/extreme answer'], targetTimeSec: 80
},
{
  id: 'Q-RC-0005', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-01',
  stem: 'The author\'s attitude toward the "classic account" of island tameness is best described as',
  choices: ['enthusiastic endorsement', 'qualified acceptance', 'dismissive rejection', 'puzzled ambivalence', 'studied indifference'], answer: 'B',
  explanation: {
    steps: ['Last sentence: the classic account is "not wrong" but "describes only the final stage".', 'Accepts it, with limits → qualified acceptance.'],
    fastMethod: '"Though not wrong … only" = qualified.',
    takeaway: 'GRE authors are usually moderate: expect "qualified", "measured", "tempered".'
  },
  choiceExplanations: { A: 'Wrong. The author calls it incomplete.', B: 'Correct.', C: 'Wrong. Too extreme: "not wrong".', D: 'Wrong. The author is not puzzled; she gives a clear view.', E: 'Wrong. The author engages with it closely.' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 70
},
/* ---------- P-RC-02 Printing and readers (short) ---------- */
{
  id: 'Q-RC-0006', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-02',
  stem: 'The passage is primarily concerned with',
  choices: ['describing the contents of early modern booksellers\' inventories', 'proposing that the relationship between printing and literacy was more reciprocal than commonly assumed', 'explaining why devotional pamphlets were popular', 'arguing that literacy declined after presses were established', 'demonstrating that printing had no effect on literacy'], answer: 'B',
  explanation: {
    steps: ['Common view: press created readers. Evidence: readers existed first. Concession: press still accelerated literacy.', 'So the influence ran both ways: reciprocal.'],
    fastMethod: 'Last sentence: "as much a response to readers as their cause".',
    takeaway: 'Concessions in the final sentence often define the scope of the main idea.'
  },
  choiceExplanations: { A: 'Wrong. Too narrow: inventories are evidence, not the topic.', B: 'Correct.', C: 'Wrong. Out of scope: no explanation of their popularity.', D: 'Wrong. Contradicted by "accelerated the spread of literacy".', E: 'Wrong. Too extreme: the author concedes printing accelerated literacy.' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 80
},
{
  id: 'Q-RC-0007', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 2, trap: false, trapType: null, passageId: 'P-RC-02',
  stem: 'According to the passage, the studies of booksellers\' inventories indicate that',
  choices: ['booksellers opposed the establishment of presses', 'almanacs were more popular than devotional pamphlets', 'printers avoided cities with many readers', 'literacy rates were higher in cities without presses', 'demand for certain printed materials existed in some cities before local presses did'], answer: 'E',
  explanation: {
    steps: ['Sentence 3: "demand for cheap devotional pamphlets and almanacs was already substantial before local presses were established".'],
    fastMethod: 'Detail question → find the line → paraphrase.',
    takeaway: 'Right detail answers paraphrase one specific line.'
  },
  choiceExplanations: { A: 'Wrong. No attitude of booksellers is described.', B: 'Wrong. No comparison is made.', C: 'Wrong. Reversed: printers set up where readers were.', D: 'Wrong. Out of scope.', E: 'Correct.' 
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 60
},
{
  id: 'Q-RC-0008', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-02',
  stem: 'The final sentence of the passage functions primarily to',
  choices: ['acknowledge a point in favor of the common view while restating the author\'s more limited claim', 'introduce new evidence from booksellers\' inventories', 'reject the common view entirely', 'suggest a direction for future research', 'summarize the views of earlier historians'], answer: 'A',
  explanation: {
    steps: ['"None of this denies that printing … accelerated the spread of literacy" = concession to the common view.', '"It suggests only that…" = restates the author\'s narrower claim.'],
    fastMethod: '"None of this denies… only" → concession + limited claim.',
    takeaway: '"None of this denies" signals a concession.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. No new evidence appears.', C: 'Wrong. It explicitly does not reject the common view.', D: 'Wrong. Nothing about future research.', E: 'Wrong. It states the author\'s own view.' 
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 80
},
{
  id: 'Q-RC-0009', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-02',
  stem: 'Select the sentence that presents the evidence on which the author\'s claim chiefly rests.', answer: 2,
  explanation: {
    steps: ['The claim: the press responded to readers.', 'Evidence: demand existed before presses, and printers set up where readers awaited them (sentence 3).'],
    fastMethod: 'Evidence sentences contain concrete facts (pamphlets, almanacs, before presses).',
    takeaway: 'Separate claim sentences from evidence sentences when mapping.'
  },
  choiceExplanations: {
    S1: 'Wrong. States the common view.',
    S2: 'Wrong. States the author\'s claim and mentions the studies but not what they found.',
    S3: 'Correct. Gives the specific findings.',
    S4: 'Wrong. A concession and restatement of the claim.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 70
},
{
  id: 'Q-RC-0010', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-02',
  stem: 'The author of the passage would most likely agree with which of the following statements?',
  choices: ['Booksellers\' inventories are the only reliable source on early modern reading.', 'Printers chose where to establish presses partly on the basis of existing demand.', 'Printing played no role in the spread of literacy.', 'Devotional pamphlets were more important than almanacs.', 'Literacy spread at the same rate before and after presses were established.'], answer: 'B',
  explanation: {
    steps: ['"Printers appear to have set up shop precisely where a market of readers awaited them" → existing demand influenced location.'],
    fastMethod: 'Pick the answer that is a small, safe step from the text.',
    takeaway: '"Would agree" = inference: must be supported by the text.'
  },
  choiceExplanations: { A: 'Wrong. "Only" is extreme and unsupported.', B: 'Correct.', C: 'Wrong. Too extreme; contradicted by the last sentence.', D: 'Wrong. No comparison.', E: 'Wrong. Contradicts "accelerated".' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 70
},
/* ---------- P-RC-03 Painter (short) ---------- */
{
  id: 'Q-RC-0011', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 2, trap: false, trapType: null, passageId: 'P-RC-03',
  stem: 'The passage is primarily concerned with',
  choices: ['challenging an explanation of an artistic change by citing new evidence', 'criticizing dealers for their influence on artists', 'describing the painter\'s technique for mixing gray paint', 'comparing the painter\'s early and late commercial success', 'proving that the painter\'s eyesight never declined'], answer: 'A',
  explanation: {
    steps: ['Usual reading (failing eyesight) → new letters make it hard to sustain → alternative: deliberate choice.'],
    fastMethod: 'Old explanation + new evidence + alternative = "challenge an explanation".',
    takeaway: 'Short passages usually have one move: here, challenging a reading.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. Dealers are mentioned, not criticized as the main point.', C: 'Wrong. Too narrow.', D: 'Wrong. Too narrow and only implied.', E: 'Wrong. Too extreme: "proving" and "never".' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 60
},
{
  id: 'Q-RC-0012', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-03',
  stem: 'The painter\'s comparison of his work to that of "a pharmacist measur[ing] poison" serves mainly to',
  choices: ['imply that his eyesight was failing', 'show that he had trained in pharmacy', 'explain why dealers preferred bright colors', 'indicate that he regarded painting as dangerous', 'suggest that his muted colors were the product of careful precision'], answer: 'E',
  explanation: {
    steps: ['A pharmacist measuring poison is exact and deliberate.', 'This supports the view that the grays were chosen carefully, not caused by poor eyesight.'],
    fastMethod: 'Ask what the image connotes: precision.',
    takeaway: 'Figurative quotations are evidence: ask what quality they suggest.'
  },
  choiceExplanations: { A: 'Wrong. Reversed: it undermines the eyesight explanation.', B: 'Wrong. Literal misreading.', C: 'Wrong. Unrelated to the quotation.', D: 'Wrong. Takes the metaphor literally.', E: 'Correct.' 
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 60
},
{
  id: 'Q-RC-0013', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-03',
  stem: 'Which of the following does the passage suggest?',
  choices: ['The painter\'s eyesight was unimpaired in his final decade.', 'The late works were less commercially successful than the earlier ones.', 'Dealers preferred the painter\'s earlier style.'], answer: ['B', 'C'],
  explanation: {
    steps: ['A: dealers kept "urging him back to the bright colors" ✓.', 'B: the passage weakens the eyesight explanation but never states his eyesight was fine ✗ (too strong).', 'C: bright colors "once sold so well" and the market "was slow to forgive" the change ✓.'],
    fastMethod: 'Check each statement for direct support; reject anything stronger than the text.',
    takeaway: 'Weakening a claim is not the same as proving its opposite.'
  },
  choiceExplanations: { A: 'Wrong. Too extreme: the letters make the eyesight reading "harder to sustain", not impossible.', B: 'Correct.', C: 'Correct.' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 90
},
{
  id: 'Q-RC-0014', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-03',
  stem: 'In the context in which it appears, "sustain" (sentence 2) most nearly means',
  choices: ['uphold', 'nourish', 'lengthen', 'endure', 'suffer'], answer: 'A',
  explanation: {
    steps: ['"make that reading harder to sustain" = harder to maintain or defend as an interpretation.', 'Uphold.'],
    fastMethod: 'Replace with your own word: "defend".',
    takeaway: 'Vocabulary-in-context usually tests a secondary meaning.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. "Nourish" is the literal sense of sustaining life.', C: 'Wrong. Duration is not the issue.', D: 'Wrong. "Endure" fits physical hardship, not an argument.', E: 'Wrong. "Suffer" as in "sustain an injury"; wrong context.' 
  },
  likelyMistakeTags: ['Vocab nuance'], targetTimeSec: 45
},
/* ---------- P-RC-04 Paying for good deeds (long) ---------- */
{
  id: 'Q-RC-0015', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-04',
  stem: 'The passage primarily serves to',
  choices: ['describe a finding that complicates a standard economic assumption and consider its implications', 'criticize economists for ignoring experiments', 'compare blood donation with recycling programs', 'prove that payments always reduce volunteering', 'explain how charities train door-to-door collectors'], answer: 'A',
  explanation: {
    steps: ['P1: standard assumption + study showing exceptions. P2: explanation (motivation crowding). P3: limitation + policy implication.'],
    fastMethod: 'Combine paragraph roles: finding → explanation → implications.',
    takeaway: 'Main idea = all paragraphs, author\'s moderate tone.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. No such criticism.', C: 'Wrong. Too narrow; listed only as examples.', D: 'Wrong. Too extreme: large payments increased effort.', E: 'Wrong. Out of scope.' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0016', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 2, trap: false, trapType: null, passageId: 'P-RC-04',
  stem: 'According to the passage, students in the study who received a substantially larger payment',
  choices: ['refused to participate', 'collected more than students who were paid nothing', 'collected the same as unpaid students', 'were not compared with any other group', 'collected less than students who received a small payment'], answer: 'B',
  explanation: {
    steps: ['"Only a substantially larger payment restored, and then exceeded, the original effort" → exceeded the unpaid level.'],
    fastMethod: 'Find "larger payment" in sentence 3.',
    takeaway: 'Read the whole clause: "restored, and then exceeded".'
  },
  choiceExplanations: { A: 'Wrong. Not stated.', B: 'Correct.', C: 'Wrong. Half-right: "restored" but also "exceeded".', D: 'Wrong. They were compared with the original effort.', E: 'Wrong. The small payment reduced collections.' 
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 70
},
{
  id: 'Q-RC-0017', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-04',
  stem: 'The passage suggests that the author would most likely regard a proposal to offer blood donors a small cash payment with',
  choices: ['caution, since such a payment might reduce donations among people who previously gave without pay', 'enthusiasm, since any payment will increase donations', 'approval, provided the payment is very small', 'hostility, since all payments for civic acts are unethical', 'indifference, since the research does not apply to blood donation'], answer: 'A',
  explanation: {
    steps: ['Last paragraph: policymakers designing schemes for blood donation "would be unwise to assume that more money always buys more participation".', 'Small rewards are "especially risky".'],
    fastMethod: 'Small reward + blood donation → caution.',
    takeaway: 'Author\'s likely view = extend the passage\'s logic one modest step.'
  },
  choiceExplanations: { A: 'Correct.', B: 'Wrong. Contradicts the passage.', C: 'Wrong. Reversed: small payments are the riskiest.', D: 'Wrong. Too extreme; ethics are not discussed.', E: 'Wrong. Blood donation is named explicitly.' 
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 90
},
{
  id: 'Q-RC-0018', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-04', sentenceRange: [3, 5],
  stem: 'Select the sentence in the second paragraph that explains why a modest reward may be worse than no reward at all.', answer: 5,
  explanation: {
    steps: ['Sentence 6: small rewards "signal that the act is worth little while still removing its character as a gift" → worse than nothing.'],
    fastMethod: 'Look for "small" or "modest" language in paragraph 2.',
    takeaway: 'Select-in-passage: match the function, not just the topic.'
  },
  choiceExplanations: {
    S4: 'Wrong. Defines motivation crowding in general; does not compare small rewards with none.',
    S5: 'Wrong. Explains how payment changes the meaning of the act, but not why a SMALL one is especially bad.',
    S6: 'Correct. Explains the special risk of small rewards.'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 75
},
{
  id: 'Q-RC-0019', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-04',
  stem: 'The first sentence of the third paragraph ("Critics caution…") serves primarily to',
  choices: ['introduce a second experiment', 'refute the idea of motivation crowding', 'summarize the study described in the first paragraph', 'argue that payments should be increased over time', 'acknowledge a limitation of the evidence before the author states a cautious conclusion'], answer: 'E',
  explanation: {
    steps: ['"Critics caution" → limitation. "Still, policymakers…" → conclusion that survives the limitation.'],
    fastMethod: 'Concession + "Still" = qualified conclusion.',
    takeaway: '"Still" after a concession introduces the author\'s surviving point.'
  },
  choiceExplanations: { A: 'Wrong. No new experiment.', B: 'Wrong. Too strong: it only notes a limitation.', C: 'Wrong. Not a summary.', D: 'Wrong. Out of scope.', E: 'Correct.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 70
},
/* ---------- Argument passages ---------- */
{
  id: 'Q-RC-0020', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 2, trap: false, trapType: null, passageId: 'P-ARG-01',
  stem: 'Which of the following, if true, most seriously weakens the argument?',
  choices: ['Since the lanes were installed, the number of cyclists using Grand Street has fallen by more than half.', 'Grand Street is one of the busiest streets in Marlow.', 'Some of Marlow\'s other major streets already have painted bike lanes.', 'Cyclists in Marlow generally support the new lanes.', 'Protected bike lanes are expensive to build.'], answer: 'A',
  explanation: {
    steps: ['Conclusion: lanes reduce injuries, so build them everywhere. Evidence: injuries on Grand Street fell 30%.', 'Gap: the fall was caused by the lanes making cycling safer, not by fewer cyclists.', 'If ridership halved, injuries per cyclist actually rose → weakens.'],
    fastMethod: 'Raw counts vs rates: an alternative explanation for the drop.',
    takeaway: 'When evidence is a raw count, ask whether the base changed.'
  },
  choiceExplanations: { A: 'Correct. Fewer riders explains the drop; the injury rate may even have risen.', B: 'Wrong. If anything, it makes the drop more notable.', C: 'Wrong. Does not affect the evidence about protected lanes.', D: 'Wrong. Support says nothing about safety.', E: 'Wrong. Cost is irrelevant to whether lanes reduce injuries.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 90
},
{
  id: 'Q-RC-0021', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-ARG-01',
  stem: 'The argument depends on which of the following assumptions?',
  choices: ['No cyclist has been injured on Grand Street since the lanes were installed.', 'Cycling injuries are the most serious traffic problem in Marlow.', 'Most residents of Marlow ride bicycles.', 'Conditions on Marlow\'s other major streets are similar enough to Grand Street\'s that protected lanes would reduce injuries there as well.', 'Protected lanes are cheaper than painted lanes.'], answer: 'D',
  explanation: {
    steps: ['The plan generalizes from one street to all major streets.', 'Necessary: the other streets are relevantly similar.', 'Negation test: if other streets differ so much that lanes would not help, the recommendation collapses.'],
    fastMethod: 'Recommendation extended from a sample → assumption: the sample is representative.',
    takeaway: 'Plans that generalize from one case assume the case is typical.'
  },
  choiceExplanations: { A: 'Wrong. A 30% drop does not require zero injuries.', B: 'Wrong. The plan does not need injuries to be the MOST serious problem.', C: 'Wrong. Not needed for lanes to reduce injuries.', D: 'Correct.', E: 'Wrong. Cost comparison is irrelevant.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 90
},
{
  id: 'Q-RC-0022', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-ARG-02',
  stem: 'Which of the following, if true, most seriously weakens the executives\' conclusion?',
  choices: ['Several competitors also use recyclable packaging.', 'Brand T\'s premium coffee has been sold for twenty years.', 'In the same year, Brand T raised the price of its premium coffee by 20 percent, while competitors kept prices steady.', 'Brand T\'s regular coffee is sold in the old packaging.', 'The recyclable packaging costs slightly more to produce.'], answer: 'C',
  explanation: {
    steps: ['Conclusion: packaging caused the sales drop.', 'An alternative cause (a large price increase) explains the drop without blaming the packaging.'],
    fastMethod: 'Causal conclusion → find another cause.',
    takeaway: 'The classic weakener is an alternative explanation.'
  },
  choiceExplanations: { A: 'Wrong. Does not show packaging was not the cause.', B: 'Wrong. Irrelevant.', C: 'Correct.', D: 'Wrong. Without sales data for regular coffee, this tells us nothing.', E: 'Wrong. Production cost does not explain customer behavior.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 80
},
{
  id: 'Q-RC-0023', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-02',
  stem: 'Which of the following, if true, most strengthens the executives\' conclusion?',
  choices: ['Brand T changed the blend of its premium coffee in the same year.', 'Recyclable packaging is popular with environmentally minded consumers.', 'The new package is a different color from the old one.', 'Sales of premium coffee rose across the industry that year.', 'In surveys, many former buyers of Brand T premium coffee said they switched brands because the new package was hard to open and reseal.'], answer: 'E',
  explanation: {
    steps: ['Strengthen by linking the drop directly to the packaging.', 'Former buyers citing the package as their reason does exactly that.'],
    fastMethod: 'Direct evidence that the proposed cause produced the effect.',
    takeaway: 'Strengtheners close the gap; they often rule out alternatives or confirm the mechanism.'
  },
  choiceExplanations: { A: 'Wrong. An alternative cause: weakens.', B: 'Wrong. Suggests the opposite: customers might like the package.', C: 'Wrong. Color alone does not show dislike.', D: 'Wrong. Tells us Brand T\'s drop was not industry-wide, but not that packaging caused it.', E: 'Correct.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 85
},
{
  id: 'Q-RC-0024', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-03',
  stem: 'In the argument, the two portions in boldface play which of the following roles?',
  choices: ['Both are positions that the argument opposes.', 'The first is the argument\'s main conclusion; the second is evidence supporting it.', 'The first is a position the argument opposes; the second is evidence against that position.', 'The first is a position the argument opposes; the second is the argument\'s main conclusion.', 'The first is evidence for the argument\'s conclusion; the second is that conclusion.'], answer: 'D',
  explanation: {
    steps: ['Second bold begins "It is therefore unlikely…" → the main conclusion.', 'First bold: "Critics … argue" a view the author then rebuts with "Yet…" → opposed position.'],
    fastMethod: 'Find the conclusion ("therefore") first; then label the other bold.',
    takeaway: 'Boldface: label roles before reading choices.'
  },
  choiceExplanations: { A: 'Wrong. The author endorses the second.', B: 'Wrong. Reversed.', C: 'Wrong. The second is the conclusion, not evidence.', D: 'Correct.', E: 'Wrong. The first bold is not the author\'s evidence; the author disputes it.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 90
},
{
  id: 'Q-RC-0025', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-ARG-03',
  stem: 'Which of the following would be most useful to know in order to evaluate the argument?',
  choices: ['How many districts nationwide use a five-day week', 'Whether teachers in the districts were paid more after the switch', 'Whether reductions in teacher absences are associated with improvements in student achievement', 'Whether students prefer a four-day week', 'Whether the critics had children in the affected districts'], answer: 'C',
  explanation: {
    steps: ['The claim that achievement "may even improve" relies on falling teacher absences.', 'If fewer absences raise achievement, the argument is stronger; if they do not, that support disappears.'],
    fastMethod: 'Evaluate: both possible answers to the question must affect the argument.',
    takeaway: 'Good evaluate answers target the link between evidence and conclusion.'
  },
  choiceExplanations: { A: 'Wrong. National counts do not bear on these districts\' results.', B: 'Wrong. Pay is not linked to the conclusion.', C: 'Correct. Either answer changes the strength of the "may improve" claim.', D: 'Wrong. Preference is not achievement.', E: 'Wrong. Attacks the critics, not the argument.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 100
},
{
  id: 'Q-RC-0026', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-04',
  stem: 'Which of the following, if true, most helps to resolve the apparent discrepancy described above?',
  choices: ['The library was built with funds from a private donor.', 'The library\'s reading programs turned many residents into regular readers, some of whom like to own the books they enjoy.', 'Book prices rose during the decade.', 'Most bookstores in Esk also sell coffee.', 'Libraries in comparable towns lend fewer books per resident than Esk\'s library.'], answer: 'B',
  explanation: {
    steps: ['Puzzle: more library borrowing, yet more bookstores, while similar towns lose bookstores.', 'If the library created new readers who also buy books, both facts make sense.'],
    fastMethod: 'Paradox: accept both facts and find a factor that links them.',
    takeaway: 'The resolution explains how both surprising facts can be true.'
  },
  choiceExplanations: { A: 'Wrong. Funding source is irrelevant.', B: 'Correct.', C: 'Wrong. Rising prices would hurt bookstores, deepening the puzzle.', D: 'Wrong. Does not explain why Esk differs from comparable towns (where stores may also sell coffee).', E: 'Wrong. Deepens the puzzle rather than explaining bookstore growth.' 
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 90
},
{
  id: 'Q-RC-0027', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-ARG-05',
  stem: 'If the statements above are true, which of the following must also be true?',
  choices: ['Most warehouse accidents last year involved employees who had not taken the course.', 'The warehouse division will have fewer accidents this year.', 'Some employees in the warehouse division have had no workplace accidents since completing the course.', 'The advanced safety course prevents all workplace accidents.', 'No warehouse employee who skipped the course has had an accident.'], answer: 'C',
  explanation: {
    steps: ['All course completers: no accidents since. Some warehouse employees are completers.', 'So some warehouse employees have had no accidents since completing it.'],
    fastMethod: 'Chain "all A are B" with "some C are A" → "some C are B".',
    takeaway: 'Argument inference: combine statements; add nothing new.'
  },
  choiceExplanations: { A: 'Wrong. Not stated; the timing of accidents relative to the course is unknown.', B: 'Wrong. A prediction not supported by the statements.', C: 'Correct.', D: 'Wrong. Too extreme: the data show correlation in one group, not prevention of all accidents.', E: 'Wrong. Nothing is said about employees who skipped the course.' 
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 75
}
);
