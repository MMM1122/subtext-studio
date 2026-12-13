"use client";
import { useState } from "react";
import Link from "next/link";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";

import { Panel, useSheet, Notes, Options, Numeric, Synthetic, param, useWords, type Pair } from "./Shared";
export const variables: Record<string, Pair> = {
  D: ["Difficulty", "难度"],
  E: ["Effort", "努力"],
  I: ["Interest", "兴趣"],
  M: ["Meaning", "意义"],
  A: ["Autonomy", "自主性"],
  C: ["Competence", "胜任感"],
  P: ["Physical discomfort", "身体不适"],
  X: ["External pressure", "外界压力"],
  R: ["Expected reward", "预期奖励"],
  G: ["Agency", "能动性"],
  O: ["Expected discovery", "预期发现"],
  J: ["Enjoyment", "愉悦"],
  S: ["Suffering", "痛苦"],
  W: ["Willingness to continue", "继续意愿"],
};
const A = { D: 8, E: 8, I: 2, M: 7, A: 3, C: 4, P: 2, X: 8, R: 4, G: 3, O: 2, J: 2, S: 8 };
const B = { ...A, I: 9, A: 9, C: 7, X: 1, R: 0, G: 8, O: 9, J: 9, S: 2 };
export function useScenario() {
  const sheet = useSheet("scenarios");
  const w = useWords();
  const cases: Record<string, string> = {
    A: w("Solver A · Burden", "解题者 A · 负担"),
    B: w("Solver B · Exploration", "解题者 B · 探索"),
    mixed: w("Mixed experience", "混合体验"),
  };
  const id = Object.hasOwn(cases, sheet.fields.selected) ? sheet.fields.selected : "B";
  const defaults: Record<string, number> = id === "B" ? B : id === "A" ? A : { ...B, P: 6, S: 7, J: 8 };
  const values = Object.fromEntries(Object.keys(defaults).map((k) => [k, param(sheet, id + "-" + k, defaults[k])]));
  const controls = (
    <div className="rs-stack">
      <Select aria-label={w("Scenario", "情境")} value={id} onChange={(e) => void sheet.save({ selected: e.target.value })}>
        {Object.entries(cases).map(([key, v]) => (
          <option key={key} value={key}>
            {v}
          </option>
        ))}
      </Select>
      <div className="rs-sliders">
        {Object.entries(values).map(([k, v]) => (
          <Numeric
            key={id + k}
            title={w(...variables[k]) + " · " + k}
            value={v}
            onChange={(v) => void sheet.save({ [id + "-" + k]: String(v) })}
          />
        ))}
      </div>
      <Button onClick={() => void sheet.save(Object.fromEntries(Object.entries(defaults).map(([k, v]) => [id + "-" + k, String(v)])))}>
        {w("Restore example", "还原示例")}
      </Button>
    </div>
  );
  return { controls, values, id };
}
const axes = [
  [
    "M",
    "G",
    ["Passive endurance", "被动承受"],
    ["Imposed meaning", "强加的意义"],
    ["Voluntary uncertainty", "自愿面对不确定"],
    ["Chosen purpose", "自选目的"],
  ],
  [
    "M",
    "I",
    ["Low motivation", "低动机"],
    ["Instrumental pursuit", "工具性追求"],
    ["Intrinsic exploration", "内在探索"],
    ["Meaningful passion", "有意义的热爱"],
  ],
  [
    "I",
    "D",
    ["Boredom or disengagement", "无聊或退出"],
    ["Routine engagement", "常规参与"],
    ["Potentially aversive challenge", "可能令人厌恶的挑战"],
    ["Enjoyable challenge", "愉快的挑战"],
  ],
  [
    "J",
    "S",
    ["Both low", "两者皆低"],
    ["Enjoyment without suffering", "愉悦而无痛苦"],
    ["Suffering without enjoyment", "痛苦而无愉悦"],
    ["Enjoyment with suffering", "愉悦与痛苦并存"],
  ],
] as const;
export function Matrices() {
  const [index, set] = useState(1);
  const { values: v, controls, id } = useScenario();
  const w = useWords();
  const [x, y, ...quadrants] = axes[index];
  const selected = Number(v[x] >= 5) + 2 * Number(v[y] >= 5);
  return (
    <>
      <Synthetic />
      <div className="rs-split">
        <Panel title={w("Same problem, different experiences", "同一问题，不同体验")}>
          <p>
            {w(
              "Two people attempt the same proof. Both exert considerable effort under high cognitive load. One suffers, the other enjoys discovery. Change one report at a time.",
              "两人尝试同一证明，同样费力且认知负荷高。一人感到痛苦，一人享受发现。每次改变一项报告。",
            )}
          </p>
          <div className="rs-actions">
            {axes.map(([a, b], i) => (
              <Button key={i} aria-pressed={index === i} onClick={() => set(i)}>
                {w(...variables[a])} × {w(...variables[b])}
              </Button>
            ))}
          </div>
          <figure className="rs-plane">
            <figcaption>
              ↑ {w(...variables[y])} · {v[y]}
            </figcaption>
            <div>
              {[2, 3, 0, 1].map((j) => (
                <span key={j} className={j === selected ? "rs-active" : ""}>
                  {w(...quadrants[j])}
                </span>
              ))}
              <i style={{ left: v[x] * 10 + "%", bottom: v[y] * 10 + "%" }} />
            </div>
            <figcaption>
              {w(...variables[x])} · {v[x]} →
            </figcaption>
          </figure>
          <p>
            {w(
              "Quadrants use 5 as an illustrative boundary. The other reports stay fixed unless you change them. Does the label fit?",
              "示意分界为5。其余报告保持不变，除非你主动修改。标签合适吗？",
            )}
          </p>
          <NoteForScenario id={id + index} />
          <Link className="rs-link" href="/philosophy/modeling">
            {w("Use these inputs in a model", "用这些输入建模")} →
          </Link>
        </Panel>
        <Panel title={w("Scenario", "情境")}>{controls}</Panel>
      </div>
    </>
  );
}
function NoteForScenario({ id }: { id: string }) {
  const s = useSheet("interpretation:" + id);
  return <Notes sheet={s} items={{ reading: ["Alternative reading", "另一种解读"] }} />;
}
const palette = ["#437c65", "#b48a42", "#b85c48", "#8c6cb0", "#5579a4", "#91984c", "#a35476"];
export function Plot({
  data,
  series,
  x = "x",
  height = 325,
  domain,
}: {
  data: Record<string, string | number>[];
  series: Record<string, string>;
  x?: string;
  height?: number;
  domain?: [number, number];
}) {
  const w = useWords();
  return (
    <div className="rs-plot">
      <ResponsiveContainer width="100%" height={height} minWidth={0} initialDimension={{ width: 600, height }}>
        <LineChart data={data} margin={{ top: 14, left: 0, right: 22, bottom: 10 }}>
          <CartesianGrid stroke="var(--line)" vertical={false} />
          <XAxis dataKey={x} stroke="var(--muted)" tick={{ fontSize: 12 }} />
          <YAxis width={40} domain={domain} stroke="var(--muted)" tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ background: "var(--paper)", borderColor: "var(--line)" }} />
          <Legend />
          {Object.entries(series).map(([k, name], i) => (
            <Line
              key={k}
              name={name}
              type="linear"
              dataKey={k}
              strokeWidth={2}
              stroke={palette[i % palette.length]}
              dot={data.length < 21}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <details>
        <summary>{w("View data table", "查看数据表")}</summary>
        <div className="rs-scroll">
          <table>
            <thead>
              <tr>
                <th>{x}</th>
                {Object.values(series).map((v) => (
                  <th key={v}>{v}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                <tr key={i}>
                  <td>{d[x]}</td>
                  {Object.keys(series).map((k) => (
                    <td key={k}>{d[k]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
const curves: Record<string, [string, string, number[]]> = {
  interest: ["Interest", "兴趣", [8, 9, 8, 6, 4, 9, 10]],
  enjoyment: ["Enjoyment", "愉悦", [7, 8, 7, 5, 3, 10, 9]],
  frustration: ["Frustration", "挫败", [0, 1, 3, 7, 9, 2, 1]],
  suffering: ["Suffering", "痛苦", [0, 0, 1, 2, 5, 1, 0]],
  competence: ["Perceived competence", "胜任感", [5, 6, 5, 4, 3, 8, 8]],
  motivation: ["Motivation", "动机", [8, 8, 9, 7, 6, 10, 9]],
  effort: ["Cognitive effort", "认知努力", [2, 4, 8, 9, 8, 6, 4]],
};
const events = [
  ["Curiosity", "好奇"],
  ["Exploration", "探索"],
  ["Challenge", "挑战"],
  ["Failed attempts", "尝试失败"],
  ["Frustration", "挫败"],
  ["Insight", "顿悟"],
  ["Renewed curiosity", "重燃好奇"],
] as const;
export function Temporal() {
  const w = useWords();
  const s = useSheet("time");
  const [name, setName] = useState("");
  const [moment, setMoment] = useState(0);
  const count = Math.round(param(s, "extra", 0, 0, 100));
  const all = [...events.map((p) => w(...p)), ...Array.from({ length: count }, (_, i) => s.fields["event" + (i + 7)])];
  const i = moment < all.length ? moment : 0;
  const keys = Object.keys(curves);
  const data = all.map(
    (_, j) =>
      ({ x: j + 1, ...Object.fromEntries(keys.map((k) => [k, param(s, k + j, curves[k][2][j] ?? 5)])) }) as Record<string, number>,
  );
  const active = keys.filter((k) => s.fields["hide" + k] !== "yes");
  return (
    <>
      <Synthetic />
      <Panel title={w("A proof over time", "一段证明历程")} tag={w("Hypothetical curves · equal intervals", "假设曲线 · 等间隔")}>
        <div className="rs-actions">
          {keys.map((k) => (
            <button
              className="lab-action"
              key={k}
              aria-pressed={active.includes(k)}
              onClick={() => void s.save({ ["hide" + k]: active.includes(k) && active.length > 1 ? "yes" : "no" })}
            >
              {w(curves[k][0], curves[k][1])}
            </button>
          ))}
        </div>
        <Plot data={data} series={Object.fromEntries(active.map((k) => [k, w(curves[k][0], curves[k][1])]))} domain={[0, 10]} />
        <div className="rs-actions">
          {all.map((event, j) => (
            <Button key={j} aria-pressed={i === j} onClick={() => setMoment(j)}>
              {j + 1}. {event}
            </Button>
          ))}
        </div>
        <div className="rs-sliders">
          {keys.map((k) => (
            <Numeric
              key={k}
              title={w(curves[k][0], curves[k][1])}
              value={data[i][k]}
              onChange={(v) => void s.save({ [k + i]: String(v) })}
            />
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!name.trim()) return;
            await s.save({ extra: String(count + 1), ["event" + all.length]: name });
            setMoment(all.length);
            setName("");
          }}
        >
          <Input
            aria-label={w("Event", "事件")}
            placeholder={w("Next event", "下一事件")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button type="submit" disabled={!name.trim() || count >= 100}>
            {w("Add event", "添加事件")}
          </Button>
        </form>
        <p>
          {w("Cumulative totals in rating-intervals", "累计值（评分 × 时段）")} ·{" "}
          {active.map((k) => w(curves[k][0], curves[k][1]) + " " + data.reduce((sum, d) => sum + d[k], 0)).join(" · ")}
        </p>
        <Notes
          sheet={s}
          items={{
            ["moment" + i]: ["Momentary experience", "当下体验"],
            retrospective: ["Looking back on the whole experience", "回顾整体体验"],
            anticipation: ["Anticipated next attempt", "预期下次体验"],
          }}
        />
      </Panel>
    </>
  );
}
const targets = [
  ["Suffering", "痛苦"],
  ["Meaning", "意义"],
  ["Discovery", "发现"],
  ["Challenge", "挑战"],
  ["Mastery", "掌握"],
  ["Achievement", "成就"],
  ["Recognition", "认可"],
  ["Identity confirmation", "身份确认"],
] as const;
export function Counterfactual() {
  const s = useSheet("counterfactual");
  const w = useWords();
  return (
    <Panel title={w("Seeking suffering or seeking discovery?", "追求痛苦，还是追求发现？")}>
      <div className="rs-two">
        <div>
          <h3>A · {w("Difficult route", "困难路径")}</h3>
          {w("Find the proof by hand, including an hour of repetitive arithmetic.", "手工寻找证明，包含一小时重复计算。")}
        </div>
        <div>
          <h3>B · {w("Remove friction", "减少阻力")}</h3>
          {w(
            "A tool handles the arithmetic. Hold discovery, enjoyment, credit and meaning constant.",
            "由工具计算。假定发现、愉悦、认可和意义相同。",
          )}
        </div>
      </div>
      <Options
        sheet={s}
        name="choice"
        title={["Which would you choose?", "你会选哪条路？"]}
        choices={{ open: ["Undecided", "待定"], A: ["A", "A"], B: ["B", "B"], same: ["Indifferent", "无差别"] }}
      />
      <p>{w("Possible targets · select all worth investigating", "可能的追求对象 · 可多选")}</p>
      <div className="rs-actions">
        {targets.map(([en, zh]) => (
          <Button
            key={en}
            aria-pressed={s.fields[en] === "yes"}
            onClick={() => void s.save({ [en]: s.fields[en] === "yes" ? "no" : "yes" })}
          >
            {w(en, zh)}
          </Button>
        ))}
      </div>
      <p>
        {s.fields.choice === "A"
          ? w(
              "Does extra work offer competence feedback, novelty, challenge, achievement, identity or another chance to discover? Then the pair is not matched.",
              "额外工作提供能力反馈、新奇、挑战、成就、身份或发现机会吗？若是，两者并未匹配。",
            )
          : w(
              "Saving time and avoiding pain could produce the same choice. Vary one cost while keeping discovery fixed.",
              "节约时间与避免痛苦可能导致同一选择。保持发现不变，改变一种代价。",
            )}
      </p>
      <p>{w("One choice cannot identify a motive.", "一次选择无法确定动机。")}</p>
      <Notes
        sheet={s}
        items={{
          alternativeA: ["Change A", "修改 A"],
          alternativeB: ["Change B", "修改 B"],
          competing: ["Rival explanations", "竞争解释"],
          test: ["What would distinguish them?", "如何区分？"],
        }}
      />
    </Panel>
  );
}
