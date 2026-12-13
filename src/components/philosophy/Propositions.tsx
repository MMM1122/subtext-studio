"use client";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, History, Plus, Trash2 } from "lucide-react";
import { l } from "@/features/philosophy/content/l";
import { PROPOSITION_SEEDS } from "@/features/philosophy/content/propositions";
import { PROPOSITION_FIELDS, PROPOSITION_STATUSES, type L, type Proposition, type PropositionField, type PropositionStatus } from "@/features/philosophy/types";
import { usePropositions, useSnapshots } from "@/lib/philosophy/hooks";
import {
  addProposition,
  deleteProposition,
  deleteSnapshot,
  ensurePropositionSeed,
  saveSnapshot,
  setPropositionStatus,
  toggleLink,
  updateProposition,
} from "@/lib/philosophy/repo2";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { BufferedInput, Select } from "@/components/ui/field";
import { Loading } from "@/components/ui/misc";

import { Caveat, LinkChips, Panel, PhilPage, Pill } from "./common";
import { LinkPicker } from "./LinkPicker";

export const PROP_STATUS_LABELS: Record<PropositionStatus, L> = {
  proposed: l("Proposed", "已提出"),
  investigating: l("Under investigation", "研究中"),
  accepted: l("Accepted", "接受"),
  partial: l("Partially accepted", "部分接受"),
  rejected: l("Rejected", "拒绝"),
  revised: l("Revised", "已修订"),
  unresolved: l("Unresolved", "未解决"),
};
export const PROP_STATUS_COLOR: Record<PropositionStatus, string> = {
  proposed: "#8d9d8b",
  investigating: "#b49a65",
  accepted: "#3f6b4f",
  partial: "#6b8f5a",
  rejected: "#a5574a",
  revised: "#6b7f99",
  unresolved: "#7a5e8a",
};
const FIELD_LABELS: Record<PropositionField, L> = {
  definitions: l("Definitions", "定义"),
  assumptions: l("Assumptions", "假设"),
  supporting: l("Supporting arguments", "支持论证"),
  counterarguments: l("Counterarguments", "反论证"),
  counterexamples: l("Counterexamples", "反例"),
  concepts: l("Related philosophical concepts", "相关哲学概念"),
  evidence: l("Empirical evidence", "实证证据"),
  alternatives: l("Alternative models", "替代模型"),
  implications: l("Implications", "推论"),
  revised: l("Revised statement", "修订后的表述"),
  uncertainty: l("Remaining uncertainty", "剩余的不确定性"),
};

const STARTERS = Object.fromEntries(PROPOSITION_SEEDS.map((s) => [s.code, s.starter]));

export function Propositions() {
  const { tl, lang } = useT();
  const props = usePropositions();
  const [open, setOpen] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  useEffect(() => {
    void ensurePropositionSeed();
  }, []);

  return (
    <PhilPage
      wide
      kicker={tl(l("My Philosophy", "我的思想"))}
      title={tl(l("Personal Philosophy Builder", "个人哲学构建"))}
      intro={tl(
        l(
          "An evolving system of your own propositions. Each one is a hypothesis to define, test, revise — or reject. Status changes are recorded so you can see how your thinking moved.",
          "一个不断演化的个人命题体系。每个命题都是有待定义、检验、修订——或拒绝——的假设。状态变化会被记录，让你看到思想如何移动。",
        ),
      )}
    >
      <Evolution props={props ?? []} />
      <form
        className="mb-5 flex gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          const id = await addProposition(draft.trim());
          setDraft("");
          setOpen(id);
        }}
      >
        <input
          aria-label={tl(l("New proposition", "新命题"))}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={tl(l("Write a new proposition…", "写下一个新命题……"))}
          className="h-9 min-w-0 flex-1 rounded-md border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none"
        />
        <Button type="submit" variant="primary">
          <Plus size={14} /> {tl(l("Add", "添加"))}
        </Button>
      </form>
      {!props ? (
        <Loading />
      ) : (
        <ol className="space-y-2">
          {props.map((p) => (
            <li key={p.id} id={`p-${p.code}`} className="scroll-mt-20">
              <PropositionCard p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} lang={lang} />
            </li>
          ))}
        </ol>
      )}
    </PhilPage>
  );
}

function statementOf(p: Proposition, lang: "en" | "zh") {
  return lang === "zh" && p.statementZh ? p.statementZh : p.statement;
}

