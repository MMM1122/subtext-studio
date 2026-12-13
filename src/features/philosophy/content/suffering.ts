import type { Basis, FrameworkId, L } from "../types";
import { l } from "./l";

/* ---------------- Nietzsche, GM III §28 ---------------- */

export const GM_SOURCE = "nietzsche-gm";

/** Analytical points — paraphrases, not quotations. */
export const GM_POINTS: { claim: L; note: L }[] = [
  {
    claim: l("Humans do not necessarily reject suffering itself.", "人并不必然拒绝痛苦本身。"),
    note: l("Nietzsche's diagnosis is that the senselessness of suffering, not suffering as such, was the problem.", "尼采的诊断是：问题在于痛苦的无意义，而非痛苦本身。"),
  },
  {
    claim: l("Humans may willingly endure or even seek suffering when it is given meaning.", "当痛苦被赋予意义时，人可能自愿承受甚至寻求它。"),
    note: l("A claim about motivation that the user's critique tests: is meaning the operative variable, or something else?", "这是关于动机的主张，用户的批判正检验它：起作用的变量是意义，还是其他东西？"),
  },
  {
    claim: l("The ascetic ideal supplied an interpretation of suffering.", "禁欲理想提供了对痛苦的一种诠释。"),
    note: l("It gave suffering a 'why' — at the cost, Nietzsche argues, of turning the will against life.", "它给了痛苦一个“为什么”——尼采认为，代价是让意志转而反对生命。"),
  },
  {
    claim: l("Meaning can also be used to justify harmful suffering.", "意义也可以被用来为有害的痛苦辩护。"),
    note: l("Interpretation is not neutral: a meaning can make needless harm feel necessary.", "诠释并非中立：一种意义可以让不必要的伤害显得必要。"),
  },
];

/* ---------------- Challenging Nietzsche's Premise ---------------- */

export interface Critique {
  n: number;
  text: L;
  counterexample: L;
  alternative: L;
  test: L;
  proposition?: string;
}

