"use client";
import { useState } from "react";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { l } from "@/features/philosophy/content/l";
import { SUFFERING_MATRIX, SUFFERING_QUESTIONS } from "@/features/philosophy/content/suffering";
import type { FrameworkId } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { BasisBadge, FrameworkDot, FrameworkPicker, NoteBox, PhilPage } from "../common";

export function SufferingCompare() {
  const { tl } = useT();
  const [fws, setFws] = useState<FrameworkId[]>(FRAMEWORK_LIST.map((f) => f.id));
  return (
    <PhilPage
      wide
      kicker={tl(l("Construction of Suffering", "痛苦的认知建构"))}
      title={tl(l("Comparative philosophy of suffering", "痛苦的比较哲学"))}
      intro={tl(l("Possible interpretations from each framework. Many questions here (interest, curiosity, frustration) were never posed by these authors; such cells are marked 'Interpretive' as extensions beyond the original texts.", "各框架可能的诠释。这里的许多问题（兴趣、好奇、挫败）这些作者从未提出；这类单元格标为“诠释性”，表示超出原文的延伸。"))}
    >
      <div className="mb-4">
        <FrameworkPicker value={fws} onChange={setFws} label={tl(l("Frameworks", "框架"))} min={1} />
      </div>
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[900px] border-collapse text-[13px]">
          <thead>
            <tr className="bg-surface">
              <th className="w-48 p-2 text-left font-medium text-muted">{tl(l("Question", "问题"))}</th>
              {fws.map((f) => (
                <th key={f} className="p-2 text-left font-medium text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <FrameworkDot id={f} />
                    {tl(FRAMEWORK_LIST.find((x) => x.id === f)!.thinker)}
                  </span>
                </th>
              ))}
              <th className="min-w-[220px] p-2 text-left font-medium text-gold">{tl(l("My Philosophy", "我的思想"))}</th>
            </tr>
          </thead>
          <tbody>
            {SUFFERING_QUESTIONS.map((q) => (
              <tr key={q.id} className="border-t border-line align-top">
                <th scope="row" className="serif p-2 text-left text-[14px] font-normal text-ink">
                  {tl(q.q)}
                </th>
                {fws.map((f) => {
                  const c = SUFFERING_MATRIX[q.id][f];
                  return (
                    <td key={f} className="p-2">
                      <p className="mb-1 leading-snug text-ink">{tl(c.text)}</p>
                      <BasisBadge basis={c.basis} />
                    </td>
                  );
                })}
                <td className="p-2">
                  <NoteBox id={`suffcmp:${q.id}`} rows={2} label={`${tl(l("My Philosophy", "我的思想"))}: ${tl(q.q)}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PhilPage>
  );
}
