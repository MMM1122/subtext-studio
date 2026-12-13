"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { PhilPage } from "../common";
import { factorial, precision } from "@/features/philosophy/research/math";
import { questions } from "@/features/philosophy/research/problems";
import { downloadFile } from "@/lib/export/download";
import { Diagram } from "./Map";
import { Notebook } from "./Notebook";
import { Plot } from "./Simulation";
import {
  useGroup,
  useSheet,
  useWords,
  useFragment,
  Panel,
  Notes,
  Sections,
  Synthetic,
  Numeric,
  Options,
  Versions,
  param,
  type Pair,
} from "./Shared";
export default function Research() {
  const w = useWords();
  return (
    <PhilPage
      wide
      kicker={w("Inquiry notebook", "研究笔记")}
      title={w("Research Design", "研究设计")}
      intro={w(
        "What observation would change your mind? Map the alternatives before simulating a result.",
        "什么观察能改变你的看法？先梳理替代解释，再模拟结果。",
      )}
    >
      <Sections
        pages={{
          questions: ["Questions", "研究问题", <Notebook key="n" />],
          experiment: ["Experiment", "实验设计", <Experiment key="e" />],
          diagram: ["Causal diagram", "因果图", <Diagram key="d" mode="study" />],
          simulation: ["Synthetic data", "合成数据", <Simulation key="s" />],
        }}
      />
    </PhilPage>
  );
}
const plans: Record<string, [Pair, Pair]> = {
  factorial: [
    ["2 × 2 factorial", "2 × 2 析因"],
    ["Randomize two prompts. Estimate main effects and the difference of differences.", "随机分配两种提示，估计主效应及差中之差。"],
  ],
  within: [
    ["Within subjects", "被试内"],
    ["Counterbalance task order and model paired differences and carryover.", "平衡任务顺序，建模配对差异和延续效应。"],
  ],
  between: [
    ["Between subjects", "被试间"],
    ["Randomize groups and check baseline balance. Estimate group contrasts.", "随机分组，检查基线平衡，估计组间对比。"],
  ],
  long: [
    ["Longitudinal", "纵向研究"],
    ["Specify follow-up intervals, attrition and individual change slopes.", "指定随访时间、流失及个体变化斜率。"],
  ],
  sampling: [
    ["Experience sampling", "体验采样"],
    ["Predefine prompts, missed reports and clustering by person.", "预设采样提示、缺失报告和个体聚类。"],
  ],
};
const outcomes: Pair[] = [
  ["Perceived difficulty", "感知难度"],
  ["Mental effort", "心理努力"],
  ["Enjoyment", "愉悦"],
  ["Frustration", "挫败感"],
  ["Psychological distress", "心理困扰"],
  ["Willingness to continue", "继续意愿"],
  ["Voluntary re-engagement", "自愿再次参与"],
];
const confounds: Pair[] = [
  ["Prior knowledge", "先前知识"],
  ["Task competence", "任务能力"],
  ["Performance", "表现"],
  ["Autonomy", "自主性"],
  ["External rewards", "外部奖励"],
  ["Baseline affect", "基线情绪"],
  ["Fatigue", "疲劳"],
  ["Individual differences", "个体差异"],
];
function Experiment() {
  const w = useWords(),
    hash = useFragment().split("/")[1],
    rows = useGroup("rq");
  const list = new Map(questions.map((p, i) => [String(i + 1), w(...p)]));
  for (const row of rows)
    if (row.fields.statement || row.fields.original) list.set(row.id.slice(3), row.fields.statement || row.fields.original);
  const id = list.has(hash) ? hash : "1";
  const s = useSheet("experiment:" + id);
  const kind = Object.hasOwn(plans, s.fields.design) ? plans[s.fields.design] : plans.factorial;
  return (
    <>
      <Panel tag={w("Design notebook", "设计笔记")} key={id} title={list.get(id)!}>
        <label className="rs-label">
          {w("Research question", "研究问题")}
          <Select
            value={id}
            onChange={(e) => {
              window.location.hash = "experiment/" + e.target.value;
            }}
          >
            {Array.from(list, ([key, label]) => (
              <option value={key} key={key}>
                {label}
              </option>
            ))}
          </Select>
        </label>
        <a className="rs-link" href={"#questions/" + id}>
          {w("Edit question", "编辑问题")} →
        </a>
        <Options
          sheet={s}
          name="design"
          title={["Design", "研究设计"]}
          choices={Object.fromEntries(Object.entries(plans).map(([k, v]) => [k, v[0]]))}
        />
        <p>{w(...kind[1])}</p>
        {kind === plans.factorial && (
          <div className="rs-two">
            {["A", "B", "C", "D"].map((g, i) => (
              <div key={g}>
                <b>{g}</b> · {i < 2 ? w("Low interest", "低兴趣") : w("High interest", "高兴趣")} ×{" "}
                {i % 2 ? w("High meaning", "高意义") : w("Low meaning", "低意义")}
              </div>
            ))}
          </div>
        )}
        <p className="rs-caution">
          {w(
            "Measure baseline personal interest separately. Randomize a situational prompt, then check both reported interest and meaning in every group. A prompt may shift both. Assignment identifies prompt effects, not independent effects of the resulting feelings.",
            "单独测量个人基线兴趣。随机分配情境提示，在各组检查报告的兴趣和意义。提示可能同时影响二者。随机化识别的是提示效应，不能直接分离感受本身的效应。",
          )}
        </p>
        <Notes
          sheet={s}
          items={{
            hypothesis: ["If… then… because…", "如果…那么…因为…"],
            falsifier: ["Disconfirming result", "反证结果"],
            operation: ["Operational definitions and sampling times", "操作定义与采样时间"],
            checks: ["Manipulation and spillover checks", "操纵与溢出检查"],
          }}
        />
        {(
          [
            ["Outcomes", "因变量", outcomes],
            ["Candidate confounders", "候选混淆因素", confounds],
          ] as const
        ).map(([a, b, list]) => (
          <div key={a}>
            <h3>{w(a, b)}</h3>
            <div className="rs-actions">
              {list.map(([en, zh]) => (
                <Button
                  key={en}
                  aria-pressed={s.fields[en] === "yes"}
                  onClick={() => void s.save({ [en]: s.fields[en] === "yes" ? "no" : "yes" })}
                >
                  {w(en, zh)}
                </Button>
              ))}
            </div>
          </div>
        ))}
        <p>
          {w(
            "Check timing before adjusting for performance or autonomy. Either could be an effect of treatment.",
            "控制表现或自主性前先核对时间顺序，它们也可能是处理结果。",
          )}
        </p>
        <Notes
          sheet={s}
          items={{
            plan: ["Analysis, missingness and exclusion rules", "分析、缺失与排除规则"],
            prior: ["Bayesian alternative · prior, likelihood and checks", "贝叶斯方案 · 先验、似然和检验"],
            revision: ["Revision and justification", "修订与理由"],
          }}
        />
        <Options
          sheet={s}
          name="status"
          title={["Hypothesis status", "假设状态"]}
          choices={{ unresolved: ["Unresolved", "未解决"], rejected: ["Rejected", "拒绝"], revised: ["Revised", "已修订"] }}
        />
        <Versions
          sheet={s}
          initial={{ question: list.get(id)!, design: s.fields.design || "factorial", status: s.fields.status || "unresolved" }}
        />
        <a className="rs-link" href="#simulation">
          {w("Simulate the factorial example", "模拟析因示例")} →
        </a>
      </Panel>
    </>
  );
}
function Simulation() {
  const s = useSheet("simulation"),
    w = useWords(),
    [bayes, set] = useState(false);
  const n = Math.round(param(s, "n", 12, 4, 50)),
    seed = param(s, "seed", 42, 1, 99999),
    sd = param(s, "sd", 1, 0.1, 5);
  const { rows, means, beta, fitted, variance } = factorial(
    seed,
    n,
    param(s, "i", 1, -3, 3),
    param(s, "m", 0.5, -3, 3),
    param(s, "im", 1, -3, 3),
    param(s, "noise", 3, 1, 6),
  );
  const weight = sd ** 2 / (sd ** 2 + variance);
  const label = outcomes[Number(s.fields.outcome ?? 2)] ?? outcomes[2];
  return (
    <>
      <Synthetic />
      <Panel
        title={w("Factorial simulation", "析因模拟")}
        tag={w("Illustrative continuous response · independent groups", "连续反应示例 · 独立组")}
      >
        <p>
          {w(
            "Generate balanced, independent groups with uniform noise. The outcome is an arbitrary continuous index. For re-engagement, model time spent. This simulation does not fit your personal records.",
            "生成带均匀噪声的平衡独立组。结果为任意连续指标，再次参与使用时长。本模拟不拟合个人记录。",
          )}
        </p>
        <Select
          aria-label={w("Simulated outcome", "模拟结果")}
          value={s.fields.outcome ?? 2}
          onChange={(e) => void s.save({ outcome: e.target.value })}
        >
          {outcomes.map((p, i) => (
            <option key={i} value={i}>
              {w(...p)}
            </option>
          ))}
        </Select>
        <div className="rs-sliders">
          {(
            [
              ["n", "Per cell", "每组人数", 12, 4, 50],
              ["i", "Interest", "兴趣", 1, -3, 3],
              ["m", "Meaning", "意义", 0.5, -3, 3],
              ["im", "Interaction", "交互", 1, -3, 3],
              ["noise", "Noise width", "噪声宽度", 3, 1, 6],
            ] as const
          ).map(([k, a, b, d, min, max]) => (
            <Numeric
              title={w(a, b)}
              key={k}
              min={min}
              max={max}
              step={k === "n" ? 1 : 0.25}
              value={param(s, k, d, min, max)}
              onChange={(v) => void s.save({ [k]: String(v) })}
            />
          ))}
        </div>
        <div className="rs-actions">
          <Button onClick={() => void s.save({ seed: String((seed % 99999) + 1) })}>
            {w("Regenerate", "重新生成")} · {seed}
          </Button>
          <Button
            onClick={() =>
              downloadFile(
                "synthetic-factorial.csv",
                [
                  "synthetic_group,interest,meaning,response,fitted",
                  ...rows.map((r, i) => [r.group, r.I, r.M, r.y, fitted[i]].join(",")),
                ].join("\n"),
                "text/csv",
              )
            }
          >
            {w("Download synthetic CSV", "下载合成 CSV")}
          </Button>
        </div>
        <div className="rs-two">
          <div>
            <h3>
              {w("Interaction", "交互作用")} · {w(...label)}
            </h3>
            <Plot
              data={[0, 1].map((i) => ({
                x: i ? w("High I", "高兴趣") : w("Low I", "低兴趣"),
                low: precision(means[2 * i]),
                high: precision(means[2 * i + 1]),
              }))}
              series={{ low: w("Low meaning", "低意义"), high: w("High meaning", "高意义") }}
            />
          </div>
          <div>
            <h3>{w("OLS by group · A to D", "分组回归 · A 至 D")}</h3>
            <Plot
              data={rows.map((r, i) => ({ x: r.group + ((i % n) + 1), y: precision(r.y), fit: precision(fitted[i]) }))}
              series={{ y: w("Synthetic", "模拟值"), fit: w("Fitted", "拟合值") }}
            />
          </div>
        </div>
        <p className="rs-math">
          ŷ = {precision(beta[0])} + ({precision(beta[1])})I + ({precision(beta[2])})M + ({precision(beta[3])})IM
        </p>
        <Button aria-pressed={bayes} onClick={() => set(!bayes)}>
          {w("Bayesian sensitivity", "贝叶斯敏感性")}
        </Button>
        {bayes && (
          <>
            <Numeric
              title={w("Prior SD", "先验标准差")}
              min={0.1}
              max={5}
              step={0.1}
              value={sd}
              onChange={(v) => void s.save({ sd: String(v) })}
            />
            <p>
              {w(
                "Illustrative normal approximation for the interaction, using a zero-centered normal prior and plug-in sampling variance. Posterior mean ± SD",
                "交互项使用正态近似、零均值正态先验与估计抽样方差。后验均值 ± 标准差",
              )}{" "}
              · {precision(weight * beta[3])} ± {precision(Math.sqrt(weight * variance))}
            </p>
          </>
        )}
      </Panel>
    </>
  );
}
