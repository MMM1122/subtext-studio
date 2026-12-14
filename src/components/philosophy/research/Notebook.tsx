"use client";

import { Challenge } from "../personal/Framework";
import { useState } from "react";
import { Input, Select, BufferedInput } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { useReflections } from "@/lib/philosophy/hooks";
import { writeSheet } from "@/lib/philosophy/research";
import { newId } from "@/lib/utils/id";
import { propositions, questions, meta } from "@/features/philosophy/research/problems";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { papers } from "@/features/philosophy/research/papers";
import { useT } from "@/stores/philosophy";
import { useFragment, useGroup, useSheet, useWords, Panel, Notes, Options, Versions, type Pair, type SheetState } from "./Shared";
const status: Record<string, Pair> = {
  proposed: ["Proposed", "提出"],
  investigating: ["Under investigation", "研究中"],
  accepted: ["Accepted", "接受"],
  partial: ["Partially accepted", "部分接受"],
  rejected: ["Rejected", "拒绝"],
  revised: ["Revised", "已修订"],
  unresolved: ["Unresolved", "未解决"],
};
const priority: Record<string, Pair> = { normal: ["Normal", "普通"], high: ["High", "高"], later: ["Later", "稍后"] };
const fields: Record<string, Pair> = {
  definitions: ["Definitions", "定义"],
  assumptions: ["Assumptions", "假设"],
  support: ["Supporting arguments", "支持论证"],
  counter: ["Counterarguments", "反驳"],
  examples: ["Counterexamples", "反例"],
  concepts: ["Related concepts", "关联概念"],
  evidence: ["Empirical evidence and sources", "实证证据与来源"],
  alternatives: ["Alternative models", "其他模型"],
  implications: ["Implications", "推论"],
  revision: ["Revised statement", "修订表述"],
  uncertainty: ["Remaining uncertainty", "剩余不确定性"],
};
function Links({ sheet }: { sheet: SheetState }) {
  const w = useWords(),
    { tl } = useT(),
    [link, set] = useState("");
  const refs = useReflections() ?? [];
  const ownQ = useGroup("rq"),
    ownP = useGroup("claim");
  const options: Record<string, [string, string]> = {
    constrained: [w("Constrained Utility Model","约束效用模型"),"modeling#constrained"],
    responsibility: [w("Responsibility Audit","责任审查"),"builder#responsibility"],
    literature: [w("Comparative Literature","比较文学"),"builder#literature"],
    model: [w("Mathematical model", "数学模型"), "modeling#functions"],
    utility: [w("Utility model", "效用模型"), "modeling#utility"],
    experiment: [w("Experiment", "实验"), "research#experiment"],
    definitions: [w("Concepts", "概念"), "suffering#concepts"],
    map: [w("Causal diagram", "因果图"), "suffering#map"],
  };
  const studies = useGroup("experiment");
  for (const entry of studies) {
    const id = entry.id.slice("experiment:".length);
    const statement = ownQ.find((q) => q.id === "rq:" + id)?.fields.statement || w(...(questions[Number(id) - 1] ?? questions[0]));
    options["study" + id] = [w("Study", "实验") + " · " + statement, "research#experiment/" + id];
  }
  for (const f of FRAMEWORK_LIST) options[f.id] = [tl(f.works), "library/" + f.id];
  for (const p of papers) options[p.id] = [p.title, "sources#papers/" + p.id];
  for (const r of refs) options["r" + r.id] = [w("Reflection", "反思") + " · " + r.title, "reconstruction#reflections/" + r.id];
  function group(prefix: string, base: string, initial: readonly Pair[], own: typeof ownQ) {
    const items = new Map(initial.map((p, i) => [String(i + 1), w(...p)]));
    for (const row of own) if (row.fields.statement) items.set(row.id.split(":")[1], row.fields.statement);
    for (const [id, v] of items) if (sheet.id !== prefix + ":" + id) options[prefix + id] = [v, base + "/" + id];
  }
  group("rq", "research#questions", questions, ownQ);
  group("claim", "builder#propositions", propositions, ownP);
  return (
    <div className="rs-stack">
      <div className="flex gap-2">
        <Select className="min-w-0" aria-label={w("Related material", "关联资料")} value={link} onChange={(e) => set(e.target.value)}>
          <option value="">{w("Link a reading, model, question or reflection…", "关联阅读、模型、问题或反思…")}</option>
          {Object.entries(options).map(([k, [title]]) => (
            <option key={k} value={k}>
              {title}
            </option>
          ))}
        </Select>
        <Button
          disabled={!link}
          onClick={() => {
            void sheet.save({ ["link-" + link]: "yes" });
            set("");
          }}
        >
          {w("Link", "关联")}
        </Button>
      </div>
      {Object.entries(options)
        .filter(([id]) => sheet.fields["link-" + id] === "yes")
        .map(([id, [title, url]]) => (
          <div className="flex justify-between gap-2" key={id}>
            <a
              className="rs-link"
              href={
                url.startsWith((sheet.id.startsWith("rq:") ? "research" : "builder") + "#")
                  ? url.slice(url.indexOf("#"))
                  : "/philosophy/" + url
              }
            >
              {title} ↗
            </a>
            <Button size="sm" onClick={() => void sheet.save({ ["link-" + id]: "" })}>
              {w("Unlink", "解除")}
            </Button>
          </div>
        ))}
    </div>
  );
}
export function Notebook({ claims = false }: { claims?: boolean }) {
  const w = useWords(),
    group = claims ? "claim" : "rq",
    route = claims ? "propositions" : "questions",
    prefix = claims ? "P" : "RQ";
  const [text, set] = useState(""),
    [q, search] = useState(""),
    [filter, setFilter] = useState("");
  const hash = useFragment().split("/")[1];
  const rows = useGroup(group);
  const initial = claims ? propositions : questions;
  const list = new Map(initial.map((p, i) => [String(i + 1), w(...p)]));
  for (const row of rows) {
    const key = row.id.slice(group.length + 1);
    if (!list.has(key)) list.set(key, row.fields.original || row.fields.statement || "");
  }
  const entries = Array.from(list, ([id, original]) => {
    const f = rows.find((row) => row.id === group + ":" + id)?.fields ?? {};
    return {
      id,
      original,
      label: f.statement || original,
      rank: Object.hasOwn(priority, f.priority) ? f.priority : "normal",
      state: Object.hasOwn(status, f.status) ? f.status : "proposed",
    };
  })
    .filter(
      (r) =>
        (!filter || (claims ? r.state : r.rank) === filter) && (r.label + r.original).toLowerCase().includes(q.trim().toLowerCase()),
    )
    .sort((a, b) => (claims ? 0 : ["high", "normal", "later"].indexOf(a.rank) - ["high", "normal", "later"].indexOf(b.rank)));
  const current = entries.find((e) => e.id === hash) ?? entries[0];
  const s = useSheet(group + ":" + (current?.id ?? "none"));
  const number = (key: string) => prefix + (key.length < 4 ? key.padStart(claims ? 3 : 1, "0") : "+");
  const history = useGroup("version:" + s.id).sort((a, b) => a.updatedAt - b.updatedAt);
  return (
    <div className="rs rs-stack">
      <form
        className="flex gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!text.trim()) return;
          const id = newId();
          await writeSheet(group + ":" + id, { statement: text, original: text });
          set("");
          search("");
          setFilter("");
          window.location.hash = route + "/" + id;
        }}
      >
        <Input
          className="min-w-0"
          aria-label={w("New entry", "新条目")}
          value={text}
          onChange={(e) => set(e.target.value)}
          placeholder={claims ? w("New proposition", "新命题") : w("New research question", "新研究问题")}
        />
        <Button type="submit" variant="primary" disabled={!text.trim()}>
          {w("Create", "创建")}
        </Button>
      </form>
      <div className="rs-catalog">
        <aside>
          <Input
            value={q}
            onChange={(e) => search(e.target.value)}
            aria-label={w("Search notebook", "搜索笔记")}
            placeholder={w("Search notebook", "搜索笔记")}
          />
          <Select aria-label={w("Filter entries", "筛选条目")} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">{w("All entries", "所有条目")}</option>
            {Object.entries(claims ? status : priority).map(([k, v]) => (
              <option key={k} value={k}>
                {w(...v)}
              </option>
            ))}
          </Select>
          <nav>
            {entries.map((e) => (
              <a key={e.id} href={"#" + route + "/" + e.id} aria-current={current?.id === e.id ? "page" : undefined}>
                <small>
                  {number(e.id)} · {w(...((claims ? status[e.state] : priority[e.rank]) ?? status.proposed))}
                </small>
                {e.label}
              </a>
            ))}
          </nav>
        </aside>
        {current ? (
          <Panel
            key={s.id}
            title={current.original}
            tag={
              number(current.id) +
              " · " +
              (claims ? w("User proposition · original", "用户命题 · 原始表述") : w("Research question", "研究问题"))
            }
          >
            <label className="rs-label">
              {w("Working statement", "当前表述")}
              <BufferedInput
                multiline
                rows={2}
                aria-label={w("Working statement", "当前表述")}
                value={s.fields.statement ?? current.original}
                onCommit={(v) => void s.save({ statement: v })}
              />
            </label>
            <div className="rs-two">
              <Options sheet={s} name="status" title={["Status", "状态"]} choices={status} />
              {!claims && <Options sheet={s} name="priority" title={["Priority", "优先级"]} choices={priority} />}
            </div>
            {claims&&<Challenge id={current.id}/>}
            <Links sheet={s} />
            <Notes
              sheet={s}
              items={
                claims
                  ? fields
                  : {
                      prediction: ["Falsifiable prediction", "可证伪预测"],
                      alternative: ["Rival mechanism", "竞争机制"],
                      evidence: ["Evidence required", "所需证据"],
                      revision: ["Revision", "修订"],
                    }
              }
            />
            {history.length > 0 && (
              <div className="rs-actions">
                {history.map((h, i) => (
                  <span className="rs-chip" key={h.id}>
                    v{i + 1} · {w(...(Object.hasOwn(status, h.fields.status) ? status[h.fields.status] : status.proposed))} →
                  </span>
                ))}
                <b>{w(...(status[current.state] ?? status.proposed))}</b>
              </div>
            )}
            <Versions sheet={s} initial={{ statement: current.label, status: current.state }} labels={fields} />
            {!claims && (
              <a className="rs-link" href={"#experiment/" + current.id}>
                {w("Use this question in the study", "用于实验设计")} →
              </a>
            )}
          </Panel>
        ) : (
          <p>{w("No matching entries.", "暂无匹配条目。")}</p>
        )}
      </div>
    </div>
  );
}
export function Meta() {
  const w = useWords();
  const [i, set] = useState(0);
  const s = useSheet("meta:" + i);
  return (
    <Panel title={w("Reasoning about reasoning", "元推理")}>
      <Select value={i} aria-label={w("Prompt", "提示问题")} onChange={(e) => set(Number(e.target.value))}>
        {meta.map((p, i) => (
          <option key={i} value={i}>
            {w(...p)}
          </option>
        ))}
      </Select>
      <Notes
        sheet={s}
        items={{
          first: ["First order · How should I act under these values?", "一阶 · 在这些价值观下该如何行动？"],
          second: ["Second order · How were these values constructed?", "二阶 · 这些价值观如何形成？"],
          meta: ["Meta · Should I reason from these values at all?", "元推理 · 我是否应该使用这些价值观？"],
          assumption: ["Hidden assumption", "隐含假设"],
          revision: ["Revised premise", "修订前提"],
        }}
      />
      <Versions sheet={s} />
    </Panel>
  );
}
