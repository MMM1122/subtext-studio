"use client";
import { useState } from "react";
import { ArrowDown, ArrowUp, History, Plus, Trash2 } from "lucide-react";
import {
  REFLECTION_HINTS,
  REFLECTION_LABELS,
  TIMELINE_KIND_LABELS,
  UNCERTAINTY_LABELS,
} from "@/features/philosophy/i18n";
import {
  REFLECTION_CATEGORIES,
  TIMELINE_KINDS,
  UNCERTAINTY_LEVELS,
  type Reflection,
  type ReflectionCategory,
  type TimelineEntry,
  type TimelineKind,
  type Uncertainty,
} from "@/features/philosophy/types";
import { useReflections, useSnapshots, useTimeline } from "@/lib/philosophy/hooks";
import {
  addReflection,
  addTimelineEntry,
  deleteReflection,
  deleteTimelineEntry,
  moveTimelineEntry,
  updateReflection,
  updateTimelineEntry,
} from "@/lib/philosophy/repo";
import { useT } from "@/stores/philosophy";
import { deleteSnapshot, saveSnapshot } from "@/lib/philosophy/repo2";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { BufferedInput, Select } from "@/components/ui/field";
import { EmptyState, Loading, Notice, Tabs } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { PhilPage, Field } from "./common";

const KIND_TONE: Record<TimelineKind, string> = {
  "previous-belief": "bg-muted",
  book: "bg-[#7a6a4f]",
  influence: "bg-gold",
  question: "bg-sage",
  emotion: "bg-[#a5574a]",
  conflict: "bg-[#b0703a]",
  experience: "bg-[#5e7a6a]",
  "new-knowledge": "bg-[#6b7f99]",
  interpretation: "bg-[#4f6b4a]",
  "current-belief": "bg-accent",
  unresolved: "bg-line",
};

type Tab = "timeline" | "reflections" | "compare";

export function ReconstructionStudio() {
  const { t, lang } = useT();
  const [tab, setTab] = useState<Tab>("timeline");
  const zh = lang === "zh";
  return (
    <PhilPage
      kicker={t("labName")}
      title={t("reconstruction")}
      intro={
        zh
          ? "记录你的思想如何变化：过去的信念、阅读的影响、引发的问题、情绪反应、冲突的假设、新的知识与经验、当前的信念与未解决的问题。这里不会预填任何个人内容，一切只保存在本浏览器中。"
          : "Trace how your thinking has changed: previous beliefs, influences, questions raised, emotional responses, conflicting assumptions, new knowledge and experience, current beliefs and unresolved questions. Nothing here is pre-filled, and everything stays in this browser."
      }
    >
      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        className="mb-5"
        items={[
          { value: "timeline", label: zh ? "思想时间线" : "Intellectual timeline" },
          { value: "reflections", label: zh ? "反思" : "Reflections" },
          { value: "compare", label: zh ? "过去的自己 / 现在的自己" : "Younger self / present self" },
        ]}
      />
      {tab === "timeline" && <TimelineView />}
      {tab === "reflections" && <ReflectionsView />}
      {tab === "compare" && <CompareView />}
    </PhilPage>
  );
}

/* ---------------- Timeline ---------------- */

