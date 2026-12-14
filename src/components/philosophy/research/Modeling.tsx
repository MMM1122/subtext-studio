"use client";
import Constrained from "../personal/Constrained";
import Link from "next/link";
import { useState } from "react";
import { Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { PhilPage } from "../common";
import { Plot, useScenario, variables } from "./Simulation";
import { Sections, Panel, Synthetic, Notes, Numeric, Versions, param, useSheet, useWords, type Pair } from "./Shared";
import { families, pairs, precision, simulate, utility, type Family } from "@/features/philosophy/research/math";
const models: Record<Family, [Pair, Pair, Pair, Pair, Pair]> = {
  linear: [
    ["Linear", "线性"],
    ["Inputs add until the scale saturates.", "变量相加直至量表饱和。"],
    ["An extra unit of effort raises S by 0.18 away from bounds.", "未触及边界时，单位努力使 S 增加 0.18。"],
    ["A sudden collapse under fatigue would break additivity.", "疲劳下突然崩溃会破坏可加性。"],
    ["Compare residuals across effort levels.", "比较不同努力水平的残差。"],
  ],
  nonlinear: [
    ["Nonlinear", "非线性"],
    ["Difficulty enters S as D² / 10.", "难度以 D² / 10 进入 S。"],
    ["The same increment matters more at high demand.", "高要求下同样增量影响更大。"],
    ["Expertise may flatten the curve.", "专业技能可能使曲线变平。"],
    ["Sample many difficulty levels within person.", "在同一个体内采样多个难度。"],
  ],
  interaction: [
    ["Interaction", "交互作用"],
    ["Add k(u−5)(v−5)/5 to J and subtract it from S.", "J 加上 k(u−5)(v−5)/5，S 减去该项。"],
    ["A positive k changes the slope across the midpoint.", "正 k 会使中点两侧斜率不同。"],
    ["A benefit to enjoyment may leave suffering unchanged.", "愉悦增加时痛苦也可能不变。"],
    ["Cross both inputs independently and measure both outcomes.", "独立交叉改变两个输入，测量两个结果。"],
  ],
  threshold: [
    ["Threshold", "阈值"],
    ["Demand enters S as max(0, D−τ).", "难度以 max(0, D−τ) 进入 S。"],
    ["Below τ, D has no direct effect on S.", "低于 τ 时 D 对 S 无直接作用。"],
    ["Small challenges may already feel threatening.", "小挑战就可能带来威胁。"],
    ["Collect observations on both sides of τ.", "在阈值两侧采样。"],
  ],
  bayes: [
    ["Bayesian odds", "贝叶斯赔率"],
    [
      "Prior odds × assumed likelihood ratio exp((raw W−5)/3). W shows posterior probability × 10.",
      "先验赔率乘以假定似然比 exp((原始 W−5)/3)。W 为后验概率乘十。",
    ],
    ["When raw W equals 5 the prior is unchanged.", "原始 W 等于5时先验不变。"],
    ["A change of goal can invalidate this likelihood ratio.", "目标变化可能使似然比失效。"],
    ["Estimate likelihoods from held-out repeat choices before using predictions.", "用独立的重复选择数据校准似然。"],
  ],
  appraisal: [
    ["Appraisal first", "先评价"],
    ["Replace D in S with D(1−C/14)(1−I/20).", "将 S 中的 D 替换为 D(1−C/14)(1−I/20)。"],
    ["Competence and interest buffer perceived difficulty.", "胜任感和兴趣缓冲感知难度。"],
    ["Some experts notice more hazards.", "有些专家反而看到更多风险。"],
    ["Measure appraisal before experience and compare reverse pathways.", "在体验前测量评价，并比较反向路径。"],
  ],
};
export default function Modeling() {
  const w = useWords();
  return (
    <PhilPage
      wide
      kicker={w("Synthetic laboratory", "模拟实验室")}
      title={w("Mathematical Modeling", "数学建模")}
      intro={w(
        "Hold the task constant and change one assumption. Which predictions survive?",
        "固定任务，改变一个假设。哪些预测仍然成立？",
      )}
    >
      <Sections
        pages={{
          functions: ["Model explorer", "模型探索", <Explorer key="m" />],
          utility: ["Decision theory", "决策理论", <Utility key="u" />],
          constrained: ["Constrained Utility Model","约束效用模型",<Constrained key="limits"/>],
          marr: ["Marr’s three levels", "马尔的三个层次", <Marr key="a" />],
        }}
      />
    </PhilPage>
  );
}
const parameters: Record<string, [string, string, number]> = {
  cost: ["Demand cost", "难度代价", 0.5],
  relief: ["Interest buffer", "兴趣缓冲", 0.25],
  interest: ["Interest contribution", "兴趣贡献", 0.6],
  reward: ["Future reward", "未来回报", 0.2],
  burden: ["Burden weight", "痛苦权重", 0.45],
};
function Explorer() {
  const w = useWords(),
    s = useSheet("model"),
    { values: v, controls } = useScenario();
  const family = families.find((k) => k === s.fields.family) ?? "linear",
    info = models[family];
  const pair = pairs.find((k) => k === s.fields.pair) ?? "ID";
  const axes = Object.keys(v).filter(
    (k) => !["G", "J", "S"].includes(k) && (k !== "O" || (family === "interaction" && pair === "EO")),
  );
  const axis = axes.includes(s.fields.axis) ? s.fields.axis : "D";
  const params = {
    ...parameters,
    ...(family === "interaction"
      ? { cross: ["Interaction k", "交互 k", 0.5] }
      : family === "bayes"
        ? { prior: ["Prior probability", "先验概率", 0.5] }
        : family === "threshold"
          ? { cut: ["Threshold τ", "阈值 τ", 5] }
          : {}),
  } as typeof parameters;
  const p = Object.fromEntries(
    Object.entries(params).map(([k, [, , n]]) => [k, param(s, k, n, k === "cross" ? -1 : 0, k === "cut" ? 10 : 1)]),
  );
  const predict = (x: number) => simulate({ ...v, [axis]: x }, family, p, pair);
  const result = predict(v[axis]),
    lo = predict(Math.max(0, v[axis] - 1)),
    hi = predict(Math.min(10, v[axis] + 1));
  const series = Object.fromEntries(["S", "J", "W"].map((k) => [k, w(...variables[k])]));
  return (
    <>
      <Synthetic />
      <div className="rs-split">
        <Panel
          title={w("Three separate outcomes", "三个独立结果")}
          tag="S = f(D,E,I,M,A,C,P,X) · J = g(D,E,I,M,A,C,P,X) · W = h(S,J,M,A,R)"
        >
          <div className="rs-actions">
            {families.map((k) => (
              <Button
                key={k}
                aria-pressed={family === k}
                onClick={() => void s.save({ family: k, axis: k === "interaction" ? pair[1] : axis === "O" ? "D" : axis })}
              >
                {w(...models[k][0])}
              </Button>
            ))}
          </div>
          <div className="rs-metrics">
            {(["S", "J", "W"] as const).map((k) => (
              <div key={k}>
                <small>{series[k]}</small>
                <strong>{result[k]}</strong>
                <small>Δ {precision((hi[k] - lo[k]) / (Math.min(10, v[axis] + 1) - Math.max(0, v[axis] - 1)))}</small>
              </div>
            ))}
          </div>
          <label className="rs-label">
            {w("Sensitivity · vary horizontal axis", "敏感性 · 改变横轴")}
            <Select value={axis} onChange={(e) => void s.save({ axis: e.target.value })}>
              {axes.map((k) => (
                <option key={k} value={k}>
                  {w(...variables[k])} · {k}
                </option>
              ))}
            </Select>
          </label>
          <Plot series={series} data={Array.from({ length: 11 }, (_, x) => ({ x, ...predict(x) }))} domain={[0, 10]} />
          <p>
            {w(
              "Δ is local change per unit around the current input. Predictions use the scenario inputs and leave its reported S and J untouched.",
              "Δ 表示当前输入附近每单位变化。预测使用情境输入，原报告的 S 和 J 保持不变。",
            )}
          </p>
          <details>
            <summary>{w("Equations and scale", "公式与量表")}</summary>
            <div className="rs-math">
              S = {p.cost}d + .18E + .35P + .26X − {p.relief}I − .15C − .1A − .06M − t<br />J = 1 + {p.interest}I + .18M + .12A + .14C
              − .13X − .1P − .05E − .2{family === "linear" ? "D" : "|D−C|"} + t<br />
              {family === "bayes" ? "W₀" : "W"} = {p.reward}R + .25M + .25A + .55J − {p.burden}S
              {family === "bayes" && (
                <>
                  <br />L = exp((W₀−5)/3) · W = 10 × {p.prior}L / (1 − {p.prior} + {p.prior}L)
                </>
              )}
            </div>
            <p>
              {w(
                "Default d = D and t = 0. Clip each result to 0–10 after any transformation. All coefficients are invented for exploration. O only enters the E × O extension.",
                "默认 d = D，t = 0。变换后各结果限定在0到10。所有系数仅为模拟，O 只用于 E × O 扩展。",
              )}
            </p>
          </details>
          <dl className="rs-dl">
            {[
              ["Assumption & interpretation", "假设与解读"],
              ["Prediction", "预测"],
              ["Limit & counterexample", "局限与反例"],
              ["Evidence needed", "所需证据"],
            ].map(([en, zh], i) => (
              <div key={en}>
                <dt>{w(en, zh)}</dt>
                <dd>{w(...info[i + 1])}</dd>
              </div>
            ))}
          </dl>
          <Notes sheet={s} items={{ [family + "-revision"]: ["Alternative assumption or model", "替代假设或模型"] }} />
          <Versions
            sheet={s}
            initial={{ family, axis, pair, ...Object.fromEntries(Object.entries({ ...p, ...v }).map(([k, v]) => [k, String(v)])) }}
          />
          <Link className="rs-link" href="/philosophy/research#experiment">
            {w("Design a test", "设计实验")} →
          </Link>
        </Panel>
        <div className="rs-stack">
          <Panel title={w("Parameters", "参数")}>
            {family === "interaction" && (
              <Select
                aria-label={w("Interaction pair", "交互组合")}
                value={pair}
                onChange={(e) => void s.save({ pair: e.target.value, axis: e.target.value[1] })}
              >
                {pairs.map((k) => (
                  <option value={k} key={k}>
                    {k
                      .split("")
                      .map((c) => w(...variables[c]))
                      .join(" × ")}
                  </option>
                ))}
              </Select>
            )}
            {Object.entries(params).map(([k, [en, zh]]) => (
              <Numeric
                key={k}
                title={w(en, zh)}
                value={p[k]}
                min={k === "cross" ? -1 : 0}
                max={k === "cut" ? 10 : 1}
                step={k === "cut" ? 0.5 : 0.05}
                onChange={(n) => void s.save({ [k]: String(n) })}
              />
            ))}
          </Panel>
          <Panel title={w("Shared scenario", "共享情境")}>{controls}</Panel>
        </div>
      </div>
    </>
  );
}
const components: Record<string, [string, string, number]> = {
  outcome: ["Expected external outcome", "预期外在结果", 0],
  intrinsic: ["Intrinsic activity value", "活动内在价值", 7],
  information: ["New information", "新信息价值", 3],
  effort: ["Effort cost", "努力成本", 4],
  harm: ["Harm cost", "伤害成本", 0],
  opportunity: ["Opportunity cost", "机会成本", 2],
};
function Utility() {
  const s = useSheet("utility"),
    w = useWords(),
    [view, set] = useState(0);
  const v = Object.fromEntries(Object.entries(components).map(([k, [, , n]]) => [k, param(s, k, n)]));
  return (
    <>
      <Synthetic />
      <Panel title={w("Would you solve it for free?", "你愿意无偿解题吗？")}>
        <a className="rs-link" href="#constrained">{w("Explore the V1.1 constrained model","探索 V1.1 约束模型")} →</a>
        <p>
          {w(
            "Imagine a proof with no pay, career benefit or public credit. Separate the enjoyment of searching from what the solution teaches you.",
            "设想一个没有收入、职业收益或公开认可的证明。区分探索的乐趣和解答带来的新知识。",
          )}
        </p>
        <div className="rs-math">
          U(a) = {v.outcome} + {v.intrinsic} + {v.information} − {v.effort} − {v.harm} − {v.opportunity} ={" "}
          <strong>{utility(v)}</strong>
        </div>
        <div className="rs-sliders">
          {Object.entries(components).map(([k, [en, zh]]) => (
            <Numeric key={k} title={w(en, zh)} value={v[k]} onChange={(n) => void s.save({ [k]: String(n) })} />
          ))}
        </div>
        <p>
          {w("At zero external reward", "外在奖励为零时")} · U = {utility({ ...v, outcome: 0 })}
        </p>
        <p>
          {w(
            "Assumes additive, comparable values. Count an instrumental gain once. If fatigue is already in effort, charging it again as harm overstates cost. Compare stated trade-offs with repeated choices.",
            "假定价值可加可比。工具收益只计算一次。疲劳若已计入努力，再算伤害就会夸大成本。用重复选择核对陈述的权衡。",
          )}
        </p>
        <div className="rs-actions">
          {[
            ["Normative", "规范性"],
            ["Descriptive", "描述性"],
          ].map(([a, b], i) => (
            <Button key={a} aria-pressed={view === i} onClick={() => set(i)}>
              {w(a, b)}
            </Button>
          ))}
        </div>
        <Notes
          sheet={s}
          items={
            view
              ? { observed: ["What did the person choose? What else might explain it?", "当事人如何选择？还有什么解释？"] }
              : {
                  principle: [
                    "Which values should count, and what harm should rule an option out?",
                    "应计入哪些价值？什么伤害足以排除选项？",
                  ],
                }
          }
        />
        <Link className="rs-link" href="/philosophy/sandbox">
          {w("Explore a life decision", "探索人生决策")} →
        </Link>
      </Panel>
    </>
  );
}
function Marr() {
  const w = useWords(),
    s = useSheet("marr");
  return (
    <>
      <p>
        {w(
          "An application of Marr’s framework to voluntary effort. All mechanisms below are hypotheses.",
          "将马尔框架用于自愿努力。以下机制均为假设。",
        )}
      </p>
      {[
        [
          "Computational",
          "计算层",
          "What problem would choosing between instrumental and experiential value solve?",
          "权衡工具价值与体验价值可解决什么问题？",
        ],
        [
          "Algorithmic",
          "算法层",
          "Could appraisal guide attention, curiosity and information seeking, updating beliefs about reward after each trial?",
          "评价是否引导注意、好奇和信息寻求，并在每轮之后更新奖励信念？",
        ],
        [
          "Implementational",
          "实现层",
          "Which physiological measurements could distinguish competing accounts? A correlation with arousal cannot identify a neural mechanism.",
          "哪些生理测量能区分不同解释？与唤醒的相关性不能确定神经机制。",
        ],
      ].map(([a, b, c, d], i) => (
        <Panel key={a} title={w(a, b)}>
          <p>{w(c, d)}</p>
          <Notes
            sheet={s}
            items={{ [a]: ["Candidate explanation", "候选解释"], [a + "-test"]: ["Discriminating evidence", "区分证据"] }}
          />
          <Link className="rs-link" href={"/philosophy/sources#papers/" + ["marr", "information", "mental"][i]}>
            {w("Background reading", "背景阅读")} →
          </Link>
        </Panel>
      ))}
    </>
  );
}
