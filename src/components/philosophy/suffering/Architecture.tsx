"use client";
import { memo, useMemo, useState } from "react";
import {
  Background,
  ConnectionMode,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeChangeset,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  CAUSAL_BASES,
  CAUSAL_BASIS_LABELS,
  CAUSAL_COLOR,
  CAUSAL_KINDS,
  CAUSAL_LABELS,
  LAYER_LABELS,
  LAYERS,
  defaultArchitecture,
  downstream,
  type ArchState,
  type CausalBasis,
  type CausalKind,
  type Layer,
} from "@/features/philosophy/content/architecture";
import { l } from "@/features/philosophy/content/l";
import { useDoc } from "@/lib/philosophy/useDoc";
import { newId } from "@/lib/utils/id";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { BufferedInput, Select } from "@/components/ui/field";
import { Loading } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { Caveat, PhilPage } from "../common";

type CData = { label: string; layer: Layer; dim: boolean; hl: boolean };
type CN = Node<CData, "causal">;

const LAYER_TONE: Record<Layer, string> = {
  task: "#7a6a4f",
  individual: "#4f6b4a",
  appraisal: "#b49a65",
  experience: "#a5574a",
  behavior: "#6b7f99",
  feedback: "#7a5e8a",
};

const CausalNode = memo(function CausalNode({ data, selected }: NodeProps<CN>) {
  return (
    <div
      className={cn("min-w-[150px] rounded-md border bg-bg px-2.5 py-1.5 text-center text-[12.5px] text-ink transition-opacity", data.dim && "opacity-25")}
      style={{ borderColor: selected || data.hl ? "var(--accent)" : "var(--line)", borderLeft: `4px solid ${LAYER_TONE[data.layer]}` }}
    >
      <Handle type="target" position={Position.Left} className="!h-2 !w-2" />
      {data.label}
      <Handle type="source" position={Position.Right} className="!h-2 !w-2" />
    </div>
  );
});
const nodeTypes = { causal: CausalNode };

export function Architecture() {
  return (
    <ReactFlowProvider>
      <Inner />
    </ReactFlowProvider>
  );
}

