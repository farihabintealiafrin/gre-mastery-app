/* words-10.js — Harmful, Beneficial, Sad, Happy, Ordinary, Unusual */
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

GRE.addWords('Harmful and corrupt', `
deleterious|adj|causing harm or damage|-|Lack of sleep has deleterious effects on recall.|harmful, damaging, detrimental|beneficial, salutary||
detrimental|adj|tending to cause harm|-|Skipping review is detrimental to retention.|harmful, damaging, deleterious|beneficial, advantageous||
noxious|adj|harmful, poisonous or very unpleasant|-|Noxious fumes filled the tunnel.|poisonous, toxic, harmful|harmless, innocuous||
noisome|adj|having an extremely offensive smell; harmful|-|A noisome odor came from the drain.|foul, fetid, stinking|fragrant, pleasant||
insidious|adj|proceeding in a gradual, subtle way but with harmful effects|-|Fatigue is insidious; you notice it only when scores drop.|stealthy, subtle, treacherous|open, overt||
baneful|adj|harmful or destructive|-|The baneful influence of gossip split the team.|harmful, destructive, pernicious|beneficial, wholesome||
injurious|adj|causing or likely to cause damage|-|Smoking is injurious to health.|harmful, damaging, detrimental|harmless, beneficial||
malignant|adj|evil in nature; (of a disease) spreading and dangerous|-|The malignant tumor had spread to the lungs.|harmful, malevolent, cancerous|benign, harmless||
corrupt|adj|having or showing a willingness to act dishonestly for gain|-|Corrupt officials took a cut of every contract.|dishonest, venal, crooked|honest, upright||
depraved|adj|morally corrupt; wicked|-|The novel's depraved villain shocked readers.|corrupt, wicked, degenerate|moral, virtuous||strong
debauched|adj|indulging in sensual pleasures to excess|-|The debauched prince ignored his duties.|dissolute, dissipated, degenerate|virtuous, chaste||
dissolute|adj|lax in morals; self-indulgent|-|A dissolute youth gave way to a disciplined career.|debauched, profligate, wanton|virtuous, upright||
degenerate|adj|having lost normal qualities; morally corrupt|-|The critics called the art degenerate; history disagreed.|corrupt, depraved, debased|moral, upright||
nefarious|adj|wicked or criminal|-|The hackers had nefarious plans for the data.|wicked, villainous, criminal|good, honorable||strong
heinous|adj|utterly odious or wicked|-|The heinous crime shocked the nation.|atrocious, monstrous, wicked|admirable, good||very strong
iniquitous|adj|grossly unfair or morally wrong|-|The iniquitous tax fell hardest on the poor.|wicked, unjust, sinful|just, fair||
turpitude|n|depravity; wickedness|-|He was dismissed for moral turpitude.|depravity, wickedness, corruption|virtue, morality||
peccadillo|n|a small, relatively unimportant sin|0|Being late once is a peccadillo, not a crime.|minor offense, lapse, misdemeanor|crime, atrocity||mild
venial|adj|minor and pardonable (of a sin or fault)|0|Forgetting a birthday is a venial fault.|pardonable, forgivable, minor|mortal, unforgivable||mild
culpable|adj|deserving blame|-|The driver was found culpable for the crash.|blameworthy, guilty, responsible|blameless, innocent|L. culpa = fault|
reprobate|n|an unprincipled person|-|The reprobate stole from his own charity.|scoundrel, rogue, villain|saint||
miscreant|n|a person who behaves badly or unlawfully|-|Police caught the miscreants who vandalized the school.|wrongdoer, criminal, villain|||
`);

