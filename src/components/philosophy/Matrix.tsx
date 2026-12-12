"use client";
import Link from "next/link";
import { useState } from "react";
import { Download, X } from "lucide-react";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { DIMENSION_LABELS } from "@/features/philosophy/content/matrix";
import { BASIS_LABELS } from "@/features/philosophy/i18n";
import { frameworkConflicts, matrixMarkdown, matrixRows } from "@/features/philosophy/logic";
import { MATRIX_DIMENSIONS, type Basis, type FrameworkId, type MatrixDimension } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/misc";
import { downloadFile } from "@/lib/export/download";
import { cn } from "@/lib/utils/text";
import { BasisBadge, FrameworkDot, FrameworkPicker, PhilPage } from "./common";

export function ComparativeMatrix() {
  const { t, tl, lang } = useT();
  const [fw, setFw] = useState<FrameworkId[]>(["schopenhauer", "nietzsche", "camus"]);
  const [dims, setDims] = useState<MatrixDimension[]>([...MATRIX_DIMENSIONS]);
  const [focus, setFocus] = useState<MatrixDimension | null>(null);
  const [basisFilter, setBasisFilter] = useState<Basis | "all">("all");
  const enough = fw.length >= 2;
  const rows = matrixRows(fw, dims);
  const conflicts = frameworkConflicts(fw);

  return (
    <PhilPage
      wide
      kicker={t("labName")}
      title={t("matrix")}
      intro={
        lang === "zh"
          ? "选择两个或更多框架进行比较。每个单元格都是一段定性的原创转述，并标明其依据（文本论证、诠释性、人物/叙事）。这里没有打分：哲学立场不是可以测量的数值。"
          : "Select two or more frameworks to compare. Each cell is a short qualitative paraphrase labelled by its basis (argued in text, interpretive, or character/narrative). There are no scores: philosophical positions are not measurements."
      }
      actions={
        <Button size="sm" variant="outline" disabled={!enough} onClick={() => downloadFile("philosophy-matrix.md", matrixMarkdown(fw, dims, lang), "text/markdown;charset=utf-8")}>
          <Download size={13} /> Markdown
        </Button>
      }
    >
      <div className="mb-5 space-y-4">
        <FrameworkPicker value={fw} onChange={setFw} label={lang === "zh" ? "框架（至少两个）" : "Frameworks (two or more)"} />
        <fieldset>
          <legend className="phil-kicker mb-2">{lang === "zh" ? "维度" : "Dimensions"}</legend>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setDims(dims.length === MATRIX_DIMENSIONS.length ? [] : [...MATRIX_DIMENSIONS])}
              className="h-7 rounded-md border border-line px-2 text-xs text-muted hover:text-ink"
            >
              {dims.length === MATRIX_DIMENSIONS.length ? (lang === "zh" ? "全部取消" : "Clear all") : t("all")}
            </button>
            {MATRIX_DIMENSIONS.map((d) => {
              const on = dims.includes(d);
              return (
                <button
                  key={d}
                  aria-pressed={on}
                  onClick={() => setDims(on ? dims.filter((x) => x !== d) : MATRIX_DIMENSIONS.filter((x) => x === d || dims.includes(x)))}
                  className={cn("h-7 rounded-md border px-2 text-xs", on ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink")}
                >
                  {tl(DIMENSION_LABELS[d])}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="phil-kicker">{lang === "zh" ? "依据筛选" : "Highlight basis"}</span>
          {(["all", "textual", "interpretive", "character"] as const).map((b) => (
            <button
              key={b}
              aria-pressed={basisFilter === b}
              onClick={() => setBasisFilter(b)}
              className={cn("h-7 rounded-md border px-2", basisFilter === b ? "border-accent bg-accent/10 text-ink" : "border-line hover:text-ink")}
            >
              {b === "all" ? t("all") : tl(BASIS_LABELS[b])}
            </button>
          ))}
        </div>
      </div>

      {!enough ? (
        <Notice>{lang === "zh" ? "请至少选择两个框架以进行比较。" : "Select at least two frameworks to compare."}</Notice>
      ) : !dims.length ? (
        <Notice>{lang === "zh" ? "请至少选择一个维度。" : "Select at least one dimension."}</Notice>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">{t("matrix")}</caption>
            <thead>
              <tr className="bg-surface/70">
                <th scope="col" className="w-44 border-b border-line px-3 py-2.5 text-[11px] font-medium uppercase tracking-wider text-muted">
                  {lang === "zh" ? "维度" : "Dimension"}
                </th>
                {fw.map((f) => (
                  <th key={f} scope="col" className="border-b border-l border-line px-3 py-2.5">
                    <Link href={`/philosophy/library/${f}`} className="serif flex items-center gap-2 text-[15px] font-normal text-ink hover:underline">
                      <FrameworkDot id={f} /> {tl(FRAMEWORKS[f].thinker)}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.dimension} className={cn("align-top", focus === r.dimension && "bg-gold/5")}>
                  <th scope="row" className="border-b border-line px-3 py-3">
                    <button onClick={() => setFocus(focus === r.dimension ? null : r.dimension)} className="serif text-left text-[14.5px] font-normal text-ink hover:text-accent-ink" aria-expanded={focus === r.dimension}>
                      {tl(r.label)}
                    </button>
                  </th>
                  {r.cells.map((c) => (
                    <td key={c.frameworkId} className={cn("border-b border-l border-line px-3 py-3 transition-opacity", basisFilter !== "all" && c.basis !== basisFilter && "opacity-30")}>
                      <p className="text-[13.5px] leading-relaxed text-ink">{tl(c.text)}</p>
                      <div className="mt-1.5">
                        <BasisBadge basis={c.basis} />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {enough && focus && (
        <section className="mt-6 rounded-lg border border-gold/50 bg-bg p-5" aria-live="polite">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="serif text-[20px] text-ink">{tl(DIMENSION_LABELS[focus])}</h2>
            <Button size="icon-sm" variant="ghost" onClick={() => setFocus(null)} aria-label={t("close")}>
              <X size={15} />
            </Button>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {matrixRows(fw, [focus])[0].cells.map((c) => {
              const view = FRAMEWORKS[c.frameworkId];
              return (
                <div key={c.frameworkId} className="rounded-md border border-line p-3">
                  <div className="mb-1 flex items-center gap-2 text-[13px] text-ink">
                    <FrameworkDot id={c.frameworkId} /> {tl(view.thinker)}
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink">{tl(c.text)}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <BasisBadge basis={c.basis} />
                    <Link href={`/philosophy/library/${c.frameworkId}#views`} className="text-[12px] text-accent-ink underline underline-offset-2">
                      {t("readMore")}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {enough && conflicts.length > 0 && (
        <section className="mt-6">
          <h2 className="phil-kicker mb-2">{lang === "zh" ? "框架之间的张力" : "Tensions between the selected frameworks"}</h2>
          <ul className="grid gap-2 md:grid-cols-2">
            {conflicts.map((c) => (
              <li key={`${c.a}-${c.b}`} className="rounded-md border border-line p-3 text-[13px] leading-relaxed text-muted">
                <div className="mb-1 flex items-center gap-1.5 text-ink">
                  <FrameworkDot id={c.a} /> {tl(FRAMEWORKS[c.a].thinker)} <span className="text-muted">×</span> <FrameworkDot id={c.b} /> {tl(FRAMEWORKS[c.b].thinker)}
                </div>
                {tl(c.text)}
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="mt-6 text-[12px] italic text-muted">{t("generatedLabel")}</p>
    </PhilPage>
  );
}
