"use client";
import { Options, useSheet, Notes } from "./research/Shared";
import { replies } from "@/features/philosophy/research/readings";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Download, SlidersHorizontal } from "lucide-react";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { DIMENSION_LABELS } from "@/features/philosophy/content/matrix";
import { BASIS_LABELS } from "@/features/philosophy/i18n";
import { frameworkConflicts, matrixMarkdown, matrixRows } from "@/features/philosophy/logic";
import { MATRIX_DIMENSIONS, type Basis, type FrameworkId, type MatrixDimension } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Notice } from "@/components/ui/misc";
import { downloadFile } from "@/lib/export/download";
import { cn } from "@/lib/utils/text";
import { BasisBadge, FrameworkDot, FrameworkPicker, PhilPage } from "./common";

export function ComparativeMatrix() {
  const { t, tl, lang } = useT();
  const [fw, setFw] = useState<FrameworkId[]>(["schopenhauer", "nietzsche", "camus"]);
  const [dims, setDims] = useState<MatrixDimension[]>([...MATRIX_DIMENSIONS]);
  const [focus, setFocus] = useState<MatrixDimension | null>(null);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [basisFilter, setBasisFilter] = useState<Basis | "all">("all");
  const personal = useSheet("matrix");
  const enough = fw.length >= 1;
  const rows = matrixRows(fw, dims);
  const conflicts = frameworkConflicts(fw);

  return (
    <PhilPage
      wide
      kicker={t("labName")}
      title={t("matrix")}
      intro={
        lang === "zh"
          ? "选择思想家，与自己的想法对照，点击比较维度以细读各方观点及其依据。"
          : "Choose thinkers to compare with your own position. Open a row to examine the arguments and respond."
      }
      actions={
        <Button
          size="sm"
          variant="outline"
          disabled={!enough || !dims.length}
          onClick={() =>
            downloadFile("philosophy-matrix.md", matrixMarkdown(fw, dims, lang, personal.fields), "text/markdown;charset=utf-8")
          }
        >
          <Download size={13} /> Markdown
        </Button>
      }
    >
      <button
        type="button"
        className="matrix-filter-toggle lab-action mb-4"
        aria-expanded={optionsOpen}
        aria-controls="comparison-options"
        onClick={() => setOptionsOpen(!optionsOpen)}
      >
        <SlidersHorizontal size={15} />
        {lang === "zh" ? `${fw.length} 个框架 · ${dims.length} 个维度` : `${fw.length} frameworks · ${dims.length} dimensions`}
      </button>
      <div id="comparison-options" className="matrix-options mb-5 space-y-4" data-open={optionsOpen}>
        <FrameworkPicker value={fw} onChange={setFw} label={lang === "zh" ? "思想框架" : "Frameworks"} />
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
                  onClick={() =>
                    setDims(on ? dims.filter((x) => x !== d) : MATRIX_DIMENSIONS.filter((x) => x === d || dims.includes(x)))
                  }
                  className={cn(
                    "h-7 rounded-md border px-2 text-xs",
                    on ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink",
                  )}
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
              className={cn(
                "h-7 rounded-md border px-2",
                basisFilter === b ? "border-accent bg-accent/10 text-ink" : "border-line hover:text-ink",
              )}
            >
              {b === "all" ? t("all") : tl(BASIS_LABELS[b])}
            </button>
          ))}
        </div>
      </div>

      {!enough ? (
        <Notice>{lang === "zh" ? "请至少选择一个框架以进行比较。" : "Select at least one framework to compare."}</Notice>
      ) : !dims.length ? (
        <Notice>{lang === "zh" ? "请至少选择一个维度。" : "Select at least one dimension."}</Notice>
      ) : (
        <div
          className="matrix-table overflow-x-auto rounded-lg border border-line"
          role="region"
          aria-label={t("matrix")}
          tabIndex={0}
        >
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">{t("matrix")}</caption>
            <thead>
              <tr className="bg-surface/70">
                <th
                  scope="col"
                  className="w-44 border-b border-line px-3 py-2.5 text-[11px] font-medium uppercase tracking-wider text-muted"
                >
                  {lang === "zh" ? "维度" : "Dimension"}
                </th>
                {fw.map((f) => (
                  <th key={f} scope="col" className="border-b border-l border-line px-3 py-2.5">
                    <Link
                      href={`/philosophy/library/${f}`}
                      className="serif flex items-center gap-2 text-[15px] font-normal text-ink hover:underline"
                    >
                      <FrameworkDot id={f} /> {tl(FRAMEWORKS[f].thinker)}
                    </Link>
                  </th>
                ))}
                <th scope="col">{t("builder")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.dimension} className={cn("align-top", focus === r.dimension && "bg-gold/5")}>
                  <th scope="row" className="border-b border-line px-3 py-3">
                    <button
                      onClick={() => setFocus(r.dimension)}
                      className="serif flex w-full items-center justify-between gap-1 text-left text-ink hover:text-accent-ink"
                      aria-haspopup="dialog"
                    >
                      {tl(r.label)}
                      <ChevronRight size={13} className="shrink-0 text-gold" />
                    </button>
                  </th>
                  {r.cells.map((c) => (
                    <td
                      key={c.frameworkId}
                      className={cn(
                        "border-b border-l border-line px-3 py-3 transition-opacity",
                        basisFilter !== "all" && c.basis !== basisFilter && "opacity-30",
                      )}
                    >
                      <p className="text-[13.5px] leading-relaxed text-ink">{tl(c.text)}</p>
                      <div className="mt-1.5">
                        <BasisBadge basis={c.basis} />
                      </div>
                    </td>
                  ))}
                  <td className="border-l border-line p-3">
                    <Notes sheet={personal} items={{ [r.dimension]: [r.label.en, r.label.zh] }} rows={2} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {enough && focus && dims.includes(focus) && (
        <Dialog
          open
          wide
          title={tl(DIMENSION_LABELS[focus])}
          onOpenChange={(open) => {
            if (!open) setFocus(null);
          }}
        >
          <div className="phil grid gap-3 sm:grid-cols-2">
            {matrixRows(fw, [focus])[0].cells.map((c) => {
              const view = FRAMEWORKS[c.frameworkId];
              return (
                <div key={c.frameworkId} className="rounded-md border border-line p-3">
                  <div className="mb-1 flex items-center gap-2 text-[13px] text-ink">
                    <FrameworkDot id={c.frameworkId} /> {tl(view.thinker)}
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink">{tl(c.text)}</p>
                  <details className="mt-2 text-sm">
                    <summary>{lang === "zh" ? "论证背景与质疑" : "Context & challenge"}</summary>
                    <p>{tl(view.summary)}</p>
                    <p className="mt-1">{tl(replies[c.frameworkId])}</p>
                  </details>
                  <Position id={focus + ":" + c.frameworkId} />
                  <div className="mt-2 flex flex-wrap items-center justify-between">
                    <BasisBadge basis={c.basis} />
                    <Link
                      href={`/philosophy/library/${c.frameworkId}#views`}
                      className="text-[12px] text-accent-ink underline underline-offset-2"
                    >
                      {t("readMore")}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <Notes sheet={personal} items={{ [focus]: ["My philosophy", "我的思想"] }} />
        </Dialog>
      )}

      {enough && conflicts.length > 0 && (
        <section className="mt-6">
          <h2 className="phil-kicker mb-2">{lang === "zh" ? "框架之间的张力" : "Tensions between the selected frameworks"}</h2>
          <ul className="grid gap-2 md:grid-cols-2">
            {conflicts.map((c) => (
              <li key={`${c.a}-${c.b}`} className="rounded-md border border-line p-3 text-[13px] leading-relaxed text-muted">
                <div className="mb-1 flex items-center gap-1.5 text-ink">
                  <FrameworkDot id={c.a} /> {tl(FRAMEWORKS[c.a].thinker)} <span className="text-muted">×</span>{" "}
                  <FrameworkDot id={c.b} /> {tl(FRAMEWORKS[c.b].thinker)}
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

export function Position({ id }: { id: string }) {
  const s = useSheet("response:" + id);
  return (
    <div className="my-2">
      <Options
        sheet={s}
        name="stance"
        title={["My response", "我的回应"]}
        choices={{
          open: ["Undecided", "待定"],
          agree: ["Agree", "赞同"],
          disagree: ["Disagree", "反对"],
          question: ["Question", "质疑"],
          revise: ["Revise", "修订"],
        }}
      />
      {s.fields.stance && s.fields.stance !== "open" && (
        <Notes sheet={s} items={{ reason: ["Reason or revision", "理由或修订"] }} rows={2} />
      )}
    </div>
  );
}
