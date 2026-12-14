"use client";
import { useState } from "react";
import { ArrowUpRight, Scale, Compass, BookOpen, ChartScatter, Waypoints, NotebookPen, ArrowRight } from "lucide-react";
import { frameworkTitle, principles, manifesto, reviewQuestions, type Text } from "@/features/philosophy/personal/framework";
import { challenges } from "@/features/philosophy/personal/criticism";
import { originalPropositions, propositions } from "@/features/philosophy/research/problems";
import { BufferedInput } from "@/components/ui/field";
import { Notes, Options, Panel, useFragment, useGroup, useSheet, useWords, Versions } from "../research/Shared";
import { useT } from "@/stores/philosophy";
const tools = [
  ["individualism", "Individualism Lab", "个人主义实验室", Waypoints],
  ["pursuit", "Rational Self-Pursuit", "理性自我追求", Compass],
  ["responsibility", "Responsibility Audit", "责任审查", Scale],
  ["ethics", "Ethical Decision Sandbox", "伦理决策沙盘", NotebookPen],
  ["literature", "Comparative Literature", "比较文学", BookOpen],
  ["/philosophy/modeling#constrained", "Constrained Utility Model", "约束效用模型", ChartScatter],
] as const;
export function ToolLinks({ current }: { current: string }) {
  const w = useWords();
  return (
    <nav className="pf-tools" aria-label={w("Personal workspaces", "个人工作区")}>
      {tools.map(([id, en, zh, Icon]) => (
        <a key={id} aria-current={current === id ? "page" : undefined} href={id.startsWith("/") ? id : "#" + id}>
          <Icon size={18} />
          {w(en, zh)}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </nav>
  );
}
function point(i: number, r = 101) {
  const theta = (i * Math.PI * 2) / 9;
  return [140 + Math.sin(theta) * r, 140 - Math.cos(theta) * r].map((x) => Math.round(x * 100) / 100);
}
function Orbit({ index }: { index: number }) {
  return (
    <svg className="pf-orbit" viewBox="0 0 280 280" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth=".7">
      {[48, 90, 101, 115, 120].map((r) => (
        <circle key={r} cx="140" cy="140" r={r} opacity={r === 101 ? 1 : 0.42} />
      ))}
      {Array.from({ length: 72 }, (_, i) => (
        <path key={i} d={"M" + point(i / 8, 114) + " L" + point(i / 8, i % 8 ? 119 : 128)} />
      ))}
      {principles.map(({ related }, i) => (
        <g key={i}>
          <circle cx={point(i, 51)[0]} cy={point(i, 51)[1]} r="51" opacity=".46" />
          {related.map((j) => (
            <path
              key={j}
              d={"M" + point(i) + "L" + point(j - 1)}
              opacity={i === index ? 0.98 : 0.15}
              strokeWidth={i === index ? 1.6 : 0.55}
            />
          ))}
        </g>
      ))}
      {principles.map((_, i) => (
        <circle key={i} cx={point(i)[0]} cy={point(i)[1]} r={index === i ? 7 : 4.5} fill={index === i ? "#ffebbc" : "#243d32"} />
      ))}
      <circle cx="140" cy="140" r="5" fill="currentColor" />
    </svg>
  );
}
export function Home() {
  const w = useWords(),
    requested = Number(useFragment().split("/")[1]) - 1;
  const index = Number.isInteger(requested) && requested >= 0 && requested < principles.length ? requested : 0;
  const p = principles[index];
  const s = useSheet("v11:principle:" + (index + 1));
  return (
    <>
      <header className="pf-front">
        <div>
          <span className="pf-kicker">{w("My Philosophy · V1.1", "我的思想 · V1.1")}</span>
          <h1 className="serif">{w(...frameworkTitle)}</h1>
          <p>
            {w("An evolving personal position, open to criticism and revision.", "一份持续发展的个人哲学立场，向质疑与修订开放。")}
          </p>
          <div className="rs-actions">
            <a href="#manifesto">
              {w("Read the manifesto", "阅读宣言")} <ArrowRight size={15} />
            </a>
            <a href="#meta/journey/solitude">{w("The Evolution of My Mind", "思想的演变")}</a>
            <a href="#evolution">{w("Compare V1.0 and V1.1", "对比 V1.0 和 V1.1")}</a>
          </div>
        </div>
        <Orbit index={index} />
      </header>
      <ToolLinks current="home" />
      <section className="pf-principles">
        <div>
          <h2 className="serif">{w("Nine principles", "九项原则")}</h2>
          {principles.map((q, i) => (
            <a key={i} aria-current={index === i ? "true" : undefined} href={"#home/" + (i + 1)}>
              <small>0{i + 1}</small>
              {w(...q.name)}
            </a>
          ))}
        </div>
        <Panel title={w(...p.name)} tag={w("Principle", "原则") + " · 0" + (index + 1)}>
          <div>
            <div className="text-xs text-muted mb-1">{w("Suggested interpretation", "解读参考")}</div>
            <p className="rs-lead">{w(...p.reading)}</p>
          </div>
          <p className="pf-question serif">{w(...p.question)}</p>
          <div className="rs-actions">
            <span>{w("Connected to", "关联原则")}</span>
            {p.related.map((n) => (
              <a className="rs-link" key={n} href={"#home/" + n}>
                {w(...principles[n - 1].name)}
              </a>
            ))}
          </div>
          <a className="rs-link" href={"#propositions/" + p.claim}>
            {w("Examine proposition", "审视命题")} P{String(p.claim).padStart(3, "0")} →
          </a>
          <Options
            sheet={s}
            name="stance"
            title={["My position on this principle", "我对这项原则的立场"]}
            choices={{
              open: ["Open", "待定"],
              accepted: ["Endorse", "赞同"],
              rejected: ["Reject", "反对"],
              revising: ["Under revision", "修订中"],
            }}
          />
          <Notes sheet={s} items={{ reading: ["My interpretation", "我的解读"] }} rows={2} />
        </Panel>
      </section>
    </>
  );
}
export function Manifesto() {
  const { lang } = useT(),
    w = useWords(),
    s = useSheet("v11:manifesto");
  const versions = Object.fromEntries(["en", "zh"].map((l, i) => [l, manifesto.map((p) => p[i]).join("\n\n")]));
  return (
    <Panel title={w(...frameworkTitle)} tag={w("Personal manifesto · V1.1", "个人宣言 · V1.1")}>
      <article className="pf-manifesto serif">
        {manifesto.map((p, i) => (
          <p key={i}>{w(...p)}</p>
        ))}
      </article>
      <p className="rs-caution">
        {w(
          "This is the supplied personal position. Keep a private draft below in either language. Changes leave the original intact.",
          "上方为提供的个人立场。下方可分别撰写中英文私人草稿，原文将保留。",
        )}
      </p>
      <label className="rs-label">
        {w("Private draft", "私人草稿")}
        <BufferedInput
          key={lang}
          multiline
          rows={14}
          aria-label={w("Private draft", "私人草稿")}
          value={s.fields[lang] ?? versions[lang]}
          onCommit={(v) => void s.save({ [lang]: v })}
        />
      </label>
      <Versions sheet={s} initial={versions} labels={{ en: ["English", "英文"], zh: ["Chinese", "中文"] }} />
      <a className="rs-link" href="#evolution">
        {w("Compare the two editions", "比较两版思想")} →
      </a>
    </Panel>
  );
}
export function Evolution() {
  const w = useWords(),
    rows = useGroup("claim");
  const [only, set] = useState(false);
  return (
    <Panel tag={w("Edition history · personal propositions", "版本沿革 · 个人命题")} title={w("From V1.0 to V1.1", "从 V1.0 到 V1.1")}>
      <div className="rs-two pf-editions">
        <div>
          <h3>V1.0 · P001–006</h3>
          <p>
            {w("Six propositions distinguish suffering, effort, discovery and motivation.", "六条命题区分痛苦、努力、发现与动机。")}
          </p>
        </div>
        <div>
          <h3>V1.1 · P001–016</h3>
          <p>
            {w(
              "Retains all six and adds ten on self-direction, accountability and peace. Nine principles and a manifesto connect them.",
              "保留全部六条，并增加十条关于自主、责任与平静的命题。九项原则与宣言将其相连。",
            )}
          </p>
        </div>
      </div>
      <p>
        {w(
          "Compare the supplied texts below. Private revisions appear separately. Named belief snapshots remain under Versions & comparison.",
          "下方比较提供的原始文本，私人修订另列。已命名的信念快照保留在「版本与比较」中。",
        )}
      </p>
      <label>
        <input type="checkbox" checked={only} onChange={(e) => set(e.target.checked)} /> {w("Show additions only", "仅显示新增内容")}
      </label>
      <div className="rs-scroll">
        <table className="pf-diff">
          <thead>
            <tr>
              <th>{w("Open", "打开")}</th>
              <th>V1.0</th>
              <th>V1.1</th>
            </tr>
          </thead>
          <tbody>
            {propositions.map((p, i) => {
              const added = i >= originalPropositions.length,
                edit = rows.find((x) => x.id === "claim:" + (i + 1))?.fields;
              if (only && !added) return null;
              return (
                <tr key={i} className={added ? "rs-change" : ""}>
                  <th>
                    <a className="rs-link" href={"#propositions/" + (i + 1)}>
                      P{String(i + 1).padStart(3, "0")}
                    </a>
                  </th>
                  <td>{added ? "—" : w(...p)}</td>
                  <td>
                    {added ? (
                      <>
                        <b>{w("Added", "新增")} · </b>
                        {w(...p)}
                      </>
                    ) : (
                      w("Retained unchanged", "原文保留")
                    )}
                    {(edit?.revision || edit?.statement) && (
                      <p>
                        <b>{w("Working revision", "工作修订")} · </b>
                        {edit.revision || edit.statement}
                      </p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="rs-actions">
        <a href="#history" className="rs-link">
          {w("Saved belief history", "已保存的信念历史")}
        </a>
        <a href="#manifesto" className="rs-link">
          {w("V1.1 manifesto", "V1.1 宣言")} →
        </a>
      </div>
    </Panel>
  );
}
export function Challenge({ id }: { id: string }) {
  const w = useWords(),
    q = challenges[Number(id) - 1];
  if (!q) return null;
  return (
    <details className="pf-critique">
      <summary>
        {w("Critical review", "批判性审查")} · {Number(id) < 7 ? "V1.0" : "V1.1"}
      </summary>
      <p>
        {w(
          "Editorial prompts for a personal proposition. The response and revision are yours.",
          "针对个人命题的编辑提示。由你自行回应与修订。",
        )}
      </p>
      <dl className="rs-dl">
        {(
          [
            [["Strongest objection", "最强反驳"], q.objection],
            [["Alternative explanation", "替代解释"], q.rival],
            [["Boundary condition", "适用边界"], q.boundary],
            [["Revision prompt", "修订提示"], q.revision],
          ] as [Text, Text][]
        ).map(([k, x]) => (
          <div key={k[0]}>
            <dt>{w(...k)}</dt>
            <dd>{w(...x)}</dd>
          </div>
        ))}
      </dl>
      <a href={"/philosophy/research#questions/" + q.question} className="rs-link">
        RQ{q.question} ↗
      </a>
    </details>
  );
}
export function Review() {
  const w = useWords();
  return (
    <Panel title={w("Critical philosophy review", "哲学批判性审查")} tag={w("V1.1 · ten open questions", "V1.1 · 十个开放问题")}>
      <p>
        {w(
          "Open a question to investigate it in Research Design. Open a proposition to test its strongest objection and revise your position.",
          "在研究设计中探究问题，或打开命题，检验最强反驳并修订立场。",
        )}
      </p>
      {reviewQuestions.map((q, i) => (
        <div key={i} className="pf-review">
          <a className="rs-link" href={"/philosophy/research#questions/" + (11 + i)}>
            RQ{11 + i} · {w(...q)}
          </a>
          <a className="rs-link" href={"#propositions/" + [9, 9, 14, 8, 13, 10, 12, 15, 16, 11][i]}>
            {w("Examine claim", "查看命题")} →
          </a>
        </div>
      ))}
    </Panel>
  );
}
