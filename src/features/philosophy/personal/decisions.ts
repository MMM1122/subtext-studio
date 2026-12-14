import type { Text } from "./framework";
function scenario(id: string, title: Text, context: Text, actions: [Text, Text, Text], tension: Text) {
  return { id, title, context, actions, tension };
}
export const scenarios = [
  scenario(
    "A",
    ["Research vs. Financial Security", "研究与财务保障"],
    [
      "A research opportunity is deeply interesting. The stipend may not cover existing commitments.",
      "一项研究机会令人着迷，但津贴可能不足以履行现有承诺。",
    ],
    [
      ["Study full time", "全职研究"],
      ["Stay in paid work", "保留有薪工作"],
      ["Pilot part-time research", "试行兼职研究"],
    ],
    ["Which expense is fixed, and who would bear a shortfall?", "哪些开支是固定的，谁来承担缺口？"],
  ),
  scenario(
    "B",
    ["Creativity vs. Responsibility", "创造与责任"],
    [
      "An artist wants uninterrupted time for a new work after promising to share care duties.",
      "艺术家想全心创作新作品，之前却已承诺分担照护。",
    ],
    [
      ["Accept a residency", "接受驻留邀请"],
      ["Keep the current arrangement", "维持当前安排"],
      ["Negotiate protected studio days", "协商固定创作日"],
    ],
    ["Who can consent to a different care arrangement?", "谁能同意改变照护安排？"],
  ),
  scenario(
    "C",
    ["Family Expectations vs. Individual Autonomy", "家庭期待与个人自主"],
    [
      "A family expects someone to stay nearby and join a business. One relative also needs regular help.",
      "家人期待当事人留在附近加入家族生意。一位亲属也确实需要定期帮助。",
    ],
    [
      ["Join the business", "加入家族生意"],
      ["Move for independent work", "异地独立工作"],
      ["Arrange care separately", "另行安排照护"],
    ],
    ["Which part protects a person and which preserves a convention?", "哪部分保护了人，哪部分维护了惯例？"],
  ),
  scenario(
    "D",
    ["Personal Achievement vs. Ethical Principles", "个人成就与伦理原则"],
    [
      "A promotion depends on a proposal that might shift foreseeable losses to people outside the team.",
      "晋升取决于一项提案，它可能将可预见的损失转嫁给团队之外的人。",
    ],
    [
      ["Submit unchanged", "按原样提交"],
      ["Decline the opportunity", "放弃机会"],
      ["Redesign with affected people", "与受影响者重新设计"],
    ],
    ["Who has a right to refuse the risk even if the proposal is profitable?", "即使提案有利可图，谁有权拒绝风险？"],
  ),
  scenario(
    "E",
    ["Interest vs. Long-Term Consequences", "兴趣与长期后果"],
    ["An absorbing activity takes time from sleep, savings and future training.", "一项令人沉浸的活动挤占睡眠、储蓄和未来培训资源。"],
    [
      ["Continue at this pace", "保持节奏"],
      ["Pause for a month", "暂停一个月"],
      ["Set a time and spending limit", "设定时间与支出上限"],
    ],
    ["Which early sign would justify changing course?", "什么早期信号足以支持调整方向？"],
  ),
];
export const decisionFields: Record<string, Text> = {
  interest: ["Personal interests", "个人兴趣"],
  autonomy: ["Autonomy", "自主性"],
  intrinsic: ["Intrinsic value", "内在价值"],
  benefits: ["Expected benefits", "预期收益"],
  costs: ["Direct costs", "直接成本"],
  opportunity: ["Opportunity costs", "机会成本"],
  risk: ["Risk", "风险"],
  duties: ["Moral obligations", "道德义务"],
  others: ["Impact on others", "对他人的影响"],
  alternatives: ["Alternative actions", "替代行动"],
  reversible: ["Reversibility", "可逆性"],
  future: ["Long-term consequences", "长期后果"],
};
export const constraints: Record<string, Text> = {
  physical: ["Physical health", "身体健康"],
  mental: ["Psychological health", "心理健康"],
  budget: ["Financial resources", "财务资源"],
  time: ["Time", "时间"],
  commitments: ["Existing commitments", "已有承诺"],
  legal: ["Legal obligations", "法律义务"],
  principles: ["Ethical principles", "伦理原则"],
  rights: ["Other people’s rights", "他人的权利"],
  harm: ["Unacceptable harm", "不可接受的伤害"],
};
export const terms: Record<string, Text> = {
  interest: ["Intrinsic interest value", "内在兴趣价值"],
  process: ["Present process value", "当下过程价值"],
  outcome: ["Expected outcome value", "预期结果价值"],
  effort: ["Effort cost", "努力成本"],
  harm: ["Harm cost", "伤害成本"],
  opportunity: ["Opportunity cost", "机会成本"],
  conflict: ["Responsibility conflict cost", "责任冲突成本"],
};
export const gains = ["interest", "process", "outcome"];
export const costs = ["effort", "harm", "opportunity", "conflict"];
export const keys = [...gains, ...costs];
export const actionIds = ["A", "B", "C"];
export type Inputs = Record<string, number>;
type Fields = Record<string, string>;
export const weightPresets: Record<string, Text> = {
  base: ["Equal weights", "等权重"],
  process: ["Present experience first", "优先当下体验"],
  future: ["Future outcome first", "优先未来结果"],
  custom: ["My weights", "自定权重"],
};
const number = (value: string, initial: number, max: number) =>
  value !== undefined && Number.isFinite(Number(value)) ? Math.max(0, Math.min(max, Number(value))) : initial;
