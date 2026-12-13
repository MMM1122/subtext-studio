"use client";
import { useState } from "react";
import Link from "next/link";
import { Input, Select } from "@/components/ui/field";
import { papers, facets, types } from "@/features/philosophy/research/papers";
import { useWords, useFragment, Panel, Note } from "./Shared";
export function Papers() {
  const w = useWords(),
    [filter, setFilter] = useState(""),
    [q, search] = useState(""),
    id = useFragment().split("/")[1];
  const list = papers.filter(
    (p) =>
      (!filter || p.type === filter) &&
      [p.title, p.cite, ...p.details.flat()].join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  const p = list.find((x) => x.id === id) ?? list[0];
  return (
    <div className="rs-catalog">
      <aside>
        <Input
          aria-label={w("Search research", "搜索研究")}
          value={q}
          onChange={(e) => search(e.target.value)}
          placeholder={w("Author, topic or title", "作者、主题或标题")}
        />
        <Select aria-label={w("Reading type", "阅读类型")} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">{w("All readings", "全部阅读")}</option>
          {Object.entries(types).map(([k, v]) => (
            <option key={k} value={k}>
              {w(...v)}
            </option>
          ))}
        </Select>
        <nav>
          {list.map((r) => (
            <a key={r.id} href={"#papers/" + r.id} aria-current={p?.id === r.id ? "page" : undefined}>
              <small>{w(...types[r.type])}</small>
              {r.title}
            </a>
          ))}
        </nav>
      </aside>
      {p ? (
        <Panel title={p.title} tag={w(...types[p.type])}>
          <p>{p.cite}</p>
          <div className="rs-actions">
            <a className="rs-link" target="_blank" rel="noreferrer" href={p.url}>
              {w("Source record", "文献来源")} ↗
            </a>
            <Link className="rs-link" href={"/philosophy/suffering#concepts/" + p.concept}>
              {w("Explore the related concept", "查看相关概念")} →
            </Link>
          </div>
          <p className="rs-caution">
            {w(
              "Study notes in the lab’s own words. Assumptions, objections, applications and questions are interpretive prompts.",
              "实验室原创阅读笔记。假设、反驳、应用与问题均为诠释提示。",
            )}
          </p>
          <dl className="rs-dl">
            {facets.map((v, i) => (
              <div key={i}>
                <dt>{w(...v)}</dt>
                <dd>{w(...p.details[i])}</dd>
              </div>
            ))}
          </dl>
          <Note id={"source:" + p.id} title={["My reading notes", "我的阅读笔记"]} />
        </Panel>
      ) : (
        <p>{w("No matching readings.", "没有匹配的阅读。")}</p>
      )}
    </div>
  );
}
