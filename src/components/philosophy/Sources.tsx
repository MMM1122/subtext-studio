"use client";
import { useMemo, useState } from "react";
import { BookOpen, ExternalLink, Search } from "lucide-react";
import { FRAMEWORK_LIST, FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { SOURCES } from "@/features/philosophy/content/sources";
import { SOURCE_TYPE_LABELS } from "@/features/philosophy/i18n";
import type { FrameworkId, SourceType } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { Input } from "@/components/ui/field";
import { EmptyState } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { FrameworkDot, PhilPage, SourceTypeBadge } from "./common";

const TYPES: SourceType[] = ["primary", "academic", "author-affiliated", "generated"];

export function SourcesView() {
  const { t, tl, lang } = useT();
  const [q, setQ] = useState("");
  const [type, setType] = useState<SourceType | "all">("all");
  const [fw, setFw] = useState<FrameworkId | "all">("all");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return SOURCES.filter(
      (x) =>
        (type === "all" || x.type === type) &&
        (fw === "all" || x.frameworks.includes(fw)) &&
        (!s || `${x.title} ${x.author} ${x.note.en} ${x.note.zh} ${x.publisher ?? ""}`.toLowerCase().includes(s)),
    );
  }, [q, type, fw]);

  return (
    <PhilPage
      kicker={t("labName")}
      title={t("sources")}
      intro={
        lang === "zh"
          ? "本实验室区分四类来源：原始文献（标注是否属于公有领域）、学术诠释、作者关联机构的诠释，以及本实验室生成的分析。受版权保护的书籍只做概述，不复制全文。"
          : "Four kinds of source are kept distinct: primary texts (with public-domain status marked), academic interpretations, author-affiliated interpretations, and this lab's own generated analysis. Copyrighted books are summarised, never reproduced."
      }
    >
      <div className="mb-4 grid gap-2 sm:grid-cols-4">
        {TYPES.map((ty) => (
          <div key={ty} className="rounded-md border border-line p-3">
            <SourceTypeBadge type={ty} />
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
              {ty === "primary"
                ? lang === "zh" ? "作者本人的著作。" : "The author's own works."
                : ty === "academic"
                  ? lang === "zh" ? "同行评审或学术出版的诠释。" : "Peer-reviewed or scholarly interpretation."
                  : ty === "author-affiliated"
                    ? lang === "zh" ? "由推广该作者的机构发布，非中立。" : "Published by an organisation promoting the author; not neutral."
                    : lang === "zh" ? "本实验室的原创概述与模板分析。" : "This lab's original summaries and template analysis."}
            </p>
          </div>
        ))}
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1">
          <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="pl-8" />
        </div>
        <select value={type} onChange={(e) => setType(e.target.value as SourceType | "all")} aria-label="Source type" className="h-9 rounded-md border border-line bg-bg px-2 text-sm text-ink">
          <option value="all">{t("all")}</option>
          {TYPES.map((ty) => (
            <option key={ty} value={ty}>
              {tl(SOURCE_TYPE_LABELS[ty])}
            </option>
          ))}
        </select>
        <select value={fw} onChange={(e) => setFw(e.target.value as FrameworkId | "all")} aria-label="Framework" className="h-9 rounded-md border border-line bg-bg px-2 text-sm text-ink">
          <option value="all">{t("all")}</option>
          {FRAMEWORK_LIST.map((f) => (
            <option key={f.id} value={f.id}>
              {tl(f.thinker)}
            </option>
          ))}
        </select>
      </div>
      {list.length ? (
        <ul className="divide-y divide-line rounded-lg border border-line">
          {list.map((s) => (
            <li key={s.id} className="px-4 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <SourceTypeBadge type={s.type} />
                {s.publicDomain && (
                  <span className="inline-flex items-center gap-1 rounded border border-accent/40 px-1.5 py-0.5 text-[10.5px] leading-none text-accent-ink">
                    <BookOpen size={10} /> {lang === "zh" ? "公有领域全文" : "Public-domain full text"}
                  </span>
                )}
                <div className="ml-auto flex gap-1">
                  {s.frameworks.map((f) => (
                    <span key={f} title={tl(FRAMEWORKS[f].thinker)}>
                      <FrameworkDot id={f} />
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-[14px] text-ink">
                <span className="serif text-[15.5px]">{s.title}</span>
                <span className="text-muted">
                  {" "}
                  — {s.author}
                  {s.year ? `, ${s.year}` : ""}
                  {s.publisher ? `. ${s.publisher}` : ""}
                </span>
              </p>
              <p className="mt-0.5 text-[12.5px] text-muted">{tl(s.note)}</p>
              {s.url && (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={cn("mt-1 inline-flex items-center gap-1 text-[12.5px] text-accent-ink underline underline-offset-2")}>
                  {s.url.replace(/^https:\/\//, "")} <ExternalLink size={11} />
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={t("noResults")} />
      )}
    </PhilPage>
  );
}
