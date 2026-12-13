import type { EdgeBasis, EdgeKind, FrameworkId, NodeKind } from "../types";

export interface SeedNode {
  id: string;
  kind: NodeKind;
  title: string;
  titleZh: string;
  notes: string;
  notesZh: string;
  frameworkId?: FrameworkId;
  position: { x: number; y: number };
}

export interface SeedEdge {
  id: string;
  source: string;
  target: string;
  kind: EdgeKind;
  basis: EdgeBasis;
  note: string;
  noteZh: string;
}

const X = (i: number) => i * 270;

const n = (
  id: string,
  kind: NodeKind,
  title: string,
  titleZh: string,
  notes: string,
  notesZh: string,
  position: { x: number; y: number },
  frameworkId?: FrameworkId,
): SeedNode => ({ id: `seed-${id}`, kind, title, titleZh, notes, notesZh, position, frameworkId });

export const SEED_NODES: SeedNode[] = [
  // Philosophers / authors
  n("schopenhauer", "philosopher", "Arthur Schopenhauer", "叔本华", "German philosopher of will and pessimism (1788–1860).", "德国哲学家，意志与悲观主义（1788–1860）。", { x: X(0), y: 0 }, "schopenhauer"),
  n("nietzsche", "philosopher", "Friedrich Nietzsche", "尼采", "German philosopher of revaluation and affirmation (1844–1900).", "德国哲学家，价值重估与肯定（1844–1900）。", { x: X(1.2), y: 0 }, "nietzsche"),
  n("thoreau", "philosopher", "Henry David Thoreau", "梭罗", "American Transcendentalist essayist (1817–1862).", "美国超验主义散文家（1817–1862）。", { x: X(2.4), y: 0 }, "thoreau"),
  n("camus", "philosopher", "Albert Camus", "加缪", "French-Algerian writer of the absurd (1913–1960).", "法籍阿尔及利亚作家，荒诞（1913–1960）。", { x: X(3.6), y: 0 }, "camus"),
  n("rand", "philosopher", "Ayn Rand", "安·兰德", "Russian-American novelist and founder of Objectivism (1905–1982).", "俄裔美国小说家，客观主义创立者（1905–1982）。", { x: X(4.8), y: 0 }, "rand"),
  n("maugham", "philosopher", "W. Somerset Maugham", "毛姆", "British novelist and playwright (1874–1965). Novelist rather than philosopher.", "英国小说家、剧作家（1874–1965）。是小说家而非哲学家。", { x: X(6), y: 0 }, "maugham"),
  // Books
  n("wwr", "book", "The World as Will and Representation", "《作为意志和表象的世界》", "Treatise, 1818/19; expanded 1844.", "论著，1818/19；1844年增订。", { x: X(0), y: 150 }, "schopenhauer"),
  n("zarathustra", "book", "Thus Spoke Zarathustra", "《查拉图斯特拉如是说》", "Philosophical fiction, 1883–85. Speeches belong to the persona Zarathustra.", "哲学性虚构作品，1883–85。演说属于查拉图斯特拉这一人物。", { x: X(0.85), y: 150 }, "nietzsche"),
  n("gayscience", "book", "The Gay Science", "《快乐的科学》", "Aphoristic philosophy, 1882; Book V added 1887.", "格言体哲学，1882；1887年增补第五卷。", { x: X(1.6), y: 220 }, "nietzsche"),
  n("bge", "book", "Beyond Good and Evil", "《善恶的彼岸》", "Aphoristic philosophy, 1886.", "格言体哲学，1886。", { x: X(1.35), y: 300 }, "nietzsche"),
  n("walden", "book", "Walden", "《瓦尔登湖》", "Essay-memoir, 1854.", "随笔式回忆录，1854。", { x: X(2.4), y: 150 }, "thoreau"),
  n("myth", "book", "The Myth of Sisyphus", "《西西弗神话》", "Philosophical essay, 1942.", "哲学随笔，1942。", { x: X(3.6), y: 150 }, "camus"),
  n("fountainhead", "book", "The Fountainhead", "《源泉》", "Novel, 1943. Characters' beliefs are not identical to Rand's later philosophy.", "小说，1943。人物的信念不等同于兰德后期的哲学。", { x: X(4.8), y: 150 }, "rand"),
  n("moon", "book", "The Moon and Sixpence", "《月亮与六便士》", "Novel, 1919, loosely inspired by Paul Gauguin.", "小说，1919，部分灵感来自保罗·高更。", { x: X(6), y: 150 }, "maugham"),
  // Concepts
  n("will", "concept", "Will", "意志", "Blind, endless striving as the inner nature of all things.", "盲目、无尽的努力，是万物的内在本质。", { x: X(-0.3), y: 330 }, "schopenhauer"),
  n("compassion", "concept", "Compassion", "同情", "Feeling another's suffering as one's own; basis of morality.", "把他人的苦难感受为自己的；道德的基础。", { x: X(0.25), y: 430 }, "schopenhauer"),
  n("contemplation", "concept", "Aesthetic contemplation", "审美静观", "Will-less perception; temporary release through art.", "无意志的知觉；通过艺术获得暂时解脱。", { x: X(-0.4), y: 500 }, "schopenhauer"),
  n("deathofgod", "concept", "Death of God", "上帝之死", "Diagnosis of the collapse of the foundation of inherited values.", "对继承价值之根基崩塌的诊断。", { x: X(1.95), y: 360 }, "nietzsche"),
  n("recurrence", "concept", "Eternal recurrence", "永恒轮回", "Thought experiment testing one's affirmation of life.", "检验一个人对生命肯定程度的思想实验。", { x: X(1.1), y: 430 }, "nietzsche"),
  n("ubermensch", "concept", "Übermensch", "超人", "Zarathustra's image of self-overcoming (literary persona).", "查拉图斯特拉的自我超越意象（文学人物）。", { x: X(0.75), y: 300 }, "nietzsche"),
  n("simplicity", "concept", "Simplicity", "简朴", "Reducing wants to free life for what matters.", "减少欲求，让生命投入真正重要的事。", { x: X(2.5), y: 330 }, "thoreau"),
  n("absurd", "concept", "The absurd", "荒诞", "The confrontation between the demand for meaning and the world's silence.", "对意义的要求与世界的沉默之间的对峙。", { x: X(3.4), y: 330 }, "camus"),
  n("revolt", "concept", "Revolt", "反抗", "Lucid, persistent confrontation with the absurd.", "清醒、持续地直面荒诞。", { x: X(3.75), y: 450 }, "camus"),
  n("integrity", "concept", "Integrity", "正直", "Fidelity to one's own judgment (as dramatised by Roark).", "忠于自己的判断（以洛克为戏剧化呈现）。", { x: X(4.6), y: 330 }, "rand"),
  n("secondhander", "concept", "Second-hander", "二手者", "One who lives through others' opinions (Keating).", "依靠他人看法而活的人（基廷）。", { x: X(5.1), y: 430 }, "rand"),
  n("compulsion", "concept", "Creative compulsion", "创作的强迫", "Strickland's drive as the narrator presents it.", "叙述者所呈现的斯特里克兰的冲动。", { x: X(5.9), y: 330 }, "maugham"),
  n("moralluck", "concept", "Moral luck", "道德运气", "Bernard Williams: justification may depend on success, partly a matter of luck.", "伯纳德·威廉斯：正当性可能取决于成功，而成功部分取决于运气。", { x: X(6.3), y: 450 }, "maugham"),
  // Arguments
  n("arg-desire", "argument", "Desire breeds suffering", "欲望孕育苦难", "All willing springs from lack; satisfaction is brief; life swings between pain and boredom.", "一切意欲源于匮乏；满足是短暂的；人生在痛苦与无聊之间摆荡。", { x: X(0.2), y: 620 }, "schopenhauer"),
  n("arg-lifecost", "argument", "The life-cost argument", "生命代价论证", "The cost of a thing is the life exchanged for it; reduce wants to gain life.", "一件东西的代价是为它交换出去的生命；减少欲求以赢得生命。", { x: X(2.4), y: 620 }, "thoreau"),
  n("arg-nosuicide", "argument", "Against suicide and hope", "反对自杀与希望", "Both abolish one term of the absurd; the honest response is to keep it alive.", "二者都取消了荒诞的一项；诚实的回应是让荒诞保持鲜活。", { x: X(3.6), y: 620 }, "camus"),
  n("arg-egoism", "argument", "Rand's argument for egoism", "兰德的利己主义论证", "Life as the standard of value implies rational self-interest (from her non-fiction).", "以生命为价值标准推出理性利己（出自其非虚构作品）。", { x: X(4.8), y: 620 }, "rand"),
  // Questions
  n("q-suffering", "question", "Is suffering necessary for growth?", "苦难是成长的必要条件吗？", "", "", { x: X(1.2), y: 780 }),
  n("q-sacrifice", "question", "Can creativity justify personal sacrifice?", "创造能否为个人牺牲辩护？", "", "", { x: X(5.4), y: 780 }),
  n("q-solitude", "question", "Is solitude necessary for freedom?", "独处是自由的必要条件吗？", "", "", { x: X(3), y: 780 }),
  // v2 additions (Architecture of Thought)
  n("genealogy", "book", "On the Genealogy of Morality (1887)", "《论道德的谱系》（1887）", "Third Essay: what do ascetic ideals mean? §28 closes on suffering and meaning.", "第三篇：禁欲理想意味着什么？第28节以苦难与意义作结。", { x: X(1.6), y: 940 }, "nietzsche"),
  n("ascetic", "concept", "Ascetic ideal", "禁欲理想", "An interpretation that gives suffering a meaning — at the price of turning will against life (Nietzsche's diagnosis).", "一种赋予苦难意义的诠释——代价是让意志转而反对生命（尼采的诊断）。", { x: X(2.6), y: 940 }, "nietzsche"),
  n("q-construct", "question", "Why is the same challenge suffering for one person and enjoyment for another?", "为什么同样的挑战对一个人是痛苦、对另一个人却是享受？", "Central question of The Construction of Suffering.", "“痛苦的认知建构”模块的核心问题。", { x: X(3.6), y: 1080 }),
  n("paper-effort", "paper", "Inzlicht, Shenhav & Olivola (2018) — The Effort Paradox", "Inzlicht、Shenhav 与 Olivola（2018）——努力悖论", "Trends in Cognitive Sciences 22(4). Reviews evidence that effort is both costly and, in some contexts, valued.", "《认知科学趋势》22(4)。综述了努力既有成本、又在某些情境中被珍视的证据。", { x: X(4.8), y: 940 }),
  n("model-s", "model", "S = f(D, E, I, M, A, C, P, X)", "S = f(D, E, I, M, A, C, P, X)", "Conceptual hypothesis for subjective suffering — not a validated law. See Mathematical Modeling.", "关于主观痛苦的概念性假设——并非经过验证的定律。见“数学建模”。", { x: X(4.8), y: 1220 }),
  n("asm-meaning", "assumption", "Meaning is what makes suffering bearable", "意义使苦难变得可以承受", "An assumption read into GM III §28; the user's critique asks whether meaning is sufficient.", "从《谱系》第三篇第28节读出的假设；用户的批判追问意义是否足够。", { x: X(2.6), y: 1220 }),
  n("counter-discovery", "counterargument", "One may seek discovery, not suffering", "人可能追求的是发现，而非苦难", "User-originated proposition: voluntary difficulty need not mean valuing suffering.", "用户原创命题：自愿承受困难并不等于珍视苦难。", { x: X(3.6), y: 1360 }),
];

