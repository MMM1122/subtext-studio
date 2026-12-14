"use client";
import { useState } from "react";
import { useT } from "@/stores/philosophy";
import { FRAMEWORK_LIST, FRAMEWORKS, isFrameworkId } from "@/features/philosophy/content/frameworks";
import { MATRIX, DIMENSION_LABELS } from "@/features/philosophy/content/matrix";
import { MATRIX_DIMENSIONS, type MatrixDimension } from "@/features/philosophy/types";
import { principles } from "@/features/philosophy/personal/framework";
import { propositions } from "@/features/philosophy/research/problems";
import { vocabulary, references, type Concept, type Ref } from "@/features/philosophy/personal/readings";
import { comparisons, lenses } from "@/features/philosophy/personal/literature";
import { useBeliefs } from "@/lib/philosophy/hooks";
import { Select, BufferedInput } from "@/components/ui/field";
import { Panel, Note, Notes, useSheet, useGroup, useWords, Versions, type Pair } from "../research/Shared";
function Reference({ id }: { id: Ref }) {
  const [title, href] = references[id];
  return (
    <a className="rs-link" href={href} target="_blank" rel="noreferrer">
      {title} ↗
    </a>
  );
}
export function Influences() {
  const w = useWords(),
    { tl } = useT();
  const statements = useGroup("v11:principle"),
    claims = useGroup("claim"),
    beliefs = useBeliefs() ?? [],
    responses = useGroup("response");
  const [focus, set] = useState(FRAMEWORK_LIST[0].id);
  const sheet = useSheet("v11:influence:" + focus);
  const split = (accept: boolean) => {
    const list = beliefs
      .filter(
        (b) => ["belief", "value", "principle", "assumption"].includes(b.kind) && b.status === (accept ? "accepted" : "rejected"),
      )
      .map((b) => ({ text: b.text, href: "#build", source: w("Personal entry", "个人条目") }));
    for (const s of statements) {
      if (s.fields.stance !== (accept ? "accepted" : "rejected")) continue;
      const id = s.id.split(":")[2],
        entry = principles[Number(id) - 1];
      if (entry) list.push({ text: w(...entry.name), href: "#home/" + id, source: w("Principle", "原则") });
    }
    for (const c of claims) {
      if (c.fields.status !== (accept ? "accepted" : "rejected")) continue;
      const id = c.id.slice(6),
        original = propositions[Number(id) - 1];
      const text = c.fields.statement || c.fields.original || (original ? w(...original) : "");
      if (text) list.push({ text, href: "#propositions/" + id, source: w("Proposition", "命题") });
    }
    for (const entry of responses) {
      const [, dimension, id] = entry.id.split(":");
      if (
        !isFrameworkId(id) ||
        entry.fields.stance !== (accept ? "agree" : "disagree") ||
        !MATRIX_DIMENSIONS.some((k) => k === dimension)
      )
        continue;
      const key = dimension as MatrixDimension;
      list.push({
        text: tl(MATRIX[key][id].text),
        href: "/philosophy/matrix",
        source: tl(FRAMEWORKS[id].thinker) + " · " + tl(DIMENSION_LABELS[key]),
      });
    }
    return (
      <Panel title={accept ? w("Positions I endorse", "我赞同的立场") : w("Positions I reject", "我反对的立场")}>
        {!list.length ? (
          <p>{w("No positions marked here yet.", "这里还没有标记的立场。")}</p>
        ) : (
          list.map((item, i) => (
            <div key={i}>
              <small>{item.source}</small>
              <p>
                <a href={item.href} className="rs-link">
                  {item.text} ↗
                </a>
              </p>
            </div>
          ))
        )}
      </Panel>
    );
  };
  return (
    <>
      <Panel
        title={w("Personal intellectual influences", "个人思想影响图")}
        tag={w("Six influences · select one to reflect", "六位思想影响者 · 选择一位进行反思")}
      >
        <p>
          {w(
            "An influence can raise a question, inspire a practice or provoke disagreement. A connection leaves your position open.",
            "影响可能引发疑问、启发实践，也可能激起反对。建立关联不代表赞同。",
          )}
        </p>
        <a className="rs-link" href={"#meta/journey/integration/" + focus}>{w("Explore links to propositions", "审视与命题的关联")} →</a>
        <div className="pf-map">
          <div className="pf-hub serif">{w("My Philosophy", "我的思想")}</div>
          <div>
            {FRAMEWORK_LIST.map((f) => (
              <button key={f.id} aria-pressed={focus === f.id} onClick={() => set(f.id)}>
                <b>{tl(f.thinker)}</b>
                <span>{tl(f.works)}</span>
              </button>
            ))}
          </div>
        </div>
        <a className="rs-link" href={"/philosophy/library/" + focus}>
          {tl(FRAMEWORKS[focus].thinker)} · {w("Read framework", "阅读思想框架")} →
        </a>
        <Notes
          sheet={sheet}
          items={{ influence: ["What influenced me", "我受到的影响"], distance: ["What I keep at a distance", "我保留距离的部分"] }}
        />
      </Panel>
      <p className="rs-caution">
        {w(
          "These lists show only explicit choices in principles, beliefs, propositions and the main comparison matrix. Open questions and partial agreement stay in their notebooks.",
          "以下只显示原则、信念、命题及主比较矩阵中明确标记的立场。开放问题和部分赞同保留在原笔记中。",
        )}
      </p>
      <div className="rs-actions">
        <a className="rs-link" href="#propositions">
          {w("Review propositions", "审查命题")} →
        </a>
        <a className="rs-link" href="/philosophy/matrix">
          {w("Compare positions", "比较立场")} →
        </a>
      </div>
      <div className="rs-two">
        {split(true)}
        {split(false)}
      </div>
      <Panel title={w("External theories for comparison", "用于比较的外部理论")}>
        <p>
          {w(
            "Ethical egoism, relational accounts of autonomy and other analytical tools are reference points. Reading or annotating them does not add an influence or record agreement.",
            "伦理利己主义、关系自主理论及其他分析工具是比较参照。阅读和注释不会添加个人影响者，也不会记录为赞同。",
          )}
        </p>
        <a className="rs-link" href="#individualism">
          {w("Open Individualism Lab", "打开个人主义实验室")} →
        </a>
      </Panel>
    </>
  );
}
const facets: Record<"definition" | "origin" | "example" | "counter" | "tension" | "ethics", Pair> = {
  definition: ["Working definition", "工作定义"],
  origin: ["Philosophical background", "思想渊源"],
  example: ["Example", "例子"],
  counter: ["Counterexample", "反例"],
  tension: ["Internal tension", "内在张力"],
  ethics: ["Ethical implications", "伦理含义"],
};
const terms = Object.keys(vocabulary) as Concept[];
export function Concepts() {
  const [pair, set] = useState<[Concept, Concept]>(["individualism", "selfishness"]);
  const w = useWords();
  function change(side: number, next: Concept) {
    if (pair[1 - side] === next) set([pair[1], pair[0]]);
    else set(side === 0 ? [next, pair[1]] : [pair[0], next]);
  }
  return (
    <>
      <p className="rs-caution">
        {w(
          "External concepts for comparison. Individualism can include concern for others. Independent judgment can coexist with close relationships.",
          "外部概念仅供比较。个人主义可以包含对他人的关心。独立判断也可以与亲密关系共存。",
        )}
      </p>
      <div className="rs-two">
        {pair.map((key, i) => {
          const c = vocabulary[key];
          return (
            <Panel key={key} title={w(...c.name)} tag={w("Comparison", "比较") + " · " + "AB"[i]}>
              <Select
                aria-label={w("Concept", "概念") + " " + "AB"[i]}
                value={key}
                onChange={(e) => change(i, e.target.value as Concept)}
              >
                {terms.map((t) => (
                  <option key={t} value={t}>
                    {w(...vocabulary[t].name)}
                  </option>
                ))}
              </Select>
              <dl className="rs-dl">
                {(Object.keys(facets) as (keyof typeof facets)[]).map((k) => (
                  <div key={k}>
                    <dt>{w(...facets[k])}</dt>
                    <dd>{w(...c[k])}</dd>
                  </div>
                ))}
              </dl>
              <div className="rs-actions">
                {w("Compare with", "对照")}
                {c.related.map((id) => (
                  <button className="rs-link" key={id} onClick={() => change(1 - i, id as Concept)}>
                    {w(...vocabulary[id as Concept].name)}
                  </button>
                ))}
              </div>
              <Note id={"v11:concept:" + key} title={["My interpretation · " + c.name[0], "我的解读 · " + c.name[1]]} />
              <h3>{w("Reference texts", "参照文献")}</h3>
              {c.sources.map((id) => (
                <Reference key={id} id={id} />
              ))}
            </Panel>
          );
        })}
      </div>
    </>
  );
}
export function Literature() {
  const w = useWords(),
    { tl } = useT(),
    s = useSheet("v11:literature");
  return (
    <>
      <p className="rs-caution">
        {w(
          "Interpretations of fictional conduct. The characters’ decisions do not establish what the authors endorse. The third perspective is yours.",
          "以下为对虚构人物行为的解读。人物的选择不能直接代表作者认同的立场。第三栏由你撰写。",
        )}
      </p>
      <div className="rs-two">
        <div>
          <span className="phil-kicker">{w("Author-affiliated reading and academic criticism", "作者关联机构解读与学术批评")}</span>
          <div className="rs-actions">
            <Reference id="fountain" />
            <Reference id="rand" />
          </div>
        </div>
        <div>
          <span className="phil-kicker">{w("Primary text · fiction", "原作 · 小说")}</span>
          <p>
            <Reference id="moon" />
          </p>
        </div>
      </div>
      <div className="pf-comparison">
        {comparisons.map((r, i) => (
          <section key={i}>
            <h2 className="serif">
              {String(i + 1).padStart(2, "0")}　{w(...r.dimension)}
            </h2>
            <div>
              <p>
                <b>{w("Howard Roark", "霍华德·洛克")}</b>
                {w(...r.roark)}
              </p>
              <p>
                <b>{w("Charles Strickland", "查尔斯·思特里克兰德")}</b>
                {w(...r.strickland)}
              </p>
              <label className="rs-label">
                {w("My position", "我的立场")}
                <BufferedInput
                  multiline
                  rows={3}
                  aria-label={w("My position · ", "我的立场 · ") + w(...r.dimension)}
                  value={s.fields[r.dimension[0]] ?? ""}
                  onCommit={(v) => void s.save({ [r.dimension[0]]: v })}
                />
              </label>
            </div>
            <p>{w(...r.prompt)}</p>
          </section>
        ))}
      </div>
      <Versions sheet={s} labels={Object.fromEntries(comparisons.map((r) => [r.dimension[0], r.dimension]))} />
      <Panel
        title={w("Four further perspectives", "另外四个视角")}
        tag={w("Interpretive questions · the other four influences", "诠释性问题 · 其余四位思想影响者")}
      >
        {lenses.map((l) => (
          <details key={l.source}>
            <summary>{tl(FRAMEWORKS[l.source].thinker)}</summary>
            <p>{w(...l.prompt)}</p>
            <Reference id={l.source} />
            <Note id={"v11:reading:" + l.source} title={["My response", "我的回应"]} />
          </details>
        ))}
      </Panel>
    </>
  );
}
