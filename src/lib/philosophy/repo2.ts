import { newId, now } from "@/lib/utils/id";
import { PROPOSITION_SEEDS } from "@/features/philosophy/content/propositions";
import { RQ_SEEDS } from "@/features/philosophy/content/research";
import type {
  BeliefLinkKind,
  ConceptDefinition,
  DefinitionPerspective,
  ExperimentDesign,
  ItemLink,
  NoteStance,
  Proposition,
  PropositionStatus,
  ResearchQuestion,
  Snapshot,
} from "@/features/philosophy/types";
import { getPhilDB, patch } from "./db";

/* ---------------- Personal notes (keyed annotations) ---------------- */

export async function setNote(id: string, changes: { text?: string; stance?: NoteStance | null }) {
  const db = getPhilDB();
  const prev = await db.notes.get(id);
  const next = { id, text: prev?.text ?? "", stance: prev?.stance ?? null, ...changes, updatedAt: now() };
  if (!next.text.trim() && !next.stance) return db.notes.delete(id);
  await db.notes.put(next);
}

/* ---------------- Docs (JSON state for interactive tools) ---------------- */

export async function setDoc(id: string, data: unknown) {
  await getPhilDB().docs.put({ id, data, updatedAt: now() });
}

export async function deleteDoc(id: string) {
  await getPhilDB().docs.delete(id);
}

/* ---------------- Propositions ---------------- */

const PROP_FLAG = "propositionsSeeded";

export async function ensurePropositionSeed(): Promise<boolean> {
  const db = getPhilDB();
  return db.transaction("rw", db.propositions, db.meta, async () => {
    if (await db.meta.get(PROP_FLAG)) return false;
    const t = now();
    await db.propositions.bulkPut(
      PROPOSITION_SEEDS.map((p, i) => ({
        id: `seed-prop-${p.code}`,
        code: p.code,
        statement: p.statement.en,
        statementZh: p.statement.zh,
        fields: {},
        status: "proposed" as const,
        history: [{ status: "proposed" as const, at: t }],
        links: p.links,
        userOriginated: true,
        seed: true,
        order: i,
        createdAt: t,
        updatedAt: t,
      })),
    );
    await db.meta.put({ id: PROP_FLAG, value: t });
    return true;
  });
}

export async function addProposition(statement: string): Promise<string> {
  const db = getPhilDB();
  const all = await db.propositions.toArray();
  const max = all.reduce((m, p) => Math.max(m, Number.parseInt(p.code, 10) || 0), 0);
  const t = now();
  const p: Proposition = {
    id: newId(),
    code: String(max + 1).padStart(3, "0"),
    statement,
    fields: {},
    status: "proposed",
    history: [{ status: "proposed", at: t }],
    links: [],
    userOriginated: true,
    order: all.length ? Math.max(...all.map((x) => x.order)) + 1 : 0,
    createdAt: t,
    updatedAt: t,
  };
  await db.propositions.add(p);
  return p.id;
}

export function updateProposition(id: string, changes: Partial<Proposition>) {
  return patch<Proposition>(getPhilDB().propositions, id, { ...changes, updatedAt: now() });
}

export async function setPropositionStatus(id: string, status: PropositionStatus, note?: string) {
  const db = getPhilDB();
  const p = await db.propositions.get(id);
  if (!p || p.status === status) return;
  await patch<Proposition>(db.propositions, id, { status, history: [...p.history, { status, at: now(), note }], updatedAt: now() });
}

export async function deleteProposition(id: string) {
  const db = getPhilDB();
  await db.transaction("rw", db.propositions, db.snapshots, async () => {
    await db.propositions.delete(id);
    await db.snapshots.where("entityId").equals(id).delete();
  });
}

export function toggleLink(links: ItemLink[], link: ItemLink): ItemLink[] {
  return links.some((l) => l.kind === link.kind && l.ref === link.ref) ? links.filter((l) => !(l.kind === link.kind && l.ref === link.ref)) : [...links, link];
}

/* ---------------- Snapshots (version history) ---------------- */

