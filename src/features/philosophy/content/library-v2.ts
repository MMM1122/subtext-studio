import type { Concept, FrameworkId, L } from "../types";
import { l } from "./l";

/**
 * Architecture of Thought additions to each framework: central question, original
 * texts, further core concepts and counterarguments (replies to the criticisms).
 * Counterarguments are labelled interpretations — defences that have been or could
 * be offered, not the author's words.
 */
export interface LibraryAdditions {
  centralQuestion: L;
  originalTexts: { title: L; note: L; sourceId?: string }[];
  concepts: Concept[];
  counterarguments: { criticism: L; reply: L }[];
}

const k = (en: string, zh: string, den: string, dzh: string, voice: Concept["voice"] = "author"): Concept => ({ term: l(en, zh), definition: l(den, dzh), voice });
const ca = (cen: string, czh: string, ren: string, rzh: string) => ({ criticism: l(cen, czh), reply: l(ren, rzh) });

export const LIBRARY_V2: Record<FrameworkId, LibraryAdditions> = {
  schopenhauer: {
    centralQuestion: l("How can individuals become less dominated by endless desire?", "个人如何才能不再被无尽的欲望所支配？"),
    originalTexts: [
      { title: l("The World as Will and Representation, vol. 1 (1818/1819)", "《作为意志和表象的世界》第一卷（1818/1819）"), note: l("Book IV on the affirmation and denial of the will; Book III on aesthetic contemplation. Public-domain translation available.", "第四篇论意志的肯定与否定；第三篇论审美静观。有公版译本。"), sourceId: "gut-wwr1" },
      { title: l("On the Basis of Morality (1840)", "《论道德的基础》（1840）"), note: l("Compassion as the foundation of ethics.", "以同情为伦理的基础。") },
    ],
    concepts: [
      k("Pessimism", "悲观主义", "The thesis that existence, as an expression of blind will, contains more suffering than satisfaction.", "认为存在作为盲目意志的表现，所含痛苦多于满足。"),
      k("Freedom from desire", "摆脱欲望", "Not satisfaction of desire but its quieting — temporarily in art, more lastingly in resignation.", "不是满足欲望而是使之平息——在艺术中是暂时的，在弃绝中更持久。"),
    ],
    counterarguments: [
      ca("Pessimism is a temperament, not an argument.", "悲观主义是一种气质，而非论证。", "Defenders reply that the asymmetry claim (pain is felt positively, satisfaction negatively) is an argument that can be assessed on its own terms (cf. Janaway).", "辩护者回应：不对称主张（痛苦被积极地感受，满足只是消极的）是可以按其自身标准评估的论证（参见贾纳维）。"),
      ca("Denial of the will is self-undermining: it needs willing to deny willing.", "意志的否定是自我拆解的：否定意志本身需要意志。", "Schopenhauer presents denial as something that happens through knowledge, not as an act of will — a reply critics find hard to make precise.", "叔本华把否定描述为通过认识而发生，而非意志行为——批评者认为这一回应难以精确化。"),
    ],
  },
  nietzsche: {
    centralQuestion: l("How can individuals create values and affirm life rather than merely inherit existing values?", "个人如何才能创造价值、肯定生命，而不只是继承既有价值？"),
    originalTexts: [
      { title: l("Thus Spoke Zarathustra (1883–85)", "《查拉图斯特拉如是说》（1883–85）"), note: l("Philosophical literature: speeches of a persona, including 'On the Three Metamorphoses'.", "哲学文学：一个文学人物的演说，包括《论三种变形》。"), sourceId: "gut-zarathustra" },
      { title: l("The Gay Science (1882; Book V 1887)", "《快乐的科学》（1882；第五卷1887）"), note: l("§125 'the madman' (death of God); §341 eternal recurrence as a thought experiment.", "第125节“疯子”（上帝之死）；第341节作为思想实验的永恒轮回。"), sourceId: "gut-gayscience" },
      { title: l("Beyond Good and Evil (1886)", "《善恶的彼岸》（1886）"), note: l("Critique of dogmatic philosophy and morality.", "对独断哲学与道德的批判。"), sourceId: "gut-bge" },
      { title: l("On the Genealogy of Morality (1887)", "《论道德的谱系》（1887）"), note: l("Three essays; the Third asks what ascetic ideals mean and closes (§28) on suffering and meaning.", "三篇论文；第三篇追问禁欲理想意味着什么，并以苦难与意义作结（第28节）。"), sourceId: "gut-genealogy" },
    ],
    concepts: [
      k("Self-overcoming", "自我超越", "Life's tendency to surpass its present form; for persons, reshaping one's drives into a style.", "生命超越自身当前形态的倾向；对个人而言，是把自身冲动塑造成一种风格。"),
      k("Revaluation of values", "价值重估", "Questioning the value of inherited values themselves — asking what they have done for or against life.", "追问既有价值本身的价值——它们对生命起了促进还是阻碍作用。"),
      k("Three metamorphoses", "三种变形", "Camel (bearing values), lion (saying 'no'), child (a new beginning, a sacred 'yes'). Spoken by Zarathustra.", "骆驼（背负价值）、狮子（说“不”）、孩子（新的开始，神圣的“是”）。查拉图斯特拉之言。", "literary"),
      k("Ascetic ideal", "禁欲理想", "Ideals of self-denial that gave suffering a meaning at the cost of turning will against life (GM III).", "自我否定的理想，赋予苦难意义，代价是让意志转而反对生命（《谱系》第三篇）。"),
      k("Meaning of suffering", "苦难的意义", "Nietzsche's claim that the senselessness of suffering, not suffering itself, was the curse on humanity (GM III §28, paraphrase).", "尼采主张：笼罩人类的诅咒不是苦难本身，而是苦难的无意义（《谱系》第三篇第28节，转述）。"),
    ],
    counterarguments: [
      ca("Nietzsche's elitism licenses contempt for the weak.", "尼采的精英主义纵容对弱者的蔑视。", "Some readers (e.g. Kaufmann) argue his 'higher types' concern self-cultivation rather than political domination; others (Leiter) accept the anti-egalitarian reading but limit its scope.", "一些读者（如考夫曼）认为他的“更高类型”关乎自我修养而非政治支配；另一些（莱特）接受其反平等主义解读，但限定其范围。"),
      ca("Value creation is arbitrary: why are created values better than inherited ones?", "价值创造是任意的：为何创造的价值比继承的更好？", "A common reply: the criterion is whether values express and enhance life — itself contested, but not arbitrary.", "常见回应：标准在于价值是否表达并增强生命——这一标准本身有争议，但并不任意。"),
    ],
  },
  thoreau: {
    centralQuestion: l("What remains essential when socially constructed needs are removed?", "当社会建构的需求被去除后，什么仍是必不可少的？"),
    originalTexts: [
      { title: l("Walden; or, Life in the Woods (1854)", "《瓦尔登湖》（1854）"), note: l("Chapters 'Economy', 'Where I Lived, and What I Lived For', 'Solitude', 'Higher Laws'. Public domain.", "《经济篇》《我生活的地方；我为何生活》《寂寞》《更高的规律》等章。公版。"), sourceId: "gut-walden" },
      { title: l("Resistance to Civil Government (1849)", "《论公民的不服从》（1849）"), note: l("Conscience against unjust law.", "以良知对抗不义之法。") },
    ],
    concepts: [
      k("Solitude", "独处", "Chosen solitude as a condition for attention and self-knowledge — 'Solitude' chapter; never total isolation.", "被选择的独处，作为专注与自知的条件——见《寂寞》一章；从来不是完全的隔绝。"),
      k("Economic independence", "经济独立", "Reducing needs so that less of one's life is exchanged for money.", "减少需求，使生命中更少的部分被用来换取金钱。"),
      k("Social conformity", "社会从众", "'The mass of men lead lives of quiet desperation' — conformity to custom as unexamined living (Walden, 'Economy').", "“大多数人过着平静的绝望生活”——遵从习俗即未经审视的生活（《瓦尔登湖·经济篇》）。"),
    ],
    counterarguments: [
      ca("Thoreau's experiment depended on privilege: borrowed land, nearby family, short duration.", "梭罗的实验依赖特权：借来的土地、近旁的家人、短暂的时间。", "Defenders reply that Walden presents an experiment and a way of attending, not a template for everyone (cf. Cavell).", "辩护者回应：《瓦尔登湖》呈现的是一次实验与一种关注方式，而非所有人的模板（参见卡维尔）。"),
      ca("His moralising condemns others' choices (Schulz, 'Pond Scum').", "他的说教谴责他人的选择（舒尔茨，《池塘浮渣》）。", "Others answer that the hectoring tone is self-address as much as accusation.", "另一些人回应：那种训诫语气既是指责，也是自我劝诫。"),
    ],
  },
  camus: {
    centralQuestion: l("Can individuals live fully without discovering an ultimate justification for existence?", "人能否在没有找到存在之终极理由的情况下充分地生活？"),
    originalTexts: [
      { title: l("The Myth of Sisyphus (1942)", "《西西弗神话》（1942）"), note: l("Still under copyright in many countries; read in a licensed edition.", "在许多国家仍受版权保护；请阅读正式授权版本。"), sourceId: "camus-myth" },
      { title: l("The Rebel (1951)", "《反抗者》（1951）"), note: l("Revolt, limits and solidarity.", "反抗、限度与团结。"), sourceId: "camus-rebel" },
    ],
    concepts: [
      k("Lucidity", "清醒", "Keeping the absurd in view — refusing both hope in a beyond and denial of the problem.", "让荒诞始终在视野中——既拒绝寄望彼岸，也拒绝否认问题。"),
      k("Absence of ultimate meaning", "终极意义的缺席", "The world offers no answer to the demand for meaning; this silence is not itself a meaning.", "世界不回应对意义的要求；这种沉默本身也不是一种意义。"),
    ],
    counterarguments: [
      ca("'One must imagine Sisyphus happy' is mere consolation.", "“应当想象西西弗是幸福的”只是安慰。", "Defenders read it as a claim about attitude, not outcome: scorn and lucidity transform the relation to fate, not fate itself.", "辩护者将其读作关于态度而非结果的主张：蔑视与清醒改变的是与命运的关系，而非命运本身。"),
      ca("Nagel: the absurd needs no heroic response; irony suffices.", "内格尔：荒诞不需要英雄式回应；反讽就够了。", "A Camusian reply: irony may be a form of revolt — the disagreement may be about tone more than substance.", "加缪式的回应：反讽本身可能就是一种反抗——分歧或许更多在于语调而非实质。"),
    ],
  },
  rand: {
    centralQuestion: l("How can individuals maintain independent judgment when society demands conformity?", "当社会要求从众时，个人如何保持独立判断？"),
    originalTexts: [
      { title: l("The Fountainhead (1943)", "《源泉》（1943）"), note: l("A novel: Roark, Keating, Toohey and Wynand are characters, not arguments. In copyright.", "一部小说：洛克、基廷、托黑、韦南德是人物，而非论证。受版权保护。"), sourceId: "ari-fountainhead" },
      { title: l("'The Objectivist Ethics' (1961), in The Virtue of Selfishness", "《客观主义伦理学》（1961），收于《自私的德性》"), note: l("Where Rand states rational egoism as a thesis.", "兰德在此将理性利己主义作为论点提出。") },
    ],
    concepts: [
      k("Independence", "独立", "Forming one's own judgments by one's own reasoning and acting on them.", "以自己的推理形成判断，并依此行动。"),
      k("Creativity", "创造力", "In the novel, the creator's original vision opposed to imitation and tradition.", "在小说中，创造者的原创构想与模仿和传统相对立。", "character"),
      k("External recognition", "外部认可", "The second-hander seeks others' approval; Roark is indifferent to it — the novel's key contrast.", "二手者追求他人的认可；洛克对此漠不关心——小说的关键对照。", "character"),
    ],
    counterarguments: [
      ca("Rational egoism ignores interdependence and need (Nozick, 'On the Randian Argument').", "理性利己主义忽视了相互依存与需要（诺齐克，《论兰德式论证》）。", "Defenders (e.g. Tara Smith) argue that Rand's egoism includes trade, friendship and benevolence when they serve one's rational interests.", "辩护者（如塔拉·史密斯）认为，兰德的利己主义包括有益于自身理性利益的交换、友谊与善意。"),
      ca("The novel's heroes are idealisations, not evidence.", "小说的英雄是理想化形象，而非证据。", "True — Rand presented them as ideals; the philosophical case must be made in the non-fiction.", "确实——兰德将其作为理想呈现；哲学论证必须在非虚构作品中给出。"),
    ],
  },
  maugham: {
    centralQuestion: l("What are the consequences of pursuing an internal calling at the expense of other aspects of life?", "以牺牲生活其他方面为代价去追随内在召唤，会带来什么后果？"),
    originalTexts: [
      { title: l("The Moon and Sixpence (1919)", "《月亮与六便士》（1919）"), note: l("A novel narrated by a writer about the painter Charles Strickland; public domain in the US.", "一部由作家讲述画家查尔斯·斯特里克兰的小说；在美国属公版。"), sourceId: "gut-moon" },
      { title: l("The Summing Up (1938)", "《总结》（1938）"), note: l("Maugham's own reflections on art and life.", "毛姆本人对艺术与生活的反思。"), sourceId: "maugham-summing-up" },
    ],
    concepts: [
      k("Inner calling", "内在召唤", "An urge experienced as necessity — Strickland says he 'has to paint'.", "被体验为必然的冲动——斯特里克兰说他“不得不画”。", "character"),
      k("Obsession", "执念", "Single-minded absorption that overrides other commitments; the novel withholds a verdict on it.", "压倒其他承诺的专注；小说对此不下定论。", "narrator"),
      k("Social responsibility", "社会责任", "Obligations to spouse, children and community that the calling disregards.", "被召唤所忽视的、对配偶、子女与社群的义务。", "interpretation"),
    ],
    counterarguments: [
      ca("The novel romanticises cruelty in the name of genius.", "小说以天才之名美化残忍。", "Others note that the narrator's irony and the suffering of Blanche and Amy keep the costs visible; the reader is not told to admire.", "另一些人指出，叙述者的反讽以及布兰奇与艾米的痛苦让代价始终可见；读者并未被要求去钦佩。"),
      ca("Strickland is a thin caricature of Gauguin.", "斯特里克兰只是高更的单薄漫画。", "The novel is loosely inspired by Gauguin, not a biography; its interest is the moral question rather than historical accuracy.", "小说只是松散地受高更启发，并非传记；其价值在于道德问题而非历史准确。"),
    ],
  },
};