/** The user's eight propositions, recorded verbatim as user-originated hypotheses. */
export const CRITIQUES: Critique[] = [
  {
    n: 1,
    text: l("Believing that suffering has meaning does not necessarily make it worth enduring.", "相信痛苦有意义，并不必然使它值得承受。"),
    counterexample: l("Someone who finds meaning in caring for a dying parent and judges it worth every hardship.", "在照顾临终父母中找到意义，并认为一切艰辛都值得的人。"),
    alternative: l("Meaning may be necessary but not sufficient; autonomy and the availability of alternatives may matter too.", "意义可能是必要但非充分的；自主及是否存在替代选择也可能重要。"),
    test: l("Vary meaning while holding autonomy fixed; measure willingness to continue (RQ2, RQ10).", "在保持自主不变时改变意义；测量继续的意愿（RQ2、RQ10）。"),
    proposition: "001",
  },
  {
    n: 2,
    text: l("Meaning alone is insufficient to establish whether suffering is worth pursuing.", "仅凭意义不足以确定痛苦是否值得追求。"),
    counterexample: l("Religious or political martyrs for whom meaning was decisive.", "对其而言意义起决定作用的宗教或政治殉道者。"),
    alternative: l("Worth may depend on harm, opportunity cost and whether the suffering is necessary for the outcome.", "价值可能取决于伤害、机会成本，以及痛苦对结果是否必要。"),
    test: l("Decision workspace: compare U(a) with and without the meaning component.", "决策工作区：比较含与不含意义成分时的 U(a)。"),
    proposition: "001",
  },
  {
    n: 3,
    text: l("Intrinsic interest and autonomous motivation must be considered independently.", "内在兴趣与自主动机必须被分开考虑。"),
    counterexample: l("In SDT, intrinsic motivation is by definition autonomous — they may not be fully separable.", "在自我决定理论中，内在动机按定义就是自主的——两者可能无法完全分离。"),
    alternative: l("Treat interest as one source of autonomy among others (values, identity).", "把兴趣视为自主的来源之一，与价值、身份等并列。"),
    test: l("Factor-analytic or experimental separation of interest and autonomy (RQ5).", "通过因素分析或实验分离兴趣与自主（RQ5）。"),
    proposition: "004",
  },
  {
    n: 4,
    text: l("An individual voluntarily engaging in a difficult activity may be pursuing discovery rather than suffering.", "一个自愿从事困难活动的人，可能是在追求发现而非痛苦。"),
    counterexample: l("People who choose the harder route specifically to prove they can endure it.", "专门选择更难路线以证明自己能承受的人。"),
    alternative: l("Difficulty may be sought for competence feedback, identity or achievement.", "困难可能因胜任反馈、身份或成就而被追求。"),
    test: l("Counterfactual Lab: would they still choose Scenario A if B preserved discovery?", "反事实实验室：如果B保留了发现，他们还会选择A吗？"),
    proposition: "003",
  },
  {
    n: 5,
    text: l("What society considers suffering may not be experienced as suffering by the individual.", "社会认为的痛苦，个人未必体验为痛苦。"),
    counterexample: l("Social labels can be internalised and change how the activity is experienced (RQ8).", "社会标签可能被内化，从而改变活动的体验方式（RQ8）。"),
    alternative: l("Self-reports may be shaped by identity protection; experience and report can diverge.", "自我报告可能受身份保护影响；体验与报告可能分离。"),
    test: l("Manipulate the social framing of an identical task; measure appraisal.", "操纵同一任务的社会框架；测量评价。"),
    proposition: "002",
  },
  {
    n: 6,
    text: l("Difficulty, effort, cognitive load, and suffering are not equivalent.", "困难、努力、认知负荷与痛苦并不等同。"),
    counterexample: l("In some contexts (exhaustion, illness) high load reliably becomes suffering.", "在某些情境中（疲惫、疾病），高负荷会稳定地转化为痛苦。"),
    alternative: l("They may be distinct but causally linked under specific conditions.", "它们可能彼此不同，但在特定条件下有因果联系。"),
    test: l("Measure all four separately; check whether they dissociate (RQ1).", "分别测量四者；检验它们是否分离（RQ1）。"),
  },
  {
    n: 7,
    text: l("Before investigating the meaning of suffering, we must define suffering itself.", "在研究痛苦的意义之前，我们必须先定义痛苦本身。"),
    counterexample: l("Wittgensteinian view: concepts can be used well without a prior definition.", "维特根斯坦式观点：概念无需事先定义也能被很好地使用。"),
    alternative: l("Work with several competing operational definitions and compare their results.", "采用多个相互竞争的操作性定义并比较结果。"),
    test: l("Concept Lab: add competing definitions and note which predictions each makes.", "概念实验室：添加相互竞争的定义，并记录每个定义带来的预测。"),
    proposition: "006",
  },
  {
    n: 8,
    text: l("Intrinsic interest may change the subjective experience of difficulty, potentially making an otherwise aversive activity enjoyable.", "内在兴趣可能改变对困难的主观体验，使原本令人厌恶的活动变得愉快。"),
    counterexample: l("Enjoyment might precede and cause interest, not the reverse.", "可能是享受先于并导致兴趣，而非相反。"),
    alternative: l("A third variable (competence) may raise both interest and enjoyment.", "第三变量（胜任感）可能同时提高兴趣与享受。"),
    test: l("I × D interaction in the modeling workspace; 2×2 design (RQ3).", "建模工作区中的 I × D 交互；2×2设计（RQ3）。"),
    proposition: "005",
  },
];

/** The five questions that must be kept apart. */
export const DISTINCTIONS: { q: L; note: L }[] = [
  { q: l("Does the suffering exist?", "痛苦是否存在？"), note: l("Descriptive: is a negative experience actually occurring for this person?", "描述性：此人是否确实正在经历负性体验？") },
  { q: l("Does the suffering have meaning?", "痛苦是否有意义？"), note: l("Interpretive: is it placed within a value or story?", "诠释性：它是否被置于某种价值或叙事之中？") },
  { q: l("Is the suffering worth enduring?", "痛苦是否值得承受？"), note: l("Evaluative: do its benefits, all things considered, justify it?", "评价性：综合考虑，其益处能否为它辩护？") },
  { q: l("Does the person actually seek suffering?", "当事人是否真的在寻求痛苦？"), note: l("Motivational: is suffering itself the target of choice?", "动机性：痛苦本身是否是选择的目标？") },
  { q: l("Does the person seek an experience that happens to involve suffering?", "当事人寻求的是否是一种恰好包含痛苦的体验？"), note: l("Suffering as by-product of seeking discovery, mastery or achievement.", "痛苦作为追求发现、精通或成就的副产品。") },
];

