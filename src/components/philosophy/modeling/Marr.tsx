"use client";
import Link from "next/link";
import { l } from "@/features/philosophy/content/l";
import { LIT_BY_ID } from "@/features/philosophy/content/literature";
import { MARR } from "@/features/philosophy/content/modeling";
import { useT } from "@/stores/philosophy";
import { NoteBox, PhilPage, Pill } from "../common";

export function MarrLevels() {
  const { tl } = useT();
  return (
    <PhilPage
      wide
      kicker={tl(l("Mathematical Modeling", "数学建模"))}
      title={tl(l("Marr's three levels", "马尔的三个层次"))}
      intro={tl(l("A separate perspective (after Marr, 1982). Items marked 'Evidence' cite a verified source and are stated no more strongly than that source; everything else is a labelled hypothesis. No neural mechanism for 'enjoyable difficulty' is claimed as established.", "另一种视角（据马尔，1982）。标为“证据”的条目引用已核实的文献，且表述不强于该文献；其余都是标注的假设。不声称“愉快的困难”的神经机制已被确立。"))}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {MARR.map((lv) => (
          <section key={lv.id} className="rounded-lg border border-line bg-bg p-4">
            <h2 className="serif text-[19px] text-ink">{tl(lv.title)}</h2>
            <p className="mb-3 text-[13px] italic text-muted">{tl(lv.question)}</p>
            <ul className="space-y-2.5">
              {lv.items.map((it, i) => (
                <li key={i} className="text-[13.5px] leading-snug text-ink">
                  <Pill tone={it.status === "evidence" ? "accent" : "gold"}>{it.status === "evidence" ? tl(l("Evidence", "证据")) : tl(l("Hypothesis", "假设"))}</Pill> {tl(it.text)}
                  {it.refs.length > 0 && (
                    <span className="ml-1 text-[12px]">
                      {it.refs.map((r) => (
                        <Link key={r} href={`/philosophy/literature#lit-${r}`} className="mr-1 text-accent-ink hover:underline">
                          [{LIT_BY_ID[r].authors.split(",")[0].split(" ").slice(-1)[0]} {LIT_BY_ID[r].year}]
                        </Link>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <NoteBox id={`marr:${lv.id}`} rows={3} placeholder={tl(l("My hypotheses at this level…", "我在这一层次的假设……"))} />
            </div>
          </section>
        ))}
      </div>
    </PhilPage>
  );
}
