"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Download, SlidersHorizontal } from "lucide-react";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { DIMENSION_LABELS } from "@/features/philosophy/content/matrix";
import { BASIS_LABELS } from "@/features/philosophy/i18n";
import { frameworkConflicts, matrixMarkdown, matrixRows, searchLibrary } from "@/features/philosophy/logic";
import { MATRIX_DIMENSIONS, type Basis, type FrameworkId, type MatrixDimension } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Notice } from "@/components/ui/misc";
import { downloadFile } from "@/lib/export/download";
import { cn } from "@/lib/utils/text";
import { BasisBadge, FrameworkDot, FrameworkPicker, NoteBox, PhilPage } from "./common";

export function ComparativeMatrix() {
  const { t, tl, lang } = useT();
  const [fw, setFw] = useState<FrameworkId[]>(["schopenhauer", "nietzsche", "camus"]);
  const [dims, setDims] = useState<MatrixDimension[]>([...MATRIX_DIMENSIONS]);
  const [focus, setFocus] = useState<MatrixDimension | null>(null);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [basisFilter, setBasisFilter] = useState<Basis | "all">("all");
  const enough = fw.length >= 1;
  const [mine, setMine] = useState(true);
  const rows = matrixRows(fw, dims);
  const conflicts = frameworkConflicts(fw);

  return (
    <PhilPage
      wide
      kicker={t("labName")}
      title={t("matrix")}
      intro={
        lang === "zh"
          ? "选择至少两位思想家，点击比较维度以细读各方观点及其依据。"
          : "Select at least two thinkers, then open a question for a closer comparison. Each reading shows its basis."
      }
      actions={
        <Button size="sm" variant="outline" disabled={!enough || !dims.length} onClick={() => downloadFile("philosophy-matrix.md", matrixMarkdown(fw, dims, lang), "text/markdown;charset=utf-8")}>
          <Download size={13} /> Markdown
        </Button>
      }
    >
      <button type="button" className="matrix-filter-toggle lab-action mb-4" aria-expanded={optionsOpen} aria-controls="comparison-options" onClick={() => setOptionsOpen(!optionsOpen)}>
        <SlidersHorizontal size={15} />
        {lang === "zh" ? `${fw.length} 个框架 · ${dims.length} 个维度` : `${fw.length} frameworks · ${dims.length} dimensions`}
      </button>
      <div id="comparison-options" className="matrix-options mb-5 space-y-4" data-open={optionsOpen}>
        <FrameworkPicker value={fw} onChange={setFw} label={lang === "zh" ? "框架（任意组合）" : "Frameworks (any combination)"} />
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
          <label className="ml-3 inline-flex items-center gap-1.5">
            <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} /> {lang === "zh" ? "显示“我的思想”列" : "Show “My Philosophy” column"}
          </label>
        </div>
      </div>

      {!enough ? (
        <Notice>{lang === "zh" ? "请至少选择一个框架。" : "Select at least one framework."}</Notice>
      ) : !dims.length ? (
        <Notice>{lang === "zh" ? "请至少选择一个维度。" : "Select at least one dimension."}</Notice>
      ) : (
        <div className="matrix-table overflow-x-auto rounded-lg border border-line" role="region" aria-label={t("matrix")} tabIndex={0}>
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
                {mine && (
                  <th scope="col" className="min-w-[230px] border-b border-l border-line px-3 py-2.5 text-[15px] font-normal">
                    <span className="serif text-gold">{lang === "zh" ? "我的思想" : "My Philosophy"}</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.dimension} className={cn("align-top", focus === r.dimension && "bg-gold/5")}>
                  <th scope="row" className="border-b border-line px-3 py-3">
                    <button onClick={() => setFocus(r.dimension)} className="serif flex w-full items-center justify-between gap-1 text-left text-ink hover:text-accent-ink" aria-haspopup="dialog">
                      {tl(r.label)}
                      <ChevronRight size={13} className="shrink-0 text-gold" />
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
                  {mine && (
                    <td className="border-b border-l border-line px-3 py-3">
                      <NoteBox id={`matrix:${r.dimension}`} stance rows={2} label={`${lang === "zh" ? "我的思想" : "My Philosophy"}: ${tl(r.label)}`} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {enough && focus && dims.includes(focus) && (
        <Dialog open wide title={tl(DIMENSION_LABELS[focus])} onOpenChange={(open) => { if (!open) setFocus(null); }}>
          <div className="phil grid gap-3 sm:grid-cols-2">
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
          <div className="phil">
          <p className="mt-3 text-[12.5px] text-muted">
            {lang === "zh"
              ? "依据说明：“文本论证”指作者本人论证过的立场；“诠释性”指学术或编辑性解读，或超出原文的延伸；“人物/叙事”指虚构人物或叙述者的观点，不一定是作者的。"
              : "Basis: “Argued in text” = a position the author argues; “Interpretive” = a scholarly/editorial reading or an extension beyond the text; “Character / narrative” = a fictional character's or narrator's view, not necessarily the author's."}
          </p>
          {(() => {
            const hits = fw.flatMap((f) => searchLibrary(DIMENSION_LABELS[focus][lang].split(/[\s/与和]/)[0], lang, 40).filter((h) => h.frameworkId === f).slice(0, 2));
            return hits.length ? (
              <div className="mt-3">
                <div className="phil-kicker mb-1">{lang === "zh" ? "文库中的相关段落" : "Related passages in the Library"}</div>
                <ul className="space-y-1 text-[13px]">
                  {hits.map((h, i) => (
                    <li key={i}>
                      <Link href={`/philosophy/library/${h.frameworkId}`} className="text-accent-ink hover:underline">
                        {tl(FRAMEWORKS[h.frameworkId].thinker)} · {h.section}
                      </Link>
                      <span className="text-muted"> — {h.text.slice(0, 160)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null;
          })()}
          <div className="mt-3">
            <div className="phil-kicker mb-1">{lang === "zh" ? "我的思想" : "My Philosophy"}</div>
            <NoteBox id={`matrix:${focus}`} stance rows={3} />
          </div>
          </div>
        </Dialog>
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