/* ---------------- Comparative philosophy of suffering ---------------- */

export interface SufferingCell {
  text: L;
  basis: Basis;
}

export const SUFFERING_QUESTIONS: { id: string; q: L }[] = [
  { id: "what", q: l("What is suffering?", "什么是痛苦？") },
  { id: "desire", q: l("Is desire inherently painful?", "欲望本身就是痛苦的吗？") },
  { id: "growth", q: l("Is suffering necessary for growth?", "痛苦对成长是必要的吗？") },
  { id: "meaning", q: l("Does suffering require meaning?", "痛苦需要意义吗？") },
  { id: "interest", q: l("Can intrinsic interest transform the experience of difficulty?", "内在兴趣能否转变对困难的体验？") },
  { id: "curiosity", q: l("Can curiosity justify action independently of external purpose?", "好奇心能否独立于外部目的而为行动辩护？") },
  { id: "ambition", q: l("Can ambition coexist with peacefulness?", "雄心能否与平静共存？") },
  { id: "harm", q: l("Can meaning justify unnecessary harm?", "意义能否为不必要的伤害辩护？") },
  { id: "frustration", q: l("Can enjoyment coexist with frustration?", "享受能否与挫败共存？") },
  { id: "accept", q: l("When should suffering be accepted, transformed, or eliminated?", "痛苦何时应被接受、转化或消除？") },
];

const t = (en: string, zh: string): SufferingCell => ({ text: l(en, zh), basis: "textual" });
const i = (en: string, zh: string): SufferingCell => ({ text: l(en, zh), basis: "interpretive" });
const ch = (en: string, zh: string): SufferingCell => ({ text: l(en, zh), basis: "character" });

