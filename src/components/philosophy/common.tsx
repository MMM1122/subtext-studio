"use client";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { FRAMEWORK_LIST, FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { BASIS_LABELS, EDGE_BASIS_LABELS, SOURCE_TYPE_LABELS, VOICE_HINTS, VOICE_LABELS } from "@/features/philosophy/i18n";
import type { Basis, EdgeBasis, FrameworkId, SourceType, Voice } from "@/features/philosophy/types";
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
