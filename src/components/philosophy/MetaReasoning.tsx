"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { l } from "@/features/philosophy/content/l";
import { META_LEVELS, META_QUESTIONS } from "@/features/philosophy/content/modeling";
import { useT } from "@/stores/philosophy";
import { useDoc } from "@/lib/philosophy/useDoc";
import { newId } from "@/lib/utils/id";
import { Button } from "@/components/ui/button";
import { BufferedInput, Select } from "@/components/ui/field";
import { cn } from "@/lib/utils/text";
import { NoteBox, Panel, PhilPage, Pill } from "./common";

type Level = "first" | "second" | "meta";
interface Assumption {
  id: string;
  text: string;
  level: Level;
  status: "held" | "questioned" | "revised" | "dropped";
  revision: string;
}

const STATUS = {
  held: l("Held", "持有"),
  questioned: l("Questioned", "质疑中"),
  revised: l("Revised", "已修订"),
  dropped: l("Dropped", "已放弃"),
};

export function MetaReasoning() {
  const { tl } = useT();
  const [level, setLevel] = useState<Level | "all">("all");
  const [assumptions, setAssumptions] = useDoc<Assumption[]>("meta:assumptions", []);
  const qs = META_QUESTIONS.filter((q) => level === "all" || q.level === level);
  return (
    <PhilPage
      kicker={tl(l("My Philosophy", "我的思想"))}
      title={tl(l("Meta-Reasoning Laboratory", "元推理实验室"))}
      intro={tl(l("Examine reasoning itself: not only what to conclude, but which value system you reason inside, and whether to keep it.", "审视推理本身：不只是得出什么结论，还要看你在哪个价值体系中推理，以及是否应保留它。"))}
    >
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        {META_LEVELS.map((m) => (
          <button
            key={m.id}
            onClick={() => setLevel(level === m.id ? "all" : m.id)}
            aria-pressed={level === m.id}
            className={cn("rounded-lg border p-3 text-left transition-colors", level === m.id ? "border-accent bg-accent/5" : "border-line hover:border-accent/50")}
          >
            <div className="serif text-[16px] text-ink">{tl(m.title)}</div>
            <div className="mt-1 text-[13px] text-muted">{tl(m.q)}</div>
          </button>
        ))}
      </div>
      <h2 className="serif mb-3 text-[19px] text-ink">{tl(l("Questions", "问题"))}</h2>
      <div className="mb-8 space-y-3">
        {qs.map((q) => (
          <Panel key={q.id} title={tl(q.q)} action={<Pill tone="gold">{tl(META_LEVELS.find((m) => m.id === q.level)!.title)}</Pill>}>
            <NoteBox id={`meta:${q.id}`} placeholder={tl(l("Your current answer, and what it assumes…", "你目前的回答，以及它所依赖的假设……"))} />
          </Panel>
        ))}
      </div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="serif text-[19px] text-ink">{tl(l("Reasoning assumptions", "推理假设"))}</h2>
        <Button size="sm" variant="outline" onClick={() => setAssumptions([...assumptions, { id: newId(), text: "", level: "first", status: "held", revision: "" }])}>
          <Plus size={13} /> {tl(l("Add assumption", "添加假设"))}
        </Button>
      </div>
      {!assumptions.length && <p className="text-[13px] text-muted">{tl(l("List assumptions you notice yourself relying on, then inspect and revise them.", "列出你注意到自己依赖的假设，然后审视并修订它们。"))}</p>}
      <ul className="space-y-2">
        {assumptions.map((a) => {
          const set = (c: Partial<Assumption>) => setAssumptions((xs) => xs.map((x) => (x.id === a.id ? { ...x, ...c } : x)));
          return (
            <li key={a.id} className="grid gap-2 rounded-lg border border-line p-3 md:grid-cols-[1fr_auto_auto_auto]">
              <BufferedInput value={a.text} onCommit={(v) => set({ text: v })} placeholder={tl(l("Assumption", "假设"))} aria-label={tl(l("Assumption", "假设"))} />
              <Select aria-label={tl(l("Level", "层级"))} value={a.level} onChange={(e) => set({ level: e.target.value as Level })} className="h-9 w-auto text-xs">
                {META_LEVELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {tl(m.title)}
                  </option>
                ))}
              </Select>
              <Select aria-label={tl(l("Status", "状态"))} value={a.status} onChange={(e) => set({ status: e.target.value as Assumption["status"] })} className="h-9 w-auto text-xs">
                {(Object.keys(STATUS) as Assumption["status"][]).map((s) => (
                  <option key={s} value={s}>
                    {tl(STATUS[s])}
                  </option>
                ))}
              </Select>
              <Button size="icon" variant="ghost" aria-label={tl(l("Delete", "删除"))} onClick={() => setAssumptions((xs) => xs.filter((x) => x.id !== a.id))}>
                <Trash2 size={14} />
              </Button>
              {a.status !== "held" && (
                <BufferedInput className="md:col-span-4" multiline rows={2} value={a.revision} onCommit={(v) => set({ revision: v })} placeholder={tl(l("Why questioned / how revised…", "为何质疑/如何修订……"))} aria-label={tl(l("Revision", "修订"))} />
              )}
            </li>
          );
        })}
      </ul>
    </PhilPage>
  );
}