export const SUFFERING_MATRIX: Record<string, Record<FrameworkId, SufferingCell>> = {
  what: {
    schopenhauer: t("The ground condition of willing beings: unsatisfied striving.", "意欲存在者的基本状况：未被满足的追求。"),
    nietzsche: t("A fact of life whose senselessness, not existence, is the real problem.", "生命的事实；真正的问题在于其无意义，而非其存在。"),
    thoreau: i("Largely self-imposed by unnecessary needs and 'quiet desperation'.", "很大程度上由不必要的需求与“平静的绝望”自我施加。"),
    camus: t("Part of the absurd condition, to be faced lucidly.", "荒诞处境的一部分，应被清醒地面对。"),
    rand: i("Not metaphysically central; an obstacle, not the meaning of life.", "在形而上学上并不核心；是障碍，而非生命的意义。"),
    maugham: ch("Something the artist inflicts and endures, depicted rather than theorised.", "艺术家施加并承受的东西，被描绘而非被理论化。"),
  },
  desire: {
    schopenhauer: t("Yes: desire springs from lack, and satisfaction yields only boredom or new desire.", "是：欲望源于匮乏，满足只带来无聊或新的欲望。"),
    nietzsche: t("No: desire and will to power can be affirmed and shaped.", "否：欲望与权力意志可以被肯定与塑造。"),
    thoreau: t("Unnecessary desires are costly; essential ones are few.", "不必要的欲望代价高昂；必要的欲望很少。"),
    camus: i("The desire for clarity collides with the world's silence — the absurd.", "对明晰的渴望与世界的沉默相撞——即荒诞。"),
    rand: t("No: rational desires are the motor of a productive life.", "否：理性的欲望是生产性生活的动力。"),
    maugham: ch("Strickland's compulsion is consuming, but the novel withholds a verdict.", "斯特里克兰的冲动吞噬一切，但小说不下定论。"),
  },
  growth: {
    schopenhauer: i("Suffering can lead to insight and denial of the will, not growth in the ordinary sense.", "痛苦可以导向洞见与意志的否定，而非通常意义上的成长。"),
    nietzsche: t("Great suffering can be a discipline for elevation (with caution against reading it as a slogan).", "巨大的痛苦可以成为提升的磨炼（但需警惕把它读成口号）。"),
    thoreau: i("Growth comes from deliberate living; hardship is incidental.", "成长来自审慎地生活；艰难只是附带。"),
    camus: i("Not necessary; what matters is lucid revolt, not suffering's utility.", "并非必要；重要的是清醒的反抗，而非痛苦的效用。"),
    rand: t("No: growth comes from rational effort, not suffering.", "否：成长来自理性的努力，而非痛苦。"),
    maugham: ch("Strickland's art emerges amid privation; whether because of it is left open.", "斯特里克兰的艺术诞生于困顿之中；是否因困顿而生则悬而未决。"),
  },
  meaning: {
    schopenhauer: i("Suffering needs no meaning to be real; it reveals the nature of will.", "痛苦无需意义即为真实；它揭示了意志的本质。"),
    nietzsche: t("Humans can bear almost any suffering if it has a meaning — the core of GM III §28.", "只要有意义，人几乎能承受任何痛苦——这是《谱系》第三篇第28节的核心。"),
    thoreau: i("Meaning comes from living deliberately, not from interpreting suffering.", "意义来自审慎地生活，而非诠释痛苦。"),
    camus: t("No ultimate meaning is given; one lives without appeal.", "并无既定的终极意义；人在无所求告中生活。"),
    rand: i("Meaning lies in productive purpose; suffering is not its source.", "意义在于生产性目的；痛苦不是其来源。"),
    maugham: ch("The calling gives Strickland's privation a meaning others do not share.", "召唤赋予斯特里克兰的困顿一种他人并不认同的意义。"),
  },
  interest: {
    schopenhauer: i("Aesthetic absorption can suspend willing — a possible analogue (interpretive extension).", "审美沉浸可以暂停意欲——一个可能的类比（诠释性延伸）。"),
    nietzsche: i("Joy in overcoming suggests difficulty can be affirmed (interpretive extension).", "超越中的喜悦暗示困难可以被肯定（诠释性延伸）。"),
    thoreau: i("Absorption in nature and work made hardship light (interpretive).", "沉浸于自然与劳作使艰难变轻（诠释性）。"),
    camus: i("'One must imagine Sisyphus happy' can be read this way, cautiously.", "“应当想象西西弗是幸福的”可以谨慎地这样解读。"),
    rand: i("Roark's love of work makes effort a joy (character, interpretive extension).", "洛克对工作的热爱使努力成为乐趣（人物，诠释性延伸）。"),
    maugham: ch("The compulsion overrides discomfort; it is not clearly 'enjoyment'.", "冲动压倒了不适；但它并不明显是“享受”。"),
  },
  curiosity: {
    schopenhauer: i("Pure knowing, free of will, is valued — closer to contemplation than curiosity.", "无意志的纯粹认识受重视——更接近静观而非好奇。"),
    nietzsche: i("The intellectual conscience demands inquiry for its own sake (interpretive).", "理智良知要求为探究而探究（诠释性）。"),
    thoreau: i("Walden is itself an experiment driven by a wish to know life (interpretive).", "《瓦尔登湖》本身就是出于认识生活之愿望的实验（诠释性）。"),
    camus: i("Lucid questioning without final answers is itself the stance (interpretive).", "没有最终答案的清醒追问本身就是立场（诠释性）。"),
    rand: i("Rational inquiry serves life; 'pure' curiosity is not separately theorised.", "理性探究服务于生命；“纯粹的”好奇并未被单独论述。"),
    maugham: ch("Strickland seeks to paint what he sees, not to know.", "斯特里克兰追求画出他所见，而非求知。"),
  },
  ambition: {
    schopenhauer: t("Ambition is will; peace requires its quieting.", "雄心即意志；平静需要意志的平息。"),
    nietzsche: i("Peace as tranquillity is suspect; affirmation includes struggle.", "作为安宁的平静是可疑的；肯定包含斗争。"),
    thoreau: i("Ambition for things disturbs peace; ambition to live deliberately may not.", "对物的雄心扰乱平静；审慎生活的雄心未必如此。"),
    camus: i("Revolt is restless, yet can coexist with a kind of lucid serenity.", "反抗是不安的，但可以与一种清醒的宁静共存。"),
    rand: t("Yes: productive ambition is a source of self-esteem and joy.", "是：生产性雄心是自尊与喜悦的来源。"),
    maugham: ch("Strickland's ambition destroys others' peace and perhaps his own.", "斯特里克兰的雄心破坏了他人的平静，或许也破坏了他自己的。"),
  },
  harm: {
    schopenhauer: t("Compassion is the basis of morality; harm cannot be redeemed by meaning.", "同情是道德的基础；伤害不能被意义救赎。"),
    nietzsche: t("Diagnoses exactly this: the ascetic ideal used meaning to sanctify self-harm.", "正是对此的诊断：禁欲理想用意义使自我伤害神圣化。"),
    thoreau: i("Civil disobedience refuses to lend one's hand to harm.", "公民不服从拒绝为伤害出力。"),
    camus: t("The Rebel rejects ideologies that justify murder by historical meaning.", "《反抗者》拒绝以历史意义为谋杀辩护的意识形态。"),
    rand: t("No: sacrifice demanded in the name of a higher meaning is condemned.", "否：以更高意义之名要求的牺牲受到谴责。"),
    maugham: ch("The novel shows others paying for an artist's meaning, and lets the reader judge.", "小说展示他人为艺术家的意义付出代价，让读者评判。"),
  },
  frustration: {
    schopenhauer: i("Striving is mostly frustration; enjoyment is fleeting.", "追求多半是挫败；享受转瞬即逝。"),
    nietzsche: i("Resistance is part of the feeling of power growing (interpretive).", "阻力是权力感增长的一部分（诠释性）。"),
    thoreau: i("Labour at Walden mixed toil with delight (interpretive).", "瓦尔登的劳作交织着辛劳与欣喜（诠释性）。"),
    camus: i("Sisyphus' labour is futile yet can be lived with joy.", "西西弗的劳作徒劳，却可以带着喜悦去过。"),
    rand: ch("Roark endures setbacks without losing joy in work.", "洛克经历挫折却不失工作的乐趣。"),
    maugham: ch("Strickland's frustration and fulfilment are inseparable.", "斯特里克兰的挫败与满足不可分割。"),
  },
  accept: {
    schopenhauer: t("Reduce it by quieting the will: aesthetic contemplation, compassion, asceticism.", "通过平息意志来减少：审美静观、同情、禁欲。"),
    nietzsche: t("Affirm and transform it (amor fati), while exposing interpretations that poison life.", "肯定并转化它（爱命运），同时揭露毒害生命的诠释。"),
    thoreau: t("Eliminate the unnecessary by simplifying; accept what essential living costs.", "通过简化消除不必要的；接受本质生活的代价。"),
    camus: t("Neither escape nor justify: accept lucidly and revolt.", "既不逃避也不辩护：清醒地接受并反抗。"),
    rand: i("Eliminate what is irrational; accept what is the price of one's values.", "消除非理性的；接受作为自身价值代价的东西。"),
    maugham: ch("The novel raises the question of who bears the cost, without answering it.", "小说提出了谁来承担代价的问题，却不作答。"),
  },
};