export async function saveSnapshot(entity: Snapshot["entity"], entityId: string, data: unknown, label = "") {
  const s: Snapshot = { id: newId(), entity, entityId, label: label || new Date().toLocaleString(), data: structuredClone(data), createdAt: now() };
  await getPhilDB().snapshots.add(s);
  return s.id;
}

export function deleteSnapshot(id: string) {
  return getPhilDB().snapshots.delete(id);
}

/* ---------------- Research questions ---------------- */

const RQ_FLAG = "questionsSeeded";

export async function ensureQuestionSeed(): Promise<boolean> {
  const db = getPhilDB();
  return db.transaction("rw", db.questions, db.meta, async () => {
    if (await db.meta.get(RQ_FLAG)) return false;
    const t = now();
    await db.questions.bulkPut(
      RQ_SEEDS.map((q, i) => ({
        id: `seed-${q.code.toLowerCase()}`,
        code: q.code,
        text: q.text.en,
        textZh: q.text.zh,
        notes: "",
        priority: 3,
        status: "open" as const,
        links: q.links,
        seed: true,
        order: i,
        createdAt: t,
        updatedAt: t,
      })),
    );
    await db.meta.put({ id: RQ_FLAG, value: t });
    return true;
  });
}

export async function addQuestion(text: string): Promise<string> {
  const db = getPhilDB();
  const all = await db.questions.toArray();
  const max = all.reduce((m, q) => Math.max(m, Number.parseInt(q.code.replace(/\D/g, ""), 10) || 0), 0);
  const t = now();
  const q: ResearchQuestion = {
    id: newId(),
    code: `RQ${max + 1}`,
    text,
    notes: "",
    priority: 3,
    status: "open",
    links: [],
    order: all.length ? Math.max(...all.map((x) => x.order)) + 1 : 0,
    createdAt: t,
    updatedAt: t,
  };
  await db.questions.add(q);
  return q.id;
}

export function updateQuestion(id: string, changes: Partial<ResearchQuestion>) {
  return patch<ResearchQuestion>(getPhilDB().questions, id, { ...changes, updatedAt: now() });
}

export function deleteQuestion(id: string) {
  return getPhilDB().questions.delete(id);
}

/* ---------------- Competing concept definitions ---------------- */

export async function addDefinition(conceptId: string, text: string, perspective: DefinitionPerspective, source = "") {
  const t = now();
  const d: ConceptDefinition = { id: newId(), conceptId, text, perspective, source, createdAt: t, updatedAt: t };
  await getPhilDB().definitions.add(d);
  return d.id;
}

export function updateDefinition(id: string, changes: Partial<ConceptDefinition>) {
  return patch<ConceptDefinition>(getPhilDB().definitions, id, { ...changes, updatedAt: now() });
}

export function deleteDefinition(id: string) {
  return getPhilDB().definitions.delete(id);
}

/* ---------------- Experiment designs ---------------- */

export async function addExperiment(init: Partial<ExperimentDesign> = {}): Promise<string> {
  const t = now();
  const x: ExperimentDesign = {
    id: newId(),
    title: "",
    design: "factorial",
    rqIds: [],
    hypotheses: [],
    fields: {},
    ...init,
    createdAt: t,
    updatedAt: t,
  };
  await getPhilDB().experiments.add(x);
  return x.id;
}

export function updateExperiment(id: string, changes: Partial<ExperimentDesign>) {
  return patch<ExperimentDesign>(getPhilDB().experiments, id, { ...changes, updatedAt: now() });
}

export function deleteExperiment(id: string) {
  return getPhilDB().experiments.delete(id);
}

/* ---------------- Belief links (cognitive schema graph) ---------------- */

export async function addBeliefLink(source: string, target: string, kind: BeliefLinkKind) {
  if (source === target) throw new Error("A belief cannot link to itself.");
  const db = getPhilDB();
  const dup = (await db.beliefLinks.where("source").equals(source).toArray()).find((l) => l.target === target && l.kind === kind);
  if (dup) return dup.id;
  const id = newId();
  await db.beliefLinks.add({ id, source, target, kind, createdAt: now() });
  return id;
}

export function deleteBeliefLink(id: string) {
  return getPhilDB().beliefLinks.delete(id);
}
