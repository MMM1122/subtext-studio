"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { l } from "@/features/philosophy/content/l";
import { BELIEF_STATUS_LABELS } from "@/features/philosophy/i18n";
import { affectedBeliefs, detectTensions, diffBeliefs } from "@/features/philosophy/logic";
import { BELIEF_LINK_KINDS, SCHEMA_STAGES, type BeliefItem, type BeliefLinkKind, type L, type SchemaStage } from "@/features/philosophy/types";
import { useBeliefLinks, useBeliefs, useVersions } from "@/lib/philosophy/hooks";
import { addBelief, updateBelief } from "@/lib/philosophy/repo";
import { addBeliefLink, deleteBeliefLink } from "@/lib/philosophy/repo2";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { Loading } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { FrameworkDot, Panel, PhilPage, Pill } from "./common";

const STAGE_LABELS: Record<SchemaStage, L> = {
  existing: l("Existing schema", "既有图式"),
  exposure: l("Intellectual exposure", "思想接触"),
  conflict: l("Conflict between assumptions", "假设冲突"),
  deconstruction: l("Deconstruction", "解构"),
  reflection: l("Reflection & new experience", "反思与新经验"),
  reconstruction: l("Reconstruction", "重建"),
};
const LINK_LABELS: Record<BeliefLinkKind, L> = {
  supports: l("supports", "支持"),
  depends: l("depends on", "依赖于"),
  conflicts: l("is in tension with", "与之存在张力"),
};
const STATUS_TONE = { accepted: "#3f6b4f", rejected: "#a5574a", uncertain: "#b49a65", revising: "#6b7f99" } as const;

