"use client";
import { useEffect, type ReactNode } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import { FRAMEWORKS, isFrameworkId } from "@/features/philosophy/content/frameworks";
import { books } from "@/features/philosophy/journey/books";
import { stages, authors, journeyLink, type Stage } from "@/features/philosophy/journey/stages";
import type { FrameworkId } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { useWords, useSheet, useFragment, Versions, Notes } from "../research/Shared";
import { Collision, LiteraryContrast, References } from "./Comparison";
import { Memory, PrivateImport } from "./Memory";
import { InfluenceMap, mapLink } from "./InfluenceMap";
import { Plate } from "./Plates";

const responses = {
  then: ["My possible understanding then", "当时可能的理解"],
  adopted: ["Assumptions I accept today", "今天接受的假设"],
  rejected: ["What I reject and why", "我拒绝的部分及理由"],
  modified: ["What I would change", "我会修正的部分"],
  interpretation: ["My interpretation today", "我今天的理解"],
  influence: ["Possible influence on my philosophy", "对我的思想可能产生的影响"],
  lens: ["Why am I choosing this lens?", "我为什么选择这种解释框架？"],
  alternative: ["Evidence for another explanation", "支持另一种解释的证据"],
  open: ["What remains open?", "仍待回答的问题"],
} as const;
const revision = {
  memory: ["What I remember across these readings", "回望这些阅读时记得的事"],
  choice: ["What I choose to believe today", "今天我选择相信什么"],
  change: ["What could change my mind?", "什么会改变我的想法？"],
} as const;

function Reading({ author }: { author: FrameworkId }) {
  const w = useWords(),
    { tl } = useT(),
    b = books[author],
    s = useSheet("journey:reading:" + author);
  return (
    <article className="jm-reading" tabIndex={-1}>
      <section>
        <h3 className="serif">
          <small>01</small>
          {w("What I Read", "我读过什么")}
        </h3>
        <div className="jm-byline">
          {tl(FRAMEWORKS[author].thinker)} · {w(...b.title)}
        </div>
        <p>{w(...b.context)}</p>
        <h4>
          {author === "maugham" || author === "rand"
            ? w("Literary interpretation", "文学解读")
            : w("Argument in context", "论证与语境")}
        </h4>
        <p>{w(...b.argument)}</p>
        <References ids={b.sources} />
        <a href={"/philosophy/library/" + author} className="rs-link">
          {w("Wider framework", "延伸阅读")} ↗
        </a>
      </section>
      <section>
        <h3 className="serif">
          <small>02</small>
          {w("What Remained", "什么留在了我的思想里")}
        </h3>
        <Memory reading={author} />
        <div className="jm-question">
          <b>{w("Looking back · a prompt", "回顾时的提问")}</b> {w(...b.then)}
        </div>
        {s.ready && <Notes sheet={s} items={{ then: responses.then }} rows={2} />}
      </section>
      <section>
        <h3 className="serif">
          <small>03</small>
          {w("What I Understand Now", "我现在如何理解")}
        </h3>
        <h4>
          {w("A possible connection", "一种可能的关联")} · {w(...b.theme)}
        </h4>
        <p>{w(...b.now)}</p>
        <p>{w(...b.lens)}</p>
        <div className="jm-question">
          <b>{w("Another reading", "另一种解释")}</b> {w(...b.alternative)}
        </div>
        <p>{w(...b.question)}</p>
        <a className="rs-link" href={mapLink(author)}>
          {w("Examine the link to My Philosophy", "审视与我的思想的关联")} →
        </a>
        {s.ready && (
          <>
            <Notes sheet={s} items={{ interpretation: responses.interpretation }} />
            <details>
              <summary>{w("Examine my assumptions and alternatives", "审视假设与替代解释")}</summary>
              <Notes
                sheet={s}
                items={{
                  adopted: responses.adopted,
                  rejected: responses.rejected,
                  modified: responses.modified,
                  influence: responses.influence,
                  lens: responses.lens,
                  alternative: responses.alternative,
                  open: responses.open,
                }}
              />
            </details>
            <Versions sheet={s} labels={responses} />
          </>
        )}
      </section>
    </article>
  );
}

