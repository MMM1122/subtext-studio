"use client";
import { useState } from "react";
import { Select, BufferedInput } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  evaluate,
  keys,
  terms,
  actionIds,
  constraints,
  weights,
  weightPresets,
  score,
} from "@/features/philosophy/personal/decisions";
import {
  Panel,
  useWords,
  Notes,
  Numeric,
  Options,
  useSheet,
  Versions,
  Synthetic,
  type Pair,
  type SheetState,
} from "../research/Shared";
import { Plot } from "../research/Simulation";
import { CaseHeader, useCase } from "./Cases";

type Comparison = ReturnType<typeof evaluate>;
function Pareto({ rows }: { rows: Comparison }) {
  const w = useWords();
  const feasible = rows.filter((r) => r.state === "feasible");
  if (!feasible.length)
    return (
      <p className="rs-caution">
        {w(
          "No action clears the hard constraints yet. Review each limit before comparing utilities.",
          "暂时没有通过硬约束的行动。比较效用前请审查每项约束。",
        )}
      </p>
    );
  const bound = (k: "benefit" | "cost") => Math.max(5, ...feasible.map((p) => Math.ceil(p[k] / 5) * 5));
  const xmax = bound("cost"),
    ymax = bound("benefit");
  const x = (v: number) => 44 + (v / xmax) * 330,
    y = (v: number) => 212 - (v / ymax) * 174;
  const front = feasible.filter((p) => p.pareto).sort((a, b) => a.cost - b.cost);
  return (
    <figure className="pf-plot">
      <figcaption>{w("Weighted benefit ↑", "加权收益 ↑")}</figcaption>
      <svg viewBox="0 0 410 245" role="img" aria-label={w("Pareto frontier for feasible actions", "可行行动的帕累托前沿")}>
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} fill="currentColor" fontSize="12">
            <path d={"M44 " + y((i * ymax) / 5) + "H374 M" + x((i * xmax) / 5) + " 38V212"} stroke="var(--line)" fill="none" />
            <text x="35" y={y((i * ymax) / 5) + 4} textAnchor="end">
              {(i * ymax) / 5}
            </text>
            <text x={x((i * xmax) / 5)} y="233" textAnchor="middle">
              {(i * xmax) / 5}
            </text>
          </g>
        ))}
        <polyline
          points={front.map((r) => [x(r.cost), y(r.benefit)].join(",")).join(" ")}
          fill="none"
          stroke="var(--gold)"
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        {feasible.map((r, i) => {
          const same = feasible.filter((p) => p.cost === r.cost && p.benefit === r.benefit);
          if (same[0] !== r) return null;
          return (
            <g key={r.id} transform={"translate(" + x(r.cost) + "," + y(r.benefit) + ")"}>
              <circle r="6" fill={r.pareto ? "var(--gold)" : "var(--muted)"} stroke="var(--paper)" strokeWidth="2" />
              <text y={i === 1 && r.benefit > ymax / 5 ? 21 : -12} textAnchor="middle" fill="currentColor" fontSize="13">
                {same.map((v) => v.id).join("/")}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>{w("Weighted cost →", "加权代价 →")}</figcaption>
      <p>
        {w(
          "Gold marks an option for which no feasible alternative improves one axis without worsening the other. Dashes connect discrete options only.",
          "金色表示没有其他可行选项能在一轴上更好且另一轴不变差。虚线仅连接离散选项。",
        )}
      </p>
    </figure>
  );
}
const mode: Record<string, Pair> = {
  off: ["Inactive", "未启用"],
  soft: ["Soft · weigh separately", "软约束 · 单独权衡"],
  hard: ["Hard · required", "硬约束 · 必须满足"],
};
const checks: Record<string, Pair> = { open: ["Unknown", "未知"], met: ["Met", "满足"], miss: ["Unmet", "未满足"] };
function Limits({ s, names }: { s: SheetState; names: string[] }) {
  const w = useWords();
  return (
    <Panel title={w("Define the feasible set", "定义可行集")}>
      <p>
        {w(
          "Set your own limits. An unmet hard constraint excludes an action. An unknown one keeps it pending. Soft concerns remain visible for discussion without changing any numbers.",
          "自行设定底线。硬约束未满足则排除该行动，未知则待核实。软约束保留供讨论，不自动改变数值。",
        )}
      </p>
      {Object.entries(constraints).map(([key, title]) => {
        const name = "rule-" + key,
          active = ["hard", "soft"].includes(s.fields[name]);
        return (
          <div key={key} className="pf-rule">
            <Options sheet={s} name={name} title={title} choices={mode} />
            {active && (
              <>
                <label className="rs-label">
                  {w("My limit", "我的界限")}
                  <BufferedInput
                    multiline
                    rows={2}
                    aria-label={w(...title) + " · " + w("Limit", "界限")}
                    value={s.fields["limit-" + key] ?? ""}
                    onCommit={(v) => void s.save({ ["limit-" + key]: v })}
                  />
                </label>
                <div className="pf-columns">
                  {actionIds.map((id, i) => (
                    <Options
                      key={id}
                      sheet={s}
                      name={"check-" + key + "-" + id}
                      title={[title[0] + " · " + id + " · " + names[i], title[1] + " · " + id + " · " + names[i]]}
                      choices={checks}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        );
      })}
      <Notes sheet={s} items={{ trade: ["Soft trade-offs, consent and possible mitigation", "软约束的权衡、同意与缓解方案"] }} />
    </Panel>
  );
}
export default function Constrained() {
  const w = useWords(),
    { item, names } = useCase(),
    s = useSheet("v11:model:" + item.id);
  const [view, choose] = useState(0),
    [focus, select] = useState(0),
    [axis, setAxis] = useState("process");
  const weight = weights(s.fields),
    rows = evaluate(s.fields, weight),
    r = rows[focus];
  const maxima = rows.filter((x) => x.maximum);
  const initial = Object.fromEntries(
    rows.flatMap((row, i) => [["name-" + row.id, names[i]], ...keys.map((k) => ["term-" + row.id + "-" + k, String(row.input[k])])]),
  );
  return (
    <>
      <Synthetic />
      <CaseHeader view="constrained" />
      <div className="rs-actions">
        <a className="rs-link" href={"/philosophy/builder#ethics/" + item.id}>
          {w("Edit actions and judgment", "编辑行动与判断")} →
        </a>
        <a className="rs-link" href="/philosophy/builder#responsibility">
          {w("Responsibility Audit", "责任审查")} →
        </a>
      </div>
      <div className="rs-actions">
        {[
          ["Objective", "目标函数"],
          ["Constraints", "约束条件"],
          ["Sensitivity", "敏感性"],
        ].map(([en, zh], i) => (
          <Button key={i} aria-pressed={view === i} onClick={() => choose(i)}>
            {w(en, zh)}
          </Button>
        ))}
      </div>
      <div className="pf-model" key={item.id}>
        {view === 0 ? (
          <Panel
            title={w("Constrained Utility Model", "约束效用模型")}
            tag={w("Conceptual · maximize U(a) over feasible actions", "概念模型 · 在可行行动中最大化 U(a)")}
          >
            <div className="rs-math">
              U(a) = {keys.map((k, i) => (i ? (i < 3 ? " + " : " − ") : "") + weight[k] + " × " + w(...terms[k])).join("")}
            </div>
            <p>
              {w(
                "The starting values are invented. Separate your interest in the subject from the experience of doing the work. Include expected consequences only once. Harm and conflict start at zero. Leave a concern unpriced and express it as a limit if appropriate.",
                "初始数值为假设。区分对主题的兴趣与实践过程的体验，预期后果只计一次。伤害与责任冲突项初值为零。如不宜定价，可将其设为约束。",
              )}
            </p>
            <Options sheet={s} name="objective" title={["Objective function", "目标函数"]} choices={weightPresets} />
            {s.fields.objective === "custom" && (
              <div className="rs-sliders">
                {keys.map((k) => (
                  <Numeric
                    key={k}
                    title={w("Weight · ", "权重 · ") + w(...terms[k])}
                    value={weight[k]}
                    max={3}
                    step={0.1}
                    onChange={(v) => void s.save({ ["weight-" + k]: String(v) })}
                  />
                ))}
              </div>
            )}
            <div className="rs-actions">
              {names.map((v, i) => (
                <Button key={i} aria-pressed={focus === i} onClick={() => select(i)}>
                  {actionIds[i]} · {v}
                </Button>
              ))}
            </div>
            <div className="rs-sliders">
              {keys.map((k) => (
                <Numeric
                  key={k}
                  title={w(...terms[k])}
                  value={r.input[k]}
                  onChange={(n) => void s.save({ ["term-" + r.id + "-" + k]: String(n) })}
                />
              ))}
            </div>
            <Notes
              sheet={s}
              items={{
                assumptions: ["Assumptions, units and time horizon", "假设、单位与时间范围"],
                alternative: ["Alternative objective or omitted value", "替代目标或遗漏价值"],
              }}
            />
          </Panel>
        ) : view === 1 ? (
          <Limits s={s} names={names} />
        ) : (
          <Panel title={w("Sensitivity to one weight", "单一权重敏感性")}>
            <label className="rs-label">
              {w("Vary one weight", "改变一个权重")}
              <Select value={axis} onChange={(e) => setAxis(e.target.value)}>
                {keys.map((k) => (
                  <option key={k} value={k}>
                    {w(...terms[k])}
                  </option>
                ))}
              </Select>
            </label>
            <p>
              {w(
                "Horizontal axis · weight from 0 to 3. Vertical axis · synthetic utility. Hold the remaining weights and constraints fixed.",
                "横轴为 0 到 3 的权重，纵轴为合成效用。其余权重与约束不变。",
              )}
            </p>
            {maxima.length > 0 ? (
              <Plot
                data={Array.from({ length: 13 }, (_, i) => ({
                  x: i / 4,
                  ...Object.fromEntries(rows.map((p) => [p.id, score(p.input, { ...weight, [axis]: i / 4 }).utility])),
                }))}
                series={Object.fromEntries(rows.filter((p) => p.state === "feasible").map((p) => [p.id, p.id]))}
              />
            ) : (
              <p>{w("Resolve the hard constraints to see curves.", "请先确认硬约束，再查看曲线。")}</p>
            )}
            <Notes sheet={s} items={{ robust: ["Which assumptions change the comparison?", "哪些假设改变比较结果？"] }} />
          </Panel>
        )}
        <Panel title={w("Pareto trade-offs", "帕累托权衡")} tag={w("Synthetic · feasible actions only", "合成示例 · 仅比较可行行动")}>
          <Pareto rows={rows} />
          <div className="rs-scroll">
            <table>
              <thead>
                <tr>
                  {[w("Action", "行动"), w("Benefit", "收益"), w("Cost", "代价"), "U(a)"].map((k) => (
                    <th key={k}>{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((p, i) => (
                  <tr key={p.id}>
                    <th>
                      {p.id} · {names[i]}
                    </th>
                    <td>{p.benefit}</td>
                    <td>{p.cost}</td>
                    <td>{p.state === "feasible" ? p.utility : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.map((p) => (
            <div key={p.id}>
              <b>
                {p.id} ·{" "}
                {p.state === "blocked"
                  ? w("Excluded", "已排除")
                  : p.state === "pending"
                    ? w("Pending", "待核实")
                    : p.pareto
                      ? w("Feasible · frontier", "可行 · 前沿")
                      : w("Feasible", "可行")}
              </b>
              {[
                [p.hard, w("Unmet", "未满足")],
                [p.pending, w("Unknown", "未知")],
                [p.soft, w("Review soft limits", "审查软约束")],
              ].map(
                ([items, label]) =>
                  Array.isArray(items) &&
                  items.length > 0 && (
                    <p key={String(label)}>
                      {label} · {items.map((k) => w(...constraints[k])).join(" / ")}
                    </p>
                  ),
              )}
            </div>
          ))}
          {maxima.length > 0 && (
            <p className="rs-caution">
              {w("Maximum under these assumptions", "当前假设下的最大值")} · {maxima.map((x) => x.id).join(" / ")} ({maxima[0].utility}
              ). {w("Ethical judgment remains open.", "伦理判断仍需独立作出。")}
            </p>
          )}
          <Versions sheet={s} initial={initial} />
        </Panel>
      </div>
    </>
  );
}
