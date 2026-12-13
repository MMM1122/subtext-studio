"use client";
import { useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { l } from "@/features/philosophy/content/l";
import { TEMPORAL_COLORS, TEMPORAL_DEFAULT, TEMPORAL_LABELS, TEMPORAL_SERIES, type TemporalSeries, type TemporalState } from "@/features/philosophy/content/suffering";
import { useDoc } from "@/lib/philosophy/useDoc";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { Caveat, NoteBox, Panel, PhilPage } from "../common";

export function temporalSummary(st: TemporalState) {
  const s = st.values.suffering;
  const j = st.values.enjoyment;
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  const net = j.map((v, i) => v - s[i]);
  const peak = net.reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
  const peakEnd = net.length ? (peak + net[net.length - 1]) / 2 : 0;
  return { cumulativeSuffering: sum(s), cumulativeEnjoyment: sum(j), netAverage: net.length ? sum(net) / net.length : 0, peakEnd };
}

export function TemporalLab() {
  const { tl, lang } = useT();
  const [st, set] = useDoc<TemporalState>("suff:temporal", TEMPORAL_DEFAULT);
  const [hidden, setHidden] = useState<TemporalSeries[]>([]);
  const [evAt, setEvAt] = useState(0);
  const [evText, setEvText] = useState("");
  const phaseLabel = (i: number) => (lang === "zh" && st.phases[i]?.labelZh ? st.phases[i].labelZh! : (st.phases[i]?.label ?? `${i + 1}`));
  const data = st.phases.map((_, i) => ({ name: phaseLabel(i), ...Object.fromEntries(TEMPORAL_SERIES.map((k) => [k, st.values[k][i] ?? 0])) }));
  const sum = temporalSummary(st);
  const setVal = (k: TemporalSeries, i: number, v: number) => set({ ...st, values: { ...st.values, [k]: st.values[k].map((x, j) => (j === i ? v : x)) } });

  return (
    <PhilPage
      wide
      kicker={tl(l("Construction of Suffering", "痛苦的认知建构"))}
      title={tl(l("Temporal Experience Laboratory", "时间体验实验室"))}
      intro={tl(l("How can an activity be valued positively overall despite temporary frustration or pain? Edit the hypothetical curves and compare momentary, cumulative, retrospective and anticipated experience.", "一项活动为何能在包含暂时挫败或痛苦的情况下仍被整体正面评价？编辑假设曲线，比较即时、累积、回顾与预期体验。"))}
      actions={
        <>
          <Caveat kind="hypothetical" />
          <Button size="sm" variant="ghost" onClick={() => set(TEMPORAL_DEFAULT)}>
            <RotateCcw size={13} /> {tl(l("Reset example", "重置示例"))}
          </Button>
        </>
      }
    >
      <Panel>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--muted)" }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: "var(--muted)" }} />
              <Tooltip contentStyle={{ background: "var(--bg)", border: "1px solid var(--line)", fontSize: 12 }} />
              <Legend
                wrapperStyle={{ fontSize: 12, cursor: "pointer" }}
                onClick={(e) => {
                  const k = (e as { dataKey?: unknown }).dataKey as TemporalSeries;
                  setHidden(hidden.includes(k) ? hidden.filter((x) => x !== k) : [...hidden, k]);
                }}
              />
              {st.events.map((ev, i) => (
                <ReferenceLine key={i} x={phaseLabel(ev.at)} stroke="var(--gold)" strokeDasharray="4 3" label={{ value: ev.text, fontSize: 10, fill: "var(--gold)", position: "insideTopLeft" }} />
              ))}
              {TEMPORAL_SERIES.map((k) => (
                <Line key={k} type="monotone" dataKey={k} name={tl(TEMPORAL_LABELS[k])} stroke={TEMPORAL_COLORS[k]} strokeWidth={k === "suffering" || k === "enjoyment" ? 2.5 : 1.5} dot={{ r: 3 }} hide={hidden.includes(k)} isAnimationActive={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-1 text-[11.5px] italic text-muted">{tl(l("Hypothetical curves for: curiosity → exploration → challenge → failed attempts → frustration → insight → renewed curiosity. Click a legend item to hide it.", "假设曲线：好奇 → 探索 → 挑战 → 屡次失败 → 挫败 → 顿悟 → 重燃好奇。点击图例可隐藏。"))}</p>
      </Panel>

      <div className="mt-5 grid gap-4 md:grid-cols-4">
        {[
          { t: l("Momentary experience", "即时体验"), v: tl(l("Read any single point on the chart.", "读取图上任意一点。")) },
          { t: l("Cumulative experience", "累积体验"), v: `${tl(l("Σ enjoyment", "Σ 享受"))} ${sum.cumulativeEnjoyment} · ${tl(l("Σ suffering", "Σ 痛苦"))} ${sum.cumulativeSuffering}` },
          { t: l("Retrospective evaluation (peak–end heuristic)", "回顾性评价（峰终启发式）"), v: `${sum.peakEnd.toFixed(1)} — ${tl(l("a hypothesis inspired by Kahneman et al. 1993, not a rule", "受 Kahneman 等 1993 启发的假设，并非规律"))}` },
          { t: l("Anticipated future experience", "预期的未来体验"), v: "" },
        ].map((c, i) => (
          <Panel key={i} title={tl(c.t)}>
            {c.v && <p className="text-[13px] text-muted">{c.v}</p>}
            {i === 3 && <NoteBox id="suff:temporal:anticipated" rows={2} placeholder={tl(l("What do you expect the next phase to feel like?", "你预期下一阶段会是什么感受？"))} />}
          </Panel>
        ))}
      </div>

      <Panel className="mt-5" title={tl(l("Edit curves", "编辑曲线"))}>
        <div className="overflow-x-auto">
          <table className="w-full text-[12.5px]">
            <thead>
              <tr>
                <th className="p-1 text-left font-normal text-muted" />
                {st.phases.map((p, i) => (
                  <th key={i} className="p-1 font-normal">
                    <input
                      aria-label={`${tl(l("Phase", "阶段"))} ${i + 1}`}
                      value={phaseLabel(i)}
                      onChange={(e) => set({ ...st, phases: st.phases.map((x, j) => (j === i ? (lang === "zh" ? { ...x, labelZh: e.target.value } : { ...x, label: e.target.value }) : x)) })}
                      className="w-24 rounded border border-line bg-bg px-1 py-0.5 text-center text-[12px] text-ink"
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TEMPORAL_SERIES.map((k) => (
                <tr key={k}>
                  <td className="whitespace-nowrap p-1 pr-3" style={{ color: TEMPORAL_COLORS[k] }}>
                    {tl(TEMPORAL_LABELS[k])}
                  </td>
                  {st.phases.map((_, i) => (
                    <td key={i} className="p-1 text-center">
                      <input
                        type="number"
                        min={0}
                        max={10}
                        aria-label={`${tl(TEMPORAL_LABELS[k])} · ${phaseLabel(i)}`}
                        value={st.values[k][i] ?? 0}
                        onChange={(e) => setVal(k, i, Math.max(0, Math.min(10, Number(e.target.value) || 0)))}
                        className="w-14 rounded border border-line bg-bg px-1 py-0.5 text-center text-ink"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => set({ ...st, phases: [...st.phases, { label: `Phase ${st.phases.length + 1}`, labelZh: `阶段 ${st.phases.length + 1}` }], values: Object.fromEntries(TEMPORAL_SERIES.map((k) => [k, [...st.values[k], st.values[k].at(-1) ?? 5]])) as TemporalState["values"] })}
          >
            <Plus size={12} /> {tl(l("Add phase", "添加阶段"))}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            disabled={st.phases.length <= 2}
            onClick={() => set({ ...st, phases: st.phases.slice(0, -1), values: Object.fromEntries(TEMPORAL_SERIES.map((k) => [k, st.values[k].slice(0, -1)])) as TemporalState["values"], events: st.events.filter((e) => e.at < st.phases.length - 1) })}
          >
            <Trash2 size={12} /> {tl(l("Remove last phase", "删除最后阶段"))}
          </Button>
        </div>
        <form
          className="mt-4 flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!evText.trim()) return;
            set({ ...st, events: [...st.events, { at: evAt, text: evText.trim() }] });
            setEvText("");
          }}
        >
          <span className="text-[12.5px] text-muted">{tl(l("Add event at", "在此处添加事件"))}</span>
          <Select aria-label={tl(l("Event phase", "事件阶段"))} value={evAt} onChange={(e) => setEvAt(Number(e.target.value))} className="h-8 w-auto text-xs">
            {st.phases.map((_, i) => (
              <option key={i} value={i}>
                {phaseLabel(i)}
              </option>
            ))}
          </Select>
          <input aria-label={tl(l("Event", "事件"))} value={evText} onChange={(e) => setEvText(e.target.value)} placeholder={tl(l("e.g. a hint from a friend", "例如：朋友的一个提示"))} className="h-8 rounded-md border border-line bg-bg px-2 text-sm text-ink" />
          <Button size="sm" type="submit" variant="outline">
            <Plus size={12} /> {tl(l("Add event", "添加事件"))}
          </Button>
        </form>
        {st.events.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5 text-[12px]">
            {st.events.map((ev, i) => (
              <li key={i} className="inline-flex items-center gap-1 rounded border border-gold/60 px-1.5 py-0.5 text-gold">
                {phaseLabel(ev.at)}: {ev.text}
                <button aria-label={tl(l("Remove event", "删除事件"))} onClick={() => set({ ...st, events: st.events.filter((_, j) => j !== i) })}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </PhilPage>
  );
}