GRE.addWords('Beneficial and wholesome', `
salutary|adj|producing good effects, often through something unpleasant|+|A low mock score can be a salutary wake-up call.|beneficial, advantageous, helpful|harmful, detrimental|L. salus = health|
salubrious|adj|health-giving; pleasant|+|The salubrious mountain air helped his recovery.|healthy, wholesome, invigorating|unhealthy, noxious||
benign|adj|gentle and kind; not harmful|+|Fortunately, the tumor was benign.|harmless, kindly, mild|malignant, harmful||
innocuous|adj|not harmful or offensive|0|The innocuous question turned out to be a trap.|harmless, inoffensive, safe|harmful, noxious||
efficacious|adj|producing the intended result|+|The efficacious drug cut recovery time in half.|effective, successful, potent|ineffective, futile||
efficacy|n|the ability to produce a desired result|+|Trials tested the efficacy of the vaccine.|effectiveness, power, potency|inefficacy||
propitious|adj|giving or indicating a good chance of success|+|Low rates made it a propitious time to buy.|favorable, auspicious, advantageous|unfavorable, inauspicious||
auspicious|adj|conducive to success; favorable|+|The project had an auspicious start.|promising, favorable, propitious|ominous, inauspicious||
providential|adj|occurring at a favorable time; lucky|+|A providential delay meant they missed the storm.|fortunate, lucky, timely|unlucky, unfortunate||
fortuitous|adj|happening by chance (often, but not necessarily, lucky)|0|Their meeting was fortuitous: both missed the same train.|accidental, chance, unplanned|planned, intentional||
expedient|adj|convenient and practical, though possibly improper|0|It was expedient, but not ethical, to hide the defect.|convenient, advantageous, pragmatic|inexpedient, impractical||
pragmatic|adj|dealing with things practically rather than theoretically|+|A pragmatic plan focuses on the most frequent errors.|practical, realistic, sensible|idealistic, impractical||
advantageous|adj|creating favorable conditions|+|Early review is advantageous for retention.|beneficial, favorable, helpful|disadvantageous, harmful||
conducive|adj|making a certain outcome likely|+|A quiet room is conducive to focus.|favorable, helpful, beneficial|unfavorable, detrimental||
restorative|adj|having the ability to restore health or strength|+|A restorative nap before the mock helped.|reviving, healing, therapeutic|debilitating||
`);

GRE.addWords('Sad and gloomy', `
morose|adj|sullen and ill-tempered|-|The morose fans left before the final whistle.|sullen, gloomy, glum|cheerful, jovial||
lugubrious|adj|looking or sounding sad and dismal|-|The lugubrious music made the film feel longer.|mournful, gloomy, doleful|cheerful, merry||exaggerated
doleful|adj|expressing sorrow; mournful|-|The puppy gave a doleful look.|mournful, woeful, sorrowful|joyful, cheerful|L. dolere = grieve|
dolorous|adj|feeling or expressing great sorrow|-|A dolorous lament closed the opera.|sorrowful, mournful, doleful|joyful||
melancholy|n|a deep, long-lasting sadness|-|A quiet melancholy runs through her poems.|sadness, sorrow, gloom|happiness, joy||
disconsolate|adj|unhappy and unable to be comforted|-|The disconsolate player sat alone after the loss.|inconsolable, heartbroken, dejected|cheerful, contented||strong
dejected|adj|sad and depressed|-|He looked dejected after the mock.|downcast, despondent, crestfallen|elated, cheerful||
despondent|adj|in low spirits from loss of hope|-|After three rejections, she grew despondent.|hopeless, dejected, disconsolate|hopeful, cheerful||
crestfallen|adj|sad and disappointed|-|The crestfallen chef watched the critic leave.|dejected, disappointed, downcast|elated, delighted||
forlorn|adj|pitifully sad and abandoned|-|A forlorn dog waited at the gate.|lonely, wretched, abandoned|cheerful, cared for||
woebegone|adj|sad or miserable in appearance|-|The woebegone tourists had lost their passports.|miserable, forlorn, wretched|cheerful||
saturnine|adj|slow and gloomy; sardonic|-|The saturnine professor rarely smiled.|gloomy, morose, sullen|cheerful, sunny||
dour|adj|severe or gloomy in manner|-|The dour inspector found fault with everything.|stern, severe, sullen|cheerful, friendly||
elegiac|adj|expressing sorrow, often for the past|0|The film takes an elegiac view of village life.|mournful, nostalgic, sorrowful|joyful||
plaintive|adj|sounding sad and mournful|0|The plaintive song of the bird echoed in the valley.|mournful, sorrowful, wistful|cheerful, joyful||
wistful|adj|having a feeling of vague longing|0|She gave a wistful look at the old photos.|nostalgic, longing, yearning|content||
maudlin|adj|self-pityingly or tearfully sentimental|-|The maudlin speech embarrassed everyone.|sentimental, mawkish, tearful|unsentimental||
mawkish|adj|sentimental in an exaggerated way|-|The ending was too mawkish for the critics.|sentimental, maudlin, schmaltzy|unsentimental||
`);

