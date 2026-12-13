"use client";
import { Plus, Trash2 } from "lucide-react";
import { l } from "@/features/philosophy/content/l";
import { CF_FUNCTIONS, CF_TARGET_LABELS, CF_TARGETS, type CfTarget } from "@/features/philosophy/content/suffering";
import { useDoc } from "@/lib/philosophy/useDoc";
import { newId } from "@/lib/utils/id";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { BufferedInput } from "@/components/ui/field";
import { cn } from "@/lib/utils/text";
import { PhilPage, Panel, Segmented } from "../common";

type Choice = "A" | "B" | "unsure";
interface Pair {
  id: string;
  title: string;
  a: string;
  b: string;
  choice: Choice;
  targets: Partial<Record<CfTarget, "likely" | "possible" | "unlikely">>;
  functions: string[];
  interpretations: string;
  evidence: string;
}

const EXAMPLE: Pair = {
  id: "example",
  title: "Proving a theorem",
  a: "Work the proof out alone over several weeks, with many dead ends.",
  b: "Same theorem, same insight and satisfaction of understanding — but a mentor removes the unnecessary dead ends.",
  choice: "unsure",
  targets: {},
  functions: [],
  interpretations: "",
  evidence: "",
};

const LIKELI = { likely: l("Likely", "可能性高"), possible: l("Possible", "有可能"), unlikely: l("Unlikely", "不太可能") } as const;

export function Counterfactual() {
  const { tl } = useT();
  const [pairs, setPairs] = useDoc<Pair[]>("suff:counterfactual", [EXAMPLE]);
  const upd = (id: string, c: Partial<Pair>) => setPairs((xs) => xs.map((x) => (x.id === id ? { ...x, ...c } : x)));
  return (
    <PhilPage
      wide
      kicker={tl(l("Construction of Suffering", "痛苦的认知建构"))}
      title={tl(l("Seeking Suffering vs. Seeking Discovery", "追求痛苦 vs. 追求发现"))}
      intro={tl(l("When people voluntarily pursue difficult experiences, what are they actually seeking? Build paired scenarios: A keeps the difficulty; B removes unnecessary difficulty but preserves discovery, enjoyment and meaningful outcomes. Would the person still choose A?", "当人们自愿追求困难的经历时，他们真正追求的是什么？构建成对情境：A保留困难；B去除不必要的困难，但保留发现、享受与有意义的结果。当事人还会选择A吗？"))}
      actions={
        <Button size="sm" variant="outline" onClick={() => setPairs([...pairs, { ...EXAMPLE, id: newId(), title: "", a: "", b: "" }])}>
          <Plus size={13} /> {tl(l("New pair", "新的一对"))}
        </Button>
      }
    >
      <p className="mb-5 rounded-md border border-dashed border-gold/70 p-3 text-[13px] text-muted">
        {tl(l("Caution: a single behavioural choice does not reveal motivation. Preferring A is compatible with several targets; treat every interpretation below as a hypothesis to compare.", "注意：单一的行为选择不能揭示动机。偏好A与多种目标都相容；把下面每种诠释都当作有待比较的假设。"))}
      </p>
      <div className="space-y-6">
        {pairs.map((p) => (
          <Panel
            key={p.id}
            title={<BufferedInput value={p.title} onCommit={(v) => upd(p.id, { title: v })} placeholder={tl(l("Name this pair", "为这一对命名"))} aria-label={tl(l("Pair title", "标题"))} />}
            action={
              <Button size="icon-sm" variant="ghost" aria-label={tl(l("Delete pair", "删除"))} onClick={() => setPairs(pairs.filter((x) => x.id !== p.id))}>
                <Trash2 size={14} />
              </Button>
            }
          >
            <div className="grid gap-3 md:grid-cols-2">
              <label className="block">
                <span className="phil-kicker mb-1 block">{tl(l("Scenario A — substantial difficulty", "情境A——大量困难"))}</span>
                <BufferedInput multiline rows={3} value={p.a} onCommit={(v) => upd(p.id, { a: v })} aria-label="Scenario A" />
              </label>
              <label className="block">
                <span className="phil-kicker mb-1 block">{tl(l("Scenario B — unnecessary difficulty removed", "情境B——去除不必要的困难"))}</span>
                <BufferedInput multiline rows={3} value={p.b} onCommit={(v) => upd(p.id, { b: v })} aria-label="Scenario B" />
              </label>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
              <span className="text-ink">{tl(l("Would the person still choose A?", "当事人还会选择A吗？"))}</span>
              <Segmented
                label={tl(l("Choice", "选择"))}
                value={p.choice}
                onChange={(v) => upd(p.id, { choice: v })}
                items={[
                  { value: "A", label: tl(l("Yes, A", "是，A")) },
                  { value: "B", label: tl(l("No, B", "否，B")) },
                  { value: "unsure", label: tl(l("Unsure", "不确定")) },
                ]}
              />
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div>
                <div className="phil-kicker mb-1.5">{tl(l("What might be sought? (compare interpretations)", "可能在追求什么？（比较诠释）"))}</div>
                <table className="w-full text-[12.5px]">
                  <tbody>
                    {CF_TARGETS.map((t) => (
                      <tr key={t} className="border-b border-line/60">
                        <td className="py-1 pr-2 text-ink">{tl(CF_TARGET_LABELS[t])}</td>
                        {(Object.keys(LIKELI) as (keyof typeof LIKELI)[]).map((k) => (
                          <td key={k} className="py-1">
                            <button
                              aria-pressed={p.targets[t] === k}
                              onClick={() => upd(p.id, { targets: { ...p.targets, [t]: p.targets[t] === k ? undefined : k } })}
                              className={cn("h-6 rounded border px-1.5 text-[11px]", p.targets[t] === k ? "border-accent bg-accent text-bg" : "border-line text-muted")}
                            >
                              {tl(LIKELI[k])}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {p.choice === "B" && p.targets.suffering === "likely" && (
                  <p className="mt-2 text-[12px] text-[#a5574a]">{tl(l("Tension: choosing B (less difficulty) sits uneasily with 'suffering is the target'.", "张力：选择B（更少困难）与“痛苦是目标”难以相容。"))}</p>
                )}
              </div>
              <div>
                {p.choice === "A" && (
                  <>
                    <div className="phil-kicker mb-1.5">{tl(l("If A is preferred, what does the difficulty provide?", "如果偏好A，困难提供了什么？"))}</div>
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {CF_FUNCTIONS.map((f) => {
                        const on = p.functions.includes(f.id);
                        return (
                          <button key={f.id} aria-pressed={on} onClick={() => upd(p.id, { functions: on ? p.functions.filter((x) => x !== f.id) : [...p.functions, f.id] })} className={cn("h-7 rounded border px-2 text-[12px]", on ? "border-accent bg-accent/10 text-ink" : "border-line text-muted")}>
                            {tl(f.label)}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
                <label className="block">
                  <span className="phil-kicker mb-1 block">{tl(l("Competing interpretations", "相互竞争的诠释"))}</span>
                  <BufferedInput multiline rows={3} value={p.interpretations} onCommit={(v) => upd(p.id, { interpretations: v })} aria-label={tl(l("Competing interpretations", "相互竞争的诠释"))} />
                </label>
                <label className="mt-2 block">
                  <span className="phil-kicker mb-1 block">{tl(l("What further evidence would distinguish them?", "什么进一步的证据能区分它们？"))}</span>
                  <BufferedInput multiline rows={2} value={p.evidence} onCommit={(v) => upd(p.id, { evidence: v })} aria-label={tl(l("Further evidence", "进一步证据"))} />
                </label>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </PhilPage>
  );
}
