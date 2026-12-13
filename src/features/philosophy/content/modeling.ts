import type { ModelKind, ModelVar, UtilityKey } from "../models";
import type { L } from "../types";
import { l } from "./l";

export const VAR_LABELS: Record<ModelVar, L> = {
  D: l("D · perceived difficulty", "D · 感知难度"),
  E: l("E · effort", "E · 努力"),
  I: l("I · intrinsic interest", "I · 内在兴趣"),
  M: l("M · perceived meaning", "M · 感知意义"),
  A: l("A · autonomy", "A · 自主"),
  C: l("C · perceived competence", "C · 感知胜任"),
  P: l("P · physical discomfort", "P · 身体不适"),
  X: l("X · external pressure", "X · 外部压力"),
  R: l("R · expected future reward", "R · 预期未来奖励"),
  Q: l("Q · expected discovery", "Q · 预期发现"),
};

export interface ModelDoc {
  title: L;
  tex: string;
  assumptions: L;
  interpretation: L;
  predictions: L;
  limitations: L;
  counterexamples: L;
  evidence: L;
}

export const MODEL_DOCS: Record<ModelKind, ModelDoc> = {
  linear: {
    title: l("Linear additive", "线性可加"),
    tex: String.raw`S = \beta_D D + \beta_E E + \beta_P P + \beta_X X - \beta_I I - \beta_M M - \beta_A A - \beta_C C`,
    assumptions: l("Each factor contributes independently and proportionally; no factor changes another's effect.", "每个因素独立且成比例地起作用；没有因素改变另一个因素的效应。"),
    interpretation: l("Interest, meaning, autonomy and competence offset task demands one-for-one.", "兴趣、意义、自主与胜任感一对一地抵消任务要求。"),
    predictions: l("Raising difficulty always raises suffering by the same amount, for everyone.", "提高难度总是以相同幅度提高每个人的痛苦。"),
    limitations: l("Cannot represent Person B, for whom difficulty itself is enjoyable only because of interest.", "无法表示B——对B而言，难度之所以愉快恰恰因为兴趣。"),
    counterexamples: l("Experts who find harder problems more enjoyable, not less.", "觉得越难的问题越有趣而非越无趣的专家。"),
    evidence: l("Would need multi-variable measurement and regression on real data.", "需要多变量测量及基于真实数据的回归。"),
  },
  interaction: {
    title: l("Interaction effects", "交互效应"),
    tex: String.raw`S = S_{lin} - \gamma_{ID}\,I D - \gamma_{CD}\,C D + \gamma_{IX}\,I X - \gamma_{MA}\,M A,\quad J = J_{lin} + \gamma_{EQ}\,E Q - \gamma_{IX}\,I X`,
    assumptions: l("The effect of difficulty depends on interest and competence; pressure can undermine interest; meaning matters more when chosen.", "难度的效应取决于兴趣与胜任；压力可能削弱兴趣；意义在自选时更重要。"),
    interpretation: l("Formalises Proposition 005 (I × D) and the Meaning × Agency matrix (M × A).", "形式化命题005（I × D）与意义×能动矩阵（M × A）。"),
    predictions: l("At high interest, the slope of S on D flattens or reverses; effort raises enjoyment when discovery is expected.", "在高兴趣时，S 对 D 的斜率变平甚至反转；在预期有发现时，努力提升享受。"),
    limitations: l("Many interactions, few data: easy to overfit; interaction signs are hypotheses.", "交互项多、数据少：容易过拟合；交互的符号只是假设。"),
    counterexamples: l("High interest with crushing difficulty can still produce misery.", "高兴趣加压倒性的难度仍可能带来痛苦。"),
    evidence: l("Factorial experiments (Research Design) testing each interaction term.", "检验每个交互项的析因实验（研究设计）。"),
  },
  nonlinear: {
    title: l("Nonlinear (logistic)", "非线性（逻辑斯蒂）"),
    tex: String.raw`S = \sigma\big(k(S_{lin} - s_0)\big),\quad \sigma(z) = \frac{1}{1+e^{-z}}`,
    assumptions: l("Experience saturates: small changes matter most near a tipping point.", "体验会饱和：微小变化在临界点附近最重要。"),
    interpretation: l("Captures 'it was fine until suddenly it wasn't'.", "刻画“本来还好，突然就不行了”。"),
    predictions: l("Interventions are most effective near the midpoint of the curve.", "干预在曲线中点附近最有效。"),
    limitations: l("Slope k and midpoint s₀ are arbitrary without data.", "没有数据时，斜率 k 与中点 s₀ 都是任意的。"),
    counterexamples: l("Gradual, linear-seeming accumulation of fatigue.", "看似线性的、渐进的疲劳累积。"),
    evidence: l("Dense within-person measurement across difficulty levels.", "跨难度水平的密集个体内测量。"),
  },
  threshold: {
    title: l("Threshold", "阈值"),
    tex: String.raw`S = \max\!\big(0,\; 2(D - \theta)\big) + \dots,\quad \theta = \theta_0 + \theta_C C + \theta_I I`,
    assumptions: l("Difficulty is not experienced as suffering until it exceeds a threshold set by competence and interest.", "难度在超过由胜任与兴趣设定的阈值之前，不会被体验为痛苦。"),
    interpretation: l("Explains why A and B differ at the same D: their thresholds differ.", "解释为何同一 D 下 A 与 B 不同：他们的阈值不同。"),
    predictions: l("Below threshold, extra difficulty may add enjoyment; above it, suffering rises steeply.", "低于阈值时，增加难度可能增加享受；高于阈值时，痛苦急剧上升。"),
    limitations: l("Thresholds may drift with fatigue and time; a single θ is a simplification.", "阈值会随疲劳与时间漂移；单一 θ 是简化。"),
    counterexamples: l("People who report mild suffering at every level of difficulty.", "在任何难度水平都报告轻度痛苦的人。"),
    evidence: l("Within-person titration of difficulty with momentary ratings.", "结合即时评分对难度进行个体内滴定。"),
  },
  bayesian: {
    title: l("Bayesian competence belief", "贝叶斯胜任信念"),
    tex: String.raw`p(\text{success}) \sim \mathrm{Beta}(\alpha, \beta),\quad \hat p = \frac{\alpha + s}{\alpha + \beta + s + f}`,
    assumptions: l("Perceived control is a belief updated by successes (s) and failures (f); suffering rises with expected failure on hard tasks.", "感知控制是一种由成功（s）与失败（f）更新的信念；在难题上预期失败时痛苦上升。"),
    interpretation: l("Links the Temporal Lab: failed attempts lower p̂; insight raises it.", "连接时间体验实验室：失败降低 p̂；顿悟提升它。"),
    predictions: l("Same failures hurt less for someone with a strong competence prior.", "同样的失败对胜任先验强的人伤害更小。"),
    limitations: l("People do not update like ideal Bayesians; prior strength is arbitrary here.", "人并不像理想贝叶斯者那样更新；此处先验强度是任意的。"),
    counterexamples: l("Persistent self-doubt despite repeated success.", "反复成功后仍持续自我怀疑。"),
    evidence: l("Trial-by-trial confidence ratings fitted with learning models.", "用学习模型拟合逐试次的信心评分。"),
  },
};

