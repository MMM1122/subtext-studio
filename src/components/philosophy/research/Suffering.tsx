"use client";
import Link from "next/link";
import { useState } from "react";
import { useT } from "@/stores/philosophy";
import { PhilPage } from "../common";
import { Position } from "../Matrix";
import { Input, Select, BufferedInput } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { MATRIX } from "@/features/philosophy/content/matrix";
import { DEBATE_BY_ID } from "@/features/philosophy/content/debates";
import { concepts } from "@/features/philosophy/research/concepts";
import { critiques } from "@/features/philosophy/research/problems";
import { readings } from "@/features/philosophy/research/readings";
import { Notes, Note, Panel, Sections, useWords, useSheet, Versions, useFragment, type Pair } from "./Shared";
import { Matrices, Temporal, Counterfactual } from "./Simulation";
import { Diagram } from "./Map";
import { newId } from "@/lib/utils/id";
export default function Suffering() {
  const w = useWords();
  return (
    <PhilPage
      wide
      kicker={w("Research study · 01", "研究专题 · 01")}
      title={w("The Construction of Suffering: Beyond Meaning", "痛苦的认知建构：超越意义")}
      intro={w(
        "Why might the same challenge bring suffering to one person and enjoyment to another?",
        "为什么同样的挑战让一个人感到痛苦，却让另一个人乐在其中？",
      )}
    >
      <Sections
        pages={{
          premise: ["Starting point", "出发点", <Premise key="a" />],
          concepts: ["Definitions", "概念定义", <Concepts key="b" />],
          map: ["Causal map", "因果图", <Diagram key="c" />],
          matrices: ["Matrices", "概念矩阵", <Matrices key="d" />],
          time: ["Experience over time", "时间体验", <Temporal key="e" />],
          contrast: ["Counterfactual", "反事实", <Counterfactual key="f" />],
          compare: ["Six readings", "六种解读", <Six key="g" />],
        }}
      />
    </PhilPage>
  );
}
function Premise() {
  const w = useWords(),
    s = useSheet("premise");
  return (
    <>
      <div className="rs-split">
        <Panel
          tag={w("Friedrich Nietzsche · Genealogy III §28", "尼采 ·《道德谱系学》第三篇第28节")}
          title={w("The meaning of suffering", "痛苦的意义")}
        >
          <p className="rs-lead">
            {w(
              "Nietzsche asks what made suffering intolerable. He proposes that people can endure or even seek it when an interpretation gives it a purpose.",
              "尼采追问是什么使痛苦难以忍受。他提出，当一种解释使痛苦具有目的时，人可能承受甚至追求痛苦。",
            )}
          </p>
          <p>
            {w(
              "The ascetic ideal answered the demand for a reason. By directing blame inward it could preserve the will while intensifying guilt. Explaining endurance leaves open whether the cost is justified or could be avoided.",
              "禁欲理想回应了对理由的渴求。它把责备引向自身，可能在维系意志的同时加深内疚。解释忍耐仍未回答代价是否合理、是否可以避免。",
            )}
          </p>
          <div className="rs-actions">
            <a className="rs-link" href="https://www.gutenberg.org/files/52319/52319-h/52319-h.htm" target="_blank" rel="noreferrer">
              {w("Read the Third Essay", "阅读第三篇")} ↗
            </a>
            <Link className="rs-link" href="/philosophy/library/nietzsche">
              {w("Nietzsche in context", "尼采的思想背景")} →
            </Link>
          </div>
        </Panel>
        <div className="rs-plate">
          <svg viewBox="0 0 320 114" role="img" aria-label={w("One task, two illustrative trajectories", "一个任务，两条示意路径")}>
            {Array.from({ length: 10 }, (_, i) => (
              <path
                key={i}
                d={
                  "M20 57 C100 57 150 " +
                  (20 + i * 4) +
                  " 300 " +
                  (16 + i * 2) +
                  " M20 57 C100 57 180 " +
                  (104 - i * 3) +
                  " 300 " +
                  (100 - i * 2)
                }
                fill="none"
                stroke="currentColor"
                opacity={0.25 + i * 0.065}
              />
            ))}
            <circle cx="20" cy="57" r="5" fill="currentColor" />
          </svg>
          <h2 className="serif">{w("One problem, two solvers", "一道题，两种体验")}</h2>
          <p>
            {w(
              "Both work hard on the same proof. A feels trapped. B enjoys searching. Does the observer’s label describe either person?",
              "两人都费力证明同一命题。甲感到受困，乙享受探索。旁人的标签能描述谁？",
            )}
          </p>
          <a href="#matrices">{w("Compare the scenarios", "比较情境")} →</a>
        </div>
      </div>
      <Panel
        title={w("Challenging Nietzsche’s premise", "质疑尼采的前提")}
        tag={w("User propositions · open to challenge", "用户提出的命题 · 有待检验")}
      >
        {critiques.map(([p, q], i) => (
          <details key={i}>
            <summary>
              {String(i + 1).padStart(2, "0")}　{w(...p)}
            </summary>
            <p>{w(...q)}</p>
            <Notes sheet={s} items={{ ["objection" + i]: ["My counterexample", "我的反例"] }} rows={2} />
          </details>
        ))}
        <Link href="/philosophy/builder#propositions" className="rs-link">
          {w("Develop a proposition", "完善命题")} →
        </Link>
      </Panel>
      <Panel title={w("Separate five questions", "区分五个问题")}>
        <Notes
          sheet={s}
          items={{
            exists: ["Is suffering experienced?", "是否感到痛苦？"],
            meaning: ["Is meaning attributed to it?", "它被赋予意义吗？"],
            worth: ["Is it worth enduring?", "它值得承受吗？"],
            seek: ["Is suffering the aim?", "痛苦本身是目标吗？"],
            byproduct: ["Is it incidental to a different aim?", "它是否伴随另一种追求？"],
          }}
        />
      </Panel>
    </>
  );
}
type ConceptId = keyof typeof concepts;
function Concepts() {
  const w = useWords(),
    [q, set] = useState(""),
    frag = useFragment().split("/")[1];
  const ids = (Object.keys(concepts) as ConceptId[]).filter(
    (k) =>
      concepts[k].name.join(" ").toLowerCase().includes(q.trim().toLowerCase()) ||
      concepts[k].definition.join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  const id = ids.includes(frag as ConceptId) ? (frag as ConceptId) : ids[0];
  return (
    <>
      <p className="rs-caution">
        {w(
          "Keep bodily sensation, the person’s psychological report and social attribution separate. An outside label cannot establish what a person experiences.",
          "区分身体感受、当事人的心理报告与社会归因。外部标签不能证明个人体验。",
        )}
      </p>
      <div className="rs-catalog">
        <aside>
          <Input
            aria-label={w("Search concepts", "搜索概念")}
            placeholder={w("Search concepts", "搜索概念")}
            value={q}
            onChange={(e) => set(e.target.value)}
          />
          <nav>
            {ids.map((k) => (
              <a key={k} aria-current={id === k ? "page" : undefined} href={"#concepts/" + k}>
                {w(...concepts[k].name)}
              </a>
            ))}
          </nav>
        </aside>
        {id ? <Definition key={id} id={id} clear={() => set("")} /> : <p>{w("No matching concepts.", "未找到相符概念。")}</p>}
      </div>
    </>
  );
}
function Definition({ id, clear }: { id: ConceptId; clear: () => void }) {
  const c = concepts[id],
    s = useSheet("definition:" + id),
    w = useWords();
  const terms: Record<string, Pair> = {
    philosophy: ["Philosophical lens", "哲学视角"],
    cognition: ["Cognitive hypothesis", "认知假设"],
    example: ["Example", "例子"],
    contrast: ["Counterexample", "反例"],
    probe: ["Proposed operational measure", "建议操作化测量"],
    limit: ["Measurement limit", "测量局限"],
  };
  const initial = { English: c.definition[0], 中文: c.definition[1] };
  const alternatives = Object.keys(s.fields).filter((k) => k.startsWith("alternative-"));
  return (
    <Panel title={c.name.join(" · ")} tag={w("Working definition", "工作定义")}>
      {Object.entries(initial).map(([k, v]) => (
        <label className="rs-label" key={k}>
          {k}
          <BufferedInput multiline rows={2} value={s.fields[k] ?? v} aria-label={k} onCommit={(t) => void s.save({ [k]: t })} />
        </label>
      ))}
      <dl className="rs-dl">
        {Object.entries(terms).map(([k, p]) => (
          <div key={k}>
            <dt>{w(...p)}</dt>
            <dd>{w(...c[k as keyof typeof terms & ("philosophy" | "cognition" | "example" | "contrast" | "probe" | "limit")])}</dd>
          </div>
        ))}
      </dl>
      <div className="rs-actions">
        <a className="rs-link" onClick={clear} href={"#concepts/" + c.related}>
          {w("Related", "相关概念")} · {w(...concepts[c.related as ConceptId].name)} →
        </a>
        <Link href={"/philosophy/sources#papers/" + c.source} className="rs-link">
          {w("Background reading", "背景文献")} ↗
        </Link>
      </div>
      <Notes
        sheet={s}
        items={{
          operation: ["My operational definition", "我的操作性定义"],
          limits: ["Alternative test and limitations", "备选检验与局限"],
        }}
      />
      {alternatives.map((k, i) => (
        <Notes key={k} sheet={s} items={{ [k]: ["Competing definition " + (i + 1), "竞争定义 " + (i + 1)] }} />
      ))}
      <Button onClick={() => void s.save({ ["alternative-" + newId()]: "" })}>{w("Add competing definition", "添加竞争定义")}</Button>
      <Versions sheet={s} initial={initial} />
    </Panel>
  );
}
const readingsByQuestion = [
  MATRIX.suffering,
  "desire-pain",
  "suffering-growth",
  readings(
    "Understanding striving may quiet it without giving it a purpose.|理解追逐可能使它平息，无须赋予目的。",
    "An interpretation can sustain the will at a cost.|解释可能以代价维持意志。",
    "Remove needless demands before seeking reasons.|寻找理由前先去除多余要求。",
    "Revolt can proceed without ultimate meaning.|反抗不需要终极意义。",
    "Roark aims at a building, not redeeming pain.|洛克要建造而非救赎痛苦。",
    "The narrator fashions a story after the harm.|伤害发生后，叙述者才编织故事。",
  ),
  readings(
    "Immersion may quiet wanting.|沉浸可能平息欲望。",
    "Resistance can become material for a loved craft.|阻力可成为热爱之事的素材。",
    "Attending to nature can turn work into observation.|关注自然能让劳动变成观察。",
    "Attention can change how repetition is lived.|专注可以改变重复的体验。",
    "A design problem can absorb Roark.|设计难题可以吸引洛克。",
    "Absorption might also be compulsion.|投入也可能是强迫。",
  ),
  MATRIX.interest,
  "ambition-peace",
  readings(
    "Compassion resists avoidable harm.|同情反对可避免的伤害。",
    "Ask whose interests the ideal serves.|追问理想服务于谁。",
    "Count the life surrendered to a goal.|计算目标消耗的生命。",
    "An ultimate promise cannot erase present harm.|终极承诺不能抹去当下伤害。",
    "Integrity raises the issue of others’ consent.|正直引出他人同意的问题。",
    "Artistic success cannot restore abandoned relationships.|艺术成功无法修复被弃关系。",
  ),
  readings(
    "Relief may alternate with wanting.|解脱可与欲望交替。",
    "Delight in struggle could include a setback.|享受斗争可包含受挫。",
    "A failed harvest may still teach.|歉收仍能教人。",
    "Lucidity and joy may accompany a repeated failure.|清醒与喜悦可伴随反复失败。",
    "A rejected design may remain a joy to create.|被拒的设计仍有创造乐趣。",
    "Artistic satisfaction and anguish can be narrated together.|艺术满足与苦恼可共同呈现。",
  ),
  readings(
    "Relieve another’s distress and loosen craving.|减轻他人困苦，松开欲望。",
    "Question imposed pain and test chosen resistance.|质疑强加的痛苦，检验自选的阻力。",
    "Eliminate costs of conformity first.|先消除从众的代价。",
    "Face limits while resisting preventable injury.|面对限度，同时反抗可预防伤害。",
    "Weigh costs against independently chosen ends.|对照自选目的权衡代价。",
    "Ask who must pay for the artist’s freedom.|追问谁为艺术家的自由付费。",
  ),
] as const;
const comparison: Pair[] = [
  ["What counts as suffering?", "何为痛苦？"],
  ["Is desire painful?", "欲望本身痛苦吗？"],
  ["Must growth involve suffering?", "成长必须经历痛苦吗？"],
  ["Must suffering mean something?", "痛苦需要意义吗？"],
  ["Can interest transform difficulty?", "兴趣能改变困难体验吗？"],
  ["Can curiosity alone justify action?", "好奇本身能为行动提供理由吗？"],
  ["Can ambition coexist with peace?", "雄心与平静能并存吗？"],
  ["Can meaning justify unnecessary harm?", "意义能使多余的伤害合理吗？"],
  ["Can enjoyment coexist with frustration?", "愉悦与挫败能共存吗？"],
  ["Accept, transform or eliminate?", "何时接受、转化或消除痛苦？"],
];
function Six() {
  const w = useWords(),
    { tl } = useT(),
    [i, set] = useState(0),
    row = readingsByQuestion[i];
  return (
    <Panel
      title={w("Comparative philosophy of suffering", "痛苦的比较哲学")}
      tag={w("Interpretive extensions · fictional lenses included", "延伸诠释 · 包含虚构人物视角")}
    >
      <Select aria-label={w("Question", "问题")} value={i} onChange={(e) => set(Number(e.target.value))}>
        {comparison.map((p, j) => (
          <option key={j} value={j}>
            {w(...p)}
          </option>
        ))}
      </Select>
      <div className="rs-scroll">
        <table className="rs-wide">
          <thead>
            <tr>
              {FRAMEWORK_LIST.map((f) => (
                <th key={f.id}>{tl(f.thinker)}</th>
              ))}
              <th>{w("My philosophy", "我的思想")}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {FRAMEWORK_LIST.map((f) => (
                <td key={f.id}>
                  {tl(typeof row === "string" ? DEBATE_BY_ID[row].positions[f.id].position : row[f.id].text)}
                  <Position id={"suffering" + i + ":" + f.id} />
                </td>
              ))}
              <td>
                <Note id={"suffering-answer:" + i} title={comparison[i]} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