/* ---------------- 2×2 matrices ---------------- */

export const VARIABLES = ["difficulty", "effort", "interest", "meaning", "autonomy", "competence", "discomfort", "pressure", "reward"] as const;
export type Variable = (typeof VARIABLES)[number];
export const VARIABLE_LABELS: Record<Variable, L> = {
  difficulty: l("Difficulty", "难度"),
  effort: l("Effort", "努力"),
  interest: l("Interest", "兴趣"),
  meaning: l("Meaning", "意义"),
  autonomy: l("Autonomy", "自主"),
  competence: l("Competence", "胜任感"),
  discomfort: l("Physical discomfort", "身体不适"),
  pressure: l("External pressure", "外部压力"),
  reward: l("Expected reward", "预期奖励"),
};

export type Scenario = { id: string; name: L; values: Record<Variable, number> };

/** Illustrative values (0–10). Not measurements and not assessments of anyone. */
export const SCENARIOS: Scenario[] = [
  { id: "mathA", name: l("Math problem — person A (illustrative)", "数学题——A（示例）"), values: { difficulty: 8, effort: 8, interest: 2, meaning: 4, autonomy: 2, competence: 3, discomfort: 3, pressure: 8, reward: 5 } },
  { id: "mathB", name: l("Math problem — person B (illustrative)", "数学题——B（示例）"), values: { difficulty: 8, effort: 8, interest: 9, meaning: 5, autonomy: 9, competence: 6, discomfort: 3, pressure: 1, reward: 1 } },
  { id: "marathon", name: l("Chosen marathon (illustrative)", "自选马拉松（示例）"), values: { difficulty: 8, effort: 9, interest: 7, meaning: 8, autonomy: 9, competence: 6, discomfort: 8, pressure: 2, reward: 2 } },
  { id: "chore", name: l("Imposed routine paperwork (illustrative)", "被强加的例行文书（示例）"), values: { difficulty: 2, effort: 3, interest: 1, meaning: 2, autonomy: 2, competence: 8, discomfort: 1, pressure: 6, reward: 3 } },
];

