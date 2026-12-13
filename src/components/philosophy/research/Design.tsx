"use client";
import { useMemo, useState } from "react";
import { History, Plus, Trash2 } from "lucide-react";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { l } from "@/features/philosophy/content/l";
import { CONFOUNDERS, DESIGN_FIELDS, DESIGN_KINDS, DESIGN_LABELS, DESIGN_NOTES, DVS, GROUPS } from "@/features/philosophy/content/research";
import { synthetic2x2 } from "@/features/philosophy/models";
import { HYPOTHESIS_STATUSES, type ExperimentDesign, type HypothesisStatus, type L } from "@/features/philosophy/types";
import { useExperiments, useQuestions, useSnapshots } from "@/lib/philosophy/hooks";
import { addExperiment, deleteExperiment, deleteSnapshot, saveSnapshot, updateExperiment } from "@/lib/philosophy/repo2";
import { newId } from "@/lib/utils/id";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { BufferedInput, Select } from "@/components/ui/field";
import { Loading } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { Caveat, Panel, PhilPage, Pill } from "../common";

const H_LABELS: Record<HypothesisStatus, L> = {
  open: l("Open", "待检验"),
  supported: l("Supported", "得到支持"),
  rejected: l("Rejected", "被拒绝"),
  revised: l("Revised", "已修订"),
  unresolved: l("Unresolved", "未解决"),
};

const TEMPLATE: Partial<ExperimentDesign> = {
  title: "Interest × Meaning (2×2)",
  design: "factorial",
  rqIds: ["RQ2", "RQ3"],
  hypotheses: [
    { id: "h1", text: "H1: Higher interest lowers psychological distress at equal difficulty.", status: "open" },
    { id: "h2", text: "H2: Meaning raises willingness to continue without necessarily lowering distress.", status: "open" },
    { id: "h3", text: "H3: Interest and meaning interact on voluntary re-engagement.", status: "open" },
  ],
  fields: { dvs: DVS.map((d) => d.id).join(","), confounders: "0,1,3,4" },
};

export function ExperimentDesigner() {
  const { tl } = useT();
  const xs = useExperiments();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <PhilPage
      wide
      kicker={tl(l("Research Design", "研究设计"))}
      title={tl(l("Experimental Design Studio", "实验设计工作室"))}
      intro={tl(l("Design studies that could test your propositions. Hypotheses can be supported, rejected, revised or left unresolved. Synthetic data shows what each pattern of results would look like — it is not evidence.", "设计能够检验你的命题的研究。假设可以得到支持、被拒绝、被修订或悬而未决。合成数据展示各种结果模式的样子——它不是证据。"))}
      actions={
        <Button
          variant="primary"
          size="sm"
          onClick={async () => {
            const id = await addExperiment({ ...TEMPLATE, hypotheses: TEMPLATE.hypotheses!.map((h) => ({ ...h, id: newId() })) });
            setOpen(id);
          }}
        >
          <Plus size={13} /> {tl(l("New design from 2×2 template", "从2×2模板新建"))}
        </Button>
      }
    >
      <p className="mb-5 rounded-md border border-dashed border-gold/70 p-3 text-[13px] text-muted">
        {tl(l("Methodological cautions: measured individual interest is not the same as experimentally manipulated situational interest; and meaning and interest are hard to manipulate independently — a 'meaning' manipulation may also change interest. Plan manipulation checks for both.", "方法学提醒：测量的个体兴趣不同于实验操纵的情境兴趣；意义与兴趣难以被独立操纵——“意义”操纵也可能改变兴趣。为两者都计划操纵检验。"))}
      </p>
      {!xs ? (
        <Loading />
      ) : !xs.length ? (
        <p className="text-[13.5px] text-muted">{tl(l("No designs yet. Start from the 2×2 template above.", "尚无设计。从上方的2×2模板开始。"))}</p>
      ) : (
        <ul className="space-y-3">
          {xs.map((x) => (
            <li key={x.id} className="rounded-lg border border-line bg-bg">
              <button className="flex w-full items-center gap-2 p-3 text-left" onClick={() => setOpen(open === x.id ? null : x.id)} aria-expanded={open === x.id}>
                <span className="serif text-[16px] text-ink">{x.title || tl(l("Untitled design", "未命名设计"))}</span>
                <Pill>{tl(DESIGN_LABELS[x.design])}</Pill>
                {x.rqIds.map((r) => (
                  <Pill key={r} tone="gold">
                    {r}
                  </Pill>
                ))}
              </button>
              {open === x.id && <DesignEditor x={x} />}
            </li>
          ))}
        </ul>
      )}
    </PhilPage>
  );
}