function TimelineView() {
  const { t, tl, lang } = useT();
  const entries = useTimeline();
  const [kind, setKind] = useState<TimelineKind>("previous-belief");
  const [filter, setFilter] = useState<TimelineKind | "all">("all");
  const [q, setQ] = useState("");
  const [del, setDel] = useState<TimelineEntry | null>(null);
  const zh = lang === "zh";
  if (!entries) return <Loading />;
  const term = q.trim().toLowerCase();
  const shown = entries.filter((e) => (filter === "all" || e.kind === filter) && (!term || `${e.title} ${e.body} ${e.period}`.toLowerCase().includes(term)));
  const reorderable = filter === "all" && !term;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Select value={kind} onChange={(e) => setKind(e.target.value as TimelineKind)} aria-label={zh ? "条目类型" : "Entry type"} className="w-auto">
          {TIMELINE_KINDS.map((k) => (
            <option key={k} value={k}>
              {tl(TIMELINE_KIND_LABELS[k])}
            </option>
          ))}
        </Select>
        <Button variant="primary" onClick={() => void addTimelineEntry(kind)}>
          <Plus size={14} /> {zh ? "添加条目" : "Add entry"}
        </Button>
        <div className="ml-auto flex flex-wrap gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="h-9 w-40 rounded-md border border-line bg-bg px-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none" />
          <Select value={filter} onChange={(e) => setFilter(e.target.value as TimelineKind | "all")} aria-label={zh ? "筛选" : "Filter"} className="w-auto">
            <option value="all">{t("all")}</option>
            {TIMELINE_KINDS.map((k) => (
              <option key={k} value={k}>
                {tl(TIMELINE_KIND_LABELS[k])}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {entries.length === 0 ? (
        <EmptyState title={zh ? "时间线还是空的" : "Your timeline is empty"}>
          {zh
            ? "从一个你过去持有、如今已经改变的信念开始。之后再添加促成改变的书籍、问题与经历。"
            : "Start with a belief you once held that has since changed. Then add the books, questions and experiences that moved it."}
        </EmptyState>
      ) : shown.length === 0 ? (
        <EmptyState title={t("noResults")} />
      ) : (
        <ol className="relative space-y-3 border-l border-gold/40 pl-6">
          {shown.map((e, i) => (
            <li key={e.id} className="relative">
              <span aria-hidden className={cn("absolute -left-[30px] top-4 h-3 w-3 rounded-full border-2 border-bg", KIND_TONE[e.kind])} />
              <div className="rounded-lg border border-line bg-bg p-3">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Select value={e.kind} onChange={(ev) => void updateTimelineEntry(e.id, { kind: ev.target.value as TimelineKind })} aria-label={zh ? "条目类型" : "Entry type"} className="h-7 w-auto text-xs">
                    {TIMELINE_KINDS.map((k) => (
                      <option key={k} value={k}>
                        {tl(TIMELINE_KIND_LABELS[k])}
                      </option>
                    ))}
                  </Select>
                  <BufferedInput value={e.period} onCommit={(v) => void updateTimelineEntry(e.id, { period: v })} placeholder={zh ? "时期（如：2019、大学时）" : "When (e.g. 2019, at university)"} aria-label={zh ? "时期" : "Period"} className="h-7 w-48 text-xs" />
                  <div className="ml-auto flex items-center gap-0.5">
                    <Button size="icon-sm" variant="ghost" disabled={!reorderable || i === 0} onClick={() => void moveTimelineEntry(e.id, -1)} aria-label={t("moveUp")} title={t("moveUp")}>
                      <ArrowUp size={14} />
                    </Button>
                    <Button size="icon-sm" variant="ghost" disabled={!reorderable || i === shown.length - 1} onClick={() => void moveTimelineEntry(e.id, 1)} aria-label={t("moveDown")} title={t("moveDown")}>
                      <ArrowDown size={14} />
                    </Button>
                    <Button size="icon-sm" variant="ghost" onClick={() => setDel(e)} aria-label={t("delete")} title={t("delete")}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                <BufferedInput value={e.title} onCommit={(v) => void updateTimelineEntry(e.id, { title: v })} placeholder={zh ? "一句话概括" : "In one line"} aria-label={t("title")} className="serif mb-2 text-[15px]" />
                <BufferedInput multiline rows={2} value={e.body} onCommit={(v) => void updateTimelineEntry(e.id, { body: v })} placeholder={zh ? "细节、来源、你当时的想法……" : "Details, source, what you thought at the time…"} aria-label={t("notes")} />
              </div>
            </li>
          ))}
        </ol>
      )}
      <ConfirmDialog
        open={!!del}
        onOpenChange={(o) => !o && setDel(null)}
        danger
        title={zh ? "删除此条目？" : "Delete this entry?"}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          if (del) await deleteTimelineEntry(del.id);
        }}
      />
    </div>
  );
}

/* ---------------- Reflections ---------------- */

