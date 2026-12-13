"use client";
import Link from "next/link";
import { useState } from "react";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { DEBATE_BY_ID, DEBATE_TOPICS } from "@/features/philosophy/content/debates";
import { STANCE_LABELS } from "@/features/philosophy/i18n";
import { assembleDebate } from "@/features/philosophy/logic";
import type { FrameworkId } from "@/features/philosophy/types";
import { useDebateRecord } from "@/lib/philosophy/hooks";
import { saveDebate } from "@/lib/philosophy/repo";
import { useT } from "@/stores/philosophy";
import { BufferedInput } from "@/components/ui/field";
import { Loading, Notice } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import type { DebateColumn } from "@/features/philosophy/logic";
import type { ReactNode } from "react";
import { FrameworkDot, FrameworkPicker, NoteBox, PhilPage } from "./common";

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="phil-rule border-t pt-4">
      <h3 className="mb-3 flex items-baseline gap-2">
        <span className="font-mono text-[12px] text-gold">{n}</span>
        <span className="serif text-[18px] text-ink">{title}</span>
      </h3>
      {children}
    </section>
  );
}

function Cols({ columns, render }: { columns: DebateColumn[]; render: (c: DebateColumn) => ReactNode }) {
  const { tl } = useT();
  return (
    <div className={cn("grid gap-3", columns.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3")}>
      {columns.map((c) => (
        <div key={c.frameworkId} className="rounded-md border border-line bg-bg p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[12px] text-muted">
            <FrameworkDot id={c.frameworkId} /> {tl(FRAMEWORKS[c.frameworkId].thinker)}
          </div>
          <div className="text-[13.5px] leading-relaxed text-ink">{render(c)}</div>
        </div>
      ))}
    </div>
  );
}

const DEFAULT_FW: FrameworkId[] = ["schopenhauer", "nietzsche", "camus"];

export function DebateStudio() {
  const { t, tl, lang } = useT();
  const [topicId, setTopicId] = useState(DEBATE_TOPICS[0].id);
  const zh = lang === "zh";
  return (
    <PhilPage
      wide
      kicker={t("labName")}
      title={t("debate")}
      intro={
        zh
          ? "选择一个辩题和任意框架。每个框架依次展示：立场、定义、假设、支持论证、反论证、可能的再反驳、局限、未解决的问题；最后写下你自己的立场。"
          : "Choose a topic and any frameworks. For each framework: position, definitions, assumptions, supporting arguments, counterarguments, possible rebuttals, limitations and unresolved questions — then enter your own position."
      }
    >
      <Notice className="mb-5">
        {zh
          ? "这些是对各框架可能如何回答的原创重构，不是引文，也不代表真实的历史言论或对话。文学作品中的立场标明来自人物或叙事。"
          : "These are original reconstructions of how each framework might answer — not quotations, and not authentic historical speech or dialogue. Positions drawn from novels are marked as coming from characters or the narrative."}
      </Notice>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div role="radiogroup" aria-label={zh ? "辩题" : "Debate topic"} className="space-y-1.5">
          {DEBATE_TOPICS.map((d) => (
            <button
              key={d.id}
              role="radio"
              aria-checked={topicId === d.id}
              onClick={() => setTopicId(d.id)}
              className={cn("serif w-full rounded-md border px-3 py-2.5 text-left text-[14.5px] leading-snug transition-colors", topicId === d.id ? "border-accent bg-surface text-ink" : "border-line text-muted hover:text-ink")}
            >
              {tl(d.question)}
            </button>
          ))}
        </div>
        <DebateBoard key={topicId} topicId={topicId} />
      </div>
    </PhilPage>
  );
}

function DebateBoard({ topicId }: { topicId: string }) {
  const { tl, lang } = useT();
  const record = useDebateRecord(topicId);
  const zh = lang === "zh";
  if (record === undefined) return <Loading />;
  const topic = DEBATE_BY_ID[topicId];
  const fw = record?.frameworks?.length ? record.frameworks : DEFAULT_FW;
  const debate = assembleDebate(topicId, fw);

  return (
    <div className="min-w-0 space-y-5">
      <h2 className="serif text-[26px] leading-tight text-ink">{tl(topic.question)}</h2>
      <FrameworkPicker value={fw} onChange={(v) => void saveDebate(topicId, { frameworks: v })} label={zh ? "参与辩论的框架" : "Frameworks in the debate"} min={1} />
      {!debate ? (
        <Notice>{zh ? "请至少选择一个框架。" : "Select at least one framework."}</Notice>
      ) : (
        <>
          <Step n={1} title={zh ? "立场" : "Position"}>
            <Cols columns={debate.columns}
              render={(c) => (
                <>
                  <span className="mb-1 inline-block rounded border border-line px-1.5 py-0.5 text-[10.5px] text-muted">{tl(STANCE_LABELS[topic.positions[c.frameworkId].stance])}</span>
                  <p>{tl(c.position)}</p>
                </>
              )}
            />
          </Step>
          <Step n={2} title={zh ? "定义" : "Definitions"}>
            <Cols columns={debate.columns} render={(c) => (c.definitions ? tl(c.definitions) : "—")} />
          </Step>
          <Step n={3} title={zh ? "假设" : "Assumptions"}>
            <Cols columns={debate.columns} render={(c) => tl(c.assumptions)} />
          </Step>
          <Step n={4} title={zh ? "支持论证" : "Supporting arguments"}>
            <Cols columns={debate.columns} render={(c) => tl(c.argument)} />
          </Step>
          <Step n={5} title={zh ? "反论证" : "Counterarguments"}>
            <Cols columns={debate.columns}
              render={(c) =>
                c.counter ? (
                  <>
                    <p className="mb-1 text-[11.5px] text-muted">
                      {zh ? "来自" : "From"} <FrameworkDot id={c.counter.from} className="mx-0.5" /> {tl(FRAMEWORKS[c.counter.from].thinker)}:
                    </p>
                    <p>{tl(c.counter.text)}</p>
                  </>
                ) : (
                  "—"
                )
              }
            />
          </Step>
          <Step n={6} title={zh ? "可能的再反驳" : "Possible rebuttals"}>
            <Cols columns={debate.columns} render={(c) => tl(c.rebuttal)} />
          </Step>
          <Step n={7} title={zh ? "局限" : "Limitations"}>
            <Cols columns={debate.columns} render={(c) => (c.limitation ? tl(c.limitation) : "—")} />
          </Step>
          <Step n={8} title={zh ? "未解决的问题" : "Unresolved questions"}>
            <p className="serif rounded-md border border-gold/40 bg-gold/5 px-4 py-3 text-[15.5px] italic leading-relaxed text-ink">{tl(debate.unresolved)}</p>
          </Step>
          <Step n={9} title={zh ? "我的立场" : "My position"}>
            <NoteBox id={`debate:${topicId}:position`} stance rows={3} label={zh ? "我的立场" : "My position"} placeholder={zh ? "我对这个问题的回答，以及理由……" : "My answer to this question, and why…"} />
          </Step>
          <Step n={10} title={zh ? "个人反思" : "Personal reflection"}>
            <p className="mb-2 text-[12.5px] text-muted">{zh ? "哪个论证最打动你？哪个假设你不能接受？你的答案改变了吗？" : "Which argument moved you most? Which assumption can't you accept? Has your answer changed?"}</p>
            <BufferedInput multiline rows={5} value={record?.reflection ?? ""} onCommit={(v) => void saveDebate(topicId, { reflection: v, frameworks: fw })} aria-label={zh ? "个人反思" : "Personal reflection"} />
            <p className="mt-1 text-[11.5px] text-muted">{zh ? "仅保存在本浏览器中。" : "Saved only in this browser."}</p>
          </Step>
          <p className="text-[12px] text-muted">
            {zh ? "深入阅读：" : "Read further: "}
            {fw.map((f, i) => (
              <span key={f}>
                {i > 0 && " · "}
                <Link href={`/philosophy/library/${f}`} className="text-accent-ink underline underline-offset-2">
                  {tl(FRAMEWORKS[f].thinker)}
                </Link>
              </span>
            ))}
          </p>
        </>
      )}
    </div>
  );
}