function Integration({ author }: { author: FrameworkId }) {
  const w = useWords(),
    s = useSheet("journey:integration");
  return (
    <>
      <InfluenceMap author={author} />
      <section className="jm-study">
        <h3 className="serif">{w("Return to critical reflection", "回到批判性反思")}</h3>
        <p>
          {w(
            "Try setting the books aside. Which judgment can you defend from experience? Revisit an earlier reading and check whether a rival account fits just as well.",
            "试着暂时放下书本。哪些判断能从经验中得到支持？回到较早的阅读，再看其他解释能否同样说得通。",
          )}
        </p>
        {s.ready && (
          <>
            <Notes sheet={s} items={revision} />
            <Versions sheet={s} labels={revision} />
          </>
        )}
        <div className="rs-actions">
          <RotateCcw size={16} />
          <a className="rs-link" href="#meta">
            {w("Meta-reasoning prompts", "元推理问题")}
          </a>
          <a className="rs-link" href="#review">
            {w("Critical review", "批判性审查")}
          </a>
          <a className="rs-link" href="#influences">
            {w("Influences and positions", "影响与立场")}
          </a>
          <a className="rs-link" href="#home">
            {w("My Philosophy", "我的思想")} V1.1 →
          </a>
        </div>
      </section>
    </>
  );
}
const stagePath = (stage: Stage) => "#meta/journey/" + stage.id;
function stageBooks(stage: Stage, w: ReturnType<typeof useWords>) {
  return (
    stage.books.map((id) => w(...books[id].title)).join(stage.id === "collision" ? " → " : " & ") ||
    w("My Philosophy", "我的思想") + " V1.1"
  );
}
function Chapter({ stage, author }: { stage: Stage; author: FrameworkId }) {
  const w = useWords(),
    { tl } = useT();
  const index = stages.findIndex((s) => s.id === stage.id);
  const integration = stage.id === "integration";
  return (
    <section className="jm-chapter" id="jm-chapter" aria-labelledby="jm-title">
      <header>
        <span className="phil-kicker">
          {w("Stage", "阶段")} {stage.numeral} · {w(...stage.name)}
        </span>
        <h2 id="jm-title" className="serif">
          {w(...stage.title)}
        </h2>
        <p className="serif">{w(...stage.conflict)}</p>
        {stage.books.length > 1 && (
          <div className="jm-shortcuts rs-actions">
            {stage.books.map((id) => (
              <a
                key={id}
                href={journeyLink(id)}
                className="rs-link"
                onClick={(event) => {
                  if (event.currentTarget.hash === window.location.hash) document.querySelector<HTMLElement>(".jm-reading")?.focus();
                }}
              >
                {tl(FRAMEWORKS[id].thinker)} ↓
              </a>
            ))}
          </div>
        )}
      </header>
      {stage.id === "collision" && <Collision />}
      {(stage.id === "recalibration" || stage.id === "reconstruction") && <LiteraryContrast paired={stage.id === "recalibration"} />}
      <div className={integration ? "jm-final" : "jm-columns"}>
        <aside>
          {stage.books.length > 0 && (
            <nav aria-label={w("Books in this stage", "本阶段的书")}>
              {stage.books.map((id) => (
                <a key={id} href={journeyLink(id)} aria-current={id === author ? "page" : undefined}>
                  <span>{tl(FRAMEWORKS[id].thinker)}</span>
                  <strong className="serif">{w(...books[id].title)}</strong>
                  <small>{w(...books[id].concepts)}</small>
                </a>
              ))}
            </nav>
          )}
          <h3 className="phil-kicker">{w("Questions to carry forward", "留待思考的问题")}</h3>
          {stage.questions.map((q, i) => (
            <p key={i}>{w(...q)}</p>
          ))}
        </aside>
        {integration ? <Integration author={author} /> : <Reading key={author} author={author} />}
      </div>
      <footer>
        {index > 0 && <a href={stagePath(stages[index - 1])}>← {w(...stages[index - 1].name)}</a>}
        <a href="#meta/journey">{w("Close stage", "收起阶段")}</a>
        {!integration && <a href={stagePath(stages[index + 1])}>{w(...stages[index + 1].name)} →</a>}
      </footer>
    </section>
  );
}

export function MetaWorkspace({ children }: { children: ReactNode }) {
  const w = useWords(),
    [, mode, chapter, focus] = useFragment().split("/");
  const journey = mode === "journey";
  const stage: Stage | undefined = stages.find((s) => s.id === chapter);
  const available = stage?.books.length ? stage.books : authors;
  const author = isFrameworkId(focus) && available.includes(focus) ? focus : available[0];
  useEffect(() => {
    if (!journey) return;
    const frame = requestAnimationFrame(() => {
      if (focus === author && stage) {
        const target = document.querySelector<HTMLElement>(chapter === "integration" ? ".jm-map article" : ".jm-reading");
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
      } else {
        document.getElementById("phil-main")?.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [journey, chapter, focus, author, stage]);
  return (
    <>
      <nav className="rs-nav" aria-label={w("Meta-reasoning sections", "元推理分区")}>
        <a href="#meta" aria-current={!journey ? "page" : undefined}>
          {w("Reasoning prompts", "推理问题")}
        </a>
        <a href="#meta/journey/solitude" aria-current={journey && chapter !== "integration" ? "page" : undefined}>
          {w("The Evolution of My Mind", "思想的演变")}
        </a>
        <a href="#meta/journey/integration" aria-current={chapter === "integration" ? "page" : undefined}>
          {w("Influence map", "影响图")}
        </a>
      </nav>
      {!journey ? (
        children
      ) : (
        <div className="jm">
          <header className="jm-heading">
            <div>
              <h1 className="serif">{w("The Evolution of My Mind", "思想的演变")}</h1>
              <p>{w("From Inherited Philosophy to Independent Thought", "从继承的哲学到独立思考")}</p>
            </div>
            <PrivateImport />
          </header>
          <nav className="jm-stages" aria-label={w("Reading chronology", "阅读顺序")}>
            {stages.map((s) => (
              <a
                key={s.id}
                href={s === stage ? "#meta/journey" : stagePath(s)}
                aria-expanded={s === stage}
                aria-controls={s === stage ? "jm-chapter" : undefined}
              >
                <Plate id={s.id} />
                <div>
                  <b className="serif">
                    <small>{s.numeral}</small>
                    {w(...s.name)}
                    <ChevronDown size={14} />
                  </b>
                  <span>{stageBooks(s, w)}</span>
                </div>
              </a>
            ))}
          </nav>
          {stage ? (
            <Chapter key={stage.id} stage={stage} author={author} />
          ) : (
            <p className="jm-hint">
              {w(
                "Open a stage to explore its readings and revise your interpretation. The reading order stays fixed.",
                "展开任一阶段查看阅读记录、修订理解。阅读顺序始终保留。",
              )}
            </p>
          )}
        </div>
      )}
    </>
  );
}