GRE.addWords('Happy and cheerful', `
jovial|adj|cheerful and friendly|+|The jovial host told stories all evening.|cheerful, jolly, genial|morose, gloomy||
jocular|adj|fond of joking|+|His jocular manner relaxed the nervous students.|humorous, playful, witty|serious, solemn||
jocund|adj|cheerful and lighthearted|+|A jocund crowd filled the market.|merry, cheerful, jovial|gloomy||literary
buoyant|adj|cheerful and optimistic; able to float|+|Buoyant demand lifted share prices.|cheerful, upbeat, lively|depressed, gloomy||
elated|adj|ecstatically happy|+|She was elated by her 167 in Verbal.|ecstatic, overjoyed, jubilant|dejected, despondent||strong
jubilant|adj|feeling or expressing great happiness and triumph|+|Jubilant fans poured onto the field.|triumphant, elated, exultant|dejected||strong
exultant|adj|triumphantly happy|+|The exultant team lifted the trophy.|jubilant, triumphant, elated|despondent||strong
euphoric|adj|intensely happy or confident|+|Euphoric investors ignored the warning signs.|ecstatic, elated, rapturous|depressed, miserable||
blithe|adj|happy without care; casually indifferent|0|His blithe dismissal of the risks worried us.|carefree, casual, careless|careful, concerned||
insouciant|adj|showing casual lack of concern|0|She walked into the exam with insouciant calm.|nonchalant, carefree, blithe|anxious, worried||
nonchalant|adj|appearing casually calm and relaxed|0|He tried to look nonchalant as the scores came out.|casual, cool, insouciant|anxious, concerned||
convivial|adj|friendly, lively and enjoyable|+|The study group had a convivial atmosphere.|sociable, jovial, festive|unfriendly, gloomy|L. con + vivere = live together|
gregarious|adj|fond of company; sociable|+|Gregarious students often learn well in groups.|sociable, outgoing, convivial|introverted, reclusive|L. grex = flock|
felicity|n|intense happiness; well-chosen expression|+|The felicity of her phrasing impressed the graders.|happiness, bliss, aptness|unhappiness, misery||
halcyon|adj|denoting a past period that was idyllically happy|+|He recalled the halcyon days of college.|idyllic, golden, peaceful|turbulent, troubled||
mirth|n|amusement expressed in laughter|+|The joke drew mirth from the audience.|merriment, glee, amusement|gloom, sadness||
levity|n|humor or lack of seriousness|0|A moment of levity eased the tension.|humor, frivolity, lightness|gravity, seriousness|L. levis = light|
`);

