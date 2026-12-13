"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { CONCEPTS } from "@/features/philosophy/content/concepts";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { l } from "@/features/philosophy/content/l";
import { LITERATURE } from "@/features/philosophy/content/literature";
import { MODEL_DOCS } from "@/features/philosophy/content/modeling";
import { SOURCES } from "@/features/philosophy/content/sources";
import { MODEL_KINDS } from "@/features/philosophy/models";
import type { ItemLink, LinkKind } from "@/features/philosophy/types";
import { usePropositions, useQuestions } from "@/lib/philosophy/hooks";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";

const KINDS: { kind: LinkKind; label: ReturnType<typeof l> }[] = [
  { kind: "framework", label: l("Framework / book", "框架/书") },
  { kind: "concept", label: l("Concept", "概念") },
  { kind: "source", label: l("Paper / source", "论文/文献") },
  { kind: "model", label: l("Mathematical model", "数学模型") },
  { kind: "rq", label: l("Research question", "研究问题") },
  { kind: "proposition", label: l("Proposition", "命题") },
];

/** Add a cross-link to a framework, concept, source, model, research question or proposition. */
export function LinkPicker({ onAdd, exclude }: { onAdd: (link: ItemLink) => void; exclude?: ItemLink }) {
  const { tl, lang } = useT();
  const [kind, setKind] = useState<LinkKind>("concept");
  const [ref, setRef] = useState("");
  const rqs = useQuestions() ?? [];
  const props = usePropositions() ?? [];
  const options: { value: string; label: string }[] =
    kind === "framework"
      ? FRAMEWORK_LIST.map((f) => ({ value: f.id, label: tl(f.thinker) }))
      : kind === "concept"
        ? CONCEPTS.map((c) => ({ value: c.id, label: tl(c.term) }))
        : kind === "source"
          ? [...LITERATURE.map((s) => ({ value: s.id, label: `${s.authors.split(",")[0]} (${s.year})` })), ...SOURCES.map((s) => ({ value: s.id, label: s.title }))]
          : kind === "model"
            ? MODEL_KINDS.map((m) => ({ value: m, label: tl(MODEL_DOCS[m].title) }))
            : kind === "rq"
              ? rqs.map((q) => ({ value: q.code, label: `${q.code} ${lang === "zh" && q.textZh ? q.textZh : q.text}`.slice(0, 70) }))
              : props.filter((p) => !(exclude?.kind === "proposition" && exclude.ref === p.code)).map((p) => ({ value: p.code, label: `P${p.code} ${p.statement}`.slice(0, 70) }));
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Select aria-label={tl(l("Link type", "链接类型"))} value={kind} onChange={(e) => (setKind(e.target.value as LinkKind), setRef(""))} className="h-7 w-auto text-xs">
        {KINDS.map((k) => (
          <option key={k.kind} value={k.kind}>
            {tl(k.label)}
          </option>
        ))}
      </Select>
      <Select aria-label={tl(l("Link target", "链接对象"))} value={ref} onChange={(e) => setRef(e.target.value)} className="h-7 w-auto max-w-[260px] text-xs">
        <option value="">—</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>
      <Button size="sm" variant="outline" disabled={!ref} onClick={() => ref && (onAdd({ kind, ref }), setRef(""))}>
        <Plus size={12} /> {tl(l("Link", "链接"))}
      </Button>
    </div>
  );
}
