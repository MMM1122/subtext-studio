"use client";
import { Note } from "./research/Shared";
import Link from "next/link";
import { useState } from "react";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { DEBATE_BY_ID, DEBATE_TOPICS } from "@/features/philosophy/content/debates";
import { STANCE_LABELS } from "@/features/philosophy/i18n";
import { assembleDebate } from "@/features/philosophy/logic";
import { FRAMEWORK_IDS, type FrameworkId } from "@/features/philosophy/types";
import { useDebateRecord } from "@/lib/philosophy/hooks";
import { saveDebate } from "@/lib/philosophy/repo";
import { useT } from "@/stores/philosophy";
import { BufferedInput } from "@/components/ui/field";
import { Loading, Notice } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import type { DebateColumn } from "@/features/philosophy/logic";
import type { ReactNode } from "react";
import { FrameworkDot, FrameworkPicker, PhilPage } from "./common";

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
          ? "选择一个问题和至少两个框架。推敲各方论证与反驳，再写下你的回应。"
          : "Choose a question and at least two frameworks. Follow the arguments and objections, then write your response."
      }
    >
      <Notice className="mb-5">
        {zh
          ? "这些是对各框架可能如何回答的原创重构，不是引文，也不代表真实的历史言论或对话。文学作品中的立场标明来自人物或叙事。"
          : "The lab reconstructs each position in its own words. Labels distinguish fictional viewpoints from philosophical arguments."}
      </Notice>
      <div className="debate-board grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <div role="radiogroup" aria-label={zh ? "辩题" : "Debate topic"} className="space-y-1.5">
          {DEBATE_TOPICS.map((d) => (
            <button
              key={d.id}
              role="radio"
              aria-checked={topicId === d.id}
              onClick={() => setTopicId(d.id)}
              className={cn(
                "serif w-full rounded-md border px-3 py-2.5 text-left text-[14.5px] leading-snug transition-colors",
                topicId === d.id ? "border-accent bg-surface text-ink" : "border-line text-muted hover:text-ink",
              )}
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

// Select the relevant glossary entry in each framework for the topic.
const glossary: Record<string, number[]> = {
  "suffering-growth": [5, 2, 3, 5, 1, 3],
  "desire-pain": [1, 2, 1, 4, 2, 0],
  "solitude-freedom": [0, 4, 2, 3, 0, 2],
  "ambition-peace": [5, 2, 0, 4, 4, 0],
  purpose: [0, 1, 2, 0, 2, 1],
  "creativity-sacrifice": [3, 2, 4, 4, 3, 3],
  "independence-relationships": [4, 5, 1, 3, 0, 3],
  peace: [5, 6, 1, 4, 2, 0],
  achievement: [1, 2, 0, 5, 4, 1],
  interest: [3, 2, 3, 4, 1, 0],
};
function DebateBoard({ topicId }: { topicId: string }) {
  const { tl, lang } = useT();
  const record = useDebateRecord(topicId);
  const zh = lang === "zh";
  if (record === undefined) return <Loading />;
  const topic = DEBATE_BY_ID[topicId];
  const fw = record?.frameworks ?? DEFAULT_FW;
  const debate = assembleDebate(topicId, fw);

  return (
    <div className="debate-content min-w-0 space-y-5">
      <h2 className="serif text-[26px] leading-tight text-ink">{tl(topic.question)}</h2>
      <FrameworkPicker
        value={fw}
        onChange={(v) => void saveDebate(topicId, { frameworks: v })}
        label={zh ? "参与辩论的框架（至少两个）" : "Frameworks in the debate (two or more)"}
      />
      {!debate ? (
        <Notice>{zh ? "请至少选择两个框架。" : "Select at least two frameworks."}</Notice>
      ) : (
        <>
          <Step n={1} title={zh ? "立场" : "Position"}>
            <Cols
              columns={debate.columns}
              render={(c) => (
                <>
                  <span className="mb-1 inline-block rounded border border-line px-1.5 py-0.5 text-[10.5px] text-muted">
                    {tl(STANCE_LABELS[topic.positions[c.frameworkId].stance])}
                  </span>
                  <p>{tl(c.position)}</p>
                </>
              )}
            />
          </Step>
          <Step n={2} title={zh ? "概念定义" : "Definitions"}>
            <Cols
              columns={debate.columns}
              render={(c) => {
                const term = FRAMEWORKS[c.frameworkId].concepts[glossary[topicId][FRAMEWORK_IDS.indexOf(c.frameworkId)]];
                return (
                  <>
                    <strong>{tl(term.term)}</strong>
                    <p>{tl(term.definition)}</p>
                  </>
                );
              }}
            />
          </Step>
          <Step n={3} title={zh ? "假设" : "Assumptions"}>
            <Cols columns={debate.columns} render={(c) => tl(c.assumptions)} />
          </Step>
          <Step n={4} title={zh ? "支持论证" : "Supporting argument"}>
            <Cols columns={debate.columns} render={(c) => tl(c.argument)} />
          </Step>
          <Step n={5} title={zh ? "反驳" : "Counterargument"}>
            <Cols
              columns={debate.columns}
              render={(c) =>
                c.counter ? (
                  <>
                    <p className="mb-1 text-[11.5px] text-muted">
                      {zh ? "来自" : "From"} <FrameworkDot id={c.counter.from} className="mx-0.5" />{" "}
                      {tl(FRAMEWORKS[c.counter.from].thinker)}:
                    </p>
                    <p>{tl(c.counter.text)}</p>
                  </>
                ) : (
                  "—"
                )
              }
            />
          </Step>
          <Step n={6} title={zh ? "可能的再反驳" : "Possible rebuttal"}>
            <Cols columns={debate.columns} render={(c) => tl(c.rebuttal)} />
          </Step>
          <Step n={7} title={zh ? "局限" : "Limitations"}>
            <Cols columns={debate.columns} render={(c) => tl(FRAMEWORKS[c.frameworkId].tensions[0])} />
          </Step>
          <Step n={8} title={zh ? "未解决的问题" : "Unresolved issue"}>
            <p className="serif rounded-md border border-gold/40 bg-gold/5 px-4 py-3 text-[15.5px] italic leading-relaxed text-ink">
              {tl(debate.unresolved)}
            </p>
            <Cols columns={debate.columns} render={(c) => tl(FRAMEWORKS[c.frameworkId].openQuestions[0])} />
          </Step>
          <section className="space-y-3">
            <Note id={"debate-position:" + topicId} title={["My position", "我的立场"]} />
            <h3 className="serif text-lg">{zh ? "个人反思" : "Personal reflection"}</h3>
            <p className="mb-2 text-[12.5px] text-muted">
              {zh
                ? "哪个论证最打动你？哪个假设你不能接受？你的答案改变了吗？"
                : "Which argument moved you most? Which assumption can't you accept? Has your answer changed?"}
            </p>
            <BufferedInput
              multiline
              rows={5}
              value={record?.reflection ?? ""}
              onCommit={(v) => void saveDebate(topicId, { reflection: v, frameworks: fw })}
              aria-label={zh ? "个人反思" : "Personal reflection"}
            />
            <p className="mt-1 text-[11.5px] text-muted">{zh ? "仅保存在本浏览器中。" : "Saved only in this browser."}</p>
          </section>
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
