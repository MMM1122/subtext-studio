import { newId, now } from "@/lib/utils/id";
import { SEED_EDGES, SEED_NODES } from "@/features/philosophy/content/network-seed";
import type {
  BeliefItem,
  BeliefKind,
  DebateRecord,
  DecisionScenario,
  EdgeBasis,
  EdgeKind,
  FrameworkId,
  NodeKind,
  PhilosophyVersion,
  Reflection,
  ReflectionCategory,
  ThoughtEdge,
  ThoughtNode,
  TimelineEntry,
  TimelineKind,
} from "@/features/philosophy/types";
import { getPhilDB, patch } from "./db";

/* ---------------- Thought network ---------------- */

const SEED_FLAG = "networkSeeded";

function seedRows(): { nodes: ThoughtNode[]; edges: ThoughtEdge[] } {
  const t = now();
  return {
    nodes: SEED_NODES.map((s) => ({ ...s, frameworkId: s.frameworkId ?? null, seed: true, createdAt: t, updatedAt: t })),
    edges: SEED_EDGES.map((s) => ({ ...s, seed: true, createdAt: t, updatedAt: t })),
  };
}

/** Insert the curated seed graph once. Idempotent and safe under concurrent calls. */
export async function ensureNetworkSeed(): Promise<boolean> {
  const db = getPhilDB();
  return db.transaction("rw", db.nodes, db.edges, db.meta, async () => {
    if (await db.meta.get(SEED_FLAG)) return false;
    const { nodes, edges } = seedRows();
    await db.nodes.bulkPut(nodes);
    await db.edges.bulkPut(edges);
    await db.meta.put({ id: SEED_FLAG, value: now() });
    return true;
  });
}

/** Re-add any curated seed nodes/edges that were deleted (keeps user edits to existing ones). */
export async function restoreSeedNetwork(): Promise<number> {
  const db = getPhilDB();
  return db.transaction("rw", db.nodes, db.edges, db.meta, async () => {
    const { nodes, edges } = seedRows();
    const haveN = new Set((await db.nodes.toArray()).map((x) => x.id));
    const haveE = new Set((await db.edges.toArray()).map((x) => x.id));
    const addN = nodes.filter((x) => !haveN.has(x.id));
    const allN = new Set([...haveN, ...addN.map((x) => x.id)]);
    const addE = edges.filter((x) => !haveE.has(x.id) && allN.has(x.source) && allN.has(x.target));
    await db.nodes.bulkPut(addN);
    await db.edges.bulkPut(addE);
    await db.meta.put({ id: SEED_FLAG, value: now() });
    return addN.length + addE.length;
  });
}

export async function addNode(
  kind: NodeKind,
  title: string,
  position: { x: number; y: number },
  frameworkId: FrameworkId | null = null,
) {
  const t = now();
  const node: ThoughtNode = {
    id: newId(),
    kind,
    title: title.trim() || "Untitled",
    notes: "",
    frameworkId,
    position,
    createdAt: t,
    updatedAt: t,
  };
  await getPhilDB().nodes.add(node);
  return node;
}

export function updateNode(id: string, changes: Partial<Omit<ThoughtNode, "id" | "createdAt">>) {
  return patch<ThoughtNode>(getPhilDB().nodes, id, { ...changes, updatedAt: now() });
}

/** Delete a node and every edge attached to it. */
export async function deleteNode(id: string) {
  const db = getPhilDB();
  await db.transaction("rw", db.nodes, db.edges, async () => {
    await db.edges.where("source").equals(id).delete();
    await db.edges.where("target").equals(id).delete();
    await db.nodes.delete(id);
  });
}

export async function addEdge(source: string, target: string, kind: EdgeKind = "similarity", basis: EdgeBasis = "personal") {
  if (source === target) throw new Error("A node cannot connect to itself");
  const t = now();
  const edge: ThoughtEdge = { id: newId(), source, target, kind, basis, note: "", createdAt: t, updatedAt: t };
  await getPhilDB().edges.add(edge);
  return edge;
}

export function updateEdge(id: string, changes: Partial<Omit<ThoughtEdge, "id" | "createdAt">>) {
  return patch<ThoughtEdge>(getPhilDB().edges, id, { ...changes, updatedAt: now() });
}

export function deleteEdge(id: string) {
  return getPhilDB().edges.delete(id);
}

/* ---------------- Timeline ---------------- */

export async function addTimelineEntry(kind: TimelineKind, title = "") {
  const db = getPhilDB();
  const last = await db.timeline.orderBy("order").last();
  const t = now();
  const entry: TimelineEntry = {
    id: newId(),
    kind,
    period: "",
    title,
    body: "",
    order: (last?.order ?? -1) + 1,
    createdAt: t,
    updatedAt: t,
  };
  await db.timeline.add(entry);
  return entry;
}

export function updateTimelineEntry(id: string, changes: Partial<Omit<TimelineEntry, "id" | "createdAt">>) {
  return patch<TimelineEntry>(getPhilDB().timeline, id, { ...changes, updatedAt: now() });
}

export function deleteTimelineEntry(id: string) {
  return getPhilDB().timeline.delete(id);
}

