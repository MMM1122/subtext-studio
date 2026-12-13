"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowDownWideNarrow, Plus, Trash2 } from "lucide-react";
import { l } from "@/features/philosophy/content/l";
import { RQ_STATUSES, type L, type ResearchQuestion, type RqStatus } from "@/features/philosophy/types";
import { useQuestions } from "@/lib/philosophy/hooks";
import { addQuestion, deleteQuestion, ensureQuestionSeed, toggleLink, updateQuestion } from "@/lib/philosophy/repo2";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { BufferedInput, Select } from "@/components/ui/field";
import { Loading } from "@/components/ui/misc";
import { LinkChips, PhilPage, Pill } from "../common";
import { LinkPicker } from "../LinkPicker";

const STATUS_LABELS: Record<RqStatus, L> = {
  open: l("Open", "开放"),
  investigating: l("Investigating", "研究中"),
  answered: l("Tentatively answered", "暂有答案"),
  parked: l("Parked", "搁置"),
};

export function ResearchQuestions() {
  const { tl, lang } = useT();
  const qs = useQuestions();
  const [byPriority, setByPriority] = useState(false);
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState("");
  useEffect(() => {
    void ensureQuestionSeed();
  }, []);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const xs = (qs ?? []).filter((x) => !s || `${x.code} ${x.text} ${x.textZh ?? ""} ${x.notes}`.toLowerCase().includes(s));
    return byPriority ? [...xs].sort((a, b) => a.priority - b.priority || a.order - b.order) : xs;
  }, [qs, q, byPriority]);
  const text = (x: ResearchQuestion) => (lang === "zh" && x.textZh ? x.textZh : x.text);
  return (
    <PhilPage
      wide
      kicker={tl(l("Research Design", "研究设计"))}
      title={tl(l("Research Question Library", "研究问题库"))}
      intro={tl(l("Questions to investigate, connect and prioritise. Link them to concepts, sources, propositions, models and each other.", "需要研究、关联与排序的问题。把它们链接到概念、文献、命题、模型以及彼此。"))}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input type="search" aria-label={tl(l("Search questions", "搜索问题"))} placeholder={tl(l("Search…", "搜索……"))} value={q} onChange={(e) => setQ(e.target.value)} className="h-9 w-64 rounded-md border border-line bg-bg px-3 text-sm text-ink" />
        <Button size="sm" variant={byPriority ? "primary" : "outline"} onClick={() => setByPriority(!byPriority)} aria-pressed={byPriority}>
          <ArrowDownWideNarrow size={13} /> {tl(l("Sort by priority", "按优先级排序"))}
        </Button>
        <form
          className="ml-auto flex gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            await addQuestion(draft.trim());
            setDraft("");
          }}
        >
          <input aria-label={tl(l("New research question", "新研究问题"))} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={tl(l("New research question…", "新研究问题……"))} className="h-9 w-72 max-w-full rounded-md border border-line bg-bg px-3 text-sm text-ink" />
          <Button type="submit" variant="primary">
            <Plus size={14} /> {tl(l("Add", "添加"))}
          </Button>
        </form>
      </div>
      {!qs ? (
        <Loading />
      ) : (
        <ul className="space-y-2">
          {list.map((x) => (
            <li key={x.id} id={x.code} className="scroll-mt-20 rounded-lg border border-line bg-bg p-3">
              <div className="flex flex-wrap items-start gap-2">
                <span className="mt-1 font-mono text-[12px] text-gold">{x.code}</span>
                <div className="min-w-0 flex-1">
                  <BufferedInput value={text(x)} onCommit={(v) => updateQuestion(x.id, lang === "zh" && x.textZh !== undefined ? { textZh: v } : { text: v })} aria-label={`${x.code}`} className="serif text-[15px]" />
                </div>
                <Select aria-label={tl(l("Priority", "优先级"))} value={x.priority} onChange={(e) => updateQuestion(x.id, { priority: Number(e.target.value) })} className="h-8 w-auto text-xs">
                  {[1, 2, 3, 4, 5].map((p) => (
                    <option key={p} value={p}>
                      {tl(l("Priority", "优先级"))} {p}
                    </option>
                  ))}
                </Select>
                <Select aria-label={tl(l("Status", "状态"))} value={x.status} onChange={(e) => updateQuestion(x.id, { status: e.target.value as RqStatus })} className="h-8 w-auto text-xs">
                  {RQ_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {tl(STATUS_LABELS[s])}
                    </option>
                  ))}
                </Select>
                <Button size="icon" variant="ghost" aria-label={tl(l("Delete question", "删除问题"))} onClick={() => deleteQuestion(x.id)}>
                  <Trash2 size={14} />
                </Button>
              </div>
              <div className="mt-2 grid gap-2 md:grid-cols-[1fr_auto]">
                <BufferedInput multiline rows={2} value={x.notes} onCommit={(v) => updateQuestion(x.id, { notes: v })} placeholder={tl(l("Notes, operationalisation, what would answer it…", "笔记、操作化、什么能回答它……"))} aria-label={tl(l("Notes", "笔记"))} />
                <div className="space-y-1.5">
                  <LinkChips links={x.links} onRemove={(k) => updateQuestion(x.id, { links: toggleLink(x.links, k) })} />
                  <LinkPicker onAdd={(k) => k.ref !== x.code && updateQuestion(x.id, { links: toggleLink(x.links, k) })} />
                </div>
              </div>
              {x.priority <= 2 && (
                <div className="mt-1">
                  <Pill tone="gold">{tl(l("High priority", "高优先级"))}</Pill>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </PhilPage>
  );
}