export function weights(f: Fields): Inputs {
  return Object.fromEntries(
    keys.map((k) => [
      k,
      f.objective === "custom"
        ? number(f["weight-" + k], 1, 3)
        : (f.objective === "process" && k === "process") || (f.objective === "future" && k === "outcome")
          ? 2
          : 1,
    ]),
  );
}
// Fictional examples are independent of the user's ethical judgments.
const examples = [
  [9, 8, 6, 7, 0, 4, 0],
  [4, 4, 9, 4, 0, 2, 0],
  [7, 6, 7, 6, 0, 3, 0],
];
export function assess(f: Fields, id: string) {
  const hard: string[] = [],
    pending: string[] = [],
    soft: string[] = [];
  for (const k of Object.keys(constraints)) {
    const mode = f["rule-" + k],
      check = f["check-" + k + "-" + id];
    if (mode === "hard" && check !== "met") (check === "miss" ? hard : pending).push(k);
    if (mode === "soft" && check !== "met") soft.push(k);
  }
  return { hard, pending, soft, state: hard.length ? "blocked" : pending.length ? "pending" : "feasible" } as const;
}
export const round = (n: number) => Math.round(n * 100) / 100;
export function score(input: Inputs, weight: Inputs) {
  const sum = (ids: string[]) => ids.reduce((a, k) => a + input[k] * weight[k], 0);
  const benefit = round(sum(gains)),
    cost = round(sum(costs));
  return { benefit, cost, utility: round(benefit - cost) };
}
export function evaluate(f: Fields, weight = weights(f)) {
  const all = actionIds.map((id, i) => {
    const input: Inputs = Object.fromEntries(keys.map((k, j) => [k, number(f["term-" + id + "-" + k], examples[i][j], 10)]));
    return { id, input, ...assess(f, id), ...score(input, weight) };
  });
  const feasible = all.filter((x) => x.state === "feasible");
  const maximum = Math.max(...feasible.map((x) => x.utility));
  return all.map((x) => ({
    ...x,
    maximum: x.state === "feasible" && x.utility === maximum,
    pareto:
      x.state === "feasible" &&
      !feasible.some((y) => y.benefit >= x.benefit && y.cost <= x.cost && (y.benefit > x.benefit || y.cost < x.cost)),
  }));
}