/** Move an entry one step earlier (-1) or later (+1); renumbers to keep order dense. */
export async function moveTimelineEntry(id: string, dir: -1 | 1) {
  const db = getPhilDB();
  await db.transaction("rw", db.timeline, async () => {
    const all = await db.timeline.orderBy("order").toArray();
    const i = all.findIndex((e) => e.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= all.length) return;
    [all[i], all[j]] = [all[j], all[i]];
    await Promise.all(all.map((e, k) => (e.order === k ? null : db.timeline.update(e.id, { order: k }))));
  });
}

/* ---------------- Reflections ---------------- */

export async function addReflection(category: ReflectionCategory | null = null) {
  const t = now();
  const r: Reflection = {
    id: newId(),
    title: "",
    category,
    younger: "",
    present: "",
    remembered: "",
    interpretation: "",
    evidence: "",
    alternative: "",
    uncertainty: "unknown",
    uncertaintyNote: "",
    createdAt: t,
    updatedAt: t,
  };
  await getPhilDB().reflections.add(r);
  return r;
}

export function updateReflection(id: string, changes: Partial<Omit<Reflection, "id" | "createdAt">>) {
  return patch<Reflection>(getPhilDB().reflections, id, { ...changes, updatedAt: now() });
}

export function deleteReflection(id: string) {
  const db = getPhilDB();
  const key = "reflection:" + id;
  return db.transaction("rw", db.reflections, db.research, async () => {
    await db.reflections.delete(id);
    await db.research.delete(key);
    await db.research
      .where("id")
      .startsWith("version:" + key + ":")
      .delete();
  });
}

/* ---------------- Decisions ---------------- */

export async function addDecision(title = "") {
  const t = now();
  const d: DecisionScenario = {
    id: newId(),
    title,
    context: "",
    actions: [],
    constraints: "",
    values: "",
    uncertainties: "",
    consequences: "",
    opportunityCosts: "",
    frameworkNotes: {},
    synthesis: "",
    createdAt: t,
    updatedAt: t,
  };
  await getPhilDB().decisions.add(d);
  return d;
}

export function updateDecision(id: string, changes: Partial<Omit<DecisionScenario, "id" | "createdAt">>) {
  return patch<DecisionScenario>(getPhilDB().decisions, id, { ...changes, updatedAt: now() });
}

// Keep indexed counterfactual notes aligned when a preceding option is deleted.
export function removeDecisionAction(id: string, index: number) {
  const db = getPhilDB();
  return db.transaction("rw", db.decisions, db.research, async () => {
    const decision = await db.decisions.get(id);
    if (!decision || index < 0 || index >= decision.actions.length) return;
    const sheet = await db.research.get("decision:" + id);
    if (sheet) {
      const { fields } = sheet;
      for (let i = index; i < decision.actions.length; i++) {
        const next = fields["option-" + (i + 1)];
        if (next === undefined) delete fields["option-" + i];
        else fields["option-" + i] = next;
      }
      await db.research.put({ ...sheet, updatedAt: now() });
    }
    await updateDecision(id, { actions: decision.actions.filter((_, i) => i !== index) });
  });
}

export function deleteDecision(id: string) {
  const db = getPhilDB();
  const key = "decision:" + id;
  return db.transaction("rw", db.decisions, db.research, async () => {
    await db.decisions.delete(id);
    await db.research.delete(key);
    await db.research
      .where("id")
      .startsWith("version:" + key + ":")
      .delete();
  });
}

/* ---------------- Personal philosophy ---------------- */

export async function addBelief(kind: BeliefKind, text = "") {
  const db = getPhilDB();
  const last = await db.beliefs.orderBy("order").last();
  const t = now();
  const b: BeliefItem = {
    id: newId(),
    kind,
    text,
    status: "uncertain",
    frameworks: [],
    note: "",
    order: (last?.order ?? -1) + 1,
    createdAt: t,
    updatedAt: t,
  };
  await db.beliefs.add(b);
  return b;
}

export function updateBelief(id: string, changes: Partial<Omit<BeliefItem, "id" | "createdAt">>) {
  return patch<BeliefItem>(getPhilDB().beliefs, id, { ...changes, updatedAt: now() });
}

export function deleteBelief(id: string) {
  return getPhilDB().beliefs.delete(id);
}

/** Snapshot the whole personal philosophy as a named version. */
export async function saveVersion(label: string, note = "") {
  const db = getPhilDB();
  const items = await db.beliefs.orderBy("order").toArray();
  const v: PhilosophyVersion = { id: newId(), label: label.trim() || new Date().toLocaleString(), note, items, createdAt: now() };
  await db.versions.add(v);
  return v;
}

export function deleteVersion(id: string) {
  return getPhilDB().versions.delete(id);
}

/* ---------------- Debates ---------------- */

export async function saveDebate(topicId: string, changes: Partial<Omit<DebateRecord, "id">>) {
  const db = getPhilDB();
  const existing = await db.debates.get(topicId);
  const rec: DebateRecord = { id: topicId, frameworks: [], reflection: "", ...existing, ...changes, updatedAt: now() };
  await db.debates.put(rec);
  return rec;
}