const e = (
  id: string,
  source: string,
  target: string,
  kind: EdgeKind,
  basis: EdgeBasis,
  note: string,
  noteZh: string,
): SeedEdge => ({ id: `seed-e-${id}`, source: `seed-${source}`, target: `seed-${target}`, kind, basis, note, noteZh });

const wrote = (who: string, book: string) =>
  e(`${who}-${book}`, who, book, "source", "documented", "Author of this work.", "此作品的作者。");
const articulates = (book: string, concept: string, extra = "") =>
  e(`${book}-${concept}`, book, concept, "source", "documented", `Concept articulated in this work.${extra}`, `此概念在该作品中被阐述。`);

export const SEED_EDGES: SeedEdge[] = [
  wrote("schopenhauer", "wwr"),
  wrote("nietzsche", "zarathustra"),
  wrote("nietzsche", "gayscience"),
  wrote("nietzsche", "bge"),
  wrote("thoreau", "walden"),
  wrote("camus", "myth"),
  wrote("rand", "fountainhead"),
  wrote("maugham", "moon"),
  articulates("wwr", "will"),
  articulates("wwr", "compassion"),
  articulates("wwr", "contemplation"),
  articulates("wwr", "arg-desire"),
  articulates("gayscience", "deathofgod"),
  articulates("gayscience", "recurrence"),
  articulates("zarathustra", "ubermensch"),
  articulates("walden", "simplicity"),
  articulates("walden", "arg-lifecost"),
  articulates("myth", "absurd"),
  articulates("myth", "revolt"),
  articulates("myth", "arg-nosuicide"),
  articulates("fountainhead", "integrity"),
  articulates("fountainhead", "secondhander"),
  articulates("moon", "compulsion"),
  e("rand-egoism", "rand", "arg-egoism", "source", "documented", "Stated in Rand's non-fiction ('The Objectivist Ethics', 1961), not in the novel.", "见于兰德的非虚构作品（《客观主义伦理学》，1961），而非小说。"),
  // Documented historical influence and criticism
  e("infl-schop-nietz", "schopenhauer", "nietzsche", "influence", "documented", "Nietzsche read The World as Will and Representation in 1865 and wrote 'Schopenhauer as Educator' (1874).", "尼采于1865年读到《作为意志和表象的世界》，并写下《作为教育家的叔本华》（1874）。"),
  e("crit-nietz-schop", "nietzsche", "arg-desire", "criticism", "documented", "Nietzsche later criticised Schopenhauer's pessimism and the ascetic ideal (e.g. On the Genealogy of Morality, Third Essay).", "尼采后来批评叔本华的悲观主义与禁欲理想（如《论道德的谱系》第三篇）。"),
  e("infl-nietz-camus", "nietzsche", "camus", "influence", "documented", "Camus engaged Nietzsche throughout his work, notably in The Rebel (1951).", "加缪在其作品中持续与尼采对话，尤见于《反抗者》（1951）。"),
  e("infl-nietz-rand", "nietzsche", "rand", "influence", "documented", "Rand admired Nietzsche in her youth and later distanced herself from him (see Mayhew, ed., 2007).", "兰德年轻时钦佩尼采，后来与之保持距离（参见梅休编，2007）。"),
  // Interpretive associations
  e("contra-recur-desire", "recurrence", "arg-desire", "contradiction", "interpretive", "Affirming life's eternal return opposes the verdict that life should be denied (a common scholarly reading, e.g. Reginster).", "肯定生命的永恒轮回，与“生命应被否定”的结论相对立（常见的学术解读，如雷金斯特）。"),
  e("sim-simp-desire", "simplicity", "arg-desire", "similarity", "interpretive", "Both counsel reducing desire, for different reasons and with different moods.", "两者都主张减少欲望，但理由与情调不同。"),
  e("comp-absurd-god", "absurd", "deathofgod", "complementarity", "interpretive", "Both start from the loss of a given meaning.", "两者都以既定意义的丧失为起点。"),
  e("contra-revolt-will", "revolt", "will", "contradiction", "interpretive", "Revolt insists on lucid persistence where Schopenhauer counsels the will's quieting.", "反抗坚持清醒的坚守，而叔本华主张意志的平息。"),
  e("sim-integ-uber", "integrity", "ubermensch", "similarity", "interpretive", "Often compared; Rand later rejected the Nietzschean reading of her hero.", "两者常被比较；兰德后来拒绝以尼采的方式解读她的主人公。"),
  e("contra-integ-second", "integrity", "secondhander", "contradiction", "interpretive", "The novel's central opposition.", "小说的核心对立。"),
  e("contra-compul-contemp", "compulsion", "contemplation", "contradiction", "interpretive", "Schopenhauer's genius is will-less; Strickland's genius looks like will at its fiercest.", "叔本华的天才是无意志的；斯特里克兰的天才像是最凶猛的意志。"),
  e("sim-compul-integ", "compulsion", "integrity", "similarity", "interpretive", "Two uncompromising creators; Maugham dwells on the costs to others.", "两位不妥协的创造者；毛姆着墨于他人付出的代价。"),
  e("comp-moralluck-compul", "moralluck", "compulsion", "complementarity", "interpretive", "Williams' example is the historical Gauguin, not Strickland; the association is interpretive.", "威廉斯的例子是历史上的高更，而非斯特里克兰；这一关联属于诠释。"),
  e("contra-simp-egoism", "simplicity", "arg-egoism", "contradiction", "interpretive", "Opposed attitudes to wealth and material production.", "对财富与物质生产的态度相反。"),
  e("agree-recur-qsuff", "recurrence", "q-suffering", "agreement", "interpretive", "Nietzsche's framework tends to answer yes.", "尼采的框架倾向于给出肯定回答。"),
  e("contra-egoism-qsuff", "arg-egoism", "q-suffering", "contradiction", "interpretive", "Rand denies that suffering is required or valuable.", "兰德否认苦难是必要的或有价值的。"),
  e("comp-revolt-qsuff", "revolt", "q-suffering", "complementarity", "interpretive", "Camus reframes the question: face suffering lucidly without justifying it.", "加缪重新表述了问题：清醒地面对苦难，而不为其辩护。"),
  e("comp-compul-qsac", "compulsion", "q-sacrifice", "complementarity", "interpretive", "The novel dramatises this question.", "小说戏剧化地呈现了这一问题。"),
  e("comp-luck-qsac", "moralluck", "q-sacrifice", "complementarity", "interpretive", "Moral luck asks whether success changes the answer.", "道德运气追问成功是否会改变答案。"),
  e("comp-simp-qsol", "simplicity", "q-solitude", "complementarity", "interpretive", "Walden's experiment bears on this question, though it was never total isolation.", "瓦尔登实验与此问题相关，尽管它从来不是完全的隔绝。"),
  e("comp-lifecost-simp", "arg-lifecost", "simplicity", "agreement", "interpretive", "The life-cost argument supports simplicity.", "生命代价论证支持简朴。"),
  e("comp-nosuicide-absurd", "arg-nosuicide", "absurd", "agreement", "interpretive", "The argument keeps the absurd alive.", "此论证让荒诞保持鲜活。"),
  // v2: the six seed tensions (interpretive contrasts between frameworks)
  e("t-schop-nietz", "schopenhauer", "nietzsche", "contradiction", "interpretive", "Tension: liberation from desire versus affirmation of life.", "张力：从欲望中解脱 vs. 肯定生命。"),
  e("t-nietz-camus", "nietzsche", "camus", "contradiction", "interpretive", "Tension: value creation versus lucid confrontation with absurdity.", "张力：创造价值 vs. 清醒地直面荒诞。"),
  e("t-thoreau-rand", "thoreau", "rand", "contradiction", "interpretive", "Tension: simplicity versus productive achievement.", "张力：简朴 vs. 生产性成就。"),
  e("t-schop-rand", "schopenhauer", "rand", "contradiction", "interpretive", "Tension: compassion versus rational self-interest.", "张力：同情 vs. 理性的自利。"),
  e("t-rand-maugham", "rand", "maugham", "contradiction", "interpretive", "Tension: rational independence versus artistic obsession.", "张力：理性的独立 vs. 艺术的执念。"),
  e("t-thoreau-maugham", "thoreau", "maugham", "contradiction", "interpretive", "Tension: individual freedom and social responsibility.", "张力：个人自由与社会责任。"),
  e("v2-nietz-gen", "nietzsche", "genealogy", "source", "documented", "Nietzsche's book (1887).", "尼采的著作（1887）。"),
  e("v2-gen-ascetic", "genealogy", "ascetic", "source", "documented", "Analysed in the Third Essay.", "在第三篇中分析。"),
  e("v2-ascetic-asm", "ascetic", "asm-meaning", "source", "interpretive", "A reading of GM III §28.", "对《谱系》第三篇第28节的一种解读。"),
  e("v2-counter-asm", "counter-discovery", "asm-meaning", "criticism", "personal", "User-originated critique (Challenging Nietzsche's Premise).", "用户原创的批判（挑战尼采的前提）。"),
  e("v2-paper-q", "paper-effort", "q-construct", "empirical", "documented", "Reviewed evidence that effort can add value bears on the question; it does not answer it.", "关于努力可以增加价值的综述证据与此问题相关，但并未回答它。"),
  e("v2-model-q", "model-s", "q-construct", "causation", "personal", "Hypothesised causal structure, not evidence.", "假设的因果结构，并非证据。"),
  e("v2-counter-q", "counter-discovery", "q-construct", "complementarity", "personal", "One candidate answer.", "一个候选答案。"),
];

/** Seed rows added in schema v2; inserted once into graphs that were seeded under v1. */
export const SEED_V2_IDS = new Set<string>([
  ...["genealogy", "ascetic", "q-construct", "paper-effort", "model-s", "asm-meaning", "counter-discovery"].map((x) => `seed-${x}`),
  ...["t-schop-nietz", "t-nietz-camus", "t-thoreau-rand", "t-schop-rand", "t-rand-maugham", "t-thoreau-maugham", "v2-nietz-gen", "v2-gen-ascetic", "v2-ascetic-asm", "v2-counter-asm", "v2-paper-q", "v2-model-q", "v2-counter-q"].map((x) => `seed-e-${x}`),
]);