export interface Matrix2x2 {
  id: "A" | "B" | "C" | "D";
  title: L;
  x: { label: L; derive: (v: Record<Variable, number>) => number };
  y: { label: L; derive: (v: Record<Variable, number>) => number };
  /** Quadrants: [lowY-lowX, lowY-highX, highY-lowX, highY-highX] */
  quadrants: [L, L, L, L];
  note: L;
}

const clamp = (n: number) => Math.max(0, Math.min(10, n));
/** Illustrative derived experience scores — conceptual, used only to place a dot. */
export const illustrativeSuffering = (v: Record<Variable, number>) =>
  clamp(0.35 * v.difficulty + 0.25 * v.discomfort + 0.35 * v.pressure - 0.25 * v.autonomy - 0.2 * v.competence - 0.15 * v.interest + 2);
export const illustrativeEnjoyment = (v: Record<Variable, number>) =>
  clamp(0.5 * v.interest + 0.2 * v.competence + 0.2 * v.autonomy + 0.1 * v.difficulty * (v.interest / 10) * 3 - 0.2 * v.pressure);

export const MATRICES: Matrix2x2[] = [
  {
    id: "A",
    title: l("Meaning × Agency", "意义 × 能动"),
    x: { label: l("Agency (autonomy)", "能动（自主）"), derive: (v) => v.autonomy },
    y: { label: l("Meaning", "意义"), derive: (v) => v.meaning },
    quadrants: [l("Passive endurance", "被动忍受"), l("Voluntary uncertainty", "自愿的不确定"), l("Imposed meaning", "被强加的意义"), l("Chosen purpose", "自选的目的")],
    note: l("High meaning does not imply high agency: meaning can be imposed.", "高意义不意味着高能动：意义可能是被强加的。"),
  },
  {
    id: "B",
    title: l("Meaning × Interest", "意义 × 兴趣"),
    x: { label: l("Interest", "兴趣"), derive: (v) => v.interest },
    y: { label: l("Meaning", "意义"), derive: (v) => v.meaning },
    quadrants: [l("Low motivation", "低动机"), l("Intrinsic exploration", "内在探索"), l("Instrumental pursuit", "工具性追求"), l("Meaningful passion", "有意义的热情")],
    note: l("Interest and meaning are treated as separate axes (Proposition 004).", "兴趣与意义被视为分开的坐标轴（命题004）。"),
  },
  {
    id: "C",
    title: l("Interest × Difficulty", "兴趣 × 难度"),
    x: { label: l("Difficulty", "难度"), derive: (v) => v.difficulty },
    y: { label: l("Interest", "兴趣"), derive: (v) => v.interest },
    quadrants: [l("Boredom or disengagement", "无聊或脱离"), l("Potentially aversive challenge", "可能令人厌恶的挑战"), l("Routine engagement", "常规投入"), l("Enjoyable challenge", "愉快的挑战")],
    note: l("'Potentially' aversive: low interest plus high difficulty is a risk, not a verdict.", "“可能”令人厌恶：低兴趣加高难度是风险，而非定论。"),
  },
  {
    id: "D",
    title: l("Enjoyment × Suffering", "享受 × 痛苦"),
    x: { label: l("Suffering (illustrative)", "痛苦（示例）"), derive: illustrativeSuffering },
    y: { label: l("Enjoyment (illustrative)", "享受（示例）"), derive: illustrativeEnjoyment },
    quadrants: [l("Low enjoyment, low suffering", "低享受、低痛苦"), l("Suffering without enjoyment", "有痛苦无享受"), l("Enjoyment without suffering", "有享受无痛苦"), l("Enjoyment with suffering", "享受与痛苦并存")],
    note: l("Two separate axes: enjoyment is not the inverse of suffering. Positions use an illustrative formula, not an assessment.", "两个独立坐标轴：享受不是痛苦的反面。位置使用示例公式，并非评估。"),
  },
];

