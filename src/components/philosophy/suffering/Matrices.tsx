"use client";
import { l } from "@/features/philosophy/content/l";
import { MATRICES, SCENARIOS, VARIABLE_LABELS, VARIABLES, type Variable } from "@/features/philosophy/content/suffering";
import { useDoc } from "@/lib/philosophy/useDoc";
import { useT } from "@/stores/philosophy";
import { Select } from "@/components/ui/field";
import { cn } from "@/lib/utils/text";
import { Caveat, NoteBox, Panel, PhilPage, Segmented } from "../common";

interface State {
  scenario: string; // preset id or "custom"
  values: Record<Variable, number>;
  matrix: "A" | "B" | "C" | "D";
  compare: boolean;
}
const INIT: State = { scenario: "mathB", values: SCENARIOS[1].values, matrix: "D", compare: true };

export function Matrices() {
  const { tl } = useT();
  const [s, set] = useDoc<State>("suff:matrices", INIT);
  const m = MATRICES.find((x) => x.id === s.matrix)!;
  const S = 300;
  const pos = (v: Record<Variable, number>) => ({ x: 20 + (m.x.derive(v) / 10) * (S - 40), y: S - 20 - (m.y.derive(v) / 10) * (S - 40) });
  const me = pos(s.values);
  return (
    <PhilPage
      wide
      kicker={tl(l("Construction of Suffering", "痛苦的认知建构"))}
      title={tl(l("Interactive conceptual matrices", "交互式概念矩阵"))}
      intro={tl(l("Place a scenario on four 2×2 matrices. Switching matrices keeps your scenario. Values are illustrative and the placement is a thinking aid — not a psychological assessment.", "把一个情境放到四个2×2矩阵上。切换矩阵时保留你的情境。数值仅为示例，位置只是思考工具——并非心理评估。"))}
      actions={<Caveat kind="illustrative" />}
    >
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Panel title={tl(l("Scenario", "情境"))}>
          <Select
            aria-label={tl(l("Scenario", "情境"))}
            value={s.scenario}
            onChange={(e) => {
              const p = SCENARIOS.find((x) => x.id === e.target.value);
              set({ ...s, scenario: e.target.value, values: p ? p.values : s.values });
            }}
            className="mb-3 w-full"
          >
            {SCENARIOS.map((p) => (
              <option key={p.id} value={p.id}>
                {tl(p.name)}
              </option>
            ))}
            <option value="custom">{tl(l("My own scenario", "我自己的情境"))}</option>
          </Select>
          <div className="space-y-2.5">
            {VARIABLES.map((v) => (
              <label key={v} className="block">
                <span className="flex justify-between text-[12.5px] text-muted">
                  <span>{tl(VARIABLE_LABELS[v])}</span>
                  <span className="font-mono text-ink">{s.values[v]}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={s.values[v]}
                  aria-label={tl(VARIABLE_LABELS[v])}
                  onChange={(e) => set({ ...s, scenario: "custom", values: { ...s.values, [v]: Number(e.target.value) } })}
                  className="w-full accent-[var(--accent)]"
                />
              </label>
            ))}
          </div>
        </Panel>
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <Segmented label={tl(l("Matrix", "矩阵"))} value={s.matrix} onChange={(v) => set({ ...s, matrix: v })} items={MATRICES.map((x) => ({ value: x.id, label: `${x.id} · ${tl(x.title)}` }))} />
            <label className="inline-flex items-center gap-1.5 text-[12.5px] text-muted">
              <input type="checkbox" checked={s.compare} onChange={(e) => set({ ...s, compare: e.target.checked })} /> {tl(l("Show example scenarios", "显示示例情境"))}
            </label>
          </div>
          <div className="flex flex-col gap-4 md:flex-row">
            <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[460px] shrink-0" role="img" aria-label={`${m.id}: ${tl(m.title)}`}>
              {[0, 1, 2, 3].map((q) => {
                const col = q % 2;
                const rowTop = q < 2 ? 1 : 0;
                const x0 = 20 + col * ((S - 40) / 2);
                const y0 = 20 + rowTop * ((S - 40) / 2);
                return (
                  <g key={q}>
                    <rect x={x0} y={y0} width={(S - 40) / 2} height={(S - 40) / 2} fill={q === 3 ? "color-mix(in srgb, var(--gold) 8%, transparent)" : "transparent"} stroke="var(--line)" />
                    <foreignObject x={x0 + 6} y={y0 + 6} width={(S - 40) / 2 - 12} height={50}>
                      <div className="serif text-[11px] leading-tight text-muted">{tl(m.quadrants[q])}</div>
                    </foreignObject>
                  </g>
                );
              })}
              {s.compare &&
                SCENARIOS.map((p) => {
                  const c = pos(p.values);
                  return (
                    <g key={p.id} opacity={0.55}>
                      <circle cx={c.x} cy={c.y} r={4} fill="var(--sage)" />
                      <text x={c.x + 6} y={c.y + 3} fontSize={8} className="fill-muted">
                        {tl(p.name).split("(")[0].trim()}
                      </text>
                    </g>
                  );
                })}
              <circle cx={me.x} cy={me.y} r={7} fill="var(--accent)" stroke="var(--bg)" strokeWidth={2} />
              <text x={S / 2} y={S - 4} fontSize={10} textAnchor="middle" className="fill-muted">
                {tl(m.x.label)} →
              </text>
              <text x={8} y={S / 2} fontSize={10} textAnchor="middle" transform={`rotate(-90 8 ${S / 2})`} className="fill-muted">
                {tl(m.y.label)} →
              </text>
            </svg>
            <div className="space-y-3 text-[13.5px]">
              <p className="text-muted">{tl(m.note)}</p>
              <p className={cn("text-ink")}>
                {tl(l("Current position:", "当前位置："))} <b>{tl(m.quadrants[(m.y.derive(s.values) >= 5 ? 2 : 0) + (m.x.derive(s.values) >= 5 ? 1 : 0)])}</b>
              </p>
              <p className="text-[12px] italic text-muted">
                {tl(l("The four matrices use different axes on purpose: a scenario can be 'enjoyable challenge' on C and 'enjoyment with suffering' on D at the same time.", "四个矩阵有意使用不同的坐标轴：一个情境可以同时在C中是“愉快的挑战”，在D中是“享受与痛苦并存”。"))}
              </p>
              <div>
                <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(l("Do you agree with this placement?", "你同意这个位置吗？"))}</div>
                <NoteBox id={`matrix2x2:${m.id}`} stance rows={3} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </PhilPage>
  );
}
