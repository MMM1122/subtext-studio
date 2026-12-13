"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { CENTRAL_EXAMPLE, CONCEPT_BY_ID, CONCEPT_GROUP_LABELS, CONCEPTS, type ConceptEntry } from "@/features/philosophy/content/concepts";
import { l } from "@/features/philosophy/content/l";
import { LIT_BY_ID } from "@/features/philosophy/content/literature";
import { DEFINITION_PERSPECTIVES, type DefinitionPerspective, type L } from "@/features/philosophy/types";
import { useDefinitions } from "@/lib/philosophy/hooks";
import { addDefinition, deleteDefinition, updateDefinition } from "@/lib/philosophy/repo2";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { BufferedInput, Select } from "@/components/ui/field";
import { cn } from "@/lib/utils/text";
import { Caveat, NoteBox, Panel, PhilPage, Pill } from "../common";

export const PERSPECTIVE_LABELS: Record<DefinitionPerspective, L> = {
  general: l("General", "一般"),
  physical: l("Physical", "身体"),
  psychological: l("Psychological", "心理"),
  social: l("Social attribution", "社会归因"),
};

const ROWS: { k: keyof ConceptEntry; label: L }[] = [
  { k: "philosophy", label: l("Philosophical interpretation", "哲学诠释") },
  { k: "cognitive", label: l("Cognitive-science interpretation", "认知科学诠释") },
  { k: "operational", label: l("Operational definition", "操作性定义") },
  { k: "example", label: l("Example", "例子") },
  { k: "counterexample", label: l("Counterexample", "反例") },
  { k: "measurement", label: l("Measurement methods", "测量方法") },
  { k: "limits", label: l("Measurement limitations", "测量局限") },
];