export const INTERACTIONS: { x: ModelVar; m: ModelVar; label: L }[] = [
  { x: "D", m: "I", label: l("Interest × Difficulty", "兴趣 × 难度") },
  { x: "A", m: "M", label: l("Meaning × Autonomy", "意义 × 自主") },
  { x: "D", m: "C", label: l("Competence × Difficulty", "胜任 × 难度") },
  { x: "X", m: "I", label: l("Interest × External pressure", "兴趣 × 外部压力") },
  { x: "E", m: "Q", label: l("Effort × Expected discovery", "努力 × 预期发现") },
];

/* ---------------- Decision theory ---------------- */

export const UTILITY_LABELS: Record<UtilityKey, { label: L; hint: L; sign: 1 | -1 }> = {
  outcome: { label: l("Expected outcome value", "预期结果价值"), hint: l("Instrumental value: career, money, recognition × probability.", "工具价值：职业、金钱、认可 × 概率。"), sign: 1 },
  intrinsic: { label: l("Intrinsic activity value", "活动内在价值"), hint: l("Experiential utility of doing it — do not also count this inside outcome value.", "做这件事的体验效用——不要在结果价值中重复计算。"), sign: 1 },
  information: { label: l("Information value", "信息价值"), hint: l("What you learn that improves future choices (distinct from enjoying learning).", "所学到的、能改善未来选择的东西（区别于享受学习）。"), sign: 1 },
  effort: { label: l("Effort cost", "努力成本"), hint: l("Only the disvalued part of effort; valued effort belongs in intrinsic value.", "只计入努力中被视为负担的部分；被珍视的努力属于内在价值。"), sign: -1 },
  harm: { label: l("Harm cost", "伤害成本"), hint: l("Harm to self or others.", "对自己或他人的伤害。"), sign: -1 },
  opportunity: { label: l("Opportunity cost", "机会成本"), hint: l("Value of the best alternative forgone.", "所放弃的最佳替代选项的价值。"), sign: -1 },
};

/* ---------------- Marr's three levels ---------------- */

export interface MarrLevel {
  id: "computational" | "algorithmic" | "implementational";
  title: L;
  question: L;
  items: { text: L; status: "evidence" | "hypothesis"; refs: string[] }[];
}

