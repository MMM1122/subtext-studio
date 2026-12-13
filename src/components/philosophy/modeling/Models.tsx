"use client";
import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { l } from "@/features/philosophy/content/l";
import { INTERACTIONS, MODEL_DOCS, VAR_LABELS } from "@/features/philosophy/content/modeling";
import {
  DEFAULT_INPUTS,
  DEFAULT_WEIGHTS,
  MODEL_KINDS,
  MODEL_VARS,
  bayesTrajectory,
  evaluate,
  sensitivity,
  sweep,
  syntheticAgents,
  type Inputs,
  type ModelKind,
  type Output,
  type Weights,
} from "@/features/philosophy/models";
import type { L } from "@/features/philosophy/types";
import { useDoc } from "@/lib/philosophy/useDoc";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { Caveat, NoteBox, Panel, PhilPage, Segmented, Tex } from "../common";

interface State {
  kind: ModelKind;
  inputs: Inputs;
  weights: Weights;
}

const OUT_LABELS: Record<keyof Output, L> = {
  S: l("S · subjective suffering", "S · 主观痛苦"),
  J: l("J · enjoyment", "J · 享受"),
  W: l("W · willingness to continue", "W · 继续的意愿"),
};
const OUT_COLOR: Record<keyof Output, string> = { S: "#a5574a", J: "#3f6b4f", W: "#6b7f99" };
const DOC_ROWS: { k: keyof (typeof MODEL_DOCS)["linear"]; label: L }[] = [
  { k: "assumptions", label: l("Assumptions", "假设") },
  { k: "interpretation", label: l("Interpretation", "诠释") },
  { k: "predictions", label: l("Predictions", "预测") },
  { k: "limitations", label: l("Limitations", "局限") },
  { k: "counterexamples", label: l("Counterexamples", "反例") },
  { k: "evidence", label: l("Required empirical evidence", "所需实证证据") },
];