GRE.addWords('Ordinary and trite', `
banal|adj|so lacking in originality as to be boring|-|The essay's banal examples earned a 4, not a 5.|trite, hackneyed, commonplace|original, fresh||
trite|adj|overused and consequently of little import|-|"Hard work pays off" is true but trite.|hackneyed, banal, clichéd|original, fresh||
hackneyed|adj|lacking significance through overuse|-|The hackneyed plot borrowed every twist.|trite, banal, stale|original, novel||
platitude|n|a remark used too often to be interesting|-|The speech was a string of platitudes.|cliché, truism, commonplace|insight||
bromide|n|a trite and unoriginal remark meant to soothe|-|"Everything happens for a reason" is a bromide.|platitude, cliché, truism|||
insipid|adj|lacking flavor, vigor or interest|-|The insipid soup needed salt.|bland, tasteless, dull|flavorful, interesting||
vapid|adj|offering nothing stimulating; dull|-|The vapid conversation was about the weather.|insipid, dull, bland|interesting, stimulating||
prosaic|adj|lacking poetic beauty; ordinary|0|The prosaic truth was that the bus was late.|ordinary, mundane, unimaginative|imaginative, poetic||
mundane|adj|lacking interest; dull; of this world|0|He handled the mundane tasks so she could focus.|ordinary, everyday, humdrum|extraordinary, exciting||
pedestrian|adj|lacking inspiration; dull|-|The pedestrian prose made a thrilling event sound dull.|dull, uninspired, plodding|imaginative, exciting||
quotidian|adj|of or occurring every day; ordinary|0|The painter loved quotidian scenes: kitchens, buses, markets.|daily, everyday, mundane|extraordinary, rare||
humdrum|adj|lacking excitement; monotonous|-|A humdrum job left her energy for evening study.|dull, boring, monotonous|exciting, interesting||
stereotyped|adj|oversimplified and conventional|-|The film offered stereotyped characters.|clichéd, formulaic, conventional|original, nuanced||
derivative|adj|imitative of the work of another|-|Critics found the album derivative.|imitative, unoriginal, copied|original, innovative||
conventional|adj|based on what is generally done|0|The conventional method works but takes longer.|traditional, standard, orthodox|unconventional, unorthodox||
orthodox|adj|conforming to accepted beliefs|0|Her orthodox approach followed the textbook exactly.|conventional, traditional, standard|unorthodox, heterodox|Gk. orthos + doxa = right opinion|
`);

GRE.addWords('Unusual and original', `
anomaly|n|something that deviates from what is standard|0|The one low score was an anomaly.|aberration, irregularity, oddity|norm, rule||
anomalous|adj|deviating from what is standard|0|The anomalous result was traced to a broken sensor.|abnormal, atypical, irregular|normal, typical||
aberration|n|a departure from what is normal|0|The loss was an aberration in a winning season.|anomaly, deviation, irregularity|norm||
aberrant|adj|departing from an accepted standard|-|Aberrant behavior triggered the security alert.|deviant, abnormal, anomalous|normal, typical||
idiosyncratic|adj|peculiar to an individual|0|His idiosyncratic spelling made the notes hard to read.|distinctive, peculiar, quirky|common, standard||
eccentric|adj|unconventional and slightly strange|0|The eccentric inventor wore two watches.|unconventional, odd, quirky|conventional, ordinary||
singular|adj|exceptional; unusual; single|+|A singular talent comes along once a generation.|remarkable, unique, extraordinary|ordinary, common||
unorthodox|adj|contrary to what is usual or traditional|0|Her unorthodox method solved the problem in half the time.|unconventional, heterodox, irregular|orthodox, conventional||
heterodox|adj|not conforming to accepted standards|0|His heterodox economics were ignored for years.|unorthodox, dissenting, heretical|orthodox||
outlandish|adj|bizarre or unfamiliar|-|The outlandish claim was easy to disprove.|bizarre, strange, weird|ordinary, normal||
bizarre|adj|very strange or unusual|0|A bizarre bug only appeared on Tuesdays.|strange, odd, outlandish|normal, ordinary||
atypical|adj|not representative of a type|0|The atypical week skewed the average.|unusual, anomalous, unrepresentative|typical, representative||
recherché|adj|rare, exotic or obscure|0|The menu was full of recherché ingredients.|exotic, rare, obscure|common, ordinary||
sui generis|adj|unique; in a class by itself|0|The case was sui generis, so precedent did not apply.|unique, distinctive, one of a kind|ordinary||
inimitable|adj|so good or unusual as to be impossible to copy|+|Her inimitable style made the column famous.|unique, matchless, incomparable|ordinary, common||
seminal|adj|strongly influencing later developments|+|A seminal 1970s paper founded the field.|influential, formative, groundbreaking|derivative, minor||
avant-garde|adj|new and experimental, especially in art|0|The avant-garde gallery showed sound sculptures.|experimental, innovative, cutting-edge|traditional, conservative||
`);