function ReflectionsView() {
  const { tl, lang } = useT();
  const reflections = useReflections();
  const [open, setOpen] = useState<string | null>(null);
  const [category, setCategory] = useState<ReflectionCategory | "">("");
  const [catFilter, setCatFilter] = useState<ReflectionCategory | "all">("all");
  const zh = lang === "zh";
  if (!reflections) return <Loading />;
  const shown = reflections.filter((r) => catFilter === "all" || r.category === catFilter);
  const current = reflections.find((r) => r.id === open) ?? null;

  return (
    <div>
      <Notice className="mb-4">
        {zh
          ? "以下五个类别是可选的反思工具，帮助你给经验命名并检验它；它们不是临床诊断。如果你正经历持续的痛苦，请联系专业人士或你信任的人。"
          : "The five categories below are optional reflective tools for naming and examining an experience. They are not clinical diagnoses. If you are going through persistent distress, please reach out to a professional or someone you trust."}
      </Notice>
      <div className="mb-4 grid gap-2 sm:grid-cols-5">
        {REFLECTION_CATEGORIES.map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => setCategory(category === c ? "" : c)}
            className={cn("rounded-md border p-2.5 text-left transition-colors", category === c ? "border-accent bg-accent/10" : "border-line hover:border-accent/50")}
          >
            <div className="serif text-[14px] text-ink">{tl(REFLECTION_LABELS[c])}</div>
            <div className="mt-0.5 text-[11.5px] leading-snug text-muted">{tl(REFLECTION_HINTS[c])}</div>
          </button>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          onClick={async () => {
            const r = await addReflection(category || null);
            setOpen(r.id);
          }}
        >
          <Plus size={14} /> {zh ? "新建反思" : "New reflection"}
          {category ? ` · ${tl(REFLECTION_LABELS[category])}` : ""}
        </Button>
        <Select value={catFilter} onChange={(e) => setCatFilter(e.target.value as ReflectionCategory | "all")} aria-label={zh ? "筛选" : "Filter"} className="ml-auto w-auto">
          <option value="all">{zh ? "全部类别" : "All categories"}</option>
          {REFLECTION_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {tl(REFLECTION_LABELS[c])}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <ul className="space-y-1.5">
          {shown.length === 0 && <li className="text-sm text-muted">{zh ? "还没有反思。" : "No reflections yet."}</li>}
          {shown.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => setOpen(r.id)}
                aria-current={open === r.id}
                className={cn("w-full rounded-md border px-3 py-2 text-left", open === r.id ? "border-accent bg-surface" : "border-line hover:bg-surface/60")}
              >
                <div className="truncate text-[13.5px] text-ink">{r.title || (zh ? "未命名反思" : "Untitled reflection")}</div>
                <div className="text-[11px] text-muted">
                  {r.category ? tl(REFLECTION_LABELS[r.category]) : zh ? "无类别" : "No category"} · {new Date(r.updatedAt).toLocaleDateString()}
                </div>
              </button>
            </li>
          ))}
        </ul>
        {current ? (
          <ReflectionEditor key={current.id} r={current} onDeleted={() => setOpen(null)} />
        ) : (
          <EmptyState title={zh ? "选择或新建一条反思" : "Select or create a reflection"}>
            {zh
              ? "每条反思都会把“记忆中的经历”“当前的诠释”“支持证据”“替代解释”和“不确定程度”分开。"
              : "Each reflection keeps remembered experience, current interpretation, supporting evidence, alternative explanation and degree of uncertainty apart."}
          </EmptyState>
        )}
      </div>
    </div>
  );
}

