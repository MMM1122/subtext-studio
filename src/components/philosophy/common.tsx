"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import katex from "katex";
import { l } from "@/features/philosophy/content/l";
import { CONCEPT_BY_ID } from "@/features/philosophy/content/concepts";
import { LIT_BY_ID } from "@/features/philosophy/content/literature";
import { MODEL_DOCS } from "@/features/philosophy/content/modeling";
import { SOURCE_BY_ID } from "@/features/philosophy/content/sources";
import { useNote } from "@/lib/philosophy/hooks";
import { setNote } from "@/lib/philosophy/repo2";
import { Check } from "lucide-react";
import { FRAMEWORK_LIST, FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { BASIS_LABELS, EDGE_BASIS_LABELS, SOURCE_TYPE_LABELS, VOICE_HINTS, VOICE_LABELS } from "@/features/philosophy/i18n";
import type { Basis, EdgeBasis, FrameworkId, ItemLink, L, NoteStance, SourceType, Voice } from "@/features/philosophy/types";
import { NOTE_STANCES } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { cn } from "@/lib/utils/text";

const VOICE_STYLE: Record<Voice, string> = {
  author: "border-accent/50 text-accent-ink",
  literary: "border-gold/60 text-gold",
  character: "border-dashed border-gold/70 text-gold",
  narrator: "border-dashed border-sage text-muted",
  interpretation: "border-line text-muted italic",
  historical: "border-accent/40 text-muted",
};

export function VoiceBadge({ voice }: { voice: Voice }) {
  const { tl } = useT();
  return (
    <span
      title={tl(VOICE_HINTS[voice])}
      className={cn("inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10.5px] leading-none", VOICE_STYLE[voice])}
    >
      {tl(VOICE_LABELS[voice])}
    </span>
  );
}

const BASIS_STYLE: Record<Basis, string> = {
  textual: "border-accent/50 text-accent-ink",
  interpretive: "border-line text-muted italic",
  character: "border-dashed border-gold/70 text-gold",
};

export function BasisBadge({ basis }: { basis: Basis }) {
  const { tl } = useT();
  return <span className={cn("inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10.5px] leading-none", BASIS_STYLE[basis])}>{tl(BASIS_LABELS[basis])}</span>;
}

export function EdgeBasisBadge({ basis }: { basis: EdgeBasis }) {
  const { tl } = useT();
  const style = basis === "documented" ? "border-accent/50 text-accent-ink" : basis === "interpretive" ? "border-dashed border-gold/70 text-gold" : "border-dotted border-sage text-muted";
  return <span className={cn("inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10.5px] leading-none", style)}>{tl(EDGE_BASIS_LABELS[basis])}</span>;
}

const SOURCE_STYLE: Record<SourceType, string> = {
  primary: "border-accent/60 text-accent-ink",
  academic: "border-sage text-muted",
  "author-affiliated": "border-gold/70 text-gold",
  generated: "border-dashed border-line text-muted italic",
};

export function SourceTypeBadge({ type }: { type: SourceType }) {
  const { tl } = useT();
  return <span className={cn("inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10.5px] leading-none", SOURCE_STYLE[type])}>{tl(SOURCE_TYPE_LABELS[type])}</span>;
}

export function FrameworkDot({ id, className }: { id: FrameworkId; className?: string }) {
  return <span aria-hidden className={cn("inline-block h-2 w-2 shrink-0 rounded-full", className)} style={{ background: FRAMEWORKS[id].color }} />;
}

/** Multi-select of frameworks as toggle chips. */
export function FrameworkPicker({
  value,
  onChange,
  label,
  min = 0,
}: {
  value: FrameworkId[];
  onChange: (v: FrameworkId[]) => void;
  label: string;
  min?: number;
}) {
  const { tl } = useT();
  return (
    <fieldset>
      <legend className="phil-kicker mb-2">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {FRAMEWORK_LIST.map((f) => {
          const on = value.includes(f.id);
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                if (on && value.length <= min) return;
                onChange(on ? value.filter((x) => x !== f.id) : FRAMEWORK_LIST.map((x) => x.id).filter((x) => x === f.id || value.includes(x)));
              }}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[13px] transition-colors",
                on ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:border-accent/60 hover:text-ink",
              )}
            >
              {on ? <Check size={13} className="text-accent-ink" /> : <FrameworkDot id={f.id} />}
              {tl(f.thinker)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PhilPage({ kicker, title, intro, actions, children, wide }: { kicker?: string; title: string; intro?: ReactNode; actions?: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <div className={cn("mx-auto w-full px-5 py-8 md:px-8", wide ? "max-w-[1400px]" : "max-w-5xl")}>
      <header className="phil-rule mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5">
        <div className="max-w-3xl">
          {kicker && <div className="phil-kicker mb-1.5">{kicker}</div>}
          <h1 className="serif text-[28px] leading-tight text-ink md:text-[32px]">{title}</h1>
          {intro && <div className="mt-2 text-[14.5px] leading-relaxed text-muted">{intro}</div>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </header>
      {children}
    </div>
  );
}

export function Panel({ children, className, title, action }: { children: ReactNode; className?: string; title?: ReactNode; action?: ReactNode }) {
  return (
    <section className={cn("rounded-lg border border-line bg-bg p-4", className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          {title && <h2 className="serif text-[17px] text-ink">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** Segmented single-select control. */
export function Segmented<T extends string>({ value, onChange, items, label }: { value: T; onChange: (v: T) => void; items: { value: T; label: string }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-md border border-line p-0.5">
      {items.map((it) => (
        <button
          key={it.value}
          role="radio"
          aria-checked={value === it.value}
          onClick={() => onChange(it.value)}
          className={cn("h-7 rounded px-2.5 text-xs transition-colors", value === it.value ? "bg-accent text-bg" : "text-muted hover:text-ink")}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

export function GeneratedNote({ className }: { className?: string }) {
  const { t } = useT();
  return <p className={cn("text-[12px] italic text-muted", className)}>{t("generatedLabel")}</p>;
}

/** Field whose label is implicitly associated with its single control (screen readers, getByLabel). */
export function Field({ label, children, hint, className }: { label: string; children: ReactNode; hint?: ReactNode; className?: string }) {
  return (
    <label className={cn("block space-y-1", className)}>
      <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{label}</span>
      {children}
      {hint && <span className="block text-xs text-muted">{hint}</span>}
    </label>
  );
}

/* ---------------- v2 shared pieces ---------------- */

/** Contextual sub-navigation inside a larger module. */
export function SubNav({ items, label }: { items: { href: string; label: string; exact?: boolean }[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="phil-rule sticky top-0 z-10 border-b bg-bg/95 px-5 backdrop-blur-none md:px-8">
      <ul className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto py-1.5">
        {items.map((it) => {
          const on = it.exact ? pathname === it.href : pathname === it.href || pathname.startsWith(`${it.href}/`);
          return (
            <li key={it.href} className="shrink-0">
              <Link
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={cn("inline-flex h-8 items-center whitespace-nowrap rounded-md px-2.5 text-[13px]", on ? "bg-surface-2 text-ink" : "text-muted hover:bg-surface hover:text-ink")}
              >
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Small label that marks example values / curves / data as illustrative, hypothetical or synthetic. */
export function Caveat({ kind, children }: { kind: "illustrative" | "hypothetical" | "synthetic" | "conceptual" | "user" | "generated"; children?: ReactNode }) {
  const { tl } = useT();
  const label = {
    illustrative: l("Illustrative values", "示例数值"),
    hypothetical: l("Hypothetical", "假设性"),
    synthetic: l("Synthetic data", "合成数据"),
    conceptual: l("Conceptual hypothesis — not a validated law", "概念性假设——并非经过验证的定律"),
    user: l("User-originated proposition", "用户原创命题"),
    generated: l("Generated analysis — a starting point to test, not a finding", "生成的分析——用于检验的起点，并非结论"),
  }[kind];
  return (
    <span className="inline-flex items-center gap-1 rounded border border-dashed border-gold/70 px-1.5 py-0.5 text-[10.5px] leading-none text-gold">
      {tl(label)}
      {children}
    </span>
  );
}

/** A private, auto-saved personal note keyed by id, with an optional stance. */
export function NoteBox({ id, placeholder, stance = false, rows = 3, label }: { id: string; placeholder?: string; stance?: boolean; rows?: number; label?: string }) {
  const note = useNote(id);
  const { tl } = useT();
  const [draft, setDraft] = useState<{ id: string; text: string } | null>(null);
  const text = draft && draft.id === id ? draft.text : (note?.text ?? "");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  if (note === undefined) return <div className="h-16 animate-pulse rounded-md bg-surface" />;
  return (
    <div className="space-y-1.5">
      {stance && (
        <div role="radiogroup" aria-label={label ?? tl(l("My stance", "我的立场"))} className="flex flex-wrap gap-1">
          {NOTE_STANCES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={note?.stance === s}
              onClick={() => setNote(id, { stance: note?.stance === s ? null : s })}
              className={cn("h-6 rounded border px-2 text-[11.5px]", note?.stance === s ? "border-accent bg-accent text-bg" : "border-line text-muted hover:text-ink")}
            >
              {tl(STANCE_NOTE_LABELS[s])}
            </button>
          ))}
        </div>
      )}
      <textarea
        aria-label={label ?? placeholder ?? tl(l("My note", "我的笔记"))}
        value={text}
        rows={rows}
        placeholder={placeholder}
        onChange={(e) => {
          const v = e.target.value;
          setDraft({ id, text: v });
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => void setNote(id, { text: v }), 400);
        }}
        onBlur={() => {
          if (timer.current) clearTimeout(timer.current);
          if (draft && draft.id === id) void setNote(id, { text: draft.text });
        }}
        className="w-full resize-y rounded-md border border-line bg-bg px-2.5 py-2 text-[13.5px] leading-relaxed text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
      />
    </div>
  );
}

export const STANCE_NOTE_LABELS: Record<NoteStance, L> = {
  agree: l("Agree", "同意"),
  disagree: l("Disagree", "不同意"),
  question: l("Question", "质疑"),
  revise: l("Revise", "修正"),
};

/** KaTeX-rendered formula (display mode). */
export function Tex({ tex, inline }: { tex: string; inline?: boolean }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: !inline, output: "html" });
  return <span className={cn("phil-tex text-ink", inline ? "" : "block overflow-x-auto py-1")} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function linkHref(link: ItemLink): string {
  switch (link.kind) {
    case "framework":
      return `/philosophy/library/${link.ref}`;
    case "concept":
      return `/philosophy/suffering/concepts#c-${link.ref}`;
    case "source":
      return `/philosophy/literature#lit-${link.ref}`;
    case "model":
      return `/philosophy/modeling#m-${link.ref}`;
    case "experiment":
      return `/philosophy/research/design`;
    case "rq":
      return `/philosophy/research#${link.ref}`;
    case "reflection":
      return `/philosophy/reconstruction`;
    case "proposition":
      return `/philosophy/my-philosophy#p-${link.ref}`;
  }
}

export function linkLabel(link: ItemLink, tl: (v: L) => string): string {
  switch (link.kind) {
    case "framework":
      return FRAMEWORKS[link.ref as FrameworkId] ? tl(FRAMEWORKS[link.ref as FrameworkId].thinker) : link.ref;
    case "concept":
      return CONCEPT_BY_ID[link.ref] ? tl(CONCEPT_BY_ID[link.ref].term) : link.ref;
    case "source": {
      const s = LIT_BY_ID[link.ref];
      return s ? `${s.authors.split(",")[0].split(" ").slice(-1)[0]} ${s.year}` : (SOURCE_BY_ID[link.ref]?.title ?? link.ref);
    }
    case "model":
      return MODEL_DOCS[link.ref as keyof typeof MODEL_DOCS] ? tl(MODEL_DOCS[link.ref as keyof typeof MODEL_DOCS].title) : link.ref;
    case "proposition":
      return `P${link.ref}`;
    default:
      return link.ref;
  }
}

const LINK_KIND_LABELS: Record<ItemLink["kind"], L> = {
  framework: l("Framework", "框架"),
  concept: l("Concept", "概念"),
  source: l("Source", "文献"),
  model: l("Model", "模型"),
  experiment: l("Experiment", "实验"),
  rq: l("Research question", "研究问题"),
  reflection: l("Reflection", "反思"),
  proposition: l("Proposition", "命题"),
};

export function LinkChips({ links, onRemove }: { links: ItemLink[]; onRemove?: (l: ItemLink) => void }) {
  const { tl } = useT();
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-1">
      {links.map((k) => (
        <li key={`${k.kind}:${k.ref}`} className="inline-flex items-center overflow-hidden rounded border border-line text-[11.5px]">
          <Link href={linkHref(k)} className="px-1.5 py-0.5 text-muted hover:text-ink" title={tl(LINK_KIND_LABELS[k.kind])}>
            <span className="text-gold">{tl(LINK_KIND_LABELS[k.kind])}:</span> {linkLabel(k, tl)}
          </Link>
          {onRemove && (
            <button type="button" aria-label={`Remove ${k.ref}`} onClick={() => onRemove(k)} className="border-l border-line px-1 text-muted hover:text-ink">
              ×
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Small pill for an optional count or status. */
export function Pill({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "accent" | "gold" | "warn" }) {
  const cls = { muted: "border-line text-muted", accent: "border-accent/60 text-accent-ink", gold: "border-gold/70 text-gold", warn: "border-[#a5574a]/60 text-[#a5574a]" }[tone];
  return <span className={cn("inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 text-[10.5px] leading-none", cls)}>{children}</span>;
}