export function SchemaView() {
  const { tl } = useT();
  const beliefs = useBeliefs();
  const links = useBeliefLinks();
  const versions = useVersions();
  const [sel, setSel] = useState<string | null>(null);
  const [whatIf, setWhatIf] = useState(false);
  const [linkKind, setLinkKind] = useState<BeliefLinkKind>("supports");
  const [linkTarget, setLinkTarget] = useState("");
  const [compareId, setCompareId] = useState("");

  const affected = useMemo(() => (sel && whatIf && links ? affectedBeliefs(sel, links) : new Set<string>()), [sel, whatIf, links]);
  const tensions = useMemo(() => (beliefs && links ? detectTensions(beliefs, links) : []), [beliefs, links]);
  if (!beliefs || !links || !versions) return <Loading />;
  const by = new Map(beliefs.map((b) => [b.id, b]));
  const short = (id: string) => (by.get(id)?.text || tl(l("(empty belief)", "（空信念）"))).slice(0, 60);
  const selected = sel ? by.get(sel) : undefined;
  const compare = versions.find((v) => v.id === compareId);
  const diff = compare ? diffBeliefs(compare.items, beliefs).filter((d) => d.kind !== "unchanged") : [];
  const unresolved = beliefs.filter((b) => b.status === "uncertain" || b.status === "revising");
  const TENSION_TEXT = {
    conflict: l("Two accepted beliefs are marked as in tension.", "两个被接受的信念被标记为存在张力。"),
    "rejected-dependency": l("An accepted belief depends on a belief you rejected.", "一个被接受的信念依赖于你已拒绝的信念。"),
    unsupported: l("An accepted belief whose every listed support is rejected.", "一个被接受的信念，其列出的所有支持都已被拒绝。"),
  };

  return (
    <PhilPage
      wide
      kicker={tl(l("Cognitive Reconstruction", "认知重建"))}
      title={tl(l("Cognitive schema", "认知图式"))}
      intro={tl(l("Existing schema → exposure → conflict → deconstruction → reflection → reconstruction. Place your beliefs (from My Philosophy › Belief system) on the pipeline, link them, and see what revising one assumption could touch. Tension detection flags possible inconsistencies; it never declares a belief wrong.", "既有图式 → 接触 → 冲突 → 解构 → 反思 → 重建。把你的信念（来自“我的思想 › 信念体系”）放到流程上、建立关联，查看修订一个假设可能牵动什么。张力检测只标出可能的不一致；绝不宣判某个信念是错的。"))}
      actions={
        <Button size="sm" variant="outline" onClick={async () => setSel((await addBelief("belief")).id)}>
          <Plus size={13} /> {tl(l("Add belief", "添加信念"))}
        </Button>
      }
    >
      {!beliefs.length && (
        <p className="mb-4 text-[13.5px] text-muted">
          {tl(l("No beliefs yet. Add one here or in", "尚无信念。在此添加，或前往"))}{" "}
          <Link className="text-accent-ink hover:underline" href="/philosophy/my-philosophy/beliefs">
            {tl(l("Belief system", "信念体系"))}
          </Link>
          .
        </p>
      )}
      <div className="overflow-x-auto pb-2">
        <div className="grid min-w-[1100px] grid-cols-6 gap-2">
          {SCHEMA_STAGES.map((stage, i) => (
            <div key={stage} className="rounded-lg border border-line bg-surface/40 p-2">
              <div className="mb-2 flex items-center gap-1 text-[12px] text-muted">
                <span className="font-mono text-gold">{i + 1}</span> {tl(STAGE_LABELS[stage])}
              </div>
              <ul className="space-y-1.5">
                {beliefs
                  .filter((b) => (b.stage ?? "existing") === stage)
                  .map((b) => (
                    <li key={b.id}>
                      <button
                        onClick={() => setSel(sel === b.id ? null : b.id)}
                        className={cn(
                          "w-full rounded-md border bg-bg p-2 text-left text-[12.5px] leading-snug text-ink",
                          sel === b.id ? "border-accent ring-2 ring-accent/30" : affected.has(b.id) ? "border-gold ring-2 ring-gold/40" : "border-line",
                          tensions.some((t) => t.ids.includes(b.id)) && "border-l-4 border-l-[#a5574a]",
                        )}
                      >
                        <span className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: STATUS_TONE[b.status] }} />
                        {b.text || tl(l("(empty belief)", "（空信念）"))}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title={selected ? tl(l("Selected belief", "所选信念")) : tl(l("Select a belief", "选择一个信念"))}>
          {selected ? (
            <SelectedBelief
              b={selected}
              others={beliefs.filter((x) => x.id !== selected.id)}
              links={links.filter((k) => k.source === selected.id || k.target === selected.id)}
              short={short}
              whatIf={whatIf}
              setWhatIf={setWhatIf}
              affectedCount={affected.size}
              linkKind={linkKind}
              setLinkKind={setLinkKind}
              linkTarget={linkTarget}
              setLinkTarget={setLinkTarget}
            />
          ) : (
            <p className="text-[13px] text-muted">{tl(l("Click a belief card to place it on the pipeline, link it, or run 'what if I revise this?'.", "点击信念卡片，可调整其阶段、建立关联，或运行“如果我修订它会怎样？”。"))}</p>
          )}
        </Panel>
        <Panel title={tl(l("Potential tensions", "潜在张力"))}>
          {!tensions.length ? (
            <p className="text-[13px] text-muted">{tl(l("None detected from your links. (Absence of a flag is not proof of consistency.)", "根据你的关联未检测到。（没有标记不等于证明一致。）"))}</p>
          ) : (
            <ul className="space-y-2 text-[13px]">
              {tensions.map((t, i) => (
                <li key={i} className="rounded border border-[#a5574a]/40 p-2">
                  <p className="text-[#a5574a]">{tl(TENSION_TEXT[t.kind])}</p>
                  <ul className="mt-1 list-disc pl-4 text-ink">
                    {t.ids.map((id) => (
                      <li key={id}>
                        <button className="text-left hover:underline" onClick={() => setSel(id)}>
                          {short(id)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
          {unresolved.length > 0 && (
            <>
              <div className="phil-kicker mt-3 mb-1">{tl(l("Unresolved (uncertain / under revision)", "未解决（不确定/修订中）"))}</div>
              <ul className="space-y-0.5 text-[13px]">
                {unresolved.map((b) => (
                  <li key={b.id}>
                    <button className="text-left text-ink hover:underline" onClick={() => setSel(b.id)}>
                      {short(b.id)}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Panel>
        <Panel title={tl(l("Before and after", "前后对比"))}>
          <Select aria-label={tl(l("Compare with version", "与版本比较"))} value={compareId} onChange={(e) => setCompareId(e.target.value)} className="mb-2 w-full">
            <option value="">{tl(l("Choose a saved version…", "选择一个已保存的版本……"))}</option>
            {versions.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </Select>
          {!versions.length && <p className="text-[12.5px] text-muted">{tl(l("Save versions in My Philosophy › Belief system to compare.", "在“我的思想 › 信念体系”中保存版本以便比较。"))}</p>}
          {compare && (
            <ul className="space-y-1 text-[13px]">
              {!diff.length && <li className="text-muted">{tl(l("No changes since this version.", "自该版本以来没有变化。"))}</li>}
              {diff.map((d) => (
                <li key={d.id}>
                  <Pill tone={d.kind === "removed" ? "warn" : d.kind === "added" ? "accent" : "gold"}>{d.kind}</Pill> {(d.after ?? d.before)?.text}
                  {d.kind === "status" && (
                    <span className="text-muted">
                      {" "}
                      ({tl(BELIEF_STATUS_LABELS[d.before!.status])} → {tl(BELIEF_STATUS_LABELS[d.after!.status])})
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title={tl(l("Influence mapping", "影响映射"))}>
          <table className="w-full text-[12.5px]">
            <tbody>
              {FRAMEWORK_LIST.map((f) => {
                const n = beliefs.filter((b) => b.frameworks.includes(f.id));
                return (
                  <tr key={f.id} className="border-b border-line/60">
                    <td className="py-1 pr-2">
                      <span className="inline-flex items-center gap-1.5">
                        <FrameworkDot id={f.id} /> {tl(f.thinker)}
                      </span>
                    </td>
                    <td className="py-1">
                      <div className="flex gap-0.5">
                        {SCHEMA_STAGES.map((s) => {
                          const c = n.filter((b) => (b.stage ?? "existing") === s).length;
                          return <span key={s} title={`${tl(STAGE_LABELS[s])}: ${c}`} className="inline-block h-3 w-6 rounded-sm" style={{ background: c ? f.color : "var(--surface-2)", opacity: c ? Math.min(1, 0.35 + c * 0.25) : 1 }} />;
                        })}
                      </div>
                    </td>
                    <td className="py-1 text-right font-mono text-muted">{n.length}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-1 text-[11.5px] text-muted">{tl(l("Beliefs tagged with each framework, by pipeline stage (tag frameworks in Belief system).", "按流程阶段统计标注了各框架的信念（在“信念体系”中标注框架）。"))}</p>
        </Panel>
      </div>
    </PhilPage>
  );
}

function SelectedBelief(p: {
  b: BeliefItem;
  others: BeliefItem[];
  links: { id: string; source: string; target: string; kind: BeliefLinkKind }[];
  short: (id: string) => string;
  whatIf: boolean;
  setWhatIf: (v: boolean) => void;
  affectedCount: number;
  linkKind: BeliefLinkKind;
  setLinkKind: (k: BeliefLinkKind) => void;
  linkTarget: string;
  setLinkTarget: (v: string) => void;
}) {
  const { tl } = useT();
  const { b } = p;
  return (
    <div className="space-y-3 text-[13px]">
      <textarea aria-label={tl(l("Belief", "信念"))} defaultValue={b.text} key={b.id} onBlur={(e) => e.target.value !== b.text && updateBelief(b.id, { text: e.target.value })} rows={2} className="w-full rounded-md border border-line bg-bg px-2 py-1.5 text-ink" />
      <div className="flex flex-wrap gap-2">
        <Select aria-label={tl(l("Stage", "阶段"))} value={b.stage ?? "existing"} onChange={(e) => updateBelief(b.id, { stage: e.target.value as SchemaStage })} className="h-8 w-auto text-xs">
          {SCHEMA_STAGES.map((s) => (
            <option key={s} value={s}>
              {tl(STAGE_LABELS[s])}
            </option>
          ))}
        </Select>
        <Select aria-label={tl(l("Status", "状态"))} value={b.status} onChange={(e) => updateBelief(b.id, { status: e.target.value as BeliefItem["status"] })} className="h-8 w-auto text-xs">
          {(Object.keys(BELIEF_STATUS_LABELS) as BeliefItem["status"][]).map((s) => (
            <option key={s} value={s}>
              {tl(BELIEF_STATUS_LABELS[s])}
            </option>
          ))}
        </Select>
        <Button size="sm" variant={p.whatIf ? "primary" : "outline"} onClick={() => p.setWhatIf(!p.whatIf)} aria-pressed={p.whatIf}>
          {tl(l("What if I revise this?", "如果我修订它会怎样？"))}
        </Button>
      </div>
      {p.whatIf && (
        <p className="text-gold">
          {p.affectedCount
            ? tl(l(`${p.affectedCount} connected belief(s) highlighted may need re-examination.`, `高亮的 ${p.affectedCount} 个相关信念可能需要重新审视。`))
            : tl(l("No beliefs depend on this one through your links.", "根据你的关联，没有信念依赖于它。"))}
        </p>
      )}
      <div>
        <div className="phil-kicker mb-1">{tl(l("Links", "关联"))}</div>
        <ul className="space-y-1">
          {p.links.map((k) => (
            <li key={k.id} className="flex items-start gap-2">
              <span className="flex-1">
                {k.source === b.id ? tl(l("This", "此信念")) : p.short(k.source)} <i className="text-gold">{tl(LINK_LABELS[k.kind])}</i> {k.target === b.id ? tl(l("this", "此信念")) : p.short(k.target)}
              </span>
              <button aria-label={tl(l("Remove link", "删除关联"))} onClick={() => deleteBeliefLink(k.id)} className="text-muted hover:text-ink">
                <Trash2 size={12} />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="self-center text-muted">{tl(l("This belief", "此信念"))}</span>
          <Select aria-label={tl(l("Link type", "关联类型"))} value={p.linkKind} onChange={(e) => p.setLinkKind(e.target.value as BeliefLinkKind)} className="h-8 w-auto text-xs">
            {BELIEF_LINK_KINDS.map((k) => (
              <option key={k} value={k}>
                {tl(LINK_LABELS[k])}
              </option>
            ))}
          </Select>
          <Select aria-label={tl(l("Other belief", "另一个信念"))} value={p.linkTarget} onChange={(e) => p.setLinkTarget(e.target.value)} className="h-8 max-w-[220px] text-xs">
            <option value="">—</option>
            {p.others.map((o) => (
              <option key={o.id} value={o.id}>
                {p.short(o.id)}
              </option>
            ))}
          </Select>
          <Button size="sm" variant="outline" disabled={!p.linkTarget} onClick={async () => (await addBeliefLink(b.id, p.linkTarget, p.linkKind), p.setLinkTarget(""))}>
            <Plus size={12} /> {tl(l("Link", "关联"))}
          </Button>
        </div>
      </div>
    </div>
  );
}