function Inner() {
  const { tl, lang } = useT();
  const initial = useMemo(() => defaultArchitecture(), []);
  const [st, set, loaded] = useDoc<ArchState>("suff:architecture", initial);
  const [rf, setRf] = useState<CN[] | null>(null);
  const [sel, setSel] = useState<{ type: "node" | "edge"; id: string } | null>(null);
  const [trace, setTrace] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState("");
  const [newLayer, setNewLayer] = useState<Layer>("appraisal");

  const reach = useMemo(() => (trace ? downstream(st, trace) : null), [st, trace]);
  const label = (n: ArchState["nodes"][number]) => (lang === "zh" && n.labelZh ? n.labelZh : n.label);
  const build = (s: ArchState): CN[] =>
    s.nodes.map((n) => ({ id: n.id, type: "causal", position: { x: n.x, y: n.y }, data: { label: label(n), layer: n.layer, dim: false, hl: false } }));

  // Initialise / resync React Flow node objects from the stored document.
  const ids = st.nodes.map((n) => n.id).join("|");
  const [syncKey, setSyncKey] = useState<string | null>(null);
  const key = `${loaded}:${ids}:${lang}`;
  if (loaded && syncKey !== key) {
    setSyncKey(key);
    setRf(build(st));
  }

  const nodes = useMemo(
    () => (rf ?? []).map((n) => ({ ...n, data: { ...n.data, label: label(st.nodes.find((x) => x.id === n.id) ?? { id: n.id, layer: n.data.layer, label: n.data.label, x: 0, y: 0 }), dim: !!reach && !reach.has(n.id), hl: trace === n.id } })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rf, reach, trace, st.nodes, lang],
  );
  const edges: Edge[] = st.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    animated: e.kind === "updates",
    style: { stroke: CAUSAL_COLOR[e.kind], strokeWidth: sel?.id === e.id ? 2.5 : 1.4, strokeDasharray: e.basis === "evidence" ? undefined : e.basis === "mine" ? "2 4" : "6 4", opacity: reach && !(reach.has(e.source) && reach.has(e.target)) ? 0.15 : 1 },
    markerEnd: { type: MarkerType.ArrowClosed, color: CAUSAL_COLOR[e.kind] },
    label: e.kind === "moderates" ? "×" : undefined,
  }));

  const onNodesChange = (changes: NodeChangeset<CN>) => setRf((nds) => (nds ? changes.applyTo(nds) : nds));
  const selNode = sel?.type === "node" ? st.nodes.find((n) => n.id === sel.id) : undefined;
  const selEdge = sel?.type === "edge" ? st.edges.find((e) => e.id === sel.id) : undefined;
  const nodeName = (id: string) => {
    const n = st.nodes.find((x) => x.id === id);
    return n ? label(n) : id;
  };

  if (!loaded || !rf) return <Loading />;
  return (
    <PhilPage
      wide
      kicker={tl(l("Construction of Suffering", "痛苦的认知建构"))}
      title={tl(l("Cognitive architecture of suffering", "痛苦的认知架构"))}
      intro={tl(l("An editable causal hypothesis graph. Suffering need not precede meaning; interest and meaning can shape appraisal before suffering develops; loops are allowed. Every arrow is a hypothesis unless marked otherwise.", "可编辑的因果假设图。痛苦不必先于意义；兴趣与意义可在痛苦产生之前塑造评价；允许回路。除非另有标注，每条箭头都是假设。"))}
      actions={
        <>
          <Caveat kind="hypothetical" />
          <Button size="sm" variant="ghost" onClick={() => (set(defaultArchitecture()), setSel(null), setTrace(null))}>
            <RotateCcw size={13} /> {tl(l("Reset to template", "重置为模板"))}
          </Button>
        </>
      }
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!newLabel.trim()) return;
            const id = newId();
            const k = st.nodes.filter((n) => n.layer === newLayer).length;
            set({ ...st, nodes: [...st.nodes, { id, layer: newLayer, label: newLabel.trim(), labelZh: lang === "zh" ? newLabel.trim() : undefined, x: LAYERS.indexOf(newLayer) * 230, y: k * 74 }] });
            setNewLabel("");
            setSel({ type: "node", id });
          }}
        >
          <input aria-label={tl(l("New variable", "新变量"))} value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder={tl(l("New variable…", "新变量……"))} className="h-8 rounded-md border border-line bg-bg px-2 text-sm text-ink" />
          <Select aria-label={tl(l("Layer", "层"))} value={newLayer} onChange={(e) => setNewLayer(e.target.value as Layer)} className="h-8 w-auto text-xs">
            {LAYERS.map((x) => (
              <option key={x} value={x}>
                {tl(LAYER_LABELS[x])}
              </option>
            ))}
          </Select>
          <Button size="sm" type="submit" variant="outline">
            <Plus size={12} /> {tl(l("Add", "添加"))}
          </Button>
        </form>
        <span className="text-[12px] text-muted">{tl(l("Drag from a node's right handle to another node to add a pathway.", "从节点右侧的连接点拖到另一节点即可添加路径。"))}</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="h-[620px] rounded-lg border border-line">
          <div className="flex gap-0 border-b border-line text-[11px] text-muted">
            {LAYERS.map((x) => (
              <div key={x} className="flex-1 px-2 py-1" style={{ borderTop: `3px solid ${LAYER_TONE[x]}` }}>
                {tl(LAYER_LABELS[x])}
              </div>
            ))}
          </div>
          <div className="h-[590px]">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onNodeDragStop={(_, n) => set({ ...st, nodes: st.nodes.map((x) => (x.id === n.id ? { ...x, x: Math.round(n.position.x), y: Math.round(n.position.y) } : x)) })}
              onNodeClick={(_, n) => setSel({ type: "node", id: n.id })}
              onEdgeClick={(_, e) => setSel({ type: "edge", id: e.id })}
              onPaneClick={() => setSel(null)}
              onConnect={(c) => {
                if (!c.source || !c.target || c.source === c.target) return;
                const id = `${c.source}->${c.target}:${newId().slice(0, 6)}`;
                set({ ...st, edges: [...st.edges, { id, source: c.source, target: c.target, kind: "increases", basis: "mine", note: "" }] });
                setSel({ type: "edge", id });
              }}
              connectionMode={ConnectionMode.Loose}
              deleteKeyCode={null}
              fitView
              minZoom={0.3}
              proOptions={{ hideAttribution: true }}
            >
              <Background color="var(--line)" gap={24} />
              <Controls showInteractive={false} />
            </ReactFlow>
          </div>
        </div>
        <aside className="space-y-3 text-[13px]">
          {selNode && (
            <div className="space-y-2 rounded-lg border border-line p-3">
              <div className="phil-kicker">{tl(LAYER_LABELS[selNode.layer])}</div>
              <BufferedInput
                value={label(selNode)}
                onCommit={(v) => set({ ...st, nodes: st.nodes.map((n) => (n.id === selNode.id ? (lang === "zh" ? { ...n, labelZh: v } : { ...n, label: v }) : n)) })}
                aria-label={tl(l("Variable name", "变量名"))}
              />
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant={trace === selNode.id ? "primary" : "outline"} onClick={() => setTrace(trace === selNode.id ? null : selNode.id)}>
                  {trace === selNode.id ? tl(l("Clear trace", "清除追踪")) : tl(l("Trace downstream effects", "追踪下游影响"))}
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    set({ nodes: st.nodes.filter((n) => n.id !== selNode.id), edges: st.edges.filter((e) => e.source !== selNode.id && e.target !== selNode.id) });
                    setSel(null);
                    if (trace === selNode.id) setTrace(null);
                  }}
                >
                  <Trash2 size={12} /> {tl(l("Delete", "删除"))}
                </Button>
              </div>
              <div className="text-[12px] text-muted">
                <div>
                  {tl(l("Causes in:", "传入："))} {st.edges.filter((e) => e.target === selNode.id).map((e) => nodeName(e.source)).join(", ") || "—"}
                </div>
                <div>
                  {tl(l("Effects out:", "传出："))} {st.edges.filter((e) => e.source === selNode.id).map((e) => nodeName(e.target)).join(", ") || "—"}
                </div>
              </div>
            </div>
          )}
          {selEdge && (
            <div className="space-y-2 rounded-lg border border-line p-3">
              <div className="text-ink">
                {nodeName(selEdge.source)} → {nodeName(selEdge.target)}
              </div>
              <Select aria-label={tl(l("Relationship", "关系"))} value={selEdge.kind} onChange={(e) => set({ ...st, edges: st.edges.map((x) => (x.id === selEdge.id ? { ...x, kind: e.target.value as CausalKind } : x)) })} className="w-full text-xs">
                {CAUSAL_KINDS.map((k) => (
                  <option key={k} value={k}>
                    {tl(CAUSAL_LABELS[k])}
                  </option>
                ))}
              </Select>
              <Select aria-label={tl(l("Basis", "依据"))} value={selEdge.basis} onChange={(e) => set({ ...st, edges: st.edges.map((x) => (x.id === selEdge.id ? { ...x, basis: e.target.value as CausalBasis } : x)) })} className="w-full text-xs">
                {CAUSAL_BASES.map((k) => (
                  <option key={k} value={k}>
                    {tl(CAUSAL_BASIS_LABELS[k])}
                  </option>
                ))}
              </Select>
              <BufferedInput multiline rows={3} value={selEdge.note} onCommit={(v) => set({ ...st, edges: st.edges.map((x) => (x.id === selEdge.id ? { ...x, note: v } : x)) })} placeholder={tl(l("Reasoning, evidence, or what would test this", "推理、证据，或如何检验"))} aria-label={tl(l("Note", "备注"))} />
              <Button size="sm" variant="danger" onClick={() => (set({ ...st, edges: st.edges.filter((x) => x.id !== selEdge.id) }), setSel(null))}>
                <Trash2 size={12} /> {tl(l("Delete pathway", "删除路径"))}
              </Button>
            </div>
          )}
          {!sel && <p className="text-muted">{tl(l("Select a variable or arrow to edit it. Trace a variable to see which beliefs and experiences it could affect.", "选择一个变量或箭头进行编辑。追踪一个变量，查看它可能影响哪些体验与行为。"))}</p>}
          <div className="rounded-lg border border-line p-3">
            <div className="phil-kicker mb-1.5">{tl(l("Legend", "图例"))}</div>
            <ul className="space-y-1">
              {CAUSAL_KINDS.map((k) => (
                <li key={k} className="flex items-center gap-2">
                  <span className="inline-block h-[3px] w-6" style={{ background: CAUSAL_COLOR[k] }} />
                  {tl(CAUSAL_LABELS[k])}
                </li>
              ))}
              <li className="pt-1 text-[12px] text-muted">{tl(l("Solid: some published evidence · dashed: hypothesis · dotted: my own hypothesis", "实线：有一定已发表证据 · 虚线：假设 · 点线：我自己的假设"))}</li>
            </ul>
          </div>
        </aside>
      </div>
    </PhilPage>
  );
}