function initialKind(): ModelKind {
  if (typeof window === "undefined") return "interaction";
  const h = window.location.hash.replace(/^#m-/, "") as ModelKind;
  return MODEL_KINDS.includes(h) ? h : "interaction";
}

const tick = { fontSize: 11, fill: "var(--muted)" };
const tip = { background: "var(--bg)", border: "1px solid var(--line)", fontSize: 12 };

export function Models() {
  const { tl } = useT();
  const [st, set] = useDoc<State>("model:state", { kind: initialKind(), inputs: DEFAULT_INPUTS, weights: DEFAULT_WEIGHTS });
  const [ix, setIx] = useState(0);
  const [out, setOut] = useState<keyof Output>("S");
  const [seed, setSeed] = useState(7);
  const [outcomes, setOutcomes] = useState("FFFFSFS");
  const { kind, inputs, weights } = st;
  const res = evaluate(kind, inputs, weights);
  const doc = MODEL_DOCS[kind];
  const inter = INTERACTIONS[ix];
  const sw = useMemo(() => sweep(kind, inputs, weights, inter.x, inter.m, out), [kind, inputs, weights, inter, out]);
  const sens = useMemo(() => sensitivity(kind, inputs, weights).map((r) => ({ ...r, name: r.k })), [kind, inputs, weights]);
  const agents = useMemo(() => syntheticAgents(kind, weights, 160, seed), [kind, weights, seed]);
  const traj = useMemo(() => bayesTrajectory(inputs.C, outcomes.toUpperCase().split("").filter((c) => c === "S" || c === "F").map((c) => c === "S")), [inputs.C, outcomes]);

  return (
    <PhilPage
      wide
      kicker={tl(l("Mathematical Modeling", "数学建模"))}
      title={tl(l("Modeling workspace", "建模工作区"))}
      intro={
        <>
          <Tex tex={String.raw`S = f(D,E,I,M,A,C,P,X)\qquad J = g(D,E,I,M,A,C,P,X)\qquad W = h(S,J,M,A,R)`} />
          {tl(l("Conceptual functions to make hypotheses precise enough to disagree with. Every weight is an illustrative default you can change; none is an empirical coefficient.", "把假设表达得足够精确、以便可以反驳的概念函数。每个权重都是可修改的示例默认值；没有一个是经验系数。"))}
        </>
      }
      actions={
        <>
          <Caveat kind="conceptual" />
          <Button size="sm" variant="ghost" onClick={() => set({ ...st, inputs: DEFAULT_INPUTS, weights: DEFAULT_WEIGHTS })}>
            <RotateCcw size={13} /> {tl(l("Reset parameters", "重置参数"))}
          </Button>
        </>
      }
    >
      <div className="mb-4">
        <Segmented label={tl(l("Model", "模型"))} value={kind} onChange={(k) => (set({ ...st, kind: k }), history.replaceState(null, "", `#m-${k}`))} items={MODEL_KINDS.map((k) => ({ value: k, label: tl(MODEL_DOCS[k].title) }))} />
      </div>
      <div className="grid gap-5 lg:grid-cols-[300px_1fr]">
        <Panel title={tl(l("Inputs (0–1)", "输入（0–1）"))}>
          <div className="space-y-2">
            {MODEL_VARS.map((v) => (
              <label key={v} className="block">
                <span className="flex justify-between text-[12px] text-muted">
                  <span>{tl(VAR_LABELS[v])}</span>
                  <span className="font-mono text-ink">{inputs[v].toFixed(2)}</span>
                </span>
                <input type="range" min={0} max={1} step={0.05} value={inputs[v]} aria-label={tl(VAR_LABELS[v])} onChange={(e) => set({ ...st, inputs: { ...inputs, [v]: Number(e.target.value) } })} className="w-full accent-[var(--accent)]" />
              </label>
            ))}
          </div>
          <div className="mt-4 space-y-1.5">
            {(Object.keys(res) as (keyof Output)[]).map((k) => (
              <div key={k}>
                <div className="flex justify-between text-[12px]">
                  <span style={{ color: OUT_COLOR[k] }}>{tl(OUT_LABELS[k])}</span>
                  <span className="font-mono text-ink" data-testid={`out-${k}`}>
                    {res[k].toFixed(2)}
                  </span>
                </div>
                <div className="h-1.5 rounded bg-surface-2">
                  <div className="h-full rounded" style={{ width: `${res[k] * 100}%`, background: OUT_COLOR[k] }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <div className="min-w-0 space-y-5">
          <Panel title={tl(doc.title)}>
            <div id={`m-${kind}`} className="scroll-mt-20">
              <Tex tex={doc.tex} />
            </div>
            <dl className="mt-3 grid gap-x-6 gap-y-2 text-[13.5px] md:grid-cols-2">
              {DOC_ROWS.map((r) => (
                <div key={r.k}>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(r.label)}</dt>
                  <dd className="leading-relaxed text-ink">{tl(doc[r.k] as L)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3">
              <NoteBox id={`model:${kind}`} rows={2} placeholder={tl(l("My critique of this model…", "我对这个模型的批评……"))} />
            </div>
          </Panel>

          <div className="grid gap-5 xl:grid-cols-2">
            <Panel
              title={tl(l("Interaction plot", "交互图"))}
              action={
                <div className="flex gap-1">
                  <Select aria-label={tl(l("Interaction", "交互"))} value={ix} onChange={(e) => setIx(Number(e.target.value))} className="h-7 w-auto text-xs">
                    {INTERACTIONS.map((x, i) => (
                      <option key={i} value={i}>
                        {tl(x.label)}
                      </option>
                    ))}
                  </Select>
                  <Select aria-label={tl(l("Outcome", "结果"))} value={out} onChange={(e) => setOut(e.target.value as keyof Output)} className="h-7 w-auto text-xs">
                    {(["S", "J", "W"] as const).map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </Select>
                </div>
              }
            >
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sw} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                    <XAxis dataKey="x" tick={tick} label={{ value: inter.x, position: "insideBottomRight", offset: -2, fontSize: 11 }} />
                    <YAxis domain={[0, 1]} tick={tick} />
                    <Tooltip contentStyle={tip} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line dataKey="low" name={`${inter.m} low (0.15)`} stroke="var(--sage)" dot={false} isAnimationActive={false} />
                    <Line dataKey="high" name={`${inter.m} high (0.85)`} stroke={OUT_COLOR[out]} strokeWidth={2} dot={false} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11.5px] text-muted">{tl(l("Non-parallel lines indicate an interaction in this model — a prediction, not an observation.", "线条不平行表示该模型中存在交互——这是预测，而非观察。"))}</p>
            </Panel>
            <Panel title={tl(l("Sensitivity analysis (±0.2)", "敏感性分析（±0.2）"))}>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sens} layout="vertical" margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                    <XAxis type="number" tick={tick} domain={[-1, 1]} />
                    <YAxis type="category" dataKey="name" tick={tick} width={40} />
                    <Tooltip contentStyle={tip} formatter={(v) => Number(v).toFixed(3)} />
                    <ReferenceLine x={0} stroke="var(--muted)" />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="S" fill={OUT_COLOR.S} isAnimationActive={false} />
                    <Bar dataKey="J" fill={OUT_COLOR.J} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11.5px] text-muted">{tl(l("Change in S and J when each input moves from −0.2 to +0.2 around the current point.", "每个输入在当前点附近从 −0.2 变到 +0.2 时 S 与 J 的变化。"))}</p>
            </Panel>
            <Panel
              title={tl(l("Synthetic agents", "合成个体"))}
              action={
                <Button size="sm" variant="outline" onClick={() => setSeed(seed + 1)}>
                  {tl(l("Resample", "重新抽样"))}
                </Button>
              }
            >
              <Caveat kind="synthetic" />
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="D" name="D" domain={[0, 1]} tick={tick} />
                    <YAxis type="number" dataKey="S" name="S" domain={[0, 1]} tick={tick} />
                    <ZAxis range={[18, 18]} />
                    <Tooltip contentStyle={tip} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Scatter name="I < 0.5" data={agents.filter((a) => a.I < 0.5)} fill="var(--sage)" isAnimationActive={false} />
                    <Scatter name="I ≥ 0.5" data={agents.filter((a) => a.I >= 0.5)} fill="#b49a65" isAnimationActive={false} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11.5px] text-muted">{tl(l("160 synthetic agents with random inputs passed through the current model plus noise. Difficulty (x) vs suffering (y).", "160个随机输入的合成个体，经当前模型加噪声得出。难度（x）对痛苦（y）。"))}</p>
            </Panel>
            <Panel title={tl(l("Bayesian competence updating", "贝叶斯胜任更新"))}>
              <label className="mb-2 block text-[12px] text-muted">
                {tl(l("Attempt sequence (S = success, F = failure)", "尝试序列（S=成功，F=失败）"))}
                <input value={outcomes} onChange={(e) => setOutcomes(e.target.value)} aria-label={tl(l("Attempt sequence", "尝试序列"))} className="ml-2 h-7 w-40 rounded border border-line bg-bg px-2 font-mono text-ink" />
              </label>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={traj} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                    <XAxis dataKey="t" tick={tick} />
                    <YAxis domain={[0, 1]} tick={tick} />
                    <Tooltip contentStyle={tip} formatter={(v) => Number(v).toFixed(2)} />
                    <Line dataKey="p" name="p̂(success)" stroke="#6b7f99" strokeWidth={2} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-[11.5px] text-muted">{tl(l("Posterior mean of a Beta belief seeded from C (prior strength 4). Used by the Bayesian model as perceived control.", "以 C 为种子（先验强度4）的 Beta 信念后验均值。贝叶斯模型将其用作感知控制。"))}</p>
            </Panel>
          </div>

          <details className="rounded-lg border border-line p-3">
            <summary className="cursor-pointer text-[13.5px] text-ink">{tl(l("Edit weights (illustrative, not estimated)", "编辑权重（示例值，非估计值）"))}</summary>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {(Object.keys(weights) as (keyof Weights)[]).map((k) => (
                <label key={k} className="text-[12px] text-muted">
                  <span className="font-mono">{k}</span>
                  <input type="number" step={0.05} value={weights[k]} onChange={(e) => set({ ...st, weights: { ...weights, [k]: Number(e.target.value) || 0 } })} className="mt-0.5 h-7 w-full rounded border border-line bg-bg px-1.5 font-mono text-ink" />
                </label>
              ))}
            </div>
          </details>
        </div>
      </div>
    </PhilPage>
  );
}
