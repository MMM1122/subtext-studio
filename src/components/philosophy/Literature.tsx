"use client";
import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { CONCEPT_BY_ID } from "@/features/philosophy/content/concepts";
import { l } from "@/features/philosophy/content/l";
import { LIT_KINDS, LIT_KIND_LABELS, LITERATURE, type LitKind, type LitSource } from "@/features/philosophy/content/literature";
import type { L } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { cn } from "@/lib/utils/text";
import { NoteBox, PhilPage, Pill } from "./common";

const FIELDS: { k: keyof LitSource; label: L }[] = [
  { k: "rq", label: l("Research question", "研究问题") },
  { k: "definitions", label: l("Definitions", "定义") },
  { k: "assumptions", label: l("Assumptions", "假设") },
  { k: "method", label: l("Methodology", "方法") },
  { k: "findings", label: l("Findings / argument (paraphrase)", "发现/论证（转述）") },
  { k: "limitations", label: l("Limitations", "局限") },
  { k: "relevance", label: l("Relevance to my hypotheses", "与我的假设的关联") },
  { k: "counter", label: l("Counterarguments", "反论证") },
  { k: "open", label: l("Open questions", "开放问题") },
];

export function LiteratureLibrary() {
  const { tl } = useT();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<LitKind | "all">("all");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return LITERATURE.filter((x) => (kind === "all" || x.kind === kind) && (!s || [x.title, x.authors, x.venue, ...FIELDS.map((f) => JSON.stringify(x[f.k] ?? ""))].join(" ").toLowerCase().includes(s)));
  }, [q, kind]);
  return (
    <PhilPage
      wide
      kicker={tl(l("Literature Library", "文献库"))}
      title={tl(l("Research literature", "研究文献"))}
      intro={
        <>
          {tl(l("Sources for the Construction of Suffering and Research Design. Summaries are original paraphrases written for study; fields that could not be stated with confidence are omitted rather than guessed. Read the source before relying on a summary.", "“痛苦的认知建构”与“研究设计”所用文献。摘要为学习而写的原创转述；无法确定的字段宁缺勿猜。依赖摘要前请阅读原文。"))}
          <span className="mt-1 block text-[12.5px]">{tl(l("User-originated hypotheses live in My Philosophy; generated analysis is always labelled.", "用户原创假设位于“我的思想”；生成的分析均有标注。"))}</span>
        </>
      }
    >
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <input
          type="search"
          aria-label={tl(l("Search literature", "搜索文献"))}
          placeholder={tl(l("Search titles, authors, findings…", "搜索标题、作者、发现……"))}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-9 w-72 max-w-full rounded-md border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none"
        />
        {(["all", ...LIT_KINDS.filter((k) => LITERATURE.some((x) => x.kind === k))] as const).map((k) => (
          <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)} className={cn("h-7 rounded border px-2 text-xs", kind === k ? "border-accent bg-accent text-bg" : "border-line text-muted hover:text-ink")}>
            {k === "all" ? tl(l("All", "全部")) : tl(LIT_KIND_LABELS[k])}
          </button>
        ))}
      </div>
      <ul className="space-y-4">
        {list.map((s) => (
          <li key={s.id} id={`lit-${s.id}`} className="scroll-mt-20 rounded-lg border border-line bg-bg p-4">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <Pill tone={s.kind === "primary" ? "accent" : s.kind === "empirical" ? "gold" : "muted"}>{tl(LIT_KIND_LABELS[s.kind])}</Pill>
              <Pill tone={s.verified.startsWith("Bibliographic") ? "accent" : "muted"}>{s.verified.startsWith("Bibliographic") ? tl(l("Bibliography verified", "书目已核实")) : tl(l("Standard citation, not re-checked", "标准引用，未重新核实"))}</Pill>
            </div>
            <h2 className="serif text-[17px] leading-snug text-ink">{s.title}</h2>
            <p className="text-[13px] text-muted">
              {s.authors} ({s.year}). <i>{s.venue}</i>
              {s.url && (
                <a href={s.url} target="_blank" rel="noreferrer" className="ml-2 inline-flex items-center gap-1 text-accent-ink hover:underline">
                  {tl(l("Source", "来源"))} <ExternalLink size={11} />
                </a>
              )}
            </p>
            {s.topics.length > 0 && (
              <p className="mt-1 text-[12px] text-muted">
                {tl(l("Concepts", "概念"))}: {s.topics.map((t) => (CONCEPT_BY_ID[t] ? tl(CONCEPT_BY_ID[t].term) : t)).join(" · ")}
              </p>
            )}
            <dl className="mt-3 grid gap-x-6 gap-y-2 text-[13.5px] md:grid-cols-2">
              {FIELDS.filter((f) => s[f.k]).map((f) => (
                <div key={f.k}>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(f.label)}</dt>
                  <dd className="leading-relaxed text-ink">{tl(s[f.k] as L)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3">
              <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(l("Personal reading notes", "个人阅读笔记"))}</div>
              <NoteBox id={`lit:${s.id}`} rows={2} placeholder={tl(l("Private notes — stored only in this browser", "私人笔记——仅保存在本浏览器"))} />
            </div>
          </li>
        ))}
      </ul>
    </PhilPage>
  );
}
