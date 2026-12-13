import Dexie, { type EntityTable } from "dexie";
import type {
  BeliefItem,
  BeliefLink,
  ConceptDefinition,
  DocRecord,
  ExperimentDesign,
  PersonalNote,
  Proposition,
  ResearchQuestion,
  Snapshot,
  DebateRecord,
  DecisionScenario,
  PhilosophyVersion,
  Reflection,
  ThoughtEdge,
  ThoughtNode,
  TimelineEntry,
} from "@/features/philosophy/types";

export const PHIL_DB_NAME = "subtext-philosophy";
export const PHIL_SCHEMA_VERSION = 2;

interface Meta {
  id: string;
  value: unknown;
}

/**
 * Separate IndexedDB database for the Philosophy Lab, so personal reflections stay
 * isolated from manuscript projects (and out of project backups) and the existing
 * schema needs no migration. v1 → v2 only adds tables (Dexie upgrades in place).
 */
export class PhilosophyDB extends Dexie {
  nodes!: EntityTable<ThoughtNode, "id">;
  edges!: EntityTable<ThoughtEdge, "id">;
  timeline!: EntityTable<TimelineEntry, "id">;
  reflections!: EntityTable<Reflection, "id">;
  decisions!: EntityTable<DecisionScenario, "id">;
  beliefs!: EntityTable<BeliefItem, "id">;
  versions!: EntityTable<PhilosophyVersion, "id">;
  debates!: EntityTable<DebateRecord, "id">;
  meta!: EntityTable<Meta, "id">;
  // v2
  notes!: EntityTable<PersonalNote, "id">;
  docs!: EntityTable<DocRecord, "id">;
  propositions!: EntityTable<Proposition, "id">;
  questions!: EntityTable<ResearchQuestion, "id">;
  definitions!: EntityTable<ConceptDefinition, "id">;
  snapshots!: EntityTable<Snapshot, "id">;
  experiments!: EntityTable<ExperimentDesign, "id">;
  beliefLinks!: EntityTable<BeliefLink, "id">;

  constructor(name = PHIL_DB_NAME) {
    super(name);
    this.version(1).stores({
      nodes: "id, kind, updatedAt",
      edges: "id, source, target, kind",
      timeline: "id, order, kind",
      reflections: "id, updatedAt, category",
      decisions: "id, updatedAt",
      beliefs: "id, order, kind, status",
      versions: "id, createdAt",
      debates: "id",
      meta: "id",
    });
    // v2 (Architecture of Thought): new tables only — every v1 table and row is kept as is.
    this.version(2).stores({
      notes: "id, updatedAt",
      docs: "id",
      propositions: "id, order, status",
      questions: "id, order, priority",
      definitions: "id, conceptId",
      snapshots: "id, entityId, createdAt",
      experiments: "id, updatedAt",
      beliefLinks: "id, source, target",
    });
  }
}

let _db: PhilosophyDB | null = null;

export function getPhilDB(): PhilosophyDB {
  if (!_db) _db = new PhilosophyDB();
  return _db;
}

/** Test helper. */
export function setPhilDB(db: PhilosophyDB | null) {
  _db = db;
}

export const PHIL_TABLES_V1 = ["nodes", "edges", "timeline", "reflections", "decisions", "beliefs", "versions", "debates"] as const;
export const PHIL_TABLES_V2 = ["notes", "docs", "propositions", "questions", "definitions", "snapshots", "experiments", "beliefLinks"] as const;
export const PHIL_TABLES = [...PHIL_TABLES_V1, ...PHIL_TABLES_V2] as const;
export type PhilTable = (typeof PHIL_TABLES)[number];

export function patch<T>(table: unknown, id: string, changes: Partial<T>): Promise<number> {
  return (table as { update: (key: string, changes: unknown) => Promise<number> }).update(id, changes);
}
