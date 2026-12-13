"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowLeft, Columns3, ExternalLink, Grid2X2, List, Search, X } from "lucide-react";
import { FRAMEWORK_LIST, FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { SOURCE_BY_ID } from "@/features/philosophy/content/sources";
import { l } from "@/features/philosophy/content/l";
import { LIBRARY_V2 } from "@/features/philosophy/content/library-v2";
import { useNote } from "@/lib/philosophy/hooks";
import { GENRE_LABELS, VIEW_LABELS, type UIKey } from "@/features/philosophy/i18n";
import { searchLibrary } from "@/features/philosophy/logic";
import { VIEW_KEYS, type FrameworkId, type Genre } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { Input, Select } from "@/components/ui/field";
import { EmptyState } from "@/components/ui/misc";
import { type Framework } from "@/features/philosophy/types";
import { FrameworkDot, GeneratedNote, NoteBox, PhilPage, SourceTypeBadge, VoiceBadge } from "./common";

function highlight(text: string, q: string) {
  const term = q.trim().split(/\s+/)[0];
  if (!term) return text;
  const i = text.toLowerCase().indexOf(term.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-gold/25 px-0.5 text-ink">{text.slice(i, i + term.length)}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

export function FrameworkShelf({
  items,
  detailed = false,
  listView = false,
}: {
  items: Framework[];
  detailed?: boolean;
  listView?: boolean;
}) {
  const { tl, lang } = useT();
  return (
    <ul className={`framework-shelf${listView ? " shelf-list" : ""}`}>
      {items.map((f, index) => (
        <li key={f.id}>
          <Link href={`/philosophy/library/${f.id}`} className="framework-cover">
            <Image src={`/art/${f.id}.webp`} alt="" width={900} height={444} unoptimized loading={index < 3 ? "eager" : "lazy"} />
            <div className="framework-copy">
              <div className="framework-meta">
                <span>{tl(GENRE_LABELS[f.genre])}</span>
                <span>{f.years.split(" · ")[0]}</span>
              </div>
              <h2 className="serif">{tl(f.thinker)}</h2>
              <p className="framework-works serif">{tl(f.works)}</p>
              <p className="framework-intro">{tl(detailed ? f.summary : f.problems[0])}</p>
              {detailed && (
                <div className="concept-list" aria-label={lang === "zh" ? "核心概念" : "Core concepts"}>
                  {f.concepts.slice(0, 3).map((c) => (
                    <span key={c.term.en}>{tl(c.term)}</span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function LibraryIndex() {
  const { t, tl, lang } = useT();
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState<Genre | "all">("all");
  const [listView, setListView] = useState(false);
  const zh = lang === "zh";
  const genres = [...new Set(FRAMEWORK_LIST.map((f) => f.genre))];
  const list = FRAMEWORK_LIST.filter((f) => genre === "all" || f.genre === genre);
  const hits = useMemo(() => searchLibrary(q, lang, 60, genre), [q, lang, genre]);

  return (
    <PhilPage
      wide
      kicker={t("labName")}
      title={t("library")}
      intro={
        zh ? "搜索中英文原著、概念、论证与批评。" : "Search the readings, concepts, arguments, and criticisms in English or Chinese."
      }
      actions={
        <Link className="lab-action" href="/philosophy/matrix">
          <Columns3 size={16} />
          {zh ? "对比框架" : "Compare frameworks"}
        </Link>
      }
    >
      <div className="library-controls">
        <div className="relative min-w-0 flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("searchLibrary")}
            aria-label={t("search")}
            className="h-10 pl-9 pr-10"
          />
          {q && (
            <button
              className="absolute right-0 top-0 grid h-10 w-10 place-items-center"
              aria-label={zh ? "清除搜索" : "Clear search"}
              onClick={() => setQ("")}
            >
              <X size={16} />
            </button>
          )}
        </div>
        <Select
          className="h-10 w-auto"
          aria-label={zh ? "体裁" : "Genre"}
          value={genre}
          onChange={(e) => setGenre(e.target.value as Genre | "all")}
        >
          <option value="all">{zh ? "所有体裁" : "All genres"}</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {tl(GENRE_LABELS[g])}
            </option>
          ))}
        </Select>
        {!q.trim() && (
          <div className="shelf-view">
            <button aria-label={zh ? "网格视图" : "Grid view"} aria-pressed={!listView} onClick={() => setListView(false)}>
              <Grid2X2 size={16} />
            </button>
            <button aria-label={zh ? "列表视图" : "List view"} aria-pressed={listView} onClick={() => setListView(true)}>
              <List size={18} />
            </button>
          </div>
        )}
      </div>
      {q.trim() ? (
        hits.length ? (
          <ul className="lab-search-results" aria-live="polite">
            {hits.map((h, i) => (
              <li key={i}>
                <Link href={`/philosophy/library/${h.frameworkId}${h.anchor ? "#" + h.anchor : ""}`}>
                  <div className="mb-1 flex items-center gap-2 text-sm text-muted">
                    <FrameworkDot id={h.frameworkId} />
                    {tl(FRAMEWORKS[h.frameworkId].thinker)} · {h.section}
                  </div>
                  <p className="leading-relaxed text-ink">{highlight(h.text, q)}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title={t("noResults")}>{zh ? "试试其他关键词或体裁。" : "Try another keyword or genre."}</EmptyState>
        )
      ) : (
        <FrameworkShelf items={list} detailed listView={listView} />
      )}
      <GeneratedNote className="mt-8" />
    </PhilPage>
  );
}

const SECTIONS: { id: string; key: UIKey }[] = [
  { id: "context", key: "s_context" },
  { id: "original", key: "s_original" },
  { id: "problems", key: "s_problems" },
  { id: "concepts", key: "s_concepts" },
  { id: "assumptions", key: "s_assumptions" },
  { id: "arguments", key: "s_arguments" },
  { id: "views", key: "s_views" },
  { id: "tensions", key: "s_tensions" },
  { id: "criticisms", key: "s_criticisms" },
  { id: "counterarguments", key: "s_counter" },
  { id: "misunderstandings", key: "s_misunderstandings" },
  { id: "applications", key: "s_applications" },
  { id: "open", key: "s_open" },
  { id: "references", key: "s_references" },
];

function Section({ id, title, children, fw }: { id: string; title: string; children: React.ReactNode; fw?: FrameworkId }) {
  const [open, setOpen] = useState(false);
  const { tl } = useT();
  const note = useNote(fw ? `annot:${fw}:${id}` : "");
  return (
    <section id={id} className="phil-rule scroll-mt-4 border-t pt-6">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="serif text-[21px] text-ink">{title}</h2>
        {fw && (
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="shrink-0 text-[12px] text-muted hover:text-ink">
            {note?.text ? "✎ " : "+ "}
            {tl(l("My annotation", "我的批注"))}
          </button>
        )}
      </div>
      {children}
      {fw && (open || !!note?.text) && (
        <div className="mt-3 rounded-md border border-dashed border-line p-2">
          <NoteBox id={`annot:${fw}:${id}`} rows={2} stance label={`${tl(l("My annotation", "我的批注"))}: ${title}`} />
        </div>
      )}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="phil-prose space-y-2 text-ink">
      {items.map((x, i) => (
        <li key={i} className="flex gap-2.5">
          <span aria-hidden className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-gold" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export function FrameworkDetail({ id }: { id: FrameworkId }) {
  const { t, tl } = useT();
  const f = FRAMEWORKS[id];
  const extra = LIBRARY_V2[id];
  return (
    <div className="lab-reader mx-auto flex w-full max-w-7xl gap-10 px-5 py-8 md:px-8">
      <article className="min-w-0 flex-1 space-y-8">
        <header>
          <Link href="/philosophy/library" className="mb-4 inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
            <ArrowLeft size={13} /> {t("library")}
          </Link>
          <div className="reader-header">
            <Image unoptimized width={900} height={444} alt="" src={`/art/${id}.webp`} />
            <div>
              <div className="phil-kicker">
                {tl(GENRE_LABELS[f.genre])} · {f.years}
              </div>
              <h1 className="serif mt-1 text-[32px] leading-tight text-ink md:text-[38px]">{tl(f.thinker)}</h1>
              <p className="serif text-[18px] italic text-muted">{tl(f.works)}</p>
            </div>
          </div>
          <p className="serif mt-4 border-l-2 border-gold pl-3 text-[17px] italic text-ink">
            <span className="phil-kicker mb-0.5 block not-italic">{tl(l("Central question", "核心问题"))}</span>
            {tl(extra.centralQuestion)}
          </p>
          <details className="section-jump lg:hidden">
            <summary>{t("overview")}</summary>
            {SECTIONS.map((s) => (
              <a href={`#${s.id}`} key={s.id}>
                {t(s.key)}
              </a>
            ))}
          </details>
          <p className="phil-prose mt-4 text-ink">{tl(f.summary)}</p>
          <div className="mt-4 rounded-md border border-gold/40 bg-gold/5 px-4 py-3">
            <div className="phil-kicker mb-1">{t("howToRead")}</div>
            <p className="text-[13.5px] leading-relaxed text-ink">{tl(f.readingNote)}</p>
          </div>
        </header>

        <Section fw={id} id="context" title={t("s_context")}>
          <Bullets items={f.context.map(tl)} />
        </Section>
        <Section fw={id} id="original" title={t("s_original")}>
          <ul className="space-y-2">
            {extra.originalTexts.map((o, i) => {
              const src = o.sourceId ? SOURCE_BY_ID[o.sourceId] : undefined;
              return (
                <li key={i} className="text-[14px] leading-relaxed">
                  <span className="serif text-ink">{tl(o.title)}</span>
                  {src?.publicDomain && <span className="ml-2 rounded border border-accent/50 px-1 text-[10.5px] text-accent-ink">{tl(l("Public domain", "公版"))}</span>}
                  {src?.url && (
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-0.5 text-[12px] text-accent-ink underline underline-offset-2">
                      {new URL(src.url).hostname.replace("www.", "")} <ExternalLink size={11} />
                    </a>
                  )}
                  <p className="text-[13px] text-muted">{tl(o.note)}</p>
                </li>
              );
            })}
          </ul>
        </Section>
        <Section fw={id} id="problems" title={t("s_problems")}>
          <ol className="phil-prose list-decimal space-y-1.5 pl-5 text-ink marker:text-gold">
            {f.problems.map((p, i) => (
              <li key={i}>{tl(p)}</li>
            ))}
          </ol>
        </Section>
        <Section fw={id} id="concepts" title={t("s_concepts")}>
          <dl className="grid gap-3 sm:grid-cols-2">
            {[...f.concepts, ...extra.concepts].map((c, i) => (
              <div key={i} className="rounded-md border border-line p-3">
                <dt className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <span className="serif text-[16px] text-ink">{tl(c.term)}</span>
                  <VoiceBadge voice={c.voice} />
                </dt>
                <dd className="text-[13.5px] leading-relaxed text-muted">{tl(c.definition)}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section fw={id} id="assumptions" title={t("s_assumptions")}>
          <Bullets items={f.assumptions.map(tl)} />
        </Section>
        <Section fw={id} id="arguments" title={t("s_arguments")}>
          <div className="space-y-4">
            {f.arguments.map((a, i) => (
              <div key={i} className="rounded-md border border-line p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="serif text-[16.5px] text-ink">{tl(a.title)}</h3>
                  <VoiceBadge voice={a.voice} />
                </div>
                <ol className="space-y-1.5 text-[14px] leading-relaxed">
                  {a.premises.map((p, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="w-8 shrink-0 font-mono text-[11.5px] leading-6 text-muted">P{j + 1}</span>
                      <span className="text-ink">{tl(p)}</span>
                    </li>
                  ))}
                  <li className="phil-rule mt-2 flex gap-3 border-t pt-2">
                    <span className="w-8 shrink-0 font-mono text-[11.5px] leading-6 text-gold">∴</span>
                    <span className="font-medium text-ink">{tl(a.conclusion)}</span>
                  </li>
                </ol>
              </div>
            ))}
          </div>
        </Section>
        <Section fw={id} id="views" title={t("s_views")}>
          <dl className="divide-y divide-line rounded-md border border-line">
            {VIEW_KEYS.map((k) => (
              <div key={k} className="grid gap-1 px-3 py-2.5 sm:grid-cols-[130px_1fr_auto] sm:gap-3">
                <dt className="phil-kicker pt-0.5">{tl(VIEW_LABELS[k])}</dt>
                <dd className="text-[14px] leading-relaxed text-ink">{tl(f.views[k].text)}</dd>
                <dd className="sm:pt-0.5">
                  <VoiceBadge voice={f.views[k].voice} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section fw={id} id="tensions" title={t("s_tensions")}>
          <Bullets items={f.tensions.map(tl)} />
        </Section>
        <Section fw={id} id="criticisms" title={t("s_criticisms")}>
          <ul className="space-y-3">
            {f.criticisms.map((c, i) => (
              <li key={i} className="border-l-2 border-gold/50 pl-3">
                {c.source && <div className="phil-kicker mb-0.5">{tl(c.source)}</div>}
                <p className="text-[14px] leading-relaxed text-ink">{tl(c.text)}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section fw={id} id="counterarguments" title={t("s_counter")}>
          <ul className="space-y-3">
            {extra.counterarguments.map((c, i) => (
              <li key={i} className="grid gap-2 rounded-md border border-line p-3 sm:grid-cols-2">
                <div>
                  <div className="phil-kicker mb-0.5">{tl(l("Criticism", "批评"))}</div>
                  <p className="text-[14px] leading-relaxed text-muted">{tl(c.criticism)}</p>
                </div>
                <div>
                  <div className="phil-kicker mb-0.5 flex items-center gap-1.5">
                    {tl(l("Possible reply", "可能的回应"))} <VoiceBadge voice="interpretation" />
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink">{tl(c.reply)}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
        <Section fw={id} id="misunderstandings" title={t("s_misunderstandings")}>
          <ul className="space-y-3">
            {f.misunderstandings.map((m, i) => (
              <li key={i} className="grid gap-2 rounded-md border border-line p-3 sm:grid-cols-2">
                <div>
                  <div className="phil-kicker mb-0.5 !text-danger">{t("myth")}</div>
                  <p className="text-[14px] leading-relaxed text-muted line-through decoration-danger/40">{tl(m.myth)}</p>
                </div>
                <div>
                  <div className="phil-kicker mb-0.5">{t("correction")}</div>
                  <p className="text-[14px] leading-relaxed text-ink">{tl(m.correction)}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
        <Section fw={id} id="applications" title={t("s_applications")}>
          <Bullets items={f.applications.map(tl)} />
        </Section>
        <Section fw={id} id="open" title={t("s_open")}>
          <ul className="space-y-2">
            {f.openQuestions.map((q, i) => (
              <li key={i} className="serif text-[16px] italic text-ink">
                {tl(q)}
              </li>
            ))}
          </ul>
        </Section>
        <Section fw={id} id="references" title={t("s_references")}>
          <ul className="space-y-2.5">
            {f.referenceIds.map((rid) => {
              const s = SOURCE_BY_ID[rid];
              return (
                <li key={rid} className="text-[13.5px] leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <SourceTypeBadge type={s.type} />
                    <span className="text-ink">
                      {s.author}. <em>{s.title}</em>
                      {s.year ? ` (${s.year})` : ""}
                      {s.publisher ? `. ${s.publisher}` : ""}.
                    </span>
                    {s.url && (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-accent-ink underline underline-offset-2"
                      >
                        {new URL(s.url).hostname.replace("www.", "")} <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-muted">{tl(s.note)}</p>
                </li>
              );
            })}
          </ul>
          <GeneratedNote className="mt-4" />
        </Section>
      </article>
      <aside className="hidden w-52 shrink-0 lg:block">
        <nav aria-label="Sections" className="sticky top-6 space-y-0.5 text-[13px]">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block rounded px-2 py-1 text-muted hover:bg-surface hover:text-ink">
              {t(s.key)}
            </a>
          ))}
          <div className="phil-rule mt-4 border-t pt-3">
            {FRAMEWORK_LIST.filter((x) => x.id !== id).map((x) => (
              <Link
                key={x.id}
                href={`/philosophy/library/${x.id}`}
                className="flex items-center gap-2 rounded px-2 py-1 text-muted hover:text-ink"
              >
                <FrameworkDot id={x.id} /> {tl(x.thinker)}
              </Link>
            ))}
          </div>
        </nav>
      </aside>
    </div>
  );
}
