import type { ItemLink, L } from "../types";
import { l } from "./l";

export interface RqSeed {
  code: string;
  text: L;
  links: ItemLink[];
}

export const RQ_SEEDS: RqSeed[] = [
  { code: "RQ1", text: l("Does task difficulty independently predict subjective suffering?", "任务难度是否能独立预测主观痛苦？"), links: [{ kind: "concept", ref: "difficulty" }] },
  { code: "RQ2", text: l("Does meaning reduce suffering or increase willingness to endure suffering?", "意义是减少了痛苦，还是提高了承受痛苦的意愿？"), links: [{ kind: "concept", ref: "meaning" }, { kind: "proposition", ref: "001" }] },
  { code: "RQ3", text: l("Does intrinsic interest change the subjective experience of cognitive effort?", "内在兴趣是否会改变对认知努力的主观体验？"), links: [{ kind: "proposition", ref: "005" }] },
  { code: "RQ4", text: l("Can enjoyment and suffering coexist?", "享受与痛苦能否共存？"), links: [{ kind: "concept", ref: "enjoyment" }] },
  { code: "RQ5", text: l("Does autonomy moderate the relationship between difficulty and suffering?", "自主是否调节难度与痛苦之间的关系？"), links: [{ kind: "concept", ref: "autonomy" }] },
  { code: "RQ6", text: l("Can identical behavioral persistence arise from different motivational mechanisms?", "相同的行为坚持能否源于不同的动机机制？"), links: [] },
  { code: "RQ7", text: l("Can individuals prefer difficult tasks without valuing suffering itself?", "人能否偏好困难任务而不珍视痛苦本身？"), links: [{ kind: "proposition", ref: "003" }] },
  { code: "RQ8", text: l("Does the social classification of an activity as suffering influence individual appraisal?", "社会将某活动归类为痛苦，是否会影响个人的评价？"), links: [{ kind: "proposition", ref: "002" }] },
  { code: "RQ9", text: l("Can curiosity provide sufficient motivation without external reward?", "在没有外部奖励时，好奇心能否提供足够的动机？"), links: [{ kind: "concept", ref: "curiosity" }, { kind: "source", ref: "loewenstein-1994" }] },
  { code: "RQ10", text: l("Under what conditions does meaning become a justification for unnecessary suffering?", "在什么条件下，意义会成为不必要痛苦的辩护理由？"), links: [{ kind: "source", ref: "nietzsche-gm" }] },
];

export const DESIGN_KINDS = ["factorial", "between", "within", "longitudinal", "esm", "bayesian"] as const;
export const DESIGN_LABELS: Record<(typeof DESIGN_KINDS)[number], L> = {
  factorial: l("Factorial (2×2)", "析因设计（2×2）"),
  between: l("Between-subject", "被试间"),
  within: l("Within-subject", "被试内"),
  longitudinal: l("Longitudinal", "纵向研究"),
  esm: l("Experience sampling", "经验取样"),
  bayesian: l("Bayesian analysis", "贝叶斯分析"),
};
export const DESIGN_NOTES: Record<(typeof DESIGN_KINDS)[number], L> = {
  factorial: l("Crosses interest × meaning; tests main effects and their interaction.", "交叉兴趣×意义；检验主效应及交互作用。"),
  between: l("Each participant in one condition; avoids carry-over but needs more participants.", "每位参与者只在一个条件中；避免残留效应但需要更多参与者。"),
  within: l("Each participant in all conditions; more power, but order and demand effects.", "每位参与者经历所有条件；统计效力更高，但有顺序与需求效应。"),
  longitudinal: l("Tracks interest and suffering over weeks; can examine feedback loops.", "在数周内追踪兴趣与痛苦；可考察反馈回路。"),
  esm: l("Momentary ratings in daily life; separates momentary from retrospective experience.", "日常生活中的即时评分；区分即时体验与回顾体验。"),
  bayesian: l("Quantifies evidence for and against hypotheses, including support for a null.", "量化支持与反对假设的证据，包括对零假设的支持。"),
};

export const GROUPS = [
  { id: "A", interest: "low", meaning: "low" },
  { id: "B", interest: "low", meaning: "high" },
  { id: "C", interest: "high", meaning: "low" },
  { id: "D", interest: "high", meaning: "high" },
] as const;

export const DVS: { id: string; label: L }[] = [
  { id: "difficulty", label: l("Perceived difficulty", "感知难度") },
  { id: "effort", label: l("Mental effort", "心理努力") },
  { id: "enjoyment", label: l("Enjoyment", "享受") },
  { id: "frustration", label: l("Frustration", "挫败") },
  { id: "distress", label: l("Psychological distress", "心理困扰") },
  { id: "willingness", label: l("Willingness to continue", "继续的意愿") },
  { id: "reengage", label: l("Voluntary re-engagement", "自愿再投入") },
];

export const CONFOUNDERS: L[] = [
  l("Prior knowledge", "先备知识"),
  l("Task competence", "任务胜任力"),
  l("Task performance", "任务表现"),
  l("Perceived autonomy", "感知自主"),
  l("External rewards", "外部奖励"),
  l("Baseline affect", "基线情感"),
  l("Fatigue", "疲劳"),
  l("Individual differences", "个体差异"),
];

/** Template fields for an experiment design (all editable). */
export const DESIGN_FIELDS: { id: string; label: L; hint: L }[] = [
  { id: "iv", label: l("Independent variables & manipulation", "自变量与操纵"), hint: l("How will interest and meaning be manipulated — or measured?", "如何操纵——或测量——兴趣与意义？") },
  { id: "interestType", label: l("Measured vs manipulated interest", "测量的兴趣 vs 操纵的兴趣"), hint: l("Individual (enduring) interest is measured; situational interest can be manipulated. Say which you study.", "个体（持久）兴趣是被测量的；情境兴趣可以被操纵。说明你研究的是哪一种。") },
  { id: "operational", label: l("Operational definitions", "操作性定义"), hint: l("How is each DV measured? Link to the Concept Lab.", "每个因变量如何测量？链接到概念实验室。") },
  { id: "checks", label: l("Manipulation checks", "操纵检验"), hint: l("How will you confirm the manipulation changed interest/meaning — and only that?", "如何确认操纵改变了兴趣/意义——且仅改变了它？") },
  { id: "confounds", label: l("Confounder control", "混淆变量控制"), hint: l("Meaning and interest are hard to manipulate independently. How will you handle overlap?", "意义与兴趣难以被独立操纵。如何处理二者的重叠？") },
  { id: "analysis", label: l("Statistical analysis plan", "统计分析计划"), hint: l("e.g. 2×2 ANOVA or regression with interaction term; Bayesian alternative.", "如：2×2方差分析或含交互项的回归；贝叶斯替代方案。") },
  { id: "ethics", label: l("Ethics & limitations", "伦理与局限"), hint: l("Avoid inducing real distress; what can this design not show?", "避免诱发真实困扰；这一设计无法说明什么？") },
];