function ReflectionEditor({ r, onDeleted }: { r: Reflection; onDeleted: () => void }) {
  const { t, tl, lang } = useT();
  const [confirm, setConfirm] = useState(false);
  const zh = lang === "zh";
  const set = (changes: Partial<Reflection>) => void updateReflection(r.id, changes);
  return (
    <div className="space-y-4 rounded-lg border border-line bg-bg p-4">
      <div className="flex flex-wrap items-end gap-3">
        <Field label={t("title")} className="min-w-[200px] flex-1">
          <BufferedInput value={r.title} onCommit={(v) => set({ title: v })} placeholder={zh ? "给这段经历一个名字" : "Name this experience"} />
        </Field>
        <Field label={zh ? "类别（可选）" : "Category (optional)"}>
          <Select value={r.category ?? ""} onChange={(e) => set({ category: (e.target.value || null) as ReflectionCategory | null })}>
            <option value="">—</option>
            {REFLECTION_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {tl(REFLECTION_LABELS[c])}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Field label={zh ? "过去的自己如何看待" : "How my younger self saw it"}>
          <BufferedInput multiline rows={4} value={r.younger} onCommit={(v) => set({ younger: v })} />
        </Field>
        <Field label={zh ? "现在的自己如何看待" : "How my present self sees it"}>
          <BufferedInput multiline rows={4} value={r.present} onCommit={(v) => set({ present: v })} />
        </Field>
      </div>

      <div className="phil-rule grid gap-3 border-t pt-4 md:grid-cols-2">
        <Field label={zh ? "记忆中的经历" : "Remembered experience"} hint={zh ? "尽量只写发生了什么。" : "As close to what happened as you can."}>
          <BufferedInput multiline rows={3} value={r.remembered} onCommit={(v) => set({ remembered: v })} />
        </Field>
        <Field label={zh ? "当前的诠释" : "Current interpretation"} hint={zh ? "你现在认为它意味着什么。" : "What you now take it to mean."}>
          <BufferedInput multiline rows={3} value={r.interpretation} onCommit={(v) => set({ interpretation: v })} />
        </Field>
        <Field label={zh ? "支持证据" : "Supporting evidence"} hint={zh ? "什么支持这一诠释？" : "What supports this interpretation?"}>
          <BufferedInput multiline rows={3} value={r.evidence} onCommit={(v) => set({ evidence: v })} />
        </Field>
        <Field label={zh ? "替代解释" : "Alternative explanation"} hint={zh ? "还有什么别的方式能解释它？" : "How else could it be explained?"}>
          <BufferedInput multiline rows={3} value={r.alternative} onCommit={(v) => set({ alternative: v })} />
        </Field>
      </div>
      <div className="grid gap-3 md:grid-cols-[200px_1fr]">
        <Field label={zh ? "不确定程度" : "Degree of uncertainty"}>
          <Select value={r.uncertainty} onChange={(e) => set({ uncertainty: e.target.value as Uncertainty })}>
            {UNCERTAINTY_LEVELS.map((u) => (
              <option key={u} value={u}>
                {tl(UNCERTAINTY_LABELS[u])}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={zh ? "为什么不确定" : "Why this level"}>
          <BufferedInput value={r.uncertaintyNote} onCommit={(v) => set({ uncertaintyNote: v })} />
        </Field>
      </div>
      <ReflectionVersions r={r} />
      <div className="flex justify-between">
        <p className="text-[11.5px] text-muted">{zh ? "自动保存在本地" : "Saved locally as you type"}</p>
        <Button size="sm" variant="danger" onClick={() => setConfirm(true)}>
          <Trash2 size={13} /> {t("delete")}
        </Button>
      </div>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        danger
        title={zh ? "删除此反思？" : "Delete this reflection?"}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          await deleteReflection(r.id);
          onDeleted();
        }}
      />
    </div>
  );
}

function ReflectionVersions({ r }: { r: Reflection }) {
  const { lang } = useT();
  const zh = lang === "zh";
  const snaps = useSnapshots(r.id);
  const [view, setView] = useState<string | null>(null);
  const FIELDS: [keyof Reflection, string, string][] = [
    ["younger", "Younger self", "过去的自己"],
    ["present", "Present self", "现在的自己"],
    ["remembered", "Remembered experience", "记忆中的经历"],
    ["interpretation", "Current interpretation", "当前的诠释"],
    ["evidence", "Supporting evidence", "支持证据"],
    ["alternative", "Alternative explanation", "替代解释"],
  ];
  return (
    <div className="phil-rule border-t pt-3">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="phil-kicker">{zh ? "版本历史" : "Version history"}</span>
        <Button size="sm" variant="outline" onClick={() => saveSnapshot("reflection", r.id, r)}>
          <History size={12} /> {zh ? "保存当前版本" : "Save this version"}
        </Button>
      </div>
      {!snaps?.length ? (
        <p className="text-[12px] text-muted">{zh ? "保存版本，以便日后比较你的诠释如何变化。" : "Save versions to compare later how your interpretation changed."}</p>
      ) : (
        <ul className="space-y-1 text-[12.5px]">
          {snaps.map((s) => {
            const d = s.data as Reflection;
            return (
              <li key={s.id} className="rounded border border-line p-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button className="text-ink hover:underline" onClick={() => setView(view === s.id ? null : s.id)} aria-expanded={view === s.id}>
                    {new Date(s.createdAt).toLocaleString(zh ? "zh-CN" : "en")}
                  </button>
                  <span className="ml-auto flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => updateReflection(r.id, Object.fromEntries(FIELDS.map(([k]) => [k, d[k]])) as Partial<Reflection>)}>
                      {zh ? "恢复" : "Restore"}
                    </Button>
                    <Button size="sm" variant="ghost" aria-label={zh ? "删除版本" : "Delete version"} onClick={() => deleteSnapshot(s.id)}>
                      <Trash2 size={12} />
                    </Button>
                  </span>
                </div>
                {view === s.id && (
                  <dl className="mt-1 grid gap-1 md:grid-cols-2">
                    {FIELDS.map(([k, en, zhL]) => (
                      <div key={k}>
                        <dt className="text-[11px] text-muted">{zh ? zhL : en}</dt>
                        <dd className={cn("text-ink", String(d[k] ?? "") !== String(r[k] ?? "") && "bg-gold/10")}>{String(d[k] ?? "") || "—"}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------------- Younger vs present ---------------- */

function Col({ title, items }: { title: string; items: TimelineEntry[] }) {
  return (
    <div className="rounded-lg border border-line bg-bg p-4">
      <h3 className="serif mb-3 text-[17px] text-ink">{title}</h3>
      {items.length ? (
        <ul className="space-y-2">
          {items.map((e) => (
            <li key={e.id} className="text-[13.5px] leading-relaxed">
              <span className="text-ink">{e.title || "—"}</span>
              {e.period && <span className="ml-1.5 text-[11.5px] text-muted">{e.period}</span>}
              {e.body && <p className="text-[12.5px] text-muted">{e.body}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] text-muted">—</p>
      )}
    </div>
  );
}

function CompareView() {
  const { tl, lang } = useT();
  const entries = useTimeline();
  const reflections = useReflections();
  const zh = lang === "zh";
  if (!entries || !reflections) return <Loading />;
  const prev = entries.filter((e) => e.kind === "previous-belief");
  const curr = entries.filter((e) => e.kind === "current-belief");
  const pairs = reflections.filter((r) => r.younger.trim() || r.present.trim());
  if (!prev.length && !curr.length && !pairs.length)
    return (
      <EmptyState title={zh ? "还没有可比较的内容" : "Nothing to compare yet"}>
        {zh
          ? "在时间线中添加“过去的信念”和“当前的信念”，或在反思中填写两个视角，这里就会并排显示。"
          : "Add “previous belief” and “current belief” entries to the timeline, or fill in both perspectives in a reflection, and they will appear side by side here."}
      </EmptyState>
    );
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Col title={zh ? "过去的自己：信念" : "Younger self: beliefs"} items={prev} />
        <Col title={zh ? "现在的自己：信念" : "Present self: beliefs"} items={curr} />
      </div>
      {pairs.length > 0 && (
        <div>
          <h3 className="phil-kicker mb-2">{zh ? "反思中的双重视角" : "Dual perspectives from reflections"}</h3>
          <ul className="space-y-3">
            {pairs.map((r) => (
              <li key={r.id} className="rounded-lg border border-line p-4">
                <div className="mb-2 flex items-center gap-2">
                  <span className="serif text-[15px] text-ink">{r.title || (zh ? "未命名反思" : "Untitled reflection")}</span>
                  {r.category && <span className="rounded border border-line px-1.5 py-0.5 text-[10.5px] text-muted">{tl(REFLECTION_LABELS[r.category])}</span>}
                  <span className="ml-auto text-[11px] text-muted">
                    {zh ? "不确定程度" : "Uncertainty"}: {tl(UNCERTAINTY_LABELS[r.uncertainty])}
                  </span>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="border-l-2 border-sage pl-3">
                    <div className="phil-kicker mb-0.5">{zh ? "过去的自己" : "Younger self"}</div>
                    <p className="whitespace-pre-wrap text-[13.5px] text-ink">{r.younger || "—"}</p>
                  </div>
                  <div className="border-l-2 border-accent pl-3">
                    <div className="phil-kicker mb-0.5">{zh ? "现在的自己" : "Present self"}</div>
                    <p className="whitespace-pre-wrap text-[13.5px] text-ink">{r.present || "—"}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
