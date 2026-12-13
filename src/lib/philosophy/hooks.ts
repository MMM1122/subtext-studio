"use client";
import { useLiveQuery } from "dexie-react-hooks";
import { getPhilDB } from "./db";

/** Reactive reads from the Philosophy Lab database. `undefined` = loading. */

export const useThoughtNodes = () => useLiveQuery(() => getPhilDB().nodes.toArray(), []);
export const useThoughtEdges = () => useLiveQuery(() => getPhilDB().edges.toArray(), []);
export const useTimeline = () => useLiveQuery(() => getPhilDB().timeline.orderBy("order").toArray(), []);
export const useReflections = () => useLiveQuery(() => getPhilDB().reflections.orderBy("updatedAt").reverse().toArray(), []);
export const useDecisions = () => useLiveQuery(() => getPhilDB().decisions.orderBy("updatedAt").reverse().toArray(), []);
export const useBeliefs = () => useLiveQuery(() => getPhilDB().beliefs.orderBy("order").toArray(), []);
export const useVersions = () => useLiveQuery(() => getPhilDB().versions.orderBy("createdAt").reverse().toArray(), []);
export const useDebateRecord = (topicId: string) => useLiveQuery(async () => (await getPhilDB().debates.get(topicId)) ?? null, [topicId]);

/** Counts for the overview page. */
export const useLabCounts = () =>
  useLiveQuery(async () => {
    const db = getPhilDB();
    const [nodes, timeline, reflections, decisions, beliefs, versions] = await Promise.all([
      db.nodes.filter((n) => !n.seed).count(),
      db.timeline.count(),
      db.reflections.count(),
      db.decisions.count(),
      db.beliefs.count(),
      db.versions.count(),
    ]);
    return { nodes, timeline, reflections, decisions, beliefs, versions };
  }, []);

/* ---------------- v2 ---------------- */

export const useNote = (id: string) => useLiveQuery(async () => (await getPhilDB().notes.get(id)) ?? null, [id]);
/** All notes whose id starts with `prefix` (e.g. "matrix:"), as a map. */
export const useNotesByPrefix = (prefix: string) =>
  useLiveQuery(async () => {
    const rows = await getPhilDB().notes.where("id").startsWith(prefix).toArray();
    return new Map(rows.map((r) => [r.id, r]));
  }, [prefix]);
export const useDocRecord = (id: string) => useLiveQuery(async () => (await getPhilDB().docs.get(id)) ?? null, [id]);
export const usePropositions = () => useLiveQuery(() => getPhilDB().propositions.orderBy("order").toArray(), []);
export const useQuestions = () => useLiveQuery(() => getPhilDB().questions.orderBy("order").toArray(), []);
export const useDefinitions = (conceptId?: string) =>
  useLiveQuery(() => (conceptId ? getPhilDB().definitions.where("conceptId").equals(conceptId).toArray() : getPhilDB().definitions.toArray()), [conceptId]);
export const useSnapshots = (entityId: string) =>
  useLiveQuery(async () => (await getPhilDB().snapshots.where("entityId").equals(entityId).sortBy("createdAt")).reverse(), [entityId]);
export const useExperiments = () => useLiveQuery(() => getPhilDB().experiments.orderBy("updatedAt").reverse().toArray(), []);
export const useBeliefLinks = () => useLiveQuery(() => getPhilDB().beliefLinks.toArray(), []);
