"use client";
import "@xyflow/react/dist/style.css";
import { ReactFlow, Background, Controls, MarkerType, ConnectionMode, Position, type Node } from "@xyflow/react";
import { useState } from "react";
import { Input, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { newId } from "@/lib/utils/id";
import { useBeliefs, useReflections, useTimeline } from "@/lib/philosophy/hooks";
import { Panel, Notes, Versions, useSheet, useWords, type Pair } from "./Shared";
const stages: Pair[] = [
  ["Task", "任务"],
  ["Individual", "个体"],
  ["Appraisal", "评价"],
  ["Experience", "体验"],
  ["Response", "行为"],
  ["Feedback", "反馈"],
];
const schema: Pair[] = [
  ["Existing schema", "已有图式"],
  ["Exposure", "思想接触"],
  ["Conflict", "假设冲突"],
  ["Deconstruction", "解构"],
  ["Reflection & experience", "反思与体验"],
  ["Reconstruction", "重建"],
];
const groups: Pair[][] = [
  [
    ["Complexity", "复杂度"],
    ["Duration", "时长"],
    ["Required effort", "所需努力"],
    ["Uncertainty", "不确定性"],
    ["Physical demands", "体力要求"],
  ],
  [
    ["Prior knowledge", "已有知识"],
    ["Competence", "胜任感"],
    ["Intrinsic interest", "内在兴趣"],
    ["Values", "价值"],
    ["Autonomy", "自主性"],
    ["Emotional state", "情绪状态"],
    ["Physical state", "身体状态"],
  ],
  [
    ["Perceived difficulty", "感知难度"],
    ["Perceived meaning", "感知意义"],
    ["Perceived control", "感知控制"],
    ["Expected reward", "预期奖励"],
    ["Discovery opportunity", "发现机会"],
  ],
  [
    ["Enjoyment", "愉悦"],
    ["Curiosity", "好奇"],
    ["Frustration", "挫败"],
    ["Psychological suffering", "心理痛苦"],
    ["Physical discomfort", "身体不适"],
  ],
  [
    ["Avoidance", "回避"],
    ["Persistence", "坚持"],
    ["Voluntary engagement", "自愿参与"],
    ["Exploration", "探索"],
    ["Disengagement", "退出"],
  ],
  [
    ["Updated interest", "兴趣更新"],
    ["New competence", "能力更新"],
    ["Expectations", "期待"],
    ["Beliefs", "信念"],
    ["Future decisions", "未来决定"],
  ],
];
const study: Pair[][] = [
  [
    ["Interest prompt", "兴趣提示"],
    ["Meaning prompt", "意义提示"],
  ],
  [
    ["Baseline interest", "原有兴趣"],
    ["Competence", "胜任感"],
  ],
  [
    ["Felt interest", "实际兴趣"],
    ["Felt meaning", "感知意义"],
  ],
  [
    ["Enjoyment", "愉悦"],
    ["Distress", "困扰"],
  ],
  [["Re-engagement", "再次参与"]],
  [],
];
const causal = [
  "00>20",
  "02>20",
  "04>34",
  "10>20",
  "11>22",
  "12>24",
  "13>21",
  "14>22",
  "15>32",
  "16>34",
  "20>32",
  "21>30",
  "21>41",
  "22>33",
  "23>42",
  "24>31",
  "30>42",
  "31>43",
  "32>44",
  "33>40",
  "34>44",
  "30>50",
  "43>51",
  "32>52",
  "33>53",
  "41>54",
  "50>12",
  "51>11",
  "52>23",
  "53>13",
  "54>42",
];
const relations = {
  hypothesis: ["Proposed effect", "假设影响"],
  later: ["Later feedback", "后续反馈"],
  supports: ["Supports", "支持"],
  conflict: ["Potential tension", "潜在张力"],
  influence: ["Influence", "影响"],
} as const;
export function Diagram({ mode = "causal" }: { mode?: "schema" | "causal" | "study" }) {
  const personal = mode === "schema";
  const s = useSheet("diagram:" + mode),
    w = useWords(),
    f = s.fields;
  const beliefs = useBeliefs() ?? [],
    timeline = useTimeline() ?? [],
    reflections = useReflections() ?? [];
  const [from, setFrom] = useState("00"),
    [to, setTo] = useState(personal ? "10" : "20"),
    [kind, setKind] = useState(personal ? "influence" : "hypothesis");
  const [text, setText] = useState("");
  const names: Pair[] = personal
    ? schema
    : mode === "study"
      ? [
          ["Prompts", "提示"],
          ["Baseline", "基线"],
          ["Checks", "检验"],
          ["Reports", "报告"],
          ["Behaviour", "行为"],
        ]
      : stages;
  const labels: Record<string, string> = {};
  const coords: Record<string, { x: number; y: number }> = {};
  const rows = personal ? schema.map((p) => [p]) : mode === "study" ? study : groups;
  rows.forEach((r, i) =>
    r.forEach((v, j) => {
      const id = String(i) + j;
      labels[id] = f["node." + id] || w(...v);
      coords[id] = { x: i * 213, y: j * 82 };
    }),
  );
  const added = Object.keys(f).filter((k) => k.startsWith("node.n") && f[k]);
  added.forEach((k, i) => {
    const id = k.slice(5);
    labels[id] = f[k];
    coords[id] = { x: (i % 5) * 213, y: (Math.floor(i / 5) + (personal ? 1 : mode === "study" ? 3 : 7)) * 95 };
  });
  const selected = Object.hasOwn(labels, from) ? from : "00";
  const defaults = personal
    ? ["00>10", "10>20", "20>30", "30>40", "40>50"]
    : mode === "study"
      ? ["00>20", "01>21", "10>20", "11>30", "20>30", "21>31", "30>40", "31>40"]
      : causal;
  const paths: Record<string, string> = Object.fromEntries(
    defaults.map((k) => [k, personal ? "influence" : k.startsWith("5") ? "later" : "hypothesis"]),
  );
  for (const key of Object.keys(f)) if (key.startsWith("edge.")) paths[key.slice(5)] = f[key];
  const edges = Object.entries(paths).flatMap(([id, r]) => {
    const [source, target] = id.split(">");
    if (!Object.hasOwn(relations, r) || !Object.hasOwn(labels, source) || !Object.hasOwn(labels, target)) return [];
    const color = r === "conflict" ? "#b05c49" : r === "later" ? "#b49a65" : r === "supports" ? "#508899" : "#789582";
    return [
      {
        id,
        source,
        target,
        ariaLabel: labels[source] + " → " + labels[target] + " · " + w(...relations[r as keyof typeof relations]),
        relation: w(...relations[r as keyof typeof relations]),
        style: {
          stroke: color,
          strokeWidth: source === selected || target === selected ? 2.4 : 1.35,
          strokeDasharray: personal ? (r === "conflict" ? "4 2" : "") : r === "later" ? "8 3 2 3" : "5 4",
        },
        markerEnd: { type: MarkerType.ArrowClosed, color },
      },
    ];
  });
  const reached = new Set([selected]);
  for (let i = 0; i < Object.keys(labels).length; i++) {
    const start = reached.size;
    edges.forEach((e) => {
      if (reached.has(e.source) && e.source !== e.target) reached.add(e.target);
    });
    if (start === reached.size) break;
  }
  const nodes: Node[] = Object.entries(labels).map(([id, label]) => ({
    id,
    data: { label },
    position: coords[id],
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    style: {
      width: 155,
      minHeight: 43,
      fontSize: 12,
      background: reached.has(id) ? "#243d32" : "#f4efe5",
      color: reached.has(id) ? "#fff" : "#243d32",
      border: id === selected ? "3px solid #b49a65" : "1px solid #8d9d8b",
    },
  }));
  const options = Object.entries(labels).map(([id, v]) => (
    <option key={id} value={id}>
      {id.startsWith("n") ? "+" : coords[id].x / 213 + 1} · {v}
    </option>
  ));
  const link = (a: string, b: string) => {
    if (a !== b && labels[a] && labels[b]) void s.save({ ["edge." + a + ">" + b]: kind });
  };
  const tensions = edges.filter((e) => paths[e.id] === "conflict");
  return (
    <Panel
      title={personal ? w("Belief reconstruction", "信念重建") : w("Causal hypotheses", "因果假设")}
      tag={personal ? w("Private schema", "私人图式") : w("Hypotheses only · dashed paths", "仅作假设 · 虚线路径")}
    >
      <p>
        {personal
          ? w(
              "Rename the six stages with your ideas. Select a node to trace what may need reconsideration. A marked conflict is a question to investigate.",
              "用自己的想法改写六个阶段。选择节点追踪可能需要重新考虑的内容。冲突标记只是待调查问题。",
            )
          : w(
              "Select a variable to trace downstream pathways. Feedback belongs to a later interval. An arrow alone supplies no causal evidence.",
              "选择变量追踪下游路径。反馈发生在后续时段。箭头本身不能提供因果证据。",
            )}
      </p>
      <div className="rs-actions">
        {names.map(
          (p, i) =>
            rows[i].length > 0 && (
              <Button key={i} aria-pressed={selected.startsWith(String(i))} onClick={() => setFrom(i + "0")}>
                {i + 1}. {w(...p)}
              </Button>
            ),
        )}
      </div>
      <div className="rs-key">
        {Object.entries(relations).map(
          ([k, p]) =>
            Object.values(paths).includes(k) && (
              <span key={k} data-kind={k}>
                {w(...p)}
              </span>
            ),
        )}
      </div>
      <div className="rs-map">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ minZoom: 0.18, maxZoom: 1, padding: 0.15 }}
          minZoom={0.14}
          nodesDraggable={false}
          onNodeClick={(_, n) => setFrom(n.id)}
          connectionMode={ConnectionMode.Loose}
          onConnect={(c) => link(c.source, c.target)}
          deleteKeyCode={null}
        >
          <Background />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
      <div className="rs-actions">
        <Select aria-label={w("From node", "起始节点")} value={selected} onChange={(e) => setFrom(e.target.value)}>
          {options}
        </Select>
        <Select aria-label={w("Relationship", "关系")} value={kind} onChange={(e) => setKind(e.target.value)}>
          {Object.entries(relations)
            .filter(([k]) => (personal ? ["influence", "supports", "conflict"].includes(k) : ["hypothesis", "later"].includes(k)))
            .map(([k, p]) => (
              <option key={k} value={k}>
                {w(...p)}
              </option>
            ))}
        </Select>
        <Select aria-label={w("Target node", "目标节点")} value={to} onChange={(e) => setTo(e.target.value)}>
          {options}
        </Select>
        <Button disabled={selected === to || !labels[to]} onClick={() => link(selected, to)}>
          {w("Set link", "设置连接")}
        </Button>
      </div>
      <div className="rs-two">
        <div className="rs-stack">
          <Notes
            sheet={s}
            items={{
              ["node." + selected]: ["Rename · " + labels[selected], "重命名 · " + labels[selected]],
              ["rationale." + selected]: ["Proposed change and implications", "拟议改动与影响"],
            }}
            rows={2}
          />
          <p>
            {w("Trace", "追踪")} · {[...reached].map((i) => labels[i]).join(" · ")}
          </p>
          <form
            className="flex gap-1"
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim()) {
                const id = "n" + newId();
                void s.save({ ["node." + id]: text.trim() });
                setTo(id);
                setText("");
              }
            }}
          >
            <Input
              placeholder={w("New node", "新节点")}
              aria-label={w("New node", "新节点")}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Button type="submit" disabled={!text.trim()}>
              {w("Add node", "添加节点")}
            </Button>
          </form>
          {personal && (
            <Select aria-label={w("Copy from notebook", "从笔记复制")} value="" onChange={(e) => setText(e.target.value)}>
              <option value="">{w("Copy a belief or influence…", "复制信念或影响…")}</option>
              {[...beliefs.map((b) => b.text), ...timeline.map((e) => e.title), ...reflections.map((r) => r.title)]
                .filter(Boolean)
                .map((v, i) => (
                  <option key={i}>{v}</option>
                ))}
            </Select>
          )}
        </div>
        <div className="rs-stack">
          <h3>{w("Connected paths", "相连路径")}</h3>
          {!edges.some((e) => [e.source, e.target].includes(selected)) && (
            <p>{w("No connections yet. Choose a target above.", "尚无连接，请在上方选择目标。")}</p>
          )}
          {selected.startsWith("n") && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                if (!window.confirm(w("Remove this node and its connections?", "删除此节点和所有相关连接？"))) return;
                void s.save({
                  ["node." + selected]: "",
                  ["rationale." + selected]: "",
                  ...Object.fromEntries(edges.filter((e) => [e.source, e.target].includes(selected)).map((e) => ["edge." + e.id, ""])),
                });
                setFrom("00");
                setTo("10");
              }}
            >
              {w("Remove node", "删除节点")}
            </Button>
          )}
          {edges
            .filter((e) => [e.source, e.target].includes(selected))
            .map((e) => (
              <div key={e.id}>
                <p>
                  {labels[e.source]} → {labels[e.target]} · {e.relation}
                </p>
                <Button size="sm" onClick={() => void s.save({ ["edge." + e.id]: "" })}>
                  {w("Remove link", "删除连接")}
                </Button>
              </div>
            ))}
        </div>
      </div>
      {personal && (
        <>
          <h3>{w("Unresolved tensions", "未解决的张力")}</h3>
          {!tensions.length && (
            <p>
              {w(
                "Mark a link as a potential tension to check whether a support path also exists.",
                "将一条连接标为潜在张力，检查是否也有支持路径。",
              )}
            </p>
          )}
          {tensions.map((e) => {
            const supported = new Set([e.source]);
            for (let n = 0; n < nodes.length; n++)
              edges.forEach((a) => {
                if (paths[a.id] === "supports" && supported.has(a.source)) supported.add(a.target);
              });
            return (
              <p key={e.id}>
                {labels[e.source]} ↔ {labels[e.target]} ·{" "}
                {supported.has(e.target)
                  ? w("Conflicts with a chain of support. Check scope.", "与支持链冲突，请检查适用范围。")
                  : w("Check whether both claims use the same terms.", "检查两种说法是否使用同样的术语。")}
              </p>
            );
          })}
        </>
      )}
      <Versions sheet={s} initial={Object.fromEntries(Object.entries(labels).map(([k, v]) => ["node." + k, v]))} />
    </Panel>
  );
}
