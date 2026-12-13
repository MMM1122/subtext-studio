import type { L } from "../types";
import { l } from "./l";

export const LAYERS = ["task", "individual", "appraisal", "experience", "behavior", "feedback"] as const;
export type Layer = (typeof LAYERS)[number];
export const LAYER_LABELS: Record<Layer, L> = {
  task: l("Task properties", "任务属性"),
  individual: l("Individual properties", "个体属性"),
  appraisal: l("Cognitive appraisal", "认知评价"),
  experience: l("Subjective experience", "主观体验"),
  behavior: l("Behavioral response", "行为反应"),
  feedback: l("Feedback (updates)", "反馈（更新）"),
};

export const CAUSAL_KINDS = ["increases", "decreases", "moderates", "updates"] as const;
export type CausalKind = (typeof CAUSAL_KINDS)[number];
export const CAUSAL_LABELS: Record<CausalKind, L> = {
  increases: l("Hypothesised: increases", "假设：增加"),
  decreases: l("Hypothesised: decreases", "假设：减少"),
  moderates: l("Hypothesised: moderates", "假设：调节"),
  updates: l("Feedback: updates over time", "反馈：随时间更新"),
};
export const CAUSAL_COLOR: Record<CausalKind, string> = { increases: "#a5574a", decreases: "#3f6b4f", moderates: "#b49a65", updates: "#6b7f99" };

export const CAUSAL_BASES = ["hypothesis", "evidence", "mine"] as const;
export type CausalBasis = (typeof CAUSAL_BASES)[number];
export const CAUSAL_BASIS_LABELS: Record<CausalBasis, L> = {
  hypothesis: l("Hypothesis", "假设"),
  evidence: l("Some published evidence", "有一定已发表证据"),
  mine: l("My own hypothesis", "我自己的假设"),
};

export interface CNode {
  id: string;
  layer: Layer;
  label: string;
  labelZh?: string;
  x: number;
  y: number;
}
export interface CEdge {
  id: string;
  source: string;
  target: string;
  kind: CausalKind;
  basis: CausalBasis;
  note: string;
}
export interface ArchState {
  nodes: CNode[];
  edges: CEdge[];
}

const N: [string, Layer, string, string][] = [
  ["complexity", "task", "Complexity", "复杂度"],
  ["duration", "task", "Duration", "持续时间"],
  ["effort-req", "task", "Required effort", "所需努力"],
  ["uncertainty", "task", "Uncertainty", "不确定性"],
  ["physical", "task", "Physical demands", "身体要求"],
  ["prior", "individual", "Prior knowledge", "先备知识"],
  ["competence", "individual", "Perceived competence", "感知胜任"],
  ["interest", "individual", "Intrinsic interest", "内在兴趣"],
  ["values", "individual", "Values", "价值观"],
  ["autonomy", "individual", "Autonomy", "自主"],
  ["emotion", "individual", "Current emotional state", "当前情绪状态"],
  ["body", "individual", "Current physical state", "当前身体状态"],
  ["p-difficulty", "appraisal", "Perceived difficulty", "感知难度"],
  ["p-meaning", "appraisal", "Perceived meaning", "感知意义"],
  ["p-control", "appraisal", "Perceived control", "感知控制"],
  ["p-reward", "appraisal", "Expected reward", "预期奖励"],
  ["p-discovery", "appraisal", "Opportunity for discovery", "发现的机会"],
  ["enjoyment", "experience", "Enjoyment", "享受"],
  ["curiosity", "experience", "Curiosity", "好奇"],
  ["frustration", "experience", "Frustration", "挫败"],
  ["suffering", "experience", "Psychological suffering", "心理痛苦"],
  ["discomfort", "experience", "Physical discomfort", "身体不适"],
  ["avoidance", "behavior", "Avoidance", "回避"],
  ["persistence", "behavior", "Persistence", "坚持"],
  ["voluntary", "behavior", "Voluntary engagement", "自愿投入"],
  ["exploration", "behavior", "Exploration", "探索"],
  ["disengagement", "behavior", "Disengagement", "脱离"],
  ["f-interest", "feedback", "→ Interest", "→ 兴趣"],
  ["f-competence", "feedback", "→ Competence", "→ 胜任"],
  ["f-expect", "feedback", "→ Expectations", "→ 预期"],
  ["f-beliefs", "feedback", "→ Beliefs", "→ 信念"],
  ["f-decisions", "feedback", "→ Future decisions", "→ 未来决策"],
];

const E: [string, string, CausalKind, CausalBasis, string][] = [
  ["complexity", "p-difficulty", "increases", "hypothesis", ""],
  ["prior", "p-difficulty", "decreases", "hypothesis", ""],
  ["competence", "p-control", "increases", "hypothesis", ""],
  ["interest", "p-discovery", "increases", "hypothesis", "Interest may shape appraisal before any suffering develops."],
  ["values", "p-meaning", "increases", "hypothesis", ""],
  ["autonomy", "p-control", "increases", "hypothesis", ""],
  ["p-difficulty", "frustration", "increases", "hypothesis", ""],
  ["p-control", "suffering", "decreases", "hypothesis", "Appraisal theory links low coping potential to distress (Lazarus & Folkman)."],
  ["interest", "suffering", "moderates", "mine", "Proposition 005: interest may change how difficulty is experienced."],
  ["p-discovery", "curiosity", "increases", "hypothesis", ""],
  ["curiosity", "enjoyment", "increases", "hypothesis", ""],
  ["physical", "discomfort", "increases", "hypothesis", ""],
  ["p-meaning", "persistence", "increases", "hypothesis", "Meaning may raise willingness to endure without lowering suffering (RQ2)."],
  ["suffering", "avoidance", "increases", "hypothesis", ""],
  ["enjoyment", "voluntary", "increases", "hypothesis", ""],
  ["curiosity", "exploration", "increases", "hypothesis", ""],
  ["frustration", "disengagement", "increases", "hypothesis", ""],
  ["persistence", "f-competence", "updates", "hypothesis", ""],
  ["voluntary", "f-interest", "updates", "hypothesis", ""],
  ["f-interest", "interest", "updates", "hypothesis", "Feedback loop: experience updates interest."],
  ["f-competence", "competence", "updates", "hypothesis", "Feedback loop."],
];

export function defaultArchitecture(): ArchState {
  const counts: Record<string, number> = {};
  const nodes = N.map(([id, layer, en, zh]) => {
    const k = counts[layer] ?? 0;
    counts[layer] = k + 1;
    return { id, layer, label: en, labelZh: zh, x: LAYERS.indexOf(layer) * 230, y: k * 74 };
  });
  return { nodes, edges: E.map(([s, t, kind, basis, note]) => ({ id: `${s}->${t}`, source: s, target: t, kind, basis, note })) };
}

/** Nodes reachable downstream from `start` (follows edge direction; loops are safe). */
export function downstream(state: ArchState, start: string): Set<string> {
  const seen = new Set<string>([start]);
  const queue = [start];
  while (queue.length) {
    const cur = queue.shift()!;
    for (const e of state.edges)
      if (e.source === cur && !seen.has(e.target)) {
        seen.add(e.target);
        queue.push(e.target);
      }
  }
  return seen;
}
