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

/* ---- Added December 2026: two more passages, three more argument stimuli and 12 questions ---- */
GRE.passages.push(
{ id: 'P-RC-05', title: 'The resource curse', type: 'long', paragraphs: [
  ['For several decades, economists have noted a puzzling pattern: countries rich in oil, minerals or other natural resources have often grown more slowly than countries with few such endowments.',
   'The most influential explanation, often called the resource curse, holds that resource wealth itself causes the damage.',
   'Booming exports drive up a country\'s currency, making its manufactured goods less competitive abroad, while easy revenue frees governments from the need to tax their citizens and therefore from the need to answer to them.'],
  ['Yet the evidence for a curse has proved less robust than its popularity suggests.',
   'Many early studies measured resource dependence as the share of a country\'s exports that came from oil or minerals, a figure that rises not only when resources are abundant but also when the rest of the economy is weak.',
   'A poorly governed country with a stagnant manufacturing sector will appear highly "dependent" on its mines even if those mines are modest; in such cases, slow growth may produce dependence rather than the reverse.',
   'When later researchers instead measured the resources themselves, such as known reserves per person, the negative relationship with growth weakened considerably and in some samples disappeared.'],
  ['None of this shows that resource wealth is harmless.',
   'Sudden windfalls still tempt governments into wasteful spending, and the volatility of commodity prices makes long-term planning difficult.',
   'What the revised evidence suggests is that institutions decide whether resources become a blessing or a burden: some countries have managed large endowments prudently, while others with comparable wealth have not.',
   'The curse, in other words, may be less a law of economics than a description of what happens when weak institutions meet sudden riches.']
] },
{ id: 'P-RC-06', title: 'The invisible translator', type: 'short', paragraphs: [
  ['Reviewers of translated fiction have traditionally praised a translation by saying that it "reads as if it had been written in English."',
   'The compliment rewards a translator for disappearing, for smoothing away whatever in the original might strike an English reader as strange.',
   'Some translators have begun to resist this ideal, arguing that a text\'s unfamiliar rhythms and idioms are part of what it means, not obstacles to its meaning.',
   'Their critics reply that a translation so faithful to its source that it reads awkwardly simply replaces one kind of distortion with another; the debate, then, is less about whether to alter the original than about which alterations a reader should be made to notice.']
] },
{ id: 'P-ARG-06', title: 'Standing desks at Kestrel', type: 'argument', paragraphs: [
  ['After Kestrel Software gave every employee a standing desk, the number of sick days its employees took fell by 18 percent over the following year.',
   'Kestrel\'s managers concluded that standing desks improve employee health and recommended that the company\'s other offices adopt them.']
] },
{ id: 'P-ARG-07', title: 'Tick-borne illness in Varn', type: 'argument', paragraphs: [
  ['In the region of Varn, the number of reported cases of a certain tick-borne illness doubled over the past decade.',
   'Over the same period, field surveys show that the population of the tick species that carries the illness declined by about a third.']
] },
{ id: 'P-ARG-08', title: 'Electric buses in Doran', type: 'argument', paragraphs: [
  ['The city of Doran plans to replace its aging diesel buses with electric buses in order to reduce the city\'s greenhouse-gas emissions.',
   '**In regions where electricity comes mostly from coal, an electric bus can be responsible for nearly as much emission over its lifetime as a diesel bus.**',
   'But Doran\'s electricity supplier has committed to closing its last coal plant within three years, well before most of the new buses would be retired.',
   '**The plan is therefore likely to reduce the city\'s emissions substantially over the life of the fleet.**']
] }
);
GRE.questions.push(
{
  id: 'Q-RC-0028', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-05',
  stem: 'The primary purpose of the passage is to',
  choices: ['argue that natural resources reliably promote economic growth', 'reassess a widely accepted explanation in light of a criticism of how it was tested', 'describe how commodity booms affect the value of a country\'s currency', 'propose a new method for measuring a country\'s dependence on natural resources', 'explain why some governments manage resource wealth better than others'], answer: 'B',
  explanation: {
    steps: ['Map: P1 the pattern and the "curse" explanation. P2 a measurement problem weakens the evidence. P3 resources are not harmless; institutions decide the outcome.', 'The passage re-examines the curse explanation after showing how the early studies measured dependence.'],
    fastMethod: 'Read the pivots: "Yet the evidence … has proved less robust" (P2) and "less a law of economics than …" (last line) → reassessment, not rejection.',
    takeaway: 'A primary-purpose answer must cover the turn in the middle of the passage, not just one paragraph.'
  },
  choiceExplanations: {
    A: 'Wrong. Too extreme and reversed: the author says resources are not harmless and does not claim they reliably help.',
    B: 'Correct. The curse is re-examined because of how early studies measured dependence.',
    C: 'Wrong. Too narrow: the currency effect is one detail of the explanation in paragraph 1.',
    D: 'Wrong. The author reports a measure later researchers used; the author proposes nothing new.',
    E: 'Wrong. The passage says institutions matter but never explains why some are better.'
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0029', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-05',
  stem: 'Which of the following can be inferred about the early studies that measured resource dependence as a share of exports?',
  choices: ['may have mistaken a consequence of slow growth for one of its causes', 'probably overstated the strength of the link between resources and slow growth', 'were conducted mainly in countries with well-functioning institutions'], answer: ['A', 'B'],
  explanation: {
    steps: ['Sentence 6: slow growth can produce "dependence" → the studies may have reversed cause and effect (A).', 'Sentence 7: with a better measure the relationship "weakened considerably" → the earlier measure made it look stronger than it is (B).', 'Nothing is said about the institutions of the countries studied (C).'],
    fastMethod: 'For each choice, point to a sentence. A → S6, B → S7, C → no line.',
    takeaway: 'Select-all inference answers must each be supported by a specific line.'
  },
  choiceExplanations: {
    A: 'Correct. Paragraph 2: "slow growth may produce dependence rather than the reverse".',
    B: 'Correct. The relationship weakened when measured another way, so the early estimate was stronger than the evidence warrants.',
    C: 'Wrong. Out of scope; the passage never describes where the studies were done.'
  },
  likelyMistakeTags: ['RC detail misread', 'RC scope/extreme answer'], targetTimeSec: 100
},
{
  id: 'Q-RC-0030', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-05',
  stem: 'Select the sentence in the passage that explains how a way of measuring a variable could reverse the apparent direction of cause and effect.', answer: 5,
  explanation: {
    steps: ['Look for causal-direction language: "produce … rather than the reverse".', 'Sentence 6 (paragraph 2, third sentence) says a weak economy makes a country look dependent, so slow growth may cause dependence.'],
    fastMethod: 'Keyword scan: "rather than the reverse" = reversed causation.',
    takeaway: 'Translate the task into a signal phrase, then scan for it.'
  },
  choiceExplanations: {
    S1: 'Wrong. States the observed pattern only.', S2: 'Wrong. Names the explanation.', S3: 'Wrong. Gives the mechanisms of the curse, not a measurement problem.',
    S4: 'Wrong. A transition that announces doubt.', S5: 'Wrong. Describes the measure and why it is ambiguous, but the reversal of cause and effect is stated in the next sentence.',
    S6: 'Correct. Slow growth may produce dependence rather than the reverse.', S7: 'Wrong. Reports what a different measure found.',
    S8: 'Wrong. A concession.', S9: 'Wrong. Lists remaining dangers of windfalls.', S10: 'Wrong. States the role of institutions.', S11: 'Wrong. The concluding reinterpretation.'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 80
},
{
  id: 'Q-RC-0031', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-05',
  stem: 'The sentence "None of this shows that resource wealth is harmless" (paragraph 3) functions primarily to',
  choices: ['concede that the curse explanation is entirely correct', 'prevent a reader from drawing a conclusion stronger than the evidence supports', 'introduce new statistical evidence for the resource curse', 'shift the discussion from economic growth to environmental damage', 'summarize the methodological criticism made in paragraph 2'], answer: 'B',
  explanation: {
    steps: ['Paragraph 2 weakens the evidence for the curse; a reader might conclude resources never cause harm.', 'The sentence blocks that over-reading, then lists real risks (windfalls, volatility).'],
    fastMethod: '"None of this shows …" = a limit on the previous argument.',
    takeaway: 'Function questions ask what a sentence DOES in the argument, not what it says.'
  },
  choiceExplanations: {
    A: 'Wrong. Too extreme: the author still doubts the curse is a law.',
    B: 'Correct. It limits the conclusion drawn from paragraph 2.',
    C: 'Wrong. No statistics follow; the next sentence gives general risks.',
    D: 'Wrong. Out of scope: "harmless" refers to economic harm, not the environment.',
    E: 'Wrong. It does not restate the criticism; it qualifies its implications.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 75
},
{
  id: 'Q-RC-0032', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-05',
  stem: 'The author\'s attitude toward the resource-curse explanation can best be described as',
  choices: ['outright dismissal', 'enthusiastic endorsement', 'qualified skepticism', 'detached indifference', 'bewildered uncertainty'], answer: 'C',
  explanation: {
    steps: ['The author doubts the evidence ("less robust than its popularity suggests") but grants real risks ("None of this shows … harmless").', 'Doubt + concession = qualified skepticism.'],
    fastMethod: 'Tone answers on the GRE are usually moderate; eliminate the extremes first (A, B).',
    takeaway: 'Match both halves of the author\'s stance: the doubt and the concession.'
  },
  choiceExplanations: {
    A: 'Wrong. Too extreme: the author keeps part of the explanation.',
    B: 'Wrong. Reversed: the author questions the evidence.',
    C: 'Correct. Doubtful, with concessions.',
    D: 'Wrong. The author takes a clear position.',
    E: 'Wrong. The author reaches a confident reinterpretation.'
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 60
},
{
  id: 'Q-RC-0033', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-06',
  stem: 'The critics mentioned in the last sentence would most likely agree with which of the following?',
  choices: ['Every translation alters its original in some way.', 'Translators should always remove unfamiliar idioms.', 'Reviewers are the best judges of a translation\'s accuracy.', 'An awkward translation is more faithful than a smooth one.', 'Readers of translations rarely notice changes to the original.'], answer: 'A',
  explanation: {
    steps: ['The critics say an overly faithful translation "replaces one kind of distortion with another".', 'So both smooth and faithful translations distort: every translation alters the original.'],
    fastMethod: '"One kind of distortion with another" → distortion is unavoidable.',
    takeaway: 'Inference answers stay close to the text; a modest restatement usually wins.'
  },
  choiceExplanations: {
    A: 'Correct. Follows from "replaces one kind of distortion with another".',
    B: 'Wrong. Too extreme ("always"); the critics only object to awkwardness.',
    C: 'Wrong. Out of scope.',
    D: 'Wrong. The critics deny that awkwardness is a gain in fidelity.',
    E: 'Wrong. Not discussed; the passage is about which changes readers SHOULD notice.'
  },
  likelyMistakeTags: ['RC scope/extreme answer', 'Logic/argument structure'], targetTimeSec: 80
},
{
  id: 'Q-RC-0034', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-06',
  stem: 'The final clause of the passage ("the debate, then, is less about … notice") serves primarily to',
  choices: ['reject the position of the translators who resist the traditional ideal', 'recast a disagreement as a question of emphasis rather than of principle', 'argue that readers should be told about every change a translator makes', 'concede that reviewers have judged translations correctly', 'introduce evidence that smooth translations are more popular'], answer: 'B',
  explanation: {
    steps: ['Both sides accept that a translation changes the original.', 'The clause reframes the dispute: not whether to alter, but which alterations to make visible.'],
    fastMethod: '"less about X than about Y" = a reframing.',
    takeaway: '"Less about X than Y" signals the author\'s own interpretation of a debate.'
  },
  choiceExplanations: {
    A: 'Wrong. The author takes neither side.',
    B: 'Correct. Both sides alter the text; they differ on which changes readers notice.',
    C: 'Wrong. Too extreme; the author does not prescribe disclosure.',
    D: 'Wrong. Nothing endorses the reviewers.',
    E: 'Wrong. No evidence about popularity appears.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 75
},
{
  id: 'Q-RC-0035', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-06',
  stem: 'Select the sentence that presents a claim about what belongs to a text\'s meaning.', answer: 2,
  explanation: {
    steps: ['Scan for "meaning".', 'Sentence 3: unfamiliar rhythms and idioms "are part of what it means, not obstacles to its meaning".'],
    fastMethod: 'Keyword: "part of what it means".',
    takeaway: 'Select-in-passage: find the exact wording the task paraphrases.'
  },
  choiceExplanations: {
    S1: 'Wrong. Reports a reviewers\' compliment.',
    S2: 'Wrong. Interprets the compliment as rewarding invisibility.',
    S3: 'Correct. Claims that strangeness is part of the meaning.',
    S4: 'Wrong. Gives the critics\' reply and the author\'s reframing.'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 50
},
{
  id: 'Q-RC-0036', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-ARG-06',
  stem: 'Which of the following, if true, most seriously weakens the managers\' conclusion?',
  choices: ['Employees at Kestrel spend most of their working day at their desks.', 'During the same year, Kestrel began docking pay for any sick day taken without a doctor\'s note.', 'Some employees used their standing desks only while sitting.', 'Standing desks cost more than traditional desks.', 'Kestrel\'s other offices have more employees than its headquarters.'], answer: 'B',
  explanation: {
    steps: ['Conclusion: standing desks improved health (because sick days fell 18%).', 'Gap: sick days could fall for reasons other than better health.', 'B gives an alternative cause: employees were penalized for taking sick days, so they took fewer even if no healthier.'],
    fastMethod: 'Before reading choices, predict an alternative cause for fewer sick days.',
    takeaway: 'Cause-and-effect conclusions are weakened by a plausible alternative cause.'
  },
  choiceExplanations: {
    A: 'Wrong. If anything, it makes a desk effect more plausible.',
    B: 'Correct. A new penalty explains the drop without any change in health.',
    C: 'Wrong. "Some" is too weak to overturn the conclusion; most may have stood.',
    D: 'Wrong. Cost is irrelevant to whether the desks improve health.',
    E: 'Wrong. Office size does not bear on the causal claim.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 80
},
{
  id: 'Q-RC-0037', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-06',
  stem: 'Which of the following would be most useful to know in order to evaluate the managers\' argument?',
  choices: ['Whether employees preferred standing desks to their old desks', 'Whether sick days at comparable companies without standing desks also fell during that year', 'How much Kestrel paid for the standing desks', 'How many of Kestrel\'s employees work remotely part of the week', 'Whether Kestrel\'s managers use standing desks themselves'], answer: 'B',
  explanation: {
    steps: ['Evaluate questions: find the fact whose answer would strengthen OR weaken the argument.', 'If similar firms also saw an 18% drop (a mild flu season, say), the desks probably did not cause it; if not, the desk explanation gains support.'],
    fastMethod: 'Look for a control group: the same outcome without the cause.',
    takeaway: 'For cause-and-effect arguments, the most useful evaluation is a comparison group.'
  },
  choiceExplanations: {
    A: 'Wrong. Preference says nothing about health.',
    B: 'Correct. A comparison group tests the causal claim either way.',
    C: 'Wrong. Cost does not affect whether the desks improved health.',
    D: 'Wrong. Partly relevant at most; it does not separate the desk effect from other causes.',
    E: 'Wrong. Irrelevant to the employees\' health.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 80
},
{
  id: 'Q-RC-0038', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-07',
  stem: 'Which of the following, if true, most helps to explain the apparent discrepancy described above?',
  choices: ['The illness can also be transmitted by a second, much rarer tick species.', 'Over the decade, a far more accurate test for the illness became widely available to doctors in Varn.', 'Most people who contract the illness recover fully within a month.', 'The population of Varn grew by about 5 percent over the decade.', 'Ticks of the carrier species are most active in late spring.'], answer: 'B',
  explanation: {
    steps: ['Paradox: fewer carrier ticks, yet twice as many REPORTED cases.', 'B: better detection means many cases that were once missed are now reported, so reported cases can rise even if infections do not.'],
    fastMethod: 'Spot the word "reported": the gap between actual and reported cases is the classic way to resolve it.',
    takeaway: 'Paradox answers explain how both facts can be true at once.'
  },
  choiceExplanations: {
    A: 'Wrong. A "much rarer" species is unlikely to account for a doubling.',
    B: 'Correct. Better diagnosis raises reported cases without more infections.',
    C: 'Wrong. Recovery does not affect how many cases are reported.',
    D: 'Wrong. A 5% population rise cannot explain a 100% rise in cases.',
    E: 'Wrong. Seasonality was the same throughout the decade.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC detail misread'], targetTimeSec: 75
},
{
  id: 'Q-RC-0039', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-ARG-08',
  stem: 'In the argument, the two portions in boldface play which of the following roles?',
  choices: ['The first is the main conclusion; the second is evidence offered in support of it.', 'The first is a consideration that weighs against the argument\'s conclusion; the second is that conclusion.', 'The first is evidence supporting the conclusion; the second is an intermediate conclusion drawn from it.', 'The first is a position the argument rejects; the second is evidence against that position.', 'Both are considerations that the argument ultimately rejects.'], answer: 'B',
  explanation: {
    steps: ['Find the conclusion: "therefore … likely to reduce the city\'s emissions" = the second bold, the main conclusion.', 'First bold: electric buses on coal power emit nearly as much as diesel, which cuts AGAINST the plan; the "But …" sentence then defuses it.', 'Roles: a consideration against the conclusion; the conclusion.'],
    fastMethod: 'Label the conclusion first ("therefore"), then ask whether the other bold helps or hurts it.',
    takeaway: 'In boldface questions, the sentence after "But" usually answers an objection raised just before it.'
  },
  choiceExplanations: {
    A: 'Wrong. Reversed: the second bold is the conclusion.',
    B: 'Correct. The first raises a problem; the argument answers it and concludes in the second.',
    C: 'Wrong. The first does not support the conclusion.',
    D: 'Wrong. The argument does not reject the first as false; it shows it will not apply to Doran. And the second is a conclusion, not evidence.',
    E: 'Wrong. The argument endorses the second.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 90
}
);
