"use client";
import "@xyflow/react/dist/style.css";
import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Background,
  BackgroundVariant,
  BaseEdge,
  ConnectionMode,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  getStraightPath,
  useInternalNode,
  useReactFlow,
  type Edge,
  type EdgeProps,
  type InternalNode,
  type Node,
  type NodeChangeset,
  type NodeProps,
} from "@xyflow/react";
import { ArrowLeftRight, ArrowRight, Plus, RotateCcw, Search, SlidersHorizontal, Trash2, X } from "lucide-react";
import { FRAMEWORK_LIST, FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { EDGE_BASIS_LABELS, EDGE_KIND_LABELS, NODE_KIND_LABELS } from "@/features/philosophy/i18n";
import { FRAMEWORK_CONFLICTS, conflictKey } from "@/features/philosophy/content/lenses";
import { analyseNode } from "@/features/philosophy/logic";
import {
  EDGE_BASES,
  EDGE_KINDS,
  NODE_KINDS,
  type EdgeBasis,
  type EdgeKind,
  type FrameworkId,
  type NodeKind,
  type ThoughtEdge,
  type ThoughtNode,
} from "@/features/philosophy/types";
import { useFragment } from "./research/Shared";
import { useThoughtEdges, useThoughtNodes } from "@/lib/philosophy/hooks";
import {
  addEdge,
  addNode,
  deleteEdge,
  deleteNode,
  ensureNetworkSeed,
  restoreSeedNetwork,
  updateEdge,
  updateNode,
} from "@/lib/philosophy/repo";
import { useT } from "@/stores/philosophy";
import { toast } from "@/stores/ui";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { BufferedInput, Input, Select } from "@/components/ui/field";
import { EmptyState, Loading, Notice } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { EdgeBasisBadge, FrameworkDot, Field } from "./common";

/* ---------------- Styling ---------------- */

const EDGE_COLOR: Record<EdgeKind, string> = {
  agreement: "#3f6b4f",
  contradiction: "#a5574a",
  complementarity: "#8d9d8b",
  influence: "#b49a65",
  similarity: "#6b7f99",
  criticism: "#b0703a",
  source: "var(--sage)",
  causal: "#996e8a",
  evidence: "#45878b",
};
const BASIS_DASH: Record<EdgeBasis, string | undefined> = { documented: undefined, interpretive: "7 5", personal: "2 4" };

type NodeData = {
  title: string;
  kind: NodeKind;
  color: string | null;
  dimmed: boolean;
  seed: boolean;
};
type TNode = Node<NodeData, "thought">;

const KIND_SHAPE: Record<NodeKind, string> = {
  assumption: "rounded-md border-dashed px-3 py-2",
  counterargument: "rounded-md px-3 py-2 text-danger",
  experience: "rounded-full px-3 py-2",
  paper: "rounded-sm px-3 py-2 serif",
  model: "rounded-sm px-3 py-2 font-mono",
  philosopher: "rounded-md px-3 py-2 min-w-[150px] text-[14px] serif",
  book: "rounded-sm border-l-4 px-3 py-1.5 min-w-[150px] max-w-[194px] text-[13px] serif italic",
  concept: "rounded-full px-3.5 py-1.5 text-[13px]",
  argument: "rounded-md px-3 py-1.5 text-[12.5px] max-w-[200px]",
  question: "rounded-xl px-3 py-1.5 text-[12.5px] italic max-w-[210px]",
  belief: "rounded-md border-dashed px-3 py-1.5 text-[12.5px] max-w-[210px]",
};

const ThoughtNodeView = memo(function ThoughtNodeView({ data, selected }: NodeProps<TNode>) {
  return (
    <div
      className={cn(
        "border bg-bg text-center text-ink shadow-sm transition-opacity",
        KIND_SHAPE[data.kind],
        data.dimmed && "opacity-25",
      )}
      style={{
        borderColor: selected
          ? "var(--accent)"
          : data.kind === "book" && data.color
            ? data.color
            : data.kind === "belief"
              ? "var(--accent)"
              : "var(--line)",
        boxShadow: selected ? "0 0 0 2px color-mix(in srgb, var(--accent) 35%, transparent)" : undefined,
        background: data.kind === "question" ? "color-mix(in srgb, var(--gold) 10%, var(--bg))" : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} className="!h-2 !w-2" />
      {data.kind === "philosopher" && (
        <div className="mx-auto mb-1 h-[3px] w-8 rounded-full" style={{ background: data.color ?? "var(--gold)" }} />
      )}
      {data.kind === "argument" && <span className="mr-1 font-mono text-gold">∴</span>}
      <span className="leading-snug">{data.title}</span>
      <Handle type="source" position={Position.Bottom} className="!h-2 !w-2" />
    </div>
  );
});

const nodeTypes = { thought: ThoughtNodeView };

function borderPoint(node: InternalNode, toward: { x: number; y: number }) {
  const w = node.measured.width ?? 140;
  const h = node.measured.height ?? 40;
  const cx = node.internals.positionAbsolute.x + w / 2;
  const cy = node.internals.positionAbsolute.y + h / 2;
  const dx = toward.x - cx;
  const dy = toward.y - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const scale = 1 / Math.max(Math.abs(dx) / (w / 2 + 4), Math.abs(dy) / (h / 2 + 4));
  return { x: cx + dx * scale, y: cy + dy * scale };
}
const centre = (n: InternalNode) => ({
  x: n.internals.positionAbsolute.x + (n.measured.width ?? 140) / 2,
  y: n.internals.positionAbsolute.y + (n.measured.height ?? 40) / 2,
});

function FloatingEdge({ id, source, target, markerEnd, style, label, labelStyle, labelBgStyle, labelBgPadding }: EdgeProps) {
  const s = useInternalNode(source);
  const t = useInternalNode(target);
  if (!s || !t) return null;
  const from = centre(s);
  const to = centre(t);
  const span = Math.abs(to.x - from.x);
  // Keep long links from passing through other thinkers on the same row.
  const arc = s.data.kind === "philosopher" && t.data.kind === "philosopher" && span > 420 && Math.abs(to.y - from.y) < 60;
  const bend = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 + Math.min(158, span * 0.16) };
  const sp = borderPoint(s, arc ? bend : to);
  const tp = borderPoint(t, arc ? bend : from);
  const [line, midX, midY] = getStraightPath({ sourceX: sp.x, sourceY: sp.y, targetX: tp.x, targetY: tp.y });
  return (
    <BaseEdge
      id={id}
      path={arc ? `M ${sp.x} ${sp.y} Q ${bend.x} ${bend.y} ${tp.x} ${tp.y}` : line}
      markerEnd={markerEnd}
      style={style}
      label={label}
      labelX={arc ? (midX + bend.x) / 2 : midX}
      labelY={arc ? (midY + bend.y) / 2 : midY}
      labelStyle={labelStyle}
      labelBgStyle={labelBgStyle}
      labelBgPadding={labelBgPadding}
      labelBgBorderRadius={3}
      interactionWidth={16}
    />
  );
}
const edgeTypes = { floating: FloatingEdge };

/* ---------------- Main ---------------- */

export function ThoughtNetwork() {
  return (
    <ReactFlowProvider>
      <NetworkInner />
    </ReactFlowProvider>
  );
}

function NetworkInner() {
  const { t, tl, lang } = useT();
  const fragment = useFragment();
  const nodesDb = useThoughtNodes();
  const edgesDb = useThoughtEdges();
  const flow = useReactFlow();
  const wrapRef = useRef<HTMLDivElement>(null);

  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const focused = useRef("");
  const requested = fragment.startsWith("node/") ? fragment.slice(5) : "";
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);
  const [kindFilter, setKindFilter] = useState<NodeKind[]>([...NODE_KINDS]);
  const [edgeFilter, setEdgeFilter] = useState<EdgeKind[]>([...EDGE_KINDS]);
  const [basisFilter, setBasisFilter] = useState<EdgeBasis[]>([...EDGE_BASES]);
  const [q, setQ] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [newKind, setNewKind] = useState<NodeKind>("belief");
  const [newTitle, setNewTitle] = useState("");
  const [nodes, setNodes] = useState<TNode[]>([]);

  useEffect(() => {
    void ensureNetworkSeed();
  }, []);

  // Open a specific author from the reading timeline after the network loads.
  useEffect(() => {
    if (!requested || focused.current === requested || !nodes.some(n => n.id === requested)) return;
    const frame = requestAnimationFrame(() => {
      focused.current = requested;
      setSelectedNode(requested);
      setSelectedEdge(null);
      void flow.fitView({ nodes: [{ id: requested }], minZoom: 1, maxZoom: 1.1 });
    });
    return () => cancelAnimationFrame(frame);
  }, [flow, nodes, requested]);

  const label = useCallback((n: ThoughtNode) => (lang === "zh" && n.titleZh ? n.titleZh : n.title), [lang]);

  // Merge persisted nodes into local, draggable node state.
  useEffect(() => {
    if (!nodesDb) return;
    const term = q.trim().toLowerCase();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- derive local draggable state from persisted rows
    setNodes((prev) => {
      const prevById = new Map(prev.map((n) => [n.id, n]));
      return nodesDb
        .filter((n) => kindFilter.includes(n.kind))
        .map((n) => {
          const p = prevById.get(n.id);
          const hay = `${n.title} ${n.titleZh ?? ""} ${n.notes} ${n.notesZh ?? ""}`.toLowerCase();
          return {
            id: n.id,
            type: "thought" as const,
            position: p?.dragging ? p.position : n.position,
            selected: n.id === selectedNode,
            data: {
              title: label(n),
              kind: n.kind,
              color: n.frameworkId ? FRAMEWORKS[n.frameworkId].color : null,
              dimmed: !!term && !hay.includes(term),
              seed: !!n.seed,
            },
          };
        });
    });
  }, [nodesDb, kindFilter, selectedNode, q, label]);

  const visibleIds = useMemo(() => new Set(nodes.map((n) => n.id)), [nodes]);

  const edges = useMemo<Edge[]>(
    () =>
      (edgesDb ?? [])
        .filter(
          (e) => edgeFilter.includes(e.kind) && basisFilter.includes(e.basis) && visibleIds.has(e.source) && visibleIds.has(e.target),
        )
        .map((e) => {
          const sel = e.id === selectedEdge;
          const color = sel ? "var(--accent)" : EDGE_COLOR[e.kind];
          return {
            id: e.id,
            type: "floating",
            source: e.source,
            target: e.target,
            selected: sel,
            label: sel ? `${tl(EDGE_KIND_LABELS[e.kind])} · ${tl(EDGE_BASIS_LABELS[e.basis])}` : undefined,
            markerEnd: e.kind === "source" ? undefined : { type: MarkerType.ArrowClosed, color, width: 14, height: 14 },
            style: { stroke: color, strokeWidth: sel ? 2.4 : e.kind === "source" ? 1 : 1.6, strokeDasharray: BASIS_DASH[e.basis] },
            labelStyle: { fontSize: 11, fill: "var(--ink)" },
            labelBgStyle: { fill: "var(--bg)" },
            labelBgPadding: [4, 2] as [number, number],
          };
        }),
    [edgesDb, edgeFilter, basisFilter, visibleIds, selectedEdge, tl],
  );

  const onNodesChange = useCallback((changes: NodeChangeset<TNode>) => setNodes((nds) => changes.applyTo(nds)), []);

  const createNode = async () => {
    const title = newTitle.trim();
    if (!title) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    const pos = rect ? flow.screenToFlowPosition({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }) : { x: 0, y: 0 };
    const jitter = () => Math.round((Math.random() - 0.5) * 80);
    const n = await addNode(newKind, title, { x: Math.round(pos.x) + jitter(), y: Math.round(pos.y) + jitter() });
    if (lang === "zh") await updateNode(n.id, { titleZh: title });
    if (!kindFilter.includes(newKind)) setKindFilter([...kindFilter, newKind]);
    setNewTitle("");
    setQ("");
    setSelectedEdge(null);
    setSelectedNode(n.id);
  };

  if (!nodesDb || !edgesDb) return <Loading />;

  const nodeRow = selectedNode ? nodesDb.find((n) => n.id === selectedNode) : undefined;
  const edgeRow = selectedEdge ? edgesDb.find((e) => e.id === selectedEdge) : undefined;
  const matches = nodes.filter((n) => !n.data.dimmed);
  const filterCount =
    NODE_KINDS.length + EDGE_KINDS.length + EDGE_BASES.length - kindFilter.length - edgeFilter.length - basisFilter.length;
  const locate = (id: string) => {
    setSelectedNode(id);
    setSelectedEdge(null);
    void flow.fitView({ nodes: [{ id }], minZoom: 1, maxZoom: 1.1 });
  };
  const toggle = <T,>(arr: T[], v: T, all: readonly T[]) =>
    arr.includes(v) ? arr.filter((x) => x !== v) : all.filter((x) => x === v || arr.includes(x));

  return (
    <div className="thought-canvas flex h-full min-h-[640px] flex-col">
      <div className="phil-rule border-b px-4 py-3 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="phil-kicker">{t("labName")}</div>
            <h1 className="serif text-[24px] text-ink">{t("network")}</h1>
          </div>
          <form
            className="node-form flex flex-wrap items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void createNode();
            }}
          >
            <Select
              value={newKind}
              onChange={(e) => setNewKind(e.target.value as NodeKind)}
              aria-label={lang === "zh" ? "节点类型" : "Node type"}
              className="h-8 w-auto text-xs"
            >
              {NODE_KINDS.map((k) => (
                <option key={k} value={k}>
                  {tl(NODE_KIND_LABELS[k])}
                </option>
              ))}
            </Select>
            <Input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={lang === "zh" ? "新节点标题" : "New node title"}
              aria-label={t("title")}
              className="h-8 w-48 text-xs"
            />
            <Button type="submit" size="sm" variant="primary" disabled={!newTitle.trim()}>
              <Plus size={13} /> {t("add")}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              aria-label={lang === "zh" ? "恢复被删除的种子节点" : "Restore deleted seed nodes"}
              title={lang === "zh" ? "恢复被删除的种子节点" : "Restore deleted seed nodes"}
              onClick={async () => {
                const n = await restoreSeedNetwork();
                toast(lang === "zh" ? `已恢复 ${n} 项` : `Restored ${n} items`, "success");
              }}
            >
              <RotateCcw size={13} />
            </Button>
          </form>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <form
            className="relative flex min-w-0 flex-1 items-center gap-1 md:max-w-80"
            onSubmit={(event) => {
              event.preventDefault();
              if (!q.trim() || !matches.length) return;
              const index = matches.findIndex((n) => n.id === selectedNode);
              locate(matches[(index + 1) % matches.length].id);
            }}
          >
            <Search size={13} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted" />
            <Input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("search")}
              aria-label={t("search")}
              className="h-8 min-w-0 pl-7 text-sm"
            />
            {q.trim() && (
              <Button
                type="submit"
                size="sm"
                variant="outline"
                disabled={!matches.length}
                aria-label={lang === "zh" ? "下一个匹配项" : "Next match"}
              >
                <span aria-live="polite">{matches.length}</span>
                <ArrowRight size={14} />
              </Button>
            )}
          </form>
          <Button
            size="sm"
            variant="outline"
            className="h-8"
            aria-controls="network-filters"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={14} /> {lang === "zh" ? "筛选" : "Filters"}
            {filterCount > 0 && ` (${filterCount})`}
          </Button>
          <div className="ml-auto hidden flex-wrap items-center gap-3 text-xs text-muted xl:flex">
            {EDGE_BASES.map((b) => (
              <span className="inline-flex items-center gap-1" key={b}>
                <svg width="18" height="4" aria-hidden>
                  <line y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="1.6" strokeDasharray={BASIS_DASH[b]} />
                </svg>
                {tl(EDGE_BASIS_LABELS[b])}
              </span>
            ))}
          </div>
        </div>
        <div
          id="network-filters"
          className={cn("mt-3 flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px]", filtersOpen ? "flex" : "hidden")}
        >
          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label={lang === "zh" ? "节点类型筛选" : "Node type filter"}
          >
            {NODE_KINDS.map((k) => (
              <button
                key={k}
                aria-pressed={kindFilter.includes(k)}
                onClick={() => setKindFilter(toggle(kindFilter, k, NODE_KINDS))}
                className={cn(
                  "h-6 rounded border px-1.5",
                  kindFilter.includes(k) ? "border-accent/60 text-ink" : "border-line text-muted line-through",
                )}
              >
                {tl(NODE_KIND_LABELS[k])}
              </button>
            ))}
          </div>
          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label={lang === "zh" ? "关系类型筛选" : "Edge type filter"}
          >
            {EDGE_KINDS.map((k) => (
              <button
                key={k}
                aria-pressed={edgeFilter.includes(k)}
                onClick={() => setEdgeFilter(toggle(edgeFilter, k, EDGE_KINDS))}
                className={cn(
                  "inline-flex h-6 items-center gap-1 rounded border px-1.5",
                  edgeFilter.includes(k) ? "border-line text-ink" : "border-line text-muted line-through opacity-60",
                )}
              >
                <span className="inline-block h-0.5 w-3" style={{ background: EDGE_COLOR[k] }} />
                {tl(EDGE_KIND_LABELS[k])}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label={lang === "zh" ? "依据筛选" : "Basis filter"}>
            {EDGE_BASES.map((b) => (
              <button
                key={b}
                aria-pressed={basisFilter.includes(b)}
                onClick={() => setBasisFilter(toggle(basisFilter, b, EDGE_BASES))}
                className={cn(
                  "inline-flex h-6 items-center gap-1.5 rounded border px-1.5",
                  basisFilter.includes(b) ? "border-line text-ink" : "border-line text-muted line-through opacity-60",
                )}
              >
                <svg width="16" height="4" aria-hidden>
                  <line x1="0" y1="2" x2="16" y2="2" stroke="currentColor" strokeWidth="1.6" strokeDasharray={BASIS_DASH[b]} />
                </svg>
                {tl(EDGE_BASIS_LABELS[b])}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div ref={wrapRef} className="relative min-h-[390px] min-w-0 flex-1">
          {nodesDb.length === 0 ? (
            <EmptyState
              title={lang === "zh" ? "网络是空的" : "The network is empty"}
              action={
                <Button onClick={() => void restoreSeedNetwork()}>{lang === "zh" ? "载入种子网络" : "Load seed network"}</Button>
              }
            >
              {lang === "zh" ? "添加一个节点，或载入策划的种子网络。" : "Add a node above, or load the curated seed network."}
            </EmptyState>
          ) : (
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              onNodesChange={onNodesChange}
              onNodeDragStop={(_, node) =>
                void updateNode(node.id, { position: { x: Math.round(node.position.x), y: Math.round(node.position.y) } })
              }
              onNodeClick={(_, n) => {
                setSelectedNode(n.id);
                setSelectedEdge(null);
              }}
              onEdgeClick={(_, e) => {
                setSelectedEdge(e.id);
                setSelectedNode(null);
              }}
              onPaneClick={() => {
                setSelectedNode(null);
                setSelectedEdge(null);
              }}
              onConnect={async (c) => {
                if (!c.source || !c.target || c.source === c.target) return;
                const e = await addEdge(c.source, c.target, "similarity", "personal");
                setSelectedNode(null);
                setSelectedEdge(e.id);
              }}
              connectionMode={ConnectionMode.Loose}
              deleteKeyCode={null}
              fitView
              fitViewOptions={{ padding: 0.1, minZoom: 0.8, maxZoom: 1 }}
              proOptions={{ hideAttribution: true }}
              minZoom={0.2}
            >
              <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="var(--line)" />
              <Controls showInteractive={false} fitViewOptions={{ padding: 0.1 }} />
              <MiniMap
                pannable
                zoomable
                nodeColor={(n) => (n.data as NodeData).color ?? "var(--sage)"}
                maskColor="color-mix(in srgb, var(--bg) 70%, transparent)"
              />
            </ReactFlow>
          )}
          <p className="pointer-events-none absolute bottom-3 left-16 hidden max-w-80 rounded bg-bg/90 px-2 py-1 text-xs text-muted xl:block">
            {lang === "zh"
              ? "拖动节点底部的圆点到另一个节点以建立连接 · 点击节点查看分析"
              : "Drag from a node's dot to another node to connect · click a node for analysis"}
          </p>
        </div>
        <aside key={nodeRow?.id ?? edgeRow?.id ?? "legend"} className="graph-inspector" data-open={Boolean(nodeRow || edgeRow)}>
          {nodeRow ? (
            <NodePanel
              key={nodeRow.id}
              node={nodeRow}
              nodes={nodesDb}
              edges={edgesDb}
              onSelectNode={locate}
              onSelectEdge={(id) => {
                setSelectedEdge(id);
                setSelectedNode(null);
              }}
              onClose={() => setSelectedNode(null)}
            />
          ) : edgeRow ? (
            <EdgePanel key={edgeRow.id} edge={edgeRow} nodes={nodesDb} onClose={() => setSelectedEdge(null)} />
          ) : (
            <Legend onLocate={locate} nodes={nodesDb.filter((n) => visibleIds.has(n.id) && n.kind === "philosopher")} />
          )}
        </aside>
      </div>
    </div>
  );
}

function Legend({ nodes, onLocate }: { nodes: ThoughtNode[]; onLocate: (id: string) => void }) {
  const { tl, lang } = useT();
  return (
    <div className="space-y-4 p-4 text-[13px] text-muted">
      {nodes.length > 0 && (
        <Field label={lang === "zh" ? "定位思想家" : "Find a thinker"}>
          <Select value="" onChange={(e) => onLocate(e.target.value)}>
            <option disabled value="">
              {lang === "zh" ? "选择节点" : "Go to a node…"}
            </option>
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {lang === "zh" && n.titleZh ? n.titleZh : n.title}
              </option>
            ))}
          </Select>
        </Field>
      )}
      <p className="leading-relaxed">
        {lang === "zh"
          ? "实线表示有文献依据的关系，如尼采读过叔本华。虚线表示诠释性关联，点线表示你自己的连接。"
          : "Solid lines show documented links, such as Nietzsche’s reading of Schopenhauer. Dashes mark interpretations and dots mark your own links."}
      </p>
      <ul className="space-y-1.5">
        {EDGE_KINDS.map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-6" style={{ background: EDGE_COLOR[k] }} />
            {tl(EDGE_KIND_LABELS[k])}
          </li>
        ))}
      </ul>
      <details>
        <summary className="cursor-pointer text-ink">{lang === "zh" ? "六组思想张力" : "Six philosophical tensions"}</summary>
        {(
          [
            ["schopenhauer", "nietzsche"],
            ["nietzsche", "camus"],
            ["thoreau", "rand"],
            ["schopenhauer", "rand"],
            ["rand", "maugham"],
            ["thoreau", "maugham"],
          ] as const
        ).map(([a, b]) => (
          <div key={a + b} className="my-4">
            <div className="mb-1 flex flex-wrap gap-2">
              {[a, b].map((id) =>
                nodes.some((n) => n.id === "seed-" + id) ? (
                  <button className="underline text-accent-ink" key={id} onClick={() => onLocate("seed-" + id)}>
                    {tl(FRAMEWORKS[id].thinker)}
                  </button>
                ) : (
                  <Link href={"/philosophy/library/" + id} key={id}>
                    {tl(FRAMEWORKS[id].thinker)}
                  </Link>
                ),
              )}
            </div>
            {tl(FRAMEWORK_CONFLICTS[conflictKey(a, b)])}
          </div>
        ))}
      </details>
      <Notice>
        {lang === "zh"
          ? "节点和连接保存在本浏览器中。种子内容可编辑或删除，并可随时恢复。"
          : "Nodes and links are saved in this browser. Seed content can be edited or deleted, and restored at any time."}
      </Notice>
    </div>
  );
}