function initialConcept() {
  if (typeof window === "undefined") return "suffering";
  const h = window.location.hash.replace(/^#c-/, "");
  return CONCEPT_BY_ID[h] ? h : "suffering";
}

export function ConceptLab() {
  const { tl, lang } = useT();
  const [sel, setSel] = useState(initialConcept);
  const [q, setQ] = useState("");
  const c = CONCEPT_BY_ID[sel];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return CONCEPTS.filter((x) => !s || `${x.term.en} ${x.term.zh} ${x.definition.en} ${x.definition.zh}`.toLowerCase().includes(s));
  }, [q]);
  const pick = (id: string) => {
    setSel(id);
    history.replaceState(null, "", `#c-${id}`);
  };
  return (
    <PhilPage
      wide
      kicker={tl(l("Construction of Suffering", "痛苦的认知建构"))}
      title={tl(l("Concept Definition Laboratory", "概念定义实验室"))}
      intro={tl(l("Before asking what suffering means, define it — and its neighbours. Curated working definitions sit beside your own competing definitions.", "在追问痛苦意味着什么之前，先定义它——以及与它相邻的概念。策划的工作定义与你自己的竞争性定义并列。"))}
    >
      <Panel className="mb-6" title={tl(CENTRAL_EXAMPLE.title)}>
        <p className="phil-prose text-[14.5px] leading-relaxed text-ink">{tl(CENTRAL_EXAMPLE.body)}</p>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted">
          {tl(l("Candidate variables:", "候选变量："))}
          {CENTRAL_EXAMPLE.candidates.map((id) => (
            <button key={id} onClick={() => pick(id)} className="rounded border border-line px-1.5 py-0.5 hover:border-accent hover:text-ink">
              {tl(CONCEPT_BY_ID[id].term)}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <NoteBox id="concept:central-example" rows={3} placeholder={tl(l("Which variables do you think explain the difference between A and B? Why?", "你认为哪些变量能解释A与B的差异？为什么？"))} />
        </div>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside>
          <input
            type="search"
            aria-label={tl(l("Search concepts", "搜索概念"))}
            placeholder={tl(l("Search concepts…", "搜索概念……"))}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="mb-3 h-8 w-full rounded-md border border-line bg-bg px-2.5 text-sm text-ink focus:border-accent focus:outline-none"
          />
          {(Object.keys(CONCEPT_GROUP_LABELS) as ConceptEntry["group"][]).map((g) => {
            const items = list.filter((x) => x.group === g);
            if (!items.length) return null;
            return (
              <div key={g} className="mb-3">
                <div className="phil-kicker mb-1">{tl(CONCEPT_GROUP_LABELS[g])}</div>
                <ul>
                  {items.map((x) => (
                    <li key={x.id}>
                      <button
                        onClick={() => pick(x.id)}
                        aria-current={sel === x.id ? "true" : undefined}
                        className={cn("w-full rounded px-2 py-1 text-left text-[13.5px]", sel === x.id ? "bg-surface-2 text-ink" : "text-muted hover:bg-surface hover:text-ink")}
                      >
                        {tl(x.term)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </aside>
        <article id={`c-${c.id}`} className="min-w-0">
          <h2 className="serif text-[26px] text-ink">
            {c.term.en} <span className="text-[20px] text-muted">· {c.term.zh}</span>
          </h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="rounded-md border border-line p-3">
              <div className="phil-kicker mb-1">English</div>
              <p className="text-[14px] leading-relaxed text-ink">{c.definition.en}</p>
            </div>
            <div className="rounded-md border border-line p-3">
              <div className="phil-kicker mb-1">中文</div>
              <p className="text-[14px] leading-relaxed text-ink">{c.definition.zh}</p>
            </div>
          </div>
          <p className="mt-1 text-[11.5px] italic text-muted">{tl(l("Curated working definition — one candidate among several, not a settled fact.", "策划的工作定义——众多候选之一，并非定论。"))}</p>
          {c.perspectives && (
            <div className="mt-4 grid gap-2 md:grid-cols-3">
              {(["physical", "psychological", "social"] as const).map((p) => (
                <div key={p} className={cn("rounded-md border p-3", c.perspectives?.[p] ? "border-line" : "border-dashed border-line opacity-60")}>
                  <div className="phil-kicker mb-1">{tl(PERSPECTIVE_LABELS[p])}</div>
                  <p className="text-[13px] text-ink">{c.perspectives?.[p] ? tl(c.perspectives[p]!) : "—"}</p>
                </div>
              ))}
            </div>
          )}
          {c.id === "suffering" && (
            <p className="mt-2 text-[12.5px] text-[#a5574a]">{tl(l("Social attribution is not evidence that the individual actually experiences suffering.", "社会归因并不能证明当事人确实体验到痛苦。"))}</p>
          )}
          <dl className="mt-5 grid gap-x-6 gap-y-3 md:grid-cols-2">
            {ROWS.map((r) => (
              <div key={r.k}>
                <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(r.label)}</dt>
                <dd className="text-[14px] leading-relaxed text-ink">{tl(c[r.k] as L)}</dd>
              </div>
            ))}
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(l("Related concepts", "相关概念"))}</dt>
              <dd className="mt-1 flex flex-wrap gap-1">
                {c.related.map((r) => (
                  <button key={r} onClick={() => pick(r)} className="rounded border border-line px-1.5 py-0.5 text-[12.5px] text-muted hover:border-accent hover:text-ink">
                    {tl(CONCEPT_BY_ID[r]?.term ?? l(r, r))}
                  </button>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(l("References", "参考文献"))}</dt>
              <dd className="mt-1 space-y-0.5 text-[12.5px]">
                {c.refs.length ? (
                  c.refs.map((r) => (
                    <Link key={r} href={`/philosophy/literature#lit-${r}`} className="block text-accent-ink hover:underline">
                      {LIT_BY_ID[r] ? `${LIT_BY_ID[r].authors.split(",")[0]} (${LIT_BY_ID[r].year})` : r}
                    </Link>
                  ))
                ) : (
                  <span className="text-muted">{tl(l("No specific reference attached yet.", "尚未附具体文献。"))}</span>
                )}
              </dd>
            </div>
          </dl>
          <Definitions conceptId={c.id} lang={lang} />
          <div className="mt-5">
            <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(l("My annotation", "我的批注"))}</div>
            <NoteBox id={`concept:${c.id}`} stance rows={2} />
          </div>
        </article>
      </div>
    </PhilPage>
  );
}

function Definitions({ conceptId }: { conceptId: string; lang: string }) {
  const { tl } = useT();
  const defs = useDefinitions(conceptId) ?? [];
  const [text, setText] = useState("");
  const [persp, setPersp] = useState<DefinitionPerspective>("general");
  return (
    <section className="mt-6">
      <div className="mb-2 flex items-center gap-2">
        <h3 className="serif text-[18px] text-ink">{tl(l("Competing definitions", "竞争性定义"))}</h3>
        <Pill>{defs.length}</Pill>
      </div>
      <ul className="space-y-2">
        {defs.map((d) => (
          <li key={d.id} className="grid gap-2 rounded-md border border-line p-2.5 md:grid-cols-[1fr_auto_auto]">
            <BufferedInput multiline rows={2} value={d.text} onCommit={(v) => updateDefinition(d.id, { text: v })} aria-label={tl(l("Definition", "定义"))} />
            <Select aria-label={tl(l("Perspective", "视角"))} value={d.perspective} onChange={(e) => updateDefinition(d.id, { perspective: e.target.value as DefinitionPerspective })} className="h-8 w-auto text-xs">
              {DEFINITION_PERSPECTIVES.map((p) => (
                <option key={p} value={p}>
                  {tl(PERSPECTIVE_LABELS[p])}
                </option>
              ))}
            </Select>
            <Button size="icon" variant="ghost" aria-label={tl(l("Delete definition", "删除定义"))} onClick={() => deleteDefinition(d.id)}>
              <Trash2 size={14} />
            </Button>
            <BufferedInput className="md:col-span-3" value={d.source} onCommit={(v) => updateDefinition(d.id, { source: v })} placeholder={tl(l("Source or reasoning (optional)", "来源或理由（可选）"))} aria-label={tl(l("Source", "来源"))} />
          </li>
        ))}
      </ul>
      <form
        className="mt-2 flex flex-wrap gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!text.trim()) return;
          await addDefinition(conceptId, text.trim(), persp);
          setText("");
        }}
      >
        <input
          aria-label={tl(l("New definition", "新定义"))}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={tl(l("Propose your own definition…", "提出你自己的定义……"))}
          className="h-9 min-w-0 flex-1 rounded-md border border-line bg-bg px-3 text-sm text-ink focus:border-accent focus:outline-none"
        />
        <Select aria-label={tl(l("Perspective", "视角"))} value={persp} onChange={(e) => setPersp(e.target.value as DefinitionPerspective)} className="h-9 w-auto text-xs">
          {DEFINITION_PERSPECTIVES.map((p) => (
            <option key={p} value={p}>
              {tl(PERSPECTIVE_LABELS[p])}
            </option>
          ))}
        </Select>
        <Button type="submit" variant="primary">
          <Plus size={14} /> {tl(l("Add definition", "添加定义"))}
        </Button>
      </form>
      <div className="mt-1">
        <Caveat kind="user">{""}</Caveat>
      </div>
    </section>
  );
}