/* ---------------- Temporal lab ---------------- */

export const TEMPORAL_SERIES = ["interest", "enjoyment", "frustration", "suffering", "competence", "motivation", "effort"] as const;
export type TemporalSeries = (typeof TEMPORAL_SERIES)[number];
export const TEMPORAL_LABELS: Record<TemporalSeries, L> = {
  interest: l("Interest", "兴趣"),
  enjoyment: l("Enjoyment", "享受"),
  frustration: l("Frustration", "挫败"),
  suffering: l("Suffering", "痛苦"),
  competence: l("Perceived competence", "感知胜任"),
  motivation: l("Motivation", "动机"),
  effort: l("Cognitive effort", "认知努力"),
};
export const TEMPORAL_COLORS: Record<TemporalSeries, string> = {
  interest: "#b49a65",
  enjoyment: "#3f6b4f",
  frustration: "#b0703a",
  suffering: "#a5574a",
  competence: "#6b7f99",
  motivation: "#8d9d8b",
  effort: "#7a5e8a",
};

export interface TemporalState {
  phases: { label: string; labelZh?: string }[];
  values: Record<TemporalSeries, number[]>;
  events: { at: number; text: string }[];
}

/** Hypothetical curves for: curiosity → exploration → challenge → failed attempts → frustration → insight → renewed curiosity. */
export const TEMPORAL_DEFAULT: TemporalState = {
  phases: [
    { label: "Curiosity", labelZh: "好奇" },
    { label: "Exploration", labelZh: "探索" },
    { label: "Challenge", labelZh: "挑战" },
    { label: "Failed attempts", labelZh: "屡次失败" },
    { label: "Frustration", labelZh: "挫败" },
    { label: "Insight", labelZh: "顿悟" },
    { label: "Renewed curiosity", labelZh: "重燃好奇" },
  ],
  values: {
    interest: [7, 8, 7, 6, 5, 8, 9],
    enjoyment: [6, 7, 5, 3, 2, 9, 7],
    frustration: [1, 2, 4, 7, 8, 2, 2],
    suffering: [0, 1, 2, 4, 6, 1, 1],
    competence: [4, 5, 4, 3, 3, 7, 7],
    motivation: [7, 8, 7, 5, 4, 8, 8],
    effort: [3, 5, 7, 8, 8, 6, 5],
  },
  events: [],
};

/* ---------------- Counterfactual lab ---------------- */

export const CF_TARGETS = ["suffering", "meaning", "discovery", "challenge", "mastery", "achievement", "recognition", "identity"] as const;
export type CfTarget = (typeof CF_TARGETS)[number];
export const CF_TARGET_LABELS: Record<CfTarget, L> = {
  suffering: l("Suffering", "痛苦"),
  meaning: l("Meaning", "意义"),
  discovery: l("Discovery", "发现"),
  challenge: l("Challenge", "挑战"),
  mastery: l("Mastery", "精通"),
  achievement: l("Achievement", "成就"),
  recognition: l("Recognition", "认可"),
  identity: l("Identity confirmation", "身份确认"),
};
export const CF_FUNCTIONS: { id: string; label: L }[] = [
  { id: "feedback", label: l("Competence feedback", "胜任反馈") },
  { id: "challenge", label: l("Challenge", "挑战") },
  { id: "novelty", label: l("Novelty", "新奇") },
  { id: "achievement", label: l("Achievement", "成就") },
  { id: "identity", label: l("Identity-related value", "与身份相关的价值") },
  { id: "discovery", label: l("Additional opportunities for discovery", "更多发现的机会") },
];
