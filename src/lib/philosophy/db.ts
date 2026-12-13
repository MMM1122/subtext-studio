import Dexie, { type EntityTable } from "dexie";
import type {
  BeliefItem,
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

export type Sheet = { id: string; fields: Record<string, string>; updatedAt: number };

interface Meta {
  id: string;
  value: unknown;
}

/**
 * Separate IndexedDB database for the Philosophy Lab, so personal reflections stay
 * isolated from manuscript projects (and out of project backups) and the existing
 * schema needs no migration.
 */
export class PhilosophyDB extends Dexie {
  research!: EntityTable<Sheet, "id">;
  nodes!: EntityTable<ThoughtNode, "id">;
  edges!: EntityTable<ThoughtEdge, "id">;
  timeline!: EntityTable<TimelineEntry, "id">;
  reflections!: EntityTable<Reflection, "id">;
  decisions!: EntityTable<DecisionScenario, "id">;
  beliefs!: EntityTable<BeliefItem, "id">;
  versions!: EntityTable<PhilosophyVersion, "id">;
  debates!: EntityTable<DebateRecord, "id">;
  meta!: EntityTable<Meta, "id">;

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
    this.version(2).stores({ research: "id, updatedAt" });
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

export const PHIL_TABLES = [
  "nodes",
  "edges",
  "timeline",
  "reflections",
  "decisions",
  "beliefs",
  "versions",
  "debates",
  "research",
] as const;
export type PhilTable = (typeof PHIL_TABLES)[number];

export function patch<T>(table: unknown, id: string, changes: Partial<T>): Promise<number> {
  return (table as { update: (key: string, changes: unknown) => Promise<number> }).update(id, changes);
}
