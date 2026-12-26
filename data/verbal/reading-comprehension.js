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

/* ---------- harder passages (science, humanities, social science, arguments) ---------- */
GRE.passages.push(
{ id: 'P-RC-07', title: 'Body size and cancer', type: 'long', paragraphs: [
  ['Cancer arises when cells accumulate mutations that release them from the normal limits on division.',
   'If every dividing cell carries a small and roughly equal risk of such a transformation, then animals with more cells, and animals that live longer, ought to develop cancer more often than small, short-lived ones.',
   'Within a species the expectation is broadly borne out: among dogs and among humans, larger individuals are somewhat more likely to develop certain cancers.',
   'Across species, however, it fails conspicuously; whales and elephants, which have many thousands of times as many cells as mice, do not appear to suffer correspondingly high rates of the disease.'],
  ['The usual resolution of the puzzle appeals to natural selection.',
   'A lineage cannot evolve great size or long life, the reasoning goes, unless it also evolves better ways of suppressing tumors, because individuals lacking them would die before reproducing.',
   'Elephants seem to offer a striking confirmation: they carry some twenty copies of a gene that prompts damaged cells to self-destruct, whereas the human genome contains only one.',
   'Yet the elephant\'s solution is evidently not a general one, for genome surveys of large whales have found no comparable duplication of that gene.'],
  ['Two inferences are tempting here, and only one is warranted.',
   'It is reasonable to conclude that different lineages have arrived at large size by different routes, so that no single anticancer mechanism should be expected in every giant.',
   'It does not follow that a mechanism found in a large animal must have evolved because of its size.',
   'Some of the elephant\'s extra copies may have accumulated by chance and been put to use only later, and several small species, the naked mole rat among them, are remarkably resistant to cancer without being large at all.',
   'Nor, finally, should the puzzle itself be treated as settled fact: records of cancer in wild animals are sparse, and most of the available figures come from zoos, where animals live longer than they would in nature and where causes of death are recorded unevenly.']
] },
{ id: 'P-RC-08', title: 'Old music, new taste', type: 'long', paragraphs: [
  ['When musicians in the second half of the twentieth century began performing Baroque works on gut strings, valveless horns and harpsichords, many of them described their aim as restoration.',
   'Like a painting freed of darkened varnish, the music would be heard at last as its composers had intended, stripped of the lush vibrato and massive orchestras that later generations had imposed on it.'],
  ['The movement\'s critics did not, for the most part, dispute its scholarship; they disputed its self-description.',
   'Treatises and surviving instruments, they pointed out, leave a great deal undecided, and what performers chose when the evidence ran out was revealing.',
   'Again and again they chose brisk tempos, lean textures and strict rhythm, qualities less securely attested in eighteenth-century sources than in the aesthetic of twentieth-century modernism, with its distaste for sentiment.',
   'On this account, the performers had not escaped the taste of their own time but had given it a historical pedigree.'],
  ['The criticism is acute, but it is often taken to prove more than it does.',
   'To show that a performance satisfies modern taste is not to show that it misrepresents the past, since a choice may be both congenial to the present and historically sound.',
   'Nor does the impossibility of complete recovery make all reconstructions equally arbitrary: an interpretation that ignores what the treatises do say is worse, by the movement\'s own standard, than one that respects them.',
   'What the critics did succeed in discrediting was a rhetoric.',
   'Few performers now speak of authenticity; they speak instead of being historically informed, a phrase that concedes the role of judgment while keeping the discipline of evidence.',
   'If the earlier slogan survives mainly on the covers of old recordings, the loss is slight, for the playing it advertised was always better than the theory behind it.']
] },
{ id: 'P-RC-09', title: 'Signatures and readers', type: 'long', paragraphs: [
  ['Before the nineteenth century few governments counted readers, and historians who wish to know how many people could read have had to look for indirect evidence.',
   'The most widely used is the signature.',
   'Where law or custom required couples to sign a marriage register, those who could not write their names made a mark instead, usually a cross, and the proportion of signatures to marks offers a measure that is standardized, abundant and comparable across regions and decades.'],
  ['What exactly the measure measures is another matter.',
   'In much of Protestant Europe, children were taught to read before they were taught to write, often with an interval of a year or more, and many, girls especially, left school in between.',
   'A woman who marked the register with a cross may therefore have read her Bible every evening.',
   'Signatures, on this evidence, understate the ability to read, and they understate it more for women than for men.',
   'But they may also overstate literacy in a fuller sense, since some people learned to form their own names and nothing else.'],
  ['It has been tempting to suppose that these two errors cancel out.',
   'The supposition is convenient rather than reasoned, for there is no cause to think the errors equal, and even if they happened to be equal in one place and decade, the interval between lessons in reading and lessons in writing shrank as schooling was reorganized, so that the first error would diminish over time while the second need not.',
   'A rise in signatures might thus record not the spread of reading but the arrival of writing among people who already read.',
   'The register remains indispensable, but chiefly as a record of writing; used as an index of reading, it is least trustworthy precisely where historians have found it most attractive, in tracing change over long periods.']
] },
{ id: 'P-RC-10', title: 'What fungi carry', type: 'short', paragraphs: [
  ['Many forest trees are linked underground by fungi that colonize the roots of more than one plant, and popular accounts describe these links as a kind of social network through which trees nourish their offspring and warn their neighbors.',
   'The metaphor rests on real experiments: carbon labeled in one seedling has been traced to another, and seedlings attached to fungal networks have sometimes grown better than isolated ones.',
   'But the step from these results to the popular account is long.',
   'Labeled carbon may travel through soil water as well as through fungi, and few field studies have excluded that route.',
   'Where benefits to seedlings have appeared, other studies, just as careful, have found no effect or even harm, as might be expected if established trees compete with seedlings through the same connections.',
   'And the evidence for signals of warning comes almost entirely from potted plants.',
   'None of this shows that the networks are unimportant; a fungus that redistributes resources for its own advantage would be no less interesting than a benevolent tree.',
   'It does suggest that a hypothesis has been repeated so often, and so charmingly, that repetition has begun to do the work of evidence.']
] },
{ id: 'P-RC-11', title: 'The unfinished captives', type: 'short', paragraphs: [
  ['Visitors who admire Michelangelo\'s unfinished captives, figures that seem to struggle out of the rough stone, often assume that the roughness was the point.',
   'Critics since the nineteenth century have encouraged them, finding in the half-carved blocks an image of spirit striving against matter.',
   'The documentary record is less poetic.',
   'The captives were begun for a papal tomb whose design was reduced again and again over four decades, and when the plan came to require fewer figures, the blocks were left in the workshop.',
   'It would be a mistake, though, to conclude that the critics were merely wrong.',
   'An artist who abandons a work for practical reasons may still have valued the state in which he abandoned it, and in other works Michelangelo left passages of rough stone where no change of plan required it.',
   'More to the point, a meaning that was not intended may nevertheless be found: later sculptors who left their own marble deliberately rough learned to do so by looking at the captives.',
   'The reading that fails as biography thus succeeds as a description of influence.']
] },
{ id: 'P-RC-12', title: 'Grading surgeons', type: 'short', paragraphs: [
  ['When hospitals are required to publish the death rates of their surgeons\' patients, two benefits are expected: patients can choose better surgeons, and surgeons gain a reason to improve.',
   'Since some surgeons treat sicker patients than others, the published rates are adjusted for risk, using such factors as age and prior illness.',
   'The adjustment is meant to protect surgeons who accept difficult cases, but it can protect them only to the extent that the factors it uses capture the difficulty.',
   'A surgeon who notices a danger that the formula omits has an incentive to decline the patient, and the decline leaves no trace in the statistics.'],
  ['Several studies have reported patterns consistent with such avoidance: after publication began, the patients operated on were, on average, healthier, while very ill patients were more often treated elsewhere or without surgery.',
   'Average outcomes among patients who had surgery improved, as the policy\'s supporters had predicted.',
   'Yet an improvement of this kind is what one would observe whether surgeons had become more skillful or merely more selective, and the two are not equally welcome.',
   'The remedy is not necessarily secrecy; counting the outcomes of all patients with a given diagnosis, including those who never reach the operating room, would make selection visible.']
] },
{ id: 'P-RC-13', title: 'Artless letters', type: 'short', paragraphs: [
  ['The novel in letters is usually praised for its immediacy: the heroine writes while her heart is still pounding, and we read, as it were, over her shoulder.',
   'But a letter is also the most calculated of documents, composed for a particular reader and for a particular effect.',
   'The best practitioners of the form exploited both facts at once.',
   'Their heroines protest their artlessness in sentences of conspicuous art, and a reader who notices the contradiction must decide whether it betrays the character or the author.',
   'When the form declined, the novel gained narrators who could be trusted; it lost a way of making trust itself the subject.']
] },
{ id: 'P-RC-14', title: 'Old wood', type: 'short', paragraphs: [
  ['Radiocarbon dating measures the time since an organism stopped taking in carbon, which for wood is the time since a given ring was formed, not the time since the tree was felled, still less since the timber was used.',
   'Charcoal from the heart of a centuries-old tree will therefore yield a date centuries earlier than the fire that produced it.',
   'Where long-lived trees or salvaged timber were burned, archaeologists have sometimes assigned settlements an antiquity they did not possess.',
   'Many now prefer to date seeds or twigs, which live for a season or a few years, and when such samples are compared with charcoal from the same hearth, the charcoal is seldom the younger.']
] },
{ id: 'P-ARG-09', title: 'Glass at Tavrel', type: 'argument', paragraphs: [
  ['At the site of the ancient town of Tavrel, the layers from before the year 900 contain many glass vessels imported from cities to the south, while the layers from after 900 contain almost none.',
   'Historians conclude that a war in the region cut off trade between Tavrel and those cities at about that time.']
] },
{ id: 'P-ARG-10', title: 'Wider highways', type: 'argument', paragraphs: [
  ['Planners have long assumed that widening a crowded highway will shorten commutes.',
   '**Studies of widened highways, however, find that within a few years traffic moves as slowly as before**, because drivers who had avoided the road begin to use it.',
   'Some observers conclude that widening is pointless.',
   '**That conclusion does not follow**, for a road that carries more people at the same speed provides a benefit that travel times do not record.']
] },
{ id: 'P-ARG-11', title: 'Falling fees, rising costs', type: 'argument', paragraphs: [
  ['Last year every investment company in a certain country lowered the average fee that it charged per dollar invested.',
   'Yet for the country\'s investors as a whole, the average fee paid per dollar invested was higher last year than the year before.']
] }
);

