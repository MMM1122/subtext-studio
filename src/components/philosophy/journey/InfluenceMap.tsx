"use client";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { books } from "@/features/philosophy/journey/books";
import { authors, journeyLink, relations, type Relation } from "@/features/philosophy/journey/stages";
import { principles } from "@/features/philosophy/personal/framework";
import { propositions } from "@/features/philosophy/research/problems";
import type { FrameworkId } from "@/features/philosophy/types";
import { useThoughtEdges, useThoughtNodes } from "@/lib/philosophy/hooks";
import { useT } from "@/stores/philosophy";
import { Select } from "@/components/ui/field";
import { Notes, Options, useGroup, useSheet, useWords } from "../research/Shared";
import { FrameworkDot } from "../common";

export const mapLink = (id: FrameworkId) => "#meta/journey/integration/" + id;
const number = (id: string) => (/^\d+$/.test(id) ? "P" + id.padStart(3, "0") : "P+");

function useConnections() {
  const w = useWords(),
    claims = useGroup("claim"),
    links = useGroup("journey:link");
  const targets = new Map(propositions.map((p, i) => [String(i + 1), w(...p)]));
  for (const row of claims) {
    const id = row.id.slice("claim:".length);
    if (!/^[\w-]+$/.test(id)) continue;
    const title = row.fields.statement || targets.get(id) || row.fields.original;
    if (title) targets.set(id, title);
  }
  const connection = (id: FrameworkId) => {
    const fields = links.find((r) => r.id === "journey:link:" + id)?.fields;
    const kind = fields?.kind;
    const relation: Relation = kind && Object.hasOwn(relations, kind) ? (kind as Relation) : "similar";
    const target = fields?.target && targets.has(fields.target) ? fields.target : String(books[id].claim);
    return { target, relation, title: targets.get(target)! };
  };
  return { connection, targets };
}

function NetworkContext({ author }: { author: FrameworkId }) {
  const w = useWords(),
    { lang } = useT();
  const nodes = useThoughtNodes(),
    edges = useThoughtEdges(),
    key = "seed-" + author;
  const node = nodes?.find((n) => n.id === key);
  const connections = new Set(
    edges?.filter((e) => e.source === key || e.target === key).map((e) => (e.source === key ? e.target : e.source)),
  );
  const nearby = nodes?.filter((n) => connections.has(n.id));
  return (
    <div className="jm-network">
      <a className="rs-link" href={"/philosophy/network#node/" + key}>
        {w("Thought network", "思想网络")} ↗
      </a>
      {node && nearby?.length ? (
        <p>
          {w("Adjacent nodes", "相邻节点")} · {nearby.map((n) => (lang === "zh" && n.titleZh ? n.titleZh : n.title)).join(" · ")}
        </p>
      ) : null}
    </div>
  );
}

export function InfluenceMap({ author }: { author: FrameworkId }) {
  const w = useWords(),
    { tl } = useT(),
    { connection, targets } = useConnections();
  const link = useSheet("journey:link:" + author);
  const personal = useSheet("v11:influence:" + author);
  const current = connection(author),
    book = books[author];
  return (
    <section className="jm-influence">
      <h3 className="serif">{w("Intellectual influence map", "思想影响图")}</h3>
      <p>
        {w(
          "Select a connection to question it. The starting links compare concepts. Only you can identify an influence or take a position on a proposition.",
          "选择一条关系来审视它。初始连线只表示概念相似。是否受其影响、是否认同命题，分别由你判断。",
        )}
      </p>
      <div className="jm-map">
        <nav aria-label={w("Six connections", "六条关联")}>
          {authors.map((id) => {
            const { target, relation, title } = connection(id);
            return (
              <a key={id} href={mapLink(id)} aria-current={id === author ? "true" : undefined}>
                <b>
                  <FrameworkDot id={id} />
                  {tl(FRAMEWORKS[id].thinker)}
                </b>
                <span data-kind={relation}>{w(...relations[relation])}</span>
                <div>
                  <small>{number(target)}</small>
                  {target === String(books[id].claim) ? w(...books[id].theme) : title}
                </div>
              </a>
            );
          })}
        </nav>
        <article key={author} tabIndex={-1}>
          <h4 className="serif">{tl(FRAMEWORKS[author].thinker)}</h4>
          <p>{w(...book.now)}</p>
          <a className="rs-link" href={journeyLink(author)}>
            {w("Revisit the reading", "重访阅读")} →
          </a>
          {link.ready && (
            <>
              <Options sheet={link} name="kind" choices={relations} title={["Relationship", "关系类型"]} initial="similar" />
              <label className="rs-label">
                {w("Linked proposition", "关联命题")}
                <Select
                  aria-label={w("Linked proposition", "关联命题")}
                  value={current.target}
                  onChange={(e) => void link.save({ target: e.target.value })}
                >
                  {Array.from(targets, ([id, t]) => (
                    <option key={id} value={id}>
                      {number(id)} · {t}
                    </option>
                  ))}
                </Select>
              </label>
              <a className="rs-link" href={"#propositions/" + current.target}>
                {number(current.target)} · {current.title} →
              </a>
              <Notes sheet={link} rows={2} items={{ reason: ["Why I see this connection", "我为何这样理解这条关联"] }} />
            </>
          )}
          <details>
            <summary>{w("My Philosophy · existing influence notes", "我的思想 · 已有的影响笔记")}</summary>
            {personal.ready && (
              <Notes
                sheet={personal}
                items={{
                  influence: ["What influenced me", "我受到的影响"],
                  distance: ["What I keep at a distance", "我保留距离的部分"],
                }}
              />
            )}
            <a href={"#home/" + book.principle} className="rs-link">
              {w(...principles[book.principle - 1].name)} →
            </a>
          </details>
          <NetworkContext author={author} />
        </article>
      </div>
    </section>
  );
}