function PropositionCard({ p, open, onToggle, lang }: { p: Proposition; open: boolean; onToggle: () => void; lang: "en" | "zh" }) {
  const { tl } = useT();
  const [confirm, setConfirm] = useState(false);
  const [showStarter, setShowStarter] = useState(false);
  const starter = p.seed ? STARTERS[p.code] : undefined;
  return (
    <div className="rounded-lg border border-line bg-bg">
      <div className="flex items-start gap-3 p-3">
        <button onClick={onToggle} aria-expanded={open} className="mt-0.5 text-muted hover:text-ink" aria-label={tl(l("Expand", "展开"))}>
          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[12px] text-gold">P{p.code}</span>
            {p.userOriginated && <Caveat kind="user" />}
            <Pill>
              <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: PROP_STATUS_COLOR[p.status] }} />
              {tl(PROP_STATUS_LABELS[p.status])}
            </Pill>
          </div>
          <p className="serif text-[16px] leading-snug text-ink">{statementOf(p, lang)}</p>
          {!open && <LinkChips links={p.links} />}
        </div>
        <Select
          aria-label={tl(l("Status", "状态"))}
          value={p.status}
          onChange={(e) => setPropositionStatus(p.id, e.target.value as PropositionStatus)}
          className="h-8 w-auto text-xs"
        >
          {PROPOSITION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {tl(PROP_STATUS_LABELS[s])}
            </option>
          ))}
        </Select>
      </div>
      {open && (
        <div className="phil-rule space-y-4 border-t p-4">
          <label className="block">
            <span className="phil-kicker mb-1 block">{tl(l("Original statement", "原始表述"))}</span>
            <BufferedInput
              multiline
              rows={2}
              value={statementOf(p, lang)}
              onCommit={(v) => updateProposition(p.id, lang === "zh" && p.statementZh !== undefined ? { statementZh: v } : { statement: v })}
              aria-label={tl(l("Original statement", "原始表述"))}
            />
          </label>
          {starter && (
            <div>
              <button className="text-[12.5px] text-accent-ink underline-offset-2 hover:underline" onClick={() => setShowStarter(!showStarter)} aria-expanded={showStarter}>
                {showStarter ? tl(l("Hide generated starting points", "隐藏生成的起点")) : tl(l("Show generated starting points", "显示生成的起点"))}
              </button>
              {showStarter && (
                <div className="mt-2 space-y-1.5 rounded-md border border-dashed border-line bg-surface/50 p-3 text-[13px] text-muted">
                  <Caveat kind="generated" />
                  {Object.entries(starter).map(([k, v]) => (
                    <p key={k}>
                      <span className="font-medium text-ink">{tl(FIELD_LABELS[k as PropositionField])}:</span> {tl(v as L)}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            {PROPOSITION_FIELDS.map((f) => (
              <label key={f} className="block">
                <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(FIELD_LABELS[f])}</span>
                <BufferedInput multiline rows={3} value={p.fields[f] ?? ""} onCommit={(v) => updateProposition(p.id, { fields: { ...p.fields, [f]: v } })} aria-label={tl(FIELD_LABELS[f])} />
              </label>
            ))}
          </div>
          <div className="space-y-2">
            <div className="phil-kicker">{tl(l("Connections", "关联"))}</div>
            <LinkChips links={p.links} onRemove={(k) => updateProposition(p.id, { links: toggleLink(p.links, k) })} />
            <LinkPicker exclude={{ kind: "proposition", ref: p.code }} onAdd={(k) => updateProposition(p.id, { links: toggleLink(p.links, k) })} />
          </div>
          <StatusHistory p={p} />
          <VersionHistory p={p} />
          <div className="flex justify-end">
            <Button variant="danger" size="sm" onClick={() => setConfirm(true)}>
              <Trash2 size={13} /> {tl(l("Delete proposition", "删除命题"))}
            </Button>
          </div>
          <ConfirmDialog
            open={confirm}
            onOpenChange={setConfirm}
            title={tl(l("Delete this proposition?", "删除这个命题？"))}
            description={tl(l("Its fields and saved versions will be removed from this browser.", "其字段与已保存版本将从本浏览器中删除。"))}
            danger
            confirmLabel={tl(l("Delete", "删除"))}
            onConfirm={() => deleteProposition(p.id)}
          />
        </div>
      )}
    </div>
  );
}

function StatusHistory({ p }: { p: Proposition }) {
  const { tl, lang } = useT();
  return (
    <div>
      <div className="phil-kicker mb-1">{tl(l("Status history", "状态历史"))}</div>
      <ol className="flex flex-wrap items-center gap-1 text-[12px] text-muted">
        {p.history.map((h, i) => (
          <li key={i} className="inline-flex items-center gap-1">
            {i > 0 && <span aria-hidden>→</span>}
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: PROP_STATUS_COLOR[h.status] }} />
            {tl(PROP_STATUS_LABELS[h.status])}
            <span className="text-[11px]">({new Date(h.at).toLocaleDateString(lang === "zh" ? "zh-CN" : "en")})</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function VersionHistory({ p }: { p: Proposition }) {
  const { tl, lang } = useT();
  const snaps = useSnapshots(p.id);
  const [view, setView] = useState<string | null>(null);
  return (
    <div>
      <div className="mb-1 flex items-center gap-2">
        <span className="phil-kicker">{tl(l("Version history", "版本历史"))}</span>
        <Button size="sm" variant="outline" onClick={() => saveSnapshot("proposition", p.id, { statement: p.statement, statementZh: p.statementZh, fields: p.fields, status: p.status })}>
          <History size={12} /> {tl(l("Save version", "保存版本"))}
        </Button>
      </div>
      {!snaps?.length ? (
        <p className="text-[12.5px] text-muted">{tl(l("No saved versions yet.", "尚无已保存的版本。"))}</p>
      ) : (
        <ul className="space-y-1 text-[12.5px]">
          {snaps.map((s) => {
            const d = s.data as { statement: string; statementZh?: string; fields: Proposition["fields"]; status: PropositionStatus };
            return (
              <li key={s.id} className="rounded border border-line p-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button className="text-ink hover:underline" onClick={() => setView(view === s.id ? null : s.id)}>
                    {new Date(s.createdAt).toLocaleString(lang === "zh" ? "zh-CN" : "en")}
                  </button>
                  <Pill>{tl(PROP_STATUS_LABELS[d.status])}</Pill>
                  <span className="ml-auto flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => updateProposition(p.id, { statement: d.statement, statementZh: d.statementZh, fields: d.fields })}>
                      {tl(l("Restore text", "恢复文本"))}
                    </Button>
                    <Button size="sm" variant="ghost" aria-label={tl(l("Delete version", "删除版本"))} onClick={() => deleteSnapshot(s.id)}>
                      <Trash2 size={12} />
                    </Button>
                  </span>
                </div>
                {view === s.id && (
                  <div className="mt-1 space-y-0.5 text-muted">
                    <p className="serif text-ink">{lang === "zh" && d.statementZh ? d.statementZh : d.statement}</p>
                    {Object.entries(d.fields)
                      .filter(([, v]) => v?.trim())
                      .map(([k, v]) => (
                        <p key={k}>
                          <span className="text-ink">{tl(FIELD_LABELS[k as PropositionField])}:</span> {v}
                        </p>
                      ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Intellectual evolution: each proposition's status changes over time. */
function Evolution({ props }: { props: Proposition[] }) {
  const { tl, lang } = useT();
  if (!props.length) return null;
  const times = props.flatMap((p) => p.history.map((h) => h.at));
  const t0 = Math.min(...times);
  const t1 = Math.max(...times, t0 + 1);
  const W = 640;
  const row = 22;
  const x = (t: number) => 70 + ((t - t0) / (t1 - t0)) * (W - 90);
  return (
    <Panel title={tl(l("Intellectual evolution", "思想演化"))} className="mb-5">
      <svg viewBox={`0 0 ${W} ${props.length * row + 24}`} className="w-full" role="img" aria-label={tl(l("Status changes of each proposition over time", "每个命题随时间的状态变化"))}>
        {props.map((p, i) => {
          const y = 14 + i * row;
          return (
            <g key={p.id}>
              <text x={0} y={y + 4} className="fill-muted" fontSize={11} fontFamily="monospace">
                P{p.code}
              </text>
              <line x1={70} x2={W - 20} y1={y} y2={y} stroke="var(--line)" />
              {p.history.map((h, j) => (
                <circle key={j} cx={x(h.at)} cy={y} r={5} fill={PROP_STATUS_COLOR[h.status]}>
                  <title>{`${tl(PROP_STATUS_LABELS[h.status])} · ${new Date(h.at).toLocaleString(lang === "zh" ? "zh-CN" : "en")}`}</title>
                </circle>
              ))}
            </g>
          );
        })}
        <text x={70} y={props.length * row + 20} fontSize={10} className="fill-muted">
          {new Date(t0).toLocaleDateString(lang === "zh" ? "zh-CN" : "en")}
        </text>
        <text x={W - 20} y={props.length * row + 20} fontSize={10} textAnchor="end" className="fill-muted">
          {new Date(t1).toLocaleDateString(lang === "zh" ? "zh-CN" : "en")}
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 text-[11.5px] text-muted">
        {PROPOSITION_STATUSES.map((s) => (
          <span key={s} className="inline-flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: PROP_STATUS_COLOR[s] }} />
            {tl(PROP_STATUS_LABELS[s])}
          </span>
        ))}
      </div>
    </Panel>
  );
}