function NodePanel({
  node,
  nodes,
  edges,
  onSelectNode,
  onSelectEdge,
  onClose,
}: {
  node: ThoughtNode;
  nodes: ThoughtNode[];
  edges: ThoughtEdge[];
  onSelectNode: (id: string) => void;
  onSelectEdge: (id: string) => void;
  onClose: () => void;
}) {
  const { t, tl, lang } = useT();
  const [confirm, setConfirm] = useState(false);
  const [target, setTarget] = useState("");
  const a = useMemo(() => analyseNode(node.id, nodes, edges), [node.id, nodes, edges]);
  const zh = lang === "zh";
  const titleVal = zh ? (node.titleZh ?? node.title) : node.title;
  const notesVal = zh ? (node.notesZh ?? node.notes) : node.notes;
  const label = (n?: ThoughtNode) => (n ? (zh && n.titleZh ? n.titleZh : n.title) : "?");
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="space-y-4 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="phil-kicker">
            {tl(NODE_KIND_LABELS[node.kind])}
            {node.seed ? ` · ${t("seedLabel")}` : ""}
          </div>
          <h2 className="serif mt-0.5 text-[19px] leading-snug text-ink">{label(node)}</h2>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label={t("close")}>
          <X size={15} />
        </Button>
      </div>

      <Field label={t("title")}>
        <BufferedInput
          value={titleVal}
          onCommit={(v) => void updateNode(node.id, zh ? { titleZh: v } : { title: v || t("untitled") })}
          aria-label={t("title")}
        />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label={lang === "zh" ? "类型" : "Type"}>
          <Select value={node.kind} onChange={(e) => void updateNode(node.id, { kind: e.target.value as NodeKind })}>
            {NODE_KINDS.map((k) => (
              <option key={k} value={k}>
                {tl(NODE_KIND_LABELS[k])}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={lang === "zh" ? "所属框架" : "Framework"}>
          <Select
            value={node.frameworkId ?? ""}
            onChange={(e) => void updateNode(node.id, { frameworkId: (e.target.value || null) as FrameworkId | null })}
          >
            <option value="">—</option>
            {FRAMEWORK_LIST.map((f) => (
              <option key={f.id} value={f.id}>
                {tl(f.thinker)}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label={t("notes")}>
        <BufferedInput
          multiline
          rows={3}
          value={notesVal}
          onCommit={(v) => void updateNode(node.id, zh ? { notesZh: v } : { notes: v })}
          aria-label={t("notes")}
        />
      </Field>
      {nodes.length > 1 && (
        <form
          className="flex items-end gap-2"
          onSubmit={async (event) => {
            event.preventDefault();
            if (target && byId.has(target)) onSelectEdge((await addEdge(node.id, target)).id);
          }}
        >
          <label className="min-w-0 flex-1 text-xs text-muted">
            {zh ? "连接至" : "Connect to"}
            <Select className="mt-1" value={target} onChange={(event) => setTarget(event.target.value)}>
              <option value="" disabled>
                {zh ? "选择节点" : "Choose a node"}
              </option>
              {nodes
                .filter((n) => n.id !== node.id)
                .map((n) => (
                  <option key={n.id} value={n.id}>
                    {label(n)}
                  </option>
                ))}
            </Select>
          </label>
          <Button type="submit" disabled={!byId.has(target)}>
            {zh ? "连接" : "Connect"}
          </Button>
        </form>
      )}
      {node.frameworkId && node.id === "seed-" + node.frameworkId && (
        <Link className="rs-link block" href={"/philosophy/builder#meta/journey/integration/" + node.frameworkId}>
          {zh ? "思想的演变 · 影响图" : "The Evolution of My Mind · Influence map"} →
        </Link>
      )}
      {node.frameworkId && (
        <Link
          href={`/philosophy/library/${node.frameworkId}`}
          className="inline-flex items-center gap-1.5 text-[12.5px] text-accent-ink underline underline-offset-2"
        >
          <FrameworkDot id={node.frameworkId} /> {t("readMore")}: {tl(FRAMEWORKS[node.frameworkId].thinker)}
        </Link>
      )}

      <section className="phil-rule border-t pt-3">
        <h3 className="phil-kicker mb-2">{lang === "zh" ? "情境分析" : "Contextual analysis"}</h3>
        <p className="text-[12.5px] text-muted">
          {lang === "zh"
            ? `${a.degree} 条连接：${a.documented} 条有据可查，${a.interpretive} 条诠释性，${a.personal} 条为你所建。`
            : `${a.degree} connections: ${a.documented} documented, ${a.interpretive} interpretive, ${a.personal} your own.`}
        </p>
        {a.tensions.length > 0 && (
          <Notice tone="warn" className="mt-2">
            {lang === "zh"
              ? "张力：此节点同时与以下对象存在一致/相似与矛盾/批评关系——"
              : "Tension: this node both agrees with and contradicts or criticises — "}
            {a.tensions
              .map((x) => (FRAMEWORKS[x as FrameworkId] ? tl(FRAMEWORKS[x as FrameworkId].thinker) : label(byId.get(x))))
              .join(", ")}
          </Notice>
        )}
        {node.kind === "belief" && a.degree === 0 && (
          <p className="mt-2 text-[12.5px] italic text-muted">
            {lang === "zh"
              ? "把这个信念与某个概念或论证连接起来，看看哪些框架支持或挑战它。"
              : "Connect this belief to concepts or arguments to see which frameworks support or challenge it."}
          </p>
        )}
        {a.frameworks.length > 0 && (
          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
            {lang === "zh" ? "涉及框架：" : "Frameworks involved:"}
            {a.frameworks.map((f) => (
              <span key={f} className="inline-flex items-center gap-1">
                <FrameworkDot id={f} /> {tl(FRAMEWORKS[f].thinker)}
              </span>
            ))}
          </p>
        )}
        <div className="mt-3 space-y-3">
          {EDGE_KINDS.filter((k) => a.byKind[k]?.length).map((k) => (
            <div key={k}>
              <div className="mb-1 flex items-center gap-1.5 text-[12px] font-medium text-ink">
                <span className="inline-block h-0.5 w-4" style={{ background: EDGE_COLOR[k] }} /> {tl(EDGE_KIND_LABELS[k])}
              </div>
              <ul className="space-y-1">
                {a.byKind[k]!.map(({ edge, other, outgoing }) => (
                  <li key={edge.id} className="flex items-start gap-2 text-[12.5px]">
                    <span className="mt-0.5 text-muted">{outgoing ? "→" : "←"}</span>
                    <div className="min-w-0 flex-1">
                      <button className="text-left text-ink hover:underline" onClick={() => other && onSelectNode(other.id)}>
                        {label(other)}
                      </button>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <EdgeBasisBadge basis={edge.basis} />
                        <button
                          className="text-[11px] text-muted underline-offset-2 hover:underline"
                          onClick={() => onSelectEdge(edge.id)}
                        >
                          {t("edit")}
                        </button>
                      </div>
                      {(zh ? edge.noteZh || edge.note : edge.note) && (
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{zh ? edge.noteZh || edge.note : edge.note}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Button variant="danger" size="sm" onClick={() => setConfirm(true)}>
        <Trash2 size={13} /> {t("delete")}
      </Button>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        danger
        title={lang === "zh" ? "删除节点？" : "Delete node?"}
        description={
          lang === "zh" ? `同时删除 ${a.degree} 条连接。` : `This also deletes ${a.degree} connection${a.degree === 1 ? "" : "s"}.`
        }
        confirmLabel={t("delete")}
        onConfirm={async () => {
          await deleteNode(node.id);
          onClose();
        }}
      />
    </div>
  );
}

function EdgePanel({ edge, nodes, onClose }: { edge: ThoughtEdge; nodes: ThoughtNode[]; onClose: () => void }) {
  const { t, tl, lang } = useT();
  const zh = lang === "zh";
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const label = (id: string) => {
    const n = byId.get(id);
    return n ? (zh && n.titleZh ? n.titleZh : n.title) : "?";
  };
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="phil-kicker">
            {lang === "zh" ? "连接" : "Connection"}
            {edge.seed ? ` · ${t("seedLabel")}` : ""}
          </div>
          <h2 className="serif mt-0.5 text-[16px] leading-snug text-ink">
            {label(edge.source)} <span className="text-muted">→</span> {label(edge.target)}
          </h2>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label={t("close")}>
          <X size={15} />
        </Button>
      </div>
      <Field label={lang === "zh" ? "关系类型" : "Relation"}>
        <Select value={edge.kind} onChange={(e) => void updateEdge(edge.id, { kind: e.target.value as EdgeKind })}>
          {EDGE_KINDS.map((k) => (
            <option key={k} value={k}>
              {tl(EDGE_KIND_LABELS[k])}
            </option>
          ))}
        </Select>
      </Field>
      <Field label={lang === "zh" ? "依据" : "Basis"}>
        <Select value={edge.basis} onChange={(e) => void updateEdge(edge.id, { basis: e.target.value as EdgeBasis })}>
          {EDGE_BASES.map((b) => (
            <option key={b} value={b}>
              {tl(EDGE_BASIS_LABELS[b])}
            </option>
          ))}
        </Select>
      </Field>
      {edge.basis === "documented" && !edge.seed && (
        <Notice tone="warn">
          {lang === "zh"
            ? "只有在你能给出来源时才标记为“有据可查”。请在备注中写明来源。"
            : "Only mark a link as documented if you can cite a source — add it in the note."}
        </Notice>
      )}
      {edge.kind === "causal" && (
        <Notice>
          {zh
            ? "这是一条因果假设。请标注时间次序、替代解释和可证伪条件。"
            : "Causal hypothesis only. Note the timing, rival explanations and what would falsify the link."}
        </Notice>
      )}
      {edge.kind === "evidence" && (
        <Notice>
          {zh
            ? "记录研究、设计与结果。相关性本身不能证明因果。"
            : "Cite the study, design and result. Association alone cannot establish causality."}
        </Notice>
      )}
      {edge.kind === "influence" && edge.basis !== "documented" && (
        <Notice>
          {lang === "zh"
            ? "“历史影响”通常应有文献依据；否则考虑使用“概念相似”。"
            : "Historical influence usually needs documentary evidence; otherwise consider “conceptual similarity”."}
        </Notice>
      )}
      <Field label={t("notes")}>
        <BufferedInput
          multiline
          rows={3}
          value={zh ? (edge.noteZh ?? edge.note) : edge.note}
          onCommit={(v) => void updateEdge(edge.id, zh ? { noteZh: v } : { note: v })}
          aria-label={t("notes")}
        />
      </Field>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => void updateEdge(edge.id, { source: edge.target, target: edge.source })}>
          <ArrowLeftRight size={13} /> {lang === "zh" ? "反转方向" : "Reverse"}
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={async () => {
            await deleteEdge(edge.id);
            onClose();
          }}
        >
          <Trash2 size={13} /> {t("delete")}
        </Button>
      </div>
    </div>
  );
}
