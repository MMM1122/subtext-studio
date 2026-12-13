"use client";
import { Sections, Note } from "./research/Shared";
import { Papers } from "./research/Papers";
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

const TYPES = Object.keys(SOURCE_TYPE_LABELS) as SourceType[];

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
          ? "查找原著，追踪学术争论，或核对某种解读的依据。"
          : "Find original works, follow scholarly debates, or check the evidence behind a reading."
      }
    >
      <Sections
        pages={{
          books: [
            "Texts & references",
            "原典与书目",
            <div key="books">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <div className="relative min-w-[220px] flex-1">
                  <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={t("search")}
                    aria-label={t("search")}
                    className="pl-8"
                  />
                </div>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as SourceType | "all")}
                  aria-label={lang === "zh" ? "来源类型" : "Source type"}
                  className="h-9 rounded-md border border-line bg-bg px-2 text-sm text-ink"
                >
                  <option value="all">{lang === "zh" ? "所有来源" : "All source types"}</option>
                  {TYPES.map((ty) => (
                    <option key={ty} value={ty}>
                      {tl(SOURCE_TYPE_LABELS[ty])}
                    </option>
                  ))}
                </select>
                <select
                  value={fw}
                  onChange={(e) => setFw(e.target.value as FrameworkId | "all")}
                  aria-label={lang === "zh" ? "思想框架" : "Framework"}
                  className="h-9 rounded-md border border-line bg-bg px-2 text-sm text-ink"
                >
                  <option value="all">{lang === "zh" ? "所有框架" : "All frameworks"}</option>
                  {FRAMEWORK_LIST.map((f) => (
                    <option key={f.id} value={f.id}>
                      {tl(f.thinker)}
                    </option>
                  ))}
                </select>
              </div>
              {list.length ? (
                <ul className="lab-sources divide-y divide-line rounded-lg border border-line">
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
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "mt-1 inline-flex items-center gap-1 text-[12.5px] text-accent-ink underline underline-offset-2",
                          )}
                        >
                          {s.url.replace(/^https:\/\//, "")} <ExternalLink size={11} />
                        </a>
                      )}
                      <details>
                        <summary>{lang === "zh" ? "我的批注" : "My annotations"}</summary>
                        <Note id={"source:" + s.id} title={["My reading notes", "我的阅读笔记"]} />
                      </details>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title={t("noResults")} />
              )}
              <p className="mt-5 text-sm text-muted">
                {lang === "zh"
                  ? "本应用的肖像与场景插图由 OpenAI ImageGen 生成。肖像为艺术化描绘。"
                  : "OpenAI ImageGen created the illustrations for Subtext Studio. The portraits are artistic interpretations."}
              </p>
            </div>,
          ],
          papers: ["Research readings", "研究阅读", <Papers key="papers" />],
        }}
      />
    </PhilPage>
  );
}