function DesignEditor({ x }: { x: ExperimentDesign }) {
  const { tl, lang } = useT();
  const rqs = useQuestions() ?? [];
  const snaps = useSnapshots(x.id);
  const [hDraft, setHDraft] = useState("");
  const dvs = (x.fields.dvs ?? "").split(",").filter(Boolean);
  const conf = (x.fields.confounders ?? "").split(",").filter(Boolean).map(Number);
  const setField = (k: string, v: string) => updateExperiment(x.id, { fields: { ...x.fields, [k]: v } });
  return (
    <div className="phil-rule space-y-5 border-t p-4">
      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <BufferedInput value={x.title} onCommit={(v) => updateExperiment(x.id, { title: v })} aria-label={tl(l("Design title", "设计标题"))} />
        <Select aria-label={tl(l("Design type", "设计类型"))} value={x.design} onChange={(e) => updateExperiment(x.id, { design: e.target.value as ExperimentDesign["design"] })} className="w-auto">
          {DESIGN_KINDS.map((d) => (
            <option key={d} value={d}>
              {tl(DESIGN_LABELS[d])}
            </option>
          ))}
        </Select>
      </div>
      <p className="text-[12.5px] text-muted">{tl(DESIGN_NOTES[x.design])}</p>
      <div>
        <div className="phil-kicker mb-1">{tl(l("Research questions addressed", "所针对的研究问题"))}</div>
        <div className="flex flex-wrap gap-1.5">
          {rqs.map((q) => {
            const on = x.rqIds.includes(q.code);
            return (
              <button key={q.id} aria-pressed={on} title={lang === "zh" && q.textZh ? q.textZh : q.text} onClick={() => updateExperiment(x.id, { rqIds: on ? x.rqIds.filter((r) => r !== q.code) : [...x.rqIds, q.code] })} className={cn("h-7 rounded border px-2 text-[12px]", on ? "border-accent bg-accent text-bg" : "border-line text-muted")}>
                {q.code}
              </button>
            );
          })}
        </div>
      </div>
      {x.design === "factorial" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-muted">
                <th className="p-1.5 text-left font-normal" />
                <th className="p-1.5 text-left font-normal">{tl(l("Low meaning", "低意义"))}</th>
                <th className="p-1.5 text-left font-normal">{tl(l("High meaning", "高意义"))}</th>
              </tr>
            </thead>
            <tbody>
              {(["low", "high"] as const).map((i) => (
                <tr key={i} className="border-t border-line">
                  <th className="p-1.5 text-left font-normal text-muted">{i === "low" ? tl(l("Low interest", "低兴趣")) : tl(l("High interest", "高兴趣"))}</th>
                  {(["low", "high"] as const).map((m) => (
                    <td key={m} className="p-1.5">
                      <span className="mr-1 font-mono text-gold">{GROUPS.find((g) => g.interest === i && g.meaning === m)!.id}</span>
                      {tl(l(`${i} interest, ${m} meaning`, `${i === "low" ? "低" : "高"}兴趣、${m === "low" ? "低" : "高"}意义`))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <CausalDiagram dvs={dvs} conf={conf} />
        </div>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="phil-kicker mb-1">{tl(l("Dependent variables", "因变量"))}</div>
          <div className="flex flex-wrap gap-1.5">
            {DVS.map((d) => {
              const on = dvs.includes(d.id);
              return (
                <button key={d.id} aria-pressed={on} onClick={() => setField("dvs", (on ? dvs.filter((v) => v !== d.id) : [...dvs, d.id]).join(","))} className={cn("h-7 rounded border px-2 text-[12px]", on ? "border-accent bg-accent/10 text-ink" : "border-line text-muted")}>
                  {tl(d.label)}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <div className="phil-kicker mb-1">{tl(l("Potential confounders to control or measure", "需控制或测量的潜在混淆变量"))}</div>
          <div className="flex flex-wrap gap-1.5">
            {CONFOUNDERS.map((c, i) => {
              const on = conf.includes(i);
              return (
                <button key={i} aria-pressed={on} onClick={() => setField("confounders", (on ? conf.filter((v) => v !== i) : [...conf, i]).join(","))} className={cn("h-7 rounded border px-2 text-[12px]", on ? "border-[#a5574a]/60 bg-[#a5574a]/10 text-ink" : "border-line text-muted")}>
                  {tl(c)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div>
        <div className="phil-kicker mb-1">{tl(l("Hypothesis builder", "假设构建"))}</div>
        <ul className="space-y-1.5">
          {x.hypotheses.map((h) => (
            <li key={h.id} className="grid gap-2 md:grid-cols-[1fr_auto_auto]">
              <BufferedInput value={h.text} onCommit={(v) => updateExperiment(x.id, { hypotheses: x.hypotheses.map((y) => (y.id === h.id ? { ...y, text: v } : y)) })} aria-label={tl(l("Hypothesis", "假设"))} />
              <Select aria-label={tl(l("Hypothesis status", "假设状态"))} value={h.status} onChange={(e) => updateExperiment(x.id, { hypotheses: x.hypotheses.map((y) => (y.id === h.id ? { ...y, status: e.target.value as HypothesisStatus } : y)) })} className="h-9 w-auto text-xs">
                {HYPOTHESIS_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {tl(H_LABELS[s])}
                  </option>
                ))}
              </Select>
              <Button size="icon" variant="ghost" aria-label={tl(l("Remove hypothesis", "删除假设"))} onClick={() => updateExperiment(x.id, { hypotheses: x.hypotheses.filter((y) => y.id !== h.id) })}>
                <Trash2 size={13} />
              </Button>
            </li>
          ))}
        </ul>
        <form
          className="mt-1.5 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!hDraft.trim()) return;
            updateExperiment(x.id, { hypotheses: [...x.hypotheses, { id: newId(), text: hDraft.trim(), status: "open" }] });
            setHDraft("");
          }}
        >
          <input aria-label={tl(l("New hypothesis", "新假设"))} value={hDraft} onChange={(e) => setHDraft(e.target.value)} placeholder={tl(l("H: If …, then …, because …", "H：如果……，那么……，因为……"))} className="h-8 flex-1 rounded-md border border-line bg-bg px-2 text-sm text-ink" />
          <Button size="sm" variant="outline" type="submit">
            <Plus size={12} /> {tl(l("Add", "添加"))}
          </Button>
        </form>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {DESIGN_FIELDS.map((f) => (
          <label key={f.id} className="block">
            <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(f.label)}</span>
            <span className="mb-1 block text-[12px] text-muted">{tl(f.hint)}</span>
            <BufferedInput multiline rows={3} value={x.fields[f.id] ?? ""} onCommit={(v) => setField(f.id, v)} aria-label={tl(f.label)} />
          </label>
        ))}
      </div>
      {x.design === "factorial" && <SyntheticPanel />}
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => saveSnapshot("experiment", x.id, x)}>
          <History size={12} /> {tl(l("Save version", "保存版本"))}
        </Button>
        {snaps?.map((s) => (
          <span key={s.id} className="inline-flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[11.5px] text-muted">
            {new Date(s.createdAt).toLocaleString(lang === "zh" ? "zh-CN" : "en")}
            <button className="text-accent-ink hover:underline" onClick={() => updateExperiment(x.id, { ...(s.data as ExperimentDesign), id: x.id })}>
              {tl(l("restore", "恢复"))}
            </button>
            <button aria-label={tl(l("Delete version", "删除版本"))} onClick={() => deleteSnapshot(s.id)}>
              ×
            </button>
          </span>
        ))}
        <Button size="sm" variant="danger" className="ml-auto" onClick={() => deleteExperiment(x.id)}>
          <Trash2 size={12} /> {tl(l("Delete design", "删除设计"))}
        </Button>
      </div>
    </div>
  );
}

function CausalDiagram({ dvs, conf }: { dvs: string[]; conf: number[] }) {
  const { tl } = useT();
  const dvLabel = dvs.length ? DVS.filter((d) => dvs.includes(d.id)).map((d) => tl(d.label)).slice(0, 3).join(", ") + (dvs.length > 3 ? "…" : "") : "DV";
  return (
    <svg viewBox="0 0 360 200" className="w-full max-w-[420px]" role="img" aria-label={tl(l("Causal diagram", "因果图"))}>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      {[
        { x: 20, y: 40, t: tl(l("Interest", "兴趣")) },
        { x: 20, y: 140, t: tl(l("Meaning", "意义")) },
      ].map((n) => (
        <g key={n.t}>
          <rect x={n.x} y={n.y - 16} width={90} height={32} rx={5} fill="var(--bg)" stroke="var(--accent)" />
          <text x={n.x + 45} y={n.y + 4} textAnchor="middle" fontSize={12} className="fill-ink">
            {n.t}
          </text>
        </g>
      ))}
      <rect x={230} y={74} width={120} height={52} rx={5} fill="var(--bg)" stroke="var(--gold)" />
      <foreignObject x={234} y={78} width={112} height={44}>
        <div className="text-center text-[10.5px] leading-tight text-ink">{dvLabel}</div>
      </foreignObject>
      <line x1={110} y1={40} x2={228} y2={92} stroke="var(--muted)" markerEnd="url(#arr)" />
      <line x1={110} y1={140} x2={228} y2={110} stroke="var(--muted)" markerEnd="url(#arr)" />
      <line x1={65} y1={56} x2={65} y2={124} stroke="#a5574a" strokeDasharray="4 3" />
      <text x={70} y={94} fontSize={9} fill="#a5574a">
        {tl(l("overlap?", "重叠？"))}
      </text>
      {conf.length > 0 && (
        <>
          <text x={175} y={186} textAnchor="middle" fontSize={10} className="fill-muted">
            {tl(l("Confounders", "混淆变量"))}: {conf.length}
          </text>
          <line x1={200} y1={176} x2={260} y2={128} stroke="#a5574a" strokeDasharray="3 3" markerEnd="url(#arr)" />
        </>
      )}
    </svg>
  );
}

function SyntheticPanel() {
  const { tl } = useT();
  const [spec, setSpec] = useState({ n: 30, base: 4, interest: 1, meaning: 0.5, interaction: 0.8, sd: 1.2, seed: 1 });
  const res = useMemo(() => synthetic2x2(spec), [spec]);
  const m = Object.fromEntries(res.means.map((x) => [x.group, x.mean]));
  const data = [
    { meaning: tl(l("Low meaning", "低意义")), lowI: m.A, highI: m.C },
    { meaning: tl(l("High meaning", "高意义")), lowI: m.B, highI: m.D },
  ];
  const num = (k: keyof typeof spec, label: string, step = 0.1) => (
    <label className="text-[12px] text-muted">
      {label}
      <input type="number" step={step} value={spec[k]} onChange={(e) => setSpec({ ...spec, [k]: Number(e.target.value) || 0 })} className="mt-0.5 h-7 w-full rounded border border-line bg-bg px-1.5 font-mono text-ink" />
    </label>
  );
  return (
    <Panel title={tl(l("Synthetic data & regression", "合成数据与回归"))} action={<Caveat kind="synthetic" />}>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="grid grid-cols-2 gap-2">
          {num("n", tl(l("n per group", "每组 n")), 1)}
          {num("base", tl(l("Baseline (group A)", "基线（A组）")))}
          {num("interest", tl(l("Interest effect", "兴趣效应")))}
          {num("meaning", tl(l("Meaning effect", "意义效应")))}
          {num("interaction", tl(l("Interaction", "交互")))}
          {num("sd", tl(l("Noise SD", "噪声标准差")))}
          <Button size="sm" variant="outline" className="col-span-2" onClick={() => setSpec({ ...spec, seed: spec.seed + 1 })}>
            {tl(l("Generate new sample", "生成新样本"))}
          </Button>
        </div>
        <div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                <XAxis dataKey="meaning" tick={{ fontSize: 11, fill: "var(--muted)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted)" }} />
                <Tooltip contentStyle={{ background: "var(--bg)", border: "1px solid var(--line)", fontSize: 12 }} formatter={(v) => Number(v).toFixed(2)} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line dataKey="lowI" name={tl(l("Low interest", "低兴趣"))} stroke="var(--sage)" strokeWidth={2} isAnimationActive={false} />
                <Line dataKey="highI" name={tl(l("High interest", "高兴趣"))} stroke="#b49a65" strokeWidth={2} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="font-mono text-[12px] text-ink" data-testid="ols">
            ŷ = {res.coef.intercept.toFixed(2)} + {res.coef.interest.toFixed(2)}·I + {res.coef.meaning.toFixed(2)}·M + {res.coef.interaction.toFixed(2)}·I·M
          </p>
          <p className="text-[11.5px] text-muted">{tl(l("OLS fit on synthetic data with dummy-coded factors. Recovering the effects you typed in shows the analysis works — not that the effects exist.", "对合成数据（虚拟编码因子）的OLS拟合。能还原你输入的效应只说明分析可行——不说明效应存在。"))}</p>
        </div>
      </div>
    </Panel>
  );
}