export const MARR: MarrLevel[] = [
  {
    id: "computational",
    title: l("Computational level", "计算层"),
    question: l("What problem is the system solving, and why?", "系统在解决什么问题？为什么？"),
    items: [
      { text: l("Selecting activities by evaluating their expected experiential and instrumental value.", "通过评估活动的预期体验价值与工具价值来选择活动。"), status: "hypothesis", refs: [] },
      { text: l("Allocating limited cognitive control where its expected value exceeds its cost (expected value of control).", "在期望价值超过成本之处分配有限的认知控制（控制的期望价值）。"), status: "hypothesis", refs: ["shenhav-2017"] },
      { text: l("Reducing uncertainty / gaining information as a goal in its own right.", "把减少不确定性/获取信息本身作为目标。"), status: "hypothesis", refs: ["gottlieb-2013", "loewenstein-1994"] },
    ],
  },
  {
    id: "algorithmic",
    title: l("Algorithmic level", "算法层"),
    question: l("How are difficulty, meaning, interest and effort represented and processed?", "难度、意义、兴趣与努力如何被表征与加工？"),
    items: [
      { text: l("Cognitive appraisal: primary (relevance, threat) and secondary (coping potential) evaluations.", "认知评价：初级（相关性、威胁）与次级（应对能力）评价。"), status: "evidence", refs: ["lazarus-folkman-1984"] },
      { text: l("People tend, on average, to avoid cognitive demand when choices are otherwise equal.", "在其他条件相同时，人平均倾向于回避认知需求。"), status: "evidence", refs: ["kool-2010"] },
      { text: l("Curiosity as sensitivity to information gaps.", "好奇心作为对信息缺口的敏感。"), status: "hypothesis", refs: ["loewenstein-1994"] },
      { text: l("Learning progress as intrinsic reward signal.", "学习进展作为内在奖励信号。"), status: "hypothesis", refs: ["gottlieb-2013"] },
      { text: l("Belief updating about competence (cf. Bayesian model in Modeling).", "关于胜任的信念更新（参见建模中的贝叶斯模型）。"), status: "hypothesis", refs: [] },
      { text: l("Retrospective evaluation does not simply sum momentary experience.", "回顾性评价并非即时体验的简单加总。"), status: "evidence", refs: ["kahneman-1993"] },
    ],
  },
  {
    id: "implementational",
    title: l("Implementational level", "实现层"),
    question: l("How might neural and physiological systems implement these processes?", "神经与生理系统可能如何实现这些过程？"),
    items: [
      { text: l("Reviews implicate dorsal anterior cingulate cortex in allocating cognitive control; its precise role is debated.", "综述认为背侧前扣带皮层参与认知控制分配；其确切作用仍有争议。"), status: "evidence", refs: ["shenhav-2017"] },
      { text: l("Curiosity states were associated with midbrain and nucleus accumbens activity and enhanced memory in one fMRI study (correlational).", "一项fMRI研究发现好奇状态与中脑、伏隔核活动及记忆增强相关（相关性）。"), status: "evidence", refs: ["gruber-2014"] },
      { text: l("That the same circuits explain 'enjoyable difficulty' in long problem-solving is NOT established.", "同样的回路能解释长时间问题求解中的“愉快的困难”——这一点尚未确立。"), status: "hypothesis", refs: [] },
    ],
  },
];

/* ---------------- Meta-reasoning ---------------- */

export const META_LEVELS = [
  { id: "first", title: l("First-order reasoning", "一阶推理"), q: l("How should I act under a given value system?", "在既定价值体系下，我应如何行动？") },
  { id: "second", title: l("Second-order reasoning", "二阶推理"), q: l("How was this value system constructed?", "这一价值体系是如何被建构的？") },
  { id: "meta", title: l("Meta-reasoning", "元推理"), q: l("Should I use this value system at all?", "我是否应该使用这一价值体系？") },
] as const;

export const META_QUESTIONS: { id: string; q: L; level: "first" | "second" | "meta" }[] = [
  { id: "who-defines", q: l("Who defines suffering?", "谁来定义痛苦？"), level: "second" },
  { id: "who-meaning", q: l("Who determines whether suffering has meaning?", "谁决定痛苦是否有意义？"), level: "second" },
  { id: "who-worth", q: l("Who decides whether suffering is worth enduring?", "谁决定痛苦是否值得承受？"), level: "meta" },
  { id: "internalized", q: l("Can an imposed meaning become internalized?", "被强加的意义能否被内化？"), level: "second" },
  { id: "my-motivation", q: l("Is my motivation intrinsic, autonomous, or externally controlled?", "我的动机是内在的、自主的，还是受外部控制的？"), level: "first" },
  { id: "right-problem", q: l("Am I questioning the correct problem?", "我质疑的是正确的问题吗？"), level: "meta" },
  { id: "task-vs-experience", q: l("Am I confusing the properties of a task with the experience of performing it?", "我是否把任务的属性与执行任务的体验混为一谈？"), level: "meta" },
];