GRE.questions.push(
{
  id: 'Q-RC-0040', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-07',
  stem: 'The primary purpose of the passage is to',
  choices: ['explain how a gene that protects elephants from cancer came to be duplicated', 'argue that large animals are in fact as prone to cancer as small ones', 'show that natural selection cannot account for differences in cancer rates among species', 'examine a puzzle and set limits on what its proposed solution has established', 'compare the anticancer mechanisms of several unrelated species'], answer: 'D',
  explanation: {
    steps: ['Map: P1 puzzle; P2 usual solution, with evidence for and against; P3 what may and may not be concluded.', 'The purpose must cover all three, including the cautious last paragraph.'],
    fastMethod: 'The last paragraph ("only one is warranted", "Nor…should") is about limits. Only one choice mentions limits.',
    takeaway: 'If the last paragraph adds caution, the main-purpose answer must contain that caution.'
  },
  choiceExplanations: {
    A: 'Wrong. Too narrow. The gene is one example, and the passage does not settle how it was duplicated.',
    B: 'Wrong. Too extreme. The passage says only that the figures are uncertain, not that the reverse is true.',
    C: 'Wrong. Reversed. The author accepts that selection may have produced different defenses in different lineages.',
    D: 'Correct. Paragraph 1 sets out the puzzle, paragraph 2 the usual solution, and paragraph 3 says what does and does not follow.',
    E: 'Wrong. True but secondary. The comparisons serve the argument about what may be inferred.'
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0041', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-07',
  stem: 'The passage suggests which of the following about the elephant\'s multiple copies of the gene that prompts damaged cells to self-destruct? Select all that apply.',
  choices: ['Their existence is what one might expect if large size requires stronger suppression of tumors.', 'They are matched by a similar number of copies in the largest whales.', 'They need not all have been favored, when they first arose, for their effect on cancer.'], answer: ['A', 'C'],
  explanation: {
    steps: ['A: the copies "seem to offer a striking confirmation" of the idea that size requires better suppression.', 'B: sentence 8 says the opposite.', 'C: sentence 12 allows that some copies arose by chance.'],
    fastMethod: 'Judge each statement alone and find one line for each: sentences 7, 8 and 12.',
    takeaway: 'An author can call evidence consistent with a theory and still deny that it proves the theory.'
  },
  choiceExplanations: {
    A: 'Correct. They "seem to offer a striking confirmation" of the usual resolution.',
    B: 'Wrong. Contradicted: whale surveys "found no comparable duplication."',
    C: 'Correct. Some "may have accumulated by chance and been put to use only later."'
  },
  likelyMistakeTags: ['RC detail misread', 'RC scope/extreme answer'], targetTimeSec: 120
},
{
  id: 'Q-RC-0042', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-07',
  stem: 'The author mentions the naked mole rat primarily in order to',
  choices: ['cast doubt on treating resistance to cancer as a sign of adaptation to large size', 'suggest that small animals generally resist cancer better than large ones', 'identify a species whose cancer records are more reliable than those of whales', 'support the claim that long life requires improved suppression of tumors', 'provide an exception to the rule that larger individuals of a species have more cancer'], answer: 'A',
  explanation: {
    steps: ['The example follows "It does not follow that a mechanism found in a large animal must have evolved because of its size."', 'The mole rat has the resistance without the size, so size is not the only possible cause.'],
    fastMethod: 'Read the sentence before the example: the example supports that claim.',
    takeaway: 'Examples serve the nearest claim, usually the one just before them.'
  },
  choiceExplanations: {
    A: 'Correct. A small animal with strong resistance shows that the trait does not have to come from size.',
    B: 'Wrong. Too extreme. "Several small species" is not small animals in general.',
    C: 'Wrong. Out of scope. The records are discussed in the next sentence, not in connection with the mole rat.',
    D: 'Wrong. Out of scope. Its lifespan is not mentioned.',
    E: 'Wrong. That rule is about individuals within one species (paragraph 1), not about comparisons of species.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0043', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-07',
  stem: 'Which of the following, if true, would most seriously undermine the "usual resolution" described in the second paragraph?',
  choices: ['Some whales possess anticancer mechanisms that are not found in elephants.', 'Mice that are bred to be larger than normal develop more tumors than other mice.', 'Elephants in zoos die of cancer slightly more often than wild elephants do.', 'Certain small, short-lived mammals have lost genes that suppress tumors in their larger relatives.', 'Early whales grew enormous long before tumor suppression improved in their lineage.'], answer: 'E',
  explanation: {
    steps: ['The claim: a lineage "cannot evolve great size…unless it also evolves better ways of suppressing tumors."', 'To undermine "cannot X unless Y", show X without Y.'],
    fastMethod: 'Look for giant size without better defenses.',
    takeaway: 'To attack "A only if B", find a case of A without B.'
  },
  choiceExplanations: {
    A: 'Wrong. This fits the resolution: different giants evolved different defenses.',
    B: 'Wrong. This matches the pattern within a species, which the resolution does not deny.',
    C: 'Wrong. Zoo animals live longer, and a small difference says nothing about how defenses evolved.',
    D: 'Wrong. If anything this supports a link between size and the need for suppression.',
    E: 'Correct. The resolution says that great size cannot evolve without better suppression. This is a case in which it did.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 120
},
{
  id: 'Q-RC-0044', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-07', sentenceRange: [8, 12],
  stem: 'In the third paragraph, select the sentence that questions the quality of the data on which the puzzle is based.',
  answer: 12,
  explanation: {
    steps: ['Look for language about records or figures.', 'Only the last sentence discusses where the numbers come from and how reliable they are.'],
    fastMethod: 'Scan for "records" and "figures".',
    takeaway: 'Doubting an inference and doubting the data are different moves.'
  },
  choiceExplanations: {
    S9: 'Wrong. Announces the two inferences.',
    S10: 'Wrong. States the inference that is reasonable.',
    S11: 'Wrong. Rejects an inference; it does not question the data.',
    S12: 'Wrong. Gives reasons for rejecting that inference.',
    S13: 'Correct. Records are "sparse" and come mostly from zoos, where causes of death are "recorded unevenly."'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 75
},
{
  id: 'Q-RC-0045', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-08',
  stem: 'Which of the following best describes the author\'s main undertaking in the passage?',
  choices: ['Defending a group of performers against critics who misunderstood both their scholarship and their aims', 'Weighing a criticism of a movement in order to determine what it does and does not establish', 'Tracing the influence of twentieth-century modernism on the composition of music', 'Demonstrating that historical performance can never be more than guesswork', 'Explaining why listeners came to prefer small ensembles to large orchestras'], answer: 'B',
  explanation: {
    steps: ['P1: the movement\'s claim. P2: the criticism. P3: "acute, but…taken to prove more than it does," then what it did succeed in doing.', 'The author measures a criticism.'],
    fastMethod: 'The pivot is the first sentence of paragraph 3. The answer must hold both halves of it.',
    takeaway: '"X is right, but only up to a point" is a main idea in itself.'
  },
  choiceExplanations: {
    A: 'Wrong. Half-right. The author defends the playing, but says the critics did not dispute the scholarship and calls their criticism "acute."',
    B: 'Correct. The criticism is "acute" but "taken to prove more than it does"; what it discredited was "a rhetoric."',
    C: 'Wrong. Out of scope. The modernist influence was on performing older music, not on composing.',
    D: 'Wrong. Too extreme and reversed. The author denies that all reconstructions are "equally arbitrary."',
    E: 'Wrong. Out of scope. The preferences of listeners are never discussed.'
  },
  likelyMistakeTags: ['RC scope/extreme answer', 'Logic/argument structure'], targetTimeSec: 110
},
{
  id: 'Q-RC-0046', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-08',
  stem: 'It can be inferred that the critics described in the second paragraph would be most likely to agree with which of the following statements?',
  choices: ['Performers of Baroque music should return to the large orchestras of later generations.', 'The scholars who studied surviving instruments made serious errors about how they were built and tuned.', 'Eighteenth-century treatises settle most questions about tempo and rhythm.', 'Where historical evidence was silent, performers tended to follow preferences of their own era.', 'Modernist taste is inferior to the taste of the eighteenth century.'], answer: 'D',
  explanation: {
    steps: ['The critics\' key point: what performers chose "when the evidence ran out was revealing."', 'It revealed the taste of twentieth-century modernism.'],
    fastMethod: 'Restate sentences 4 and 5 in plain words, then match.',
    takeaway: 'For "the critics would agree", use only the lines that report the critics.'
  },
  choiceExplanations: {
    A: 'Wrong. Out of scope. The critics objected to a claim, not to the small ensembles.',
    B: 'Wrong. Contradicted: they "did not, for the most part, dispute its scholarship."',
    C: 'Wrong. Reversed. They say the treatises "leave a great deal undecided."',
    D: 'Correct. "When the evidence ran out," performers chose qualities at home in modernism.',
    E: 'Wrong. Out of scope. The critics identify the taste; they do not rank it.'
  },
  likelyMistakeTags: ['RC detail misread', 'RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0047', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-08',
  stem: 'In the context in which it appears, "pedigree" most nearly means',
  choices: ['education', 'ranking', 'respectable origin', 'resemblance within a family', 'accurate record'], answer: 'C',
  explanation: {
    steps: ['The performers "had not escaped the taste of their own time but had given it a historical ___."', 'They made something modern look as though it had a distinguished past.'],
    fastMethod: 'Put your own phrase in the blank: "a historical origin to be proud of".',
    takeaway: 'In vocabulary questions the literal meaning is often a trap. Use the logic of the sentence.'
  },
  choiceExplanations: {
    A: 'Wrong. A pedigree is not schooling.',
    B: 'Wrong. Nothing is being placed in order.',
    C: 'Correct. Modern taste was presented as if it came down from the eighteenth century.',
    D: 'Wrong. A trap from the literal sense. The point is claimed descent, not likeness.',
    E: 'Wrong. Reversed in tone. The critics imply that the claimed ancestry is doubtful.'
  },
  likelyMistakeTags: ['Vocab nuance'], targetTimeSec: 70
},
{
  id: 'Q-RC-0048', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-08',
  stem: 'The comparison with "a painting freed of darkened varnish" serves mainly to',
  choices: ['convey the performers\' belief that an original lay intact beneath later additions', 'suggest that restoring an old piece of music is more difficult than restoring an old painting', 'introduce the author\'s own view of what period instruments achieve', 'show that modern audiences had lost interest in familiar performances', 'imply that the performers damaged the works they tried to preserve'], answer: 'A',
  explanation: {
    steps: ['The sentence continues the performers\' account: "described their aim as restoration."', 'The image expresses that aim: take off the later layer and find the original.'],
    fastMethod: 'Ask whose view the image expresses: the performers\', not the author\'s.',
    takeaway: 'Keep track of who is speaking. An image can belong to a view that the author will question.'
  },
  choiceExplanations: {
    A: 'Correct. The varnish stands for vibrato and large orchestras, and removing it is supposed to reveal the original.',
    B: 'Wrong. Out of scope. Difficulty is not compared.',
    C: 'Wrong. This is the performers\' self-description, which the author later calls a poor "theory."',
    D: 'Wrong. Out of scope. Audiences are not mentioned.',
    E: 'Wrong. The image is of careful cleaning, and the author praises the playing.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC detail misread'], targetTimeSec: 110
},
{
  id: 'Q-RC-0049', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-08',
  stem: 'The author of the passage would be likely to agree with which of the following statements about the term "authenticity" as applied to performances of Baroque music? Select all that apply.',
  choices: ['Its critics showed that performances described by it had little historical basis.', 'Giving it up cost the movement little of value.', 'The performances associated with it deserved a better justification than the one it supplied.'], answer: ['B', 'C'],
  explanation: {
    steps: ['A overstates what the critics achieved.', 'B restates "the loss is slight."', 'C restates "the playing…was always better than the theory behind it."'],
    fastMethod: 'The last sentence supports both B and C.',
    takeaway: 'Final sentences often carry two separate claims. Split them.'
  },
  choiceExplanations: {
    A: 'Wrong. The critics did not dispute the scholarship, and the author says they discredited only "a rhetoric."',
    B: 'Correct. "The loss is slight."',
    C: 'Correct. The playing "was always better than the theory behind it."'
  },
  likelyMistakeTags: ['RC scope/extreme answer', 'RC detail misread'], targetTimeSec: 115
},
{
  id: 'Q-RC-0050', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-09',
  stem: 'The passage is primarily concerned with',
  choices: ['describing how reading and writing were taught in Protestant Europe', 'explaining why literacy rose more quickly among men than among women', 'proposing a new source to replace the marriage register', 'showing that historians have greatly overestimated how many people could read', 'assessing what a widely used kind of evidence can and cannot reveal'], answer: 'E',
  explanation: {
    steps: ['P1: the measure and its appeal. P2: what it really measures. P3: why the errors do not cancel, and where the measure should be trusted.', 'The subject throughout is a piece of evidence.'],
    fastMethod: '"What exactly the measure measures is another matter" is the thesis in one line.',
    takeaway: 'When a passage discusses a method, its purpose is usually to judge the method, not to report the results.'
  },
  choiceExplanations: {
    A: 'Wrong. Too narrow. Teaching matters only because it affects what a signature shows.',
    B: 'Wrong. Out of scope. The passage does not say that it did.',
    C: 'Wrong. Out of scope. No replacement is offered, and the register "remains indispensable."',
    D: 'Wrong. Reversed. Signatures are said to understate the ability to read.',
    E: 'Correct. It introduces the signature, examines its two errors and says what it is good for.'
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0051', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-09',
  stem: 'The passage provides support for which of the following inferences? Select all that apply.',
  choices: ['The difference between the proportions of men and of women who could read may have been smaller than the difference between the proportions who could sign.', 'The proportion of signatures in a register could rise even if the proportion of people able to read stayed the same.', 'Marriage registers are less plentiful than other evidence about early readers.'], answer: ['A', 'B'],
  explanation: {
    steps: ['A: if women\'s reading is understated more, correcting the error raises the women\'s figure more and narrows the gap.', 'B: sentence 11 says exactly this.', 'C: sentence 3 says "abundant."'],
    fastMethod: 'For A, try numbers. Signing: men 60, women 30. Reading: men 65, women 55. The gap shrinks.',
    takeaway: 'With "understates X more than Y", picture small numbers to see which way the gap moves.'
  },
  choiceExplanations: {
    A: 'Correct. Signatures understate reading "more for women than for men," so the true gap in reading can be smaller than the gap in signing.',
    B: 'Correct. A rise may record "the arrival of writing among people who already read."',
    C: 'Wrong. Contradicted: the measure is "abundant" and is "the most widely used."'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC detail misread'], targetTimeSec: 130
},
{
  id: 'Q-RC-0052', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-09',
  stem: 'Which of the following findings, if true, would most strengthen the author\'s doubts about using registers to trace change over long periods?',
  choices: ['In one region the share of couples who signed doubled in fifty years, while ownership of religious books was high and unchanged throughout.', 'In one region the share of couples who signed doubled in fifty years, while the number of schools tripled and most of the new schools were open to girls.', 'Some registers from before the nineteenth century have been lost to fire and damp.', 'Some of the people who made a mark in the register later learned to sign their names.', 'In two neighboring regions the share of couples who signed was almost identical.'], answer: 'A',
  explanation: {
    steps: ['The doubt: rising signatures may record writing and not reading.', 'The best support shows signing rising while reading holds steady.'],
    fastMethod: 'Look for signatures going up and reading staying flat.',
    takeaway: 'To strengthen "X is not a measure of Y", show X changing while Y does not.'
  },
  choiceExplanations: {
    A: 'Correct. Signing doubled while a separate sign of reading stayed high, so the rise probably shows writing spreading among people who already read.',
    B: 'Wrong. More schools would fit a real rise in reading, which does not support the doubts.',
    C: 'Wrong. Out of scope. The doubts are about what signatures mean, not about missing registers.',
    D: 'Wrong. Such people learned to write, but nothing shows whether they could already read.',
    E: 'Wrong. That compares places, not change over time.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 125
},
{
  id: 'Q-RC-0053', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-09',
  stem: 'The author mentions a woman who "may therefore have read her Bible every evening" in order to',
  choices: ['suggest that women were more devout than men', 'provide documentary evidence about one person\'s reading', 'illustrate how the register could misclassify a regular reader', 'explain why girls left school earlier than boys', 'show that marks in the register were often made by people who could write'], answer: 'C',
  explanation: {
    steps: ['Before: many girls left school after learning to read and before learning to write.', 'After: signatures "understate the ability to read."', 'The woman links the two as an example.'],
    fastMethod: '"Therefore" ties her to the sentence before; the next sentence states the general point.',
    takeaway: 'A hypothetical person in a passage usually makes an abstract claim concrete.'
  },
  choiceExplanations: {
    A: 'Wrong. Out of scope. Devotion is not compared.',
    B: 'Wrong. "May" shows that she is imagined, not documented.',
    C: 'Correct. She makes a cross but reads daily, which is the first error in concrete form.',
    D: 'Wrong. Out of scope. The early leaving is stated, not explained.',
    E: 'Wrong. She could read; nothing says that she could write.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC detail misread'], targetTimeSec: 90
},
{
  id: 'Q-RC-0054', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-09', sentenceRange: [8, 11],
  stem: 'In the third paragraph, select the sentence that explains why an assumption, even if it held at one time, would not continue to hold.',
  answer: 9,
  explanation: {
    steps: ['The assumption: the two errors cancel out.', 'The next sentence grants that they might be equal once and says why that would change.'],
    fastMethod: 'Match "even if it held at one time" with "even if they happened to be equal in one place and decade".',
    takeaway: 'Turn the task into a phrase you expect to see, then scan for it.'
  },
  choiceExplanations: {
    S9: 'Wrong. States the assumption without examining it.',
    S10: 'Correct. "Even if they happened to be equal in one place and decade," the first error shrinks and the second need not.',
    S11: 'Wrong. Draws a consequence for how a rise in signatures should be read.',
    S12: 'Wrong. Gives the author\'s final judgment of the register.'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 85
},
{
  id: 'Q-RC-0055', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-10',
  stem: 'Which of the following best expresses the main point of the passage?',
  choices: ['Fungal networks have been shown to harm young trees more often than they help them.', 'Experiments on fungal networks have been carelessly designed and should be repeated in natural forests.', 'A popular account of fungal networks claims more than the available evidence supports.', 'Fungi, rather than trees, are the true beneficiaries of the links between roots.', 'Metaphors drawn from human society have no place in descriptions of nature.'], answer: 'C',
  explanation: {
    steps: ['The pivot "But the step…is long" states the claim.', 'The next three sentences support it, and the last two limit it and restate it.'],
    fastMethod: 'Find "But". The main point is usually there or in the last sentence, and here they agree.',
    takeaway: '"Not proven" is different from "false". Pick the answer with the right strength.'
  },
  choiceExplanations: {
    A: 'Wrong. Too extreme. Harm is one result among several.',
    B: 'Wrong. Half-right. Limits are noted, but the studies with other results are called "just as careful."',
    C: 'Correct. "The step from these results to the popular account is long."',
    D: 'Wrong. Mentioned only as a possibility ("would be no less interesting").',
    E: 'Wrong. Too extreme and out of scope. Only this metaphor is examined.'
  },
  likelyMistakeTags: ['RC scope/extreme answer'], targetTimeSec: 95
},
{
  id: 'Q-RC-0056', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-10',
  stem: 'The author refers to competition between established trees and seedlings primarily to',
  choices: ['offer a reason why the results of different studies might conflict', 'argue that seedlings grow best when no older trees are nearby', 'explain how labeled carbon moves through soil water', 'show that the popular account is correct about trees but not about fungi', 'question whether the studies that found harm were careful'], answer: 'A',
  explanation: {
    steps: ['The clause begins "as might be expected if."', 'It makes the mixed results of the studies less surprising.'],
    fastMethod: '"As might be expected if" signals an explanation of what came just before it.',
    takeaway: 'Small connecting phrases tell you the function of a clause.'
  },
  choiceExplanations: {
    A: 'Correct. If trees both share and compete through the links, then benefit, no effect and harm can all occur.',
    B: 'Wrong. Too extreme. Nothing is concluded about ideal conditions.',
    C: 'Wrong. That belongs to the previous sentence and to a different objection.',
    D: 'Wrong. Reversed. Competition counts against the picture of nurturing trees.',
    E: 'Wrong. Contradicted: those studies are called "just as careful."'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC detail misread'], targetTimeSec: 90
},
{
  id: 'Q-RC-0057', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-10',
  stem: 'The passage indicates that research on fungal networks has had which of the following limitations? Select all that apply.',
  choices: ['It has not been able to detect carbon passing from one plant to another.', 'Much of it has not ruled out an alternative path by which carbon could move.', 'Part of it has been carried out mostly under conditions unlike those of a forest.'], answer: ['B', 'C'],
  explanation: {
    steps: ['A confuses detecting the movement (done) with proving the route (not done).', 'B matches the sentence about soil water.', 'C matches the sentence about potted plants.'],
    fastMethod: 'Each objection has its own sentence: soil water, mixed results, potted plants.',
    takeaway: '"It moved" and "it moved by this route" are separate claims.'
  },
  choiceExplanations: {
    A: 'Wrong. Contradicted: labeled carbon "has been traced" from one seedling to another.',
    B: 'Correct. "Few field studies have excluded" the route through soil water.',
    C: 'Correct. The evidence for warning signals comes "almost entirely from potted plants."'
  },
  likelyMistakeTags: ['RC detail misread'], targetTimeSec: 105
},
{
  id: 'Q-RC-0058', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-10',
  stem: 'The tone of the final sentence is best described as',
  choices: ['indignant', 'resigned', 'admiring', 'neutral', 'wry'], answer: 'E',
  explanation: {
    steps: ['"So charmingly" sounds like praise.', 'But the point is that charm and repetition are standing in for evidence: dry, amused criticism.'],
    fastMethod: 'Praise in form and criticism in substance → wry.',
    takeaway: 'Tone answers on the GRE are usually mild. Rule out the strong emotions first.'
  },
  choiceExplanations: {
    A: 'Wrong. Too strong. There is no anger.',
    B: 'Wrong. The author is not giving up on anything.',
    C: 'Wrong. Half-right. "Charmingly" is a compliment with an edge.',
    D: 'Wrong. Saying that repetition does "the work of evidence" is a clear criticism.',
    E: 'Correct. The sentence grants the story its charm while criticizing its support.'
  },
  likelyMistakeTags: ['Vocab nuance'], targetTimeSec: 70
},
{
  id: 'Q-RC-0059', section: 'verbal', domain: 'rc', subtopic: 'rc-main-idea', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-11',
  stem: 'In the passage, the author is primarily concerned with',
  choices: ['proving that the captives were meant to look unfinished', 'describing the changes made to the design of a papal tomb', 'criticizing visitors for ignoring the historical record', 'reconsidering a familiar interpretation and locating what is of value in it', 'arguing that later sculptors misunderstood the unfinished works that they set out to imitate'], answer: 'D',
  explanation: {
    steps: ['Sentences 1–2: the familiar reading. 3–4: evidence against it. 5–8: what remains true in it.', 'The whole is a reconsideration that saves part of the reading.'],
    fastMethod: 'The last sentence has both halves: "fails as biography…succeeds as a description of influence".',
    takeaway: 'Two turns ("less poetic", then "It would be a mistake, though") mean a two-part main idea.'
  },
  choiceExplanations: {
    A: 'Wrong. Reversed. The record points to practical causes.',
    B: 'Wrong. Too narrow. The changes appear in one sentence.',
    C: 'Wrong. Half-right. The visitors are corrected but not scolded, and the critics are partly defended.',
    D: 'Correct. The reading is wrong about intention but right about influence.',
    E: 'Wrong. Out of scope. They are said to have learned from the captives, not to have misread them.'
  },
  likelyMistakeTags: ['RC scope/extreme answer', 'Logic/argument structure'], targetTimeSec: 95
},
{
  id: 'Q-RC-0060', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-11',
  stem: 'What is the function of the fourth sentence of the passage ("The captives were begun…")?',
  choices: ['It supplies a practical explanation for the state of the figures.', 'It offers evidence for the interpretation favored by critics.', 'It gives an example of the influence of the captives.', 'It describes how the appearance of the figures changed over four decades.', 'It states the main conclusion of the passage.'], answer: 'A',
  explanation: {
    steps: ['It follows "The documentary record is less poetic."', 'So it gives the unpoetic reason: changing plans.'],
    fastMethod: 'The sentence before it announces what it will do.',
    takeaway: 'Function questions are answered by the neighboring sentences.'
  },
  choiceExplanations: {
    A: 'Correct. The plan came to need fewer figures, so the blocks were left.',
    B: 'Wrong. Reversed. It counts against the poetic reading.',
    C: 'Wrong. The influence comes three sentences later.',
    D: 'Wrong. The design of the tomb changed, not the look of the figures.',
    E: 'Wrong. The conclusion is in the last sentence.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 75
},
{
  id: 'Q-RC-0061', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-11',
  stem: 'In saying that the critics\' reading "fails as biography," the author means that the reading',
  choices: ['ignores the period in which the captives were carved', 'does not correctly explain why Michelangelo left the figures as he did', 'shows that Michelangelo placed no value on rough stone', 'relies on documents that have been shown to be unreliable', 'tells us more about the events of Michelangelo\'s life than about his art'], answer: 'B',
  explanation: {
    steps: ['Contrast: "fails as biography" against "succeeds as a description of influence."', 'Influence concerns later sculptors, so biography concerns the artist himself: what he meant.'],
    fastMethod: 'Use the contrast. If success is about later artists, failure is about this artist\'s intentions.',
    takeaway: 'Explain a compressed phrase by the phrase it is set against.'
  },
  choiceExplanations: {
    A: 'Wrong. Out of scope. Dates are not the problem.',
    B: 'Correct. "Biography" here means the artist\'s own reasons, and the record points to a change of plan.',
    C: 'Wrong. Contradicted: he left rough passages in other works.',
    D: 'Wrong. Reversed. The critics are at odds with the documents.',
    E: 'Wrong. A play on the word "biography." The reading fails to tell us about his intentions.'
  },
  likelyMistakeTags: ['Vocab nuance', 'Logic/argument structure'], targetTimeSec: 100
},
{
  id: 'Q-RC-0062', section: 'verbal', domain: 'rc', subtopic: 'rc-select', format: 'rc-select-sentence', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-11', sentenceRange: [0, 7],
  stem: 'Select the sentence that gives evidence that an interpretation can have real effects even if it does not reflect what the artist meant.',
  answer: 6,
  explanation: {
    steps: ['You need two things: a meaning that was not intended, and a real effect.', 'Sentence 7 has both: "not intended" and sculptors who "learned to do so."'],
    fastMethod: 'Sentences 7 and 8 both mention influence, but only 7 gives the evidence.',
    takeaway: '"Gives evidence" and "states the conclusion" are different jobs.'
  },
  choiceExplanations: {
    S1: 'Wrong. States what visitors assume.',
    S2: 'Wrong. States the critics\' interpretation, without any effects.',
    S3: 'Wrong. A transition to the documents.',
    S4: 'Wrong. Gives the practical history of the blocks.',
    S5: 'Wrong. Announces a partial defense of the critics but gives no evidence.',
    S6: 'Wrong. Suggests that the artist may have valued the rough state, which is about what he meant.',
    S7: 'Correct. An unintended meaning was found, and later sculptors changed their practice because of it.',
    S8: 'Wrong. Sums up the point; the evidence is in the sentence before.'
  },
  likelyMistakeTags: ['RC detail misread', 'Logic/argument structure'], targetTimeSec: 90
},
{
  id: 'Q-RC-0063', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-12',
  stem: 'The passage suggests that adjusting published death rates for risk fails to protect a surgeon when',
  choices: ['patients choose the surgeon because of a low published rate', 'the surgeon treats many patients who are elderly', 'hospitals decline to publish the factors used in the formula', 'the surgeon is considerably more skillful than the published rate would lead patients to believe', 'a patient\'s case is dangerous in a way that the formula does not take into account'], answer: 'E',
  explanation: {
    steps: ['Sentence 3: it protects "only to the extent that the factors it uses capture the difficulty."', 'So it fails when a danger is left out, as sentence 4 confirms.'],
    fastMethod: '"Only to the extent that" → it fails where the factors miss something.',
    takeaway: 'Turn "only to the extent that X" around: no X, no protection.'
  },
  choiceExplanations: {
    A: 'Wrong. Out of scope. Choice by patients is an expected benefit, not a failure of the adjustment.',
    B: 'Wrong. Reversed. Age is a factor that the formula does include.',
    C: 'Wrong. Out of scope. Publishing the formula is never discussed.',
    D: 'Wrong. Too vague. The passage ties the failure to factors that are left out, not to skill.',
    E: 'Correct. The adjustment works "only to the extent that the factors it uses capture the difficulty."'
  },
  likelyMistakeTags: ['RC detail misread', 'Logic/argument structure'], targetTimeSec: 90
},
{
  id: 'Q-RC-0064', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-12',
  stem: 'The final sentence of the passage serves primarily to',
  choices: ['concede that publishing death rates has done more harm than good', 'propose a change that would address the problem without ending publication', 'predict that surgeons will find new ways of avoiding difficult patients', 'explain why very ill patients were treated elsewhere', 'summarize the evidence that surgeons have become more selective'], answer: 'B',
  explanation: {
    steps: ['"The remedy is not necessarily secrecy" rules out one solution.', 'The second half offers another: count everyone with the diagnosis.'],
    fastMethod: '"Remedy" tells you that the sentence offers a solution.',
    takeaway: 'Check that a solution answer matches what the author keeps as well as what the author changes.'
  },
  choiceExplanations: {
    A: 'Wrong. Too extreme. The author makes no overall judgment of that kind.',
    B: 'Correct. "Not necessarily secrecy" keeps publication, and counting all patients exposes selection.',
    C: 'Wrong. Out of scope. No such prediction is made.',
    D: 'Wrong. That was explained by the incentive in the first paragraph.',
    E: 'Wrong. The evidence is in the fifth sentence.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 80
},
{
  id: 'Q-RC-0065', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-12',
  stem: 'Which of the following, if true, would provide the strongest support for the claim that surgeons became more skillful, and not merely more selective, after publication began?',
  choices: ['Average outcomes among patients who had surgery continued to improve for several years.', 'Surgeons reported that publication had encouraged them to study new techniques.', 'Death rates fell among all patients with the relevant diagnosis, and the share of very ill patients who had surgery did not change.', 'Hospitals in neighboring areas that did not publish the death rates of their surgeons\' patients treated a growing number of very ill patients over the same period.', 'The formula used to adjust for risk was revised to include more factors.'], answer: 'C',
  explanation: {
    steps: ['Two rival causes of better averages: skill or selection.', 'Good support must rule out selection and still show improvement.'],
    fastMethod: 'Find the choice in which the mix of patients did not change.',
    takeaway: 'When two causes predict the same result, look for the fact that separates them.'
  },
  choiceExplanations: {
    A: 'Wrong. The passage says that this is what we would see in either case.',
    B: 'Wrong. Weak. A report of studying is not evidence of better results.',
    C: 'Correct. An unchanged share rules out selection, and better results for everyone with the diagnosis suggest real improvement.',
    D: 'Wrong. This fits selection: the sickest may have been sent there.',
    E: 'Wrong. A better formula might change the incentive, but it does not show greater skill.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 120
},
{
  id: 'Q-RC-0066', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-12',
  stem: 'With which of the following statements would the author be likely to agree? Select all that apply.',
  choices: ['Better average outcomes after publication are not by themselves proof that care has improved.', 'Some effects of a policy may be invisible in the figures that the policy produces.', 'The studies have proved that surgeons avoided very ill patients in order to protect their rates.'], answer: ['A', 'B'],
  explanation: {
    steps: ['A: sentence 7. B: sentence 4.', 'C turns "consistent with" into "proved."'],
    fastMethod: 'Check the strength of each verb: "not by themselves proof", "may be", "have proved".',
    takeaway: '"Consistent with" never means "proves".'
  },
  choiceExplanations: {
    A: 'Correct. The same result would appear if surgeons were "merely more selective."',
    B: 'Correct. A declined patient "leaves no trace in the statistics."',
    C: 'Wrong. Too strong. The patterns are only "consistent with such avoidance."'
  },
  likelyMistakeTags: ['RC scope/extreme answer', 'RC detail misread'], targetTimeSec: 105
},
{
  id: 'Q-RC-0067', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-13',
  stem: 'In the phrase "sentences of conspicuous art," the word "art" most nearly means',
  choices: ['painting', 'craftsmanship put to deliberate use', 'talent that needs no training or effort', 'emotional honesty', 'obscurity'], answer: 'B',
  explanation: {
    steps: ['The heroines claim to be artless, that is, simple and unplanned.', 'Their sentences contradict the claim, so "art" means skillful contrivance.'],
    fastMethod: '"Contradiction" tells you that art is the opposite of artlessness.',
    takeaway: 'If the passage sets two words against each other, define one as the opposite of the other.'
  },
  choiceExplanations: {
    A: 'Wrong. The literal sense does not fit sentences.',
    B: 'Correct. It is the opposite of the "artlessness" that the heroines claim.',
    C: 'Wrong. Reversed. Natural expression is what they claim, not what the sentences show.',
    D: 'Wrong. Reversed. The art is what makes their honesty doubtful.',
    E: 'Wrong. Out of scope. Nothing suggests that the sentences are hard to follow.'
  },
  likelyMistakeTags: ['Vocab nuance'], targetTimeSec: 70
},
{
  id: 'Q-RC-0068', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 3, trap: false, trapType: null, passageId: 'P-RC-13',
  stem: 'The first sentence of the passage functions primarily to',
  choices: ['present a common view that the rest of the passage complicates', 'state the thesis that the author goes on to defend', 'describe a weakness of the novel in letters', 'give an example of a novel in which a letter deceives its reader', 'explain why the novel in letters declined'], answer: 'A',
  explanation: {
    steps: ['"Usually" marks a common opinion.', '"But" in the next sentence adds what that opinion leaves out.'],
    fastMethod: '"Usually…But" is the common-view-then-correction pattern.',
    takeaway: '"Usually", "often" and "commonly" at the start signal that a turn is coming.'
  },
  choiceExplanations: {
    A: 'Correct. "Usually praised for its immediacy" is followed by "But a letter is also…calculated."',
    B: 'Wrong. The author\'s point is that immediacy is only half of the story.',
    C: 'Wrong. Immediacy is presented as a reason for praise.',
    D: 'Wrong. No particular novel is discussed, and deception comes in later.',
    E: 'Wrong. The decline is mentioned only in the last sentence and is not explained.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 65
},
{
  id: 'Q-RC-0069', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-13',
  stem: 'The last sentence of the passage implies which of the following about the decline of the novel in letters?',
  choices: ['It occurred because readers could no longer trust the narrators of such novels.', 'It left novelists unable to portray characters who deceive one another.', 'It was regretted by the best practitioners of the form.', 'It brought a gain in reliability at the cost of a distinctive resource.', 'It made novels more immediate than they had been before.'], answer: 'D',
  explanation: {
    steps: ['The sentence has two halves: gained…; lost….', 'The answer must keep both and must not add a cause.'],
    fastMethod: 'Match gain and loss, and reject anything that explains why.',
    takeaway: '"When X happened" gives the time, not the reason.'
  },
  choiceExplanations: {
    A: 'Wrong. Out of scope. No cause is given.',
    B: 'Wrong. Too extreme. What was lost was one way of making trust the subject.',
    C: 'Wrong. Out of scope. Their opinion is not reported.',
    D: 'Correct. The novel "gained narrators who could be trusted" and "lost a way of making trust itself the subject."',
    E: 'Wrong. Reversed. Immediacy was the strength of the older form.'
  },
  likelyMistakeTags: ['RC scope/extreme answer', 'RC detail misread'], targetTimeSec: 90
},
{
  id: 'Q-RC-0070', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-14',
  stem: 'It can be inferred from the passage that, in a beam cut from a very old tree, a sample taken from the outermost ring would',
  choices: ['give a date later than the one on which the tree was felled', 'give the same date as a sample taken from the center', 'give the date on which the beam was put to use', 'be less suitable for radiocarbon dating than a sample taken from the center of the beam', 'give a date closer to the felling of the tree than a sample from the center would'], answer: 'E',
  explanation: {
    steps: ['Radiocarbon dates the formation of a ring.', 'The outer rings are the last to form, so they are the closest to the felling.'],
    fastMethod: 'Center = oldest, bark side = youngest.',
    takeaway: 'Apply the rule in sentence 1 to the new case, one step at a time.'
  },
  choiceExplanations: {
    A: 'Wrong. Impossible: no ring forms after felling.',
    B: 'Wrong. Each ring dates from its own formation.',
    C: 'Wrong. Half-right. The timber may have been used long after felling.',
    D: 'Wrong. Reversed. The center is the source of the error.',
    E: 'Correct. The outermost ring is the last one formed, so it is nearest to the felling.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC detail misread'], targetTimeSec: 85
},
{
  id: 'Q-RC-0071', section: 'verbal', domain: 'rc', subtopic: 'rc-detail-inference', format: 'rc-multi', difficulty: 5, trap: false, trapType: null, passageId: 'P-RC-14',
  stem: 'According to the passage, dating charcoal from which of the following would tend to give a result earlier than the time of the fire? Select all that apply.',
  choices: ['A fire made from beams taken out of a building that had been abandoned for two centuries', 'A fire made from shoots that had sprouted earlier in the same year', 'A fire made from the core of a very old tree felled the day before'], answer: ['A', 'C'],
  explanation: {
    steps: ['Ask of each: how long before the fire did the wood form?', 'A: more than two centuries. B: months. C: the age of the tree.'],
    fastMethod: 'Ignore when the tree was cut and ask when the rings grew.',
    takeaway: 'There are two sources of error: old rings and reused timber. Either one is enough.'
  },
  choiceExplanations: {
    A: 'Correct. This is salvaged timber: the rings formed long before the fire.',
    B: 'Wrong. Such shoots formed only months before, like the twigs that archaeologists prefer.',
    C: 'Correct. The core rings formed centuries before the fire, however recent the felling.'
  },
  likelyMistakeTags: ['RC detail misread', 'Logic/argument structure'], targetTimeSec: 100
},
{
  id: 'Q-RC-0072', section: 'verbal', domain: 'rc', subtopic: 'rc-tone-function', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-RC-14',
  stem: 'The author notes that "the charcoal is seldom the younger" primarily to',
  choices: ['suggest that seeds and twigs are preserved better than charcoal', 'admit that charcoal is sometimes more accurate than seeds', 'support the view that charcoal, when it errs, tends to err in one direction', 'cast doubt on the practice of comparing samples from one hearth', 'show that most hearths were used for only a short time'], answer: 'C',
  explanation: {
    steps: ['The old-wood effect makes charcoal look too old, never too young.', 'If the effect is real, charcoal should come out older than seeds from the same fire, and it does.'],
    fastMethod: '"Seldom the younger" = "usually the same or older".',
    takeaway: 'Unpack a negative phrase into a positive one before you look at the choices.'
  },
  choiceExplanations: {
    A: 'Wrong. Out of scope. Preservation is not discussed.',
    B: 'Wrong. A misreading of "seldom." The point is about which date is earlier.',
    C: 'Correct. Charcoal dates come out the same or older, as the old-wood effect predicts.',
    D: 'Wrong. Reversed. The comparison is used as evidence.',
    E: 'Wrong. Out of scope. How long the hearths were used is not mentioned.'
  },
  likelyMistakeTags: ['Vocab nuance', 'Logic/argument structure'], targetTimeSec: 85
},
{
  id: 'Q-RC-0073', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-09',
  stem: 'Which of the following, if true, most seriously weakens the historians\' conclusion?',
  choices: ['Glass vessels were more expensive than pottery both before and after 900.', 'Written records mention several wars in the region between 800 and 1000.', 'Some glass vessels made in the southern cities before 900 reached towns that were much farther from those cities than Tavrel was.', 'Layers from after 900 at Tavrel contain large amounts of metalwork and cloth made in the southern cities.', 'The southern cities produced fewer kinds of glass vessels before 900 than after it.'], answer: 'D',
  explanation: {
    steps: ['Conclusion: war cut off trade with the southern cities.', 'If other goods from those cities continued to arrive, the trade was not cut off, whatever happened to the glass.'],
    fastMethod: 'The conclusion is about all trade, but the evidence is about glass only. Attack that gap.',
    takeaway: 'Compare the scope of the evidence (glass) with the scope of the conclusion (trade).'
  },
  choiceExplanations: {
    A: 'Wrong. A price that did not change cannot explain a change in imports.',
    B: 'Wrong. If anything this makes a war at that time more likely.',
    C: 'Wrong. Out of scope. It says nothing about the time after 900 or about Tavrel.',
    D: 'Correct. If other southern goods kept arriving, trade with those cities had not been cut off.',
    E: 'Wrong. The variety of glass made in the south does not explain why it stopped reaching Tavrel.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 100
},
{
  id: 'Q-RC-0074', section: 'verbal', domain: 'rc', subtopic: 'rc-argument', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-09',
  stem: 'The historians\' argument depends on assuming which of the following?',
  choices: ['The scarcity of imported glass after 900 was not due to a fall in local demand for it.', 'Before 900, Tavrel had no regular trade with any cities except those that lay to the south of it.', 'No glass vessels were ever made at Tavrel itself.', 'Tavrel was itself one of the parties to the war.', 'Trade with the southern cities resumed once the war was over.'], answer: 'A',
  explanation: {
    steps: ['Evidence: imports of glass stopped. Conclusion: war stopped the trade.', 'The argument needs other explanations to be false. Loss of demand is one of them.'],
    fastMethod: 'Negation test: if people had simply lost interest, would the conclusion still follow? No.',
    takeaway: 'Assumptions often rule out one rival cause. Negate each choice and see whether the argument collapses.'
  },
  choiceExplanations: {
    A: 'Correct. If people had just stopped wanting it, imports would fall with no war at all.',
    B: 'Wrong. Too strong. Other trade could exist without affecting the argument.',
    C: 'Wrong. Too strong. Local glass made before 900 as well would not harm the argument.',
    D: 'Wrong. Not needed. A war between others could also block trade.',
    E: 'Wrong. Out of scope. The conclusion says nothing about later years.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 105
},
{
  id: 'Q-RC-0075', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 5, trap: false, trapType: null, passageId: 'P-ARG-10',
  stem: 'In the argument, the two portions in boldface play which of the following roles?',
  choices: ['The first is a finding that the argument disputes; the second is the reason for disputing it.', 'The first is evidence for the main conclusion of the argument; the second is that conclusion.', 'The first is an assumption shared by planners; the second is a rejection of that assumption.', 'The first is a finding that has been used to support a position; the second is the author\'s judgment of that position.', 'The first is a position that the author opposes; the second is evidence against that position.'], answer: 'D',
  explanation: {
    steps: ['First: a result of studies, which the author accepts.', '"Some observers conclude" uses that result.', 'Second: the author rejects their conclusion. The reason follows after "for".'],
    fastMethod: 'Label each part: fact or opinion, and whose? First = fact used by the other side. Second = the author\'s opinion.',
    takeaway: 'An author can accept a fact and still reject the conclusion that others draw from it.'
  },
  choiceExplanations: {
    A: 'Wrong. The finding is accepted. The conclusion drawn from it is what the argument disputes.',
    B: 'Wrong. Half-right. The second is the author\'s conclusion, but the first supports the opposing view.',
    C: 'Wrong. The planners\' assumption is in the first sentence. The boldface finding contradicts it.',
    D: 'Correct. Observers use the finding to call widening pointless, and the author says that this does not follow.',
    E: 'Wrong. The first is a finding, not a position, and the second is a judgment, not evidence.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 120
},
{
  id: 'Q-RC-0076', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-10',
  stem: 'The answer to which of the following questions would be most useful in evaluating the author\'s argument?',
  choices: ['How much did it cost to widen the highways in the studies?', 'Do most drivers know that widened highways soon become crowded again?', 'Did the additional drivers gain something by using the widened road, or merely move from routes that had served them equally well?', 'How long had planners assumed that widening would shorten commutes?', 'Were the highways in the studies all equally crowded before they were widened, or were some of them a good deal more crowded than others?'], answer: 'C',
  explanation: {
    steps: ['The author\'s reason: more people carried = a benefit.', 'That holds only if the extra drivers are better off than they were on their old routes.'],
    fastMethod: 'Find the reason, then ask what would make it fail.',
    takeaway: 'A good evaluation question has one answer that helps the argument and one that hurts it.'
  },
  choiceExplanations: {
    A: 'Wrong. Cost matters to a budget, but the argument is about whether there is any benefit.',
    B: 'Wrong. What drivers know does not change whether they benefit.',
    C: 'Correct. If they gained nothing, carrying more people is not a real benefit and the argument loses its reason.',
    D: 'Wrong. Out of scope. The history of the assumption does not affect the argument.',
    E: 'Wrong. The author accepts that the traffic became as slow as before; the claim is about the number of people carried.'
  },
  likelyMistakeTags: ['Logic/argument structure', 'RC scope/extreme answer'], targetTimeSec: 110
},
{
  id: 'Q-RC-0077', section: 'verbal', domain: 'rc', subtopic: 'rc-argument-advanced', format: 'rc-single', difficulty: 4, trap: false, trapType: null, passageId: 'P-ARG-11',
  stem: 'Which of the following, if true, does most to resolve the apparent discrepancy?',
  choices: ['The total amount of money invested in the country rose last year, as did the number of people who held investments with more than one company.', 'Many investors moved their money to companies whose fees, though lower than before, were still well above those of other companies.', 'Some companies lowered their fees by a larger percentage than others did.', 'Most investors did not know that fees had been lowered.', 'Investment companies in neighboring countries raised their fees last year.'], answer: 'B',
  explanation: {
    steps: ['The overall average is weighted by where the money is.', 'If money moves to expensive companies, the weighted average can rise although each fee falls.', 'Example: fees of 1% and 3% with equal money average 2%. Cut them to 0.9% and 2.8% with 90% of the money in the second: about 2.6%.'],
    fastMethod: 'Every part falls but the whole rises → the mix changed.',
    takeaway: 'When group averages and the overall average disagree, look for a shift in the weights.'
  },
  choiceExplanations: {
    A: 'Wrong. More money and more investors do not raise the average fee per dollar if every company charges less.',
    B: 'Correct. A shift toward the high-fee companies can raise the overall average even while every company\'s fee falls.',
    C: 'Wrong. Unequal cuts are still cuts, so the average falls if money stays where it was.',
    D: 'Wrong. What investors know does not change what they pay.',
    E: 'Wrong. Out of scope. The figures are for this country\'s companies and investors.'
  },
  likelyMistakeTags: ['Logic/argument structure'], targetTimeSec: 100
}
);
