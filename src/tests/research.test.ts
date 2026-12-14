import Dexie from "dexie";
import { describe, it, expect } from "vitest";
import { getPhilDB, PhilosophyDB } from "@/lib/philosophy/db";
import { importLab, exportLab, labMarkdown } from "@/lib/philosophy/export";
import { writeSheet, snapshot, readGroup } from "@/lib/philosophy/research";
import {
  addDecision,
  updateDecision,
  removeDecisionAction,
  deleteDecision,
  addReflection,
  updateReflection,
  deleteReflection,
} from "@/lib/philosophy/repo";
import { MATRIX_DIMENSIONS } from "@/features/philosophy/types";
import { concepts } from "@/features/philosophy/research/concepts";
import { papers, facets } from "@/features/philosophy/research/papers";
import { propositions, critiques, questions } from "@/features/philosophy/research/problems";
import { factorial, posterior, utility, simulate, families } from "@/features/philosophy/research/math";

describe("research notebooks", () => {
  it("adds sheets while retaining existing version 1 records and graph state", async () => {
    const legacy = new Dexie("research-upgrade-" + Date.now());
    legacy.version(1).stores({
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
    await legacy.table("meta").add({ id: "networkSeeded", value: 42 });
    await legacy.table("reflections").add({ id: "first", title: "A saved reading" });
    legacy.close();
    const upgraded = new PhilosophyDB(legacy.name);
    await upgraded.open();
    expect(await upgraded.research.count()).toBe(0);
    expect((await upgraded.reflections.get("first"))?.title).toBe("A saved reading");
    expect((await upgraded.meta.get("networkSeeded"))?.value).toBe(42);
    await upgraded.delete();
  });
  it("merges concurrent fields, snapshots, and round-trips private notes", async () => {
    const id = "claim:2";
    const table = getPhilDB().research;
    await Promise.all([writeSheet(id, { statement: "First claim" }), writeSheet(id, { status: "proposed" })]);
    await snapshot(id, { statement: "default", definitions: "base" });
    await writeSheet(id, { statement: "Second claim" });
    const old = await readGroup("version:" + id);
    expect(old[0].fields).toEqual({ statement: "First claim", status: "proposed", definitions: "base" });
    const backup = await exportLab();
    await table.clear();
    await importLab(JSON.parse(JSON.stringify(backup)), "replace");
    expect((await table.get(id))?.fields.statement).toBe("Second claim");
    expect(await readGroup("version:" + id)).toEqual(old);
    expect(await labMarkdown("zh")).toContain("First claim");
    expect(await labMarkdown("en")).toContain("Second claim");
  });
  it("reads a v1 backup and rejects malformed sheets before replacing records", async () => {
    await writeSheet("rq:2", { statement: "KEEP" });
    const backup = JSON.parse(JSON.stringify(await exportLab()));
    backup.data.research[0].fields.statement = {};
    await expect(importLab(backup, "replace")).rejects.toThrow();
    delete backup.data.research;
    backup.schemaVersion = 1;
    await importLab(backup, "merge");
    expect((await getPhilDB().research.get("rq:2"))?.fields.statement).toBe("KEEP");
  });
  it("removes related records and retains a surviving action's note", async () => {
    const d = await addDecision("Test");
    await updateDecision(d.id, { actions: ["a", "b", "c"] });
    const id = "decision:" + d.id;
    await writeSheet(id, { "option-0": "a", "option-2": "c", interest: "test" });
    await removeDecisionAction(d.id, 0);
    expect((await getPhilDB().research.get(id))?.fields).toEqual({ "option-1": "c", interest: "test" });
    await deleteDecision(d.id);
    const r = await addReflection();
    await updateReflection(r.id, { title: "current" });
    await snapshot("reflection:" + r.id, { title: "private" });
    expect((await readGroup("version:reflection:" + r.id))[0].fields.title).toBe("current");
    await deleteReflection(r.id);
    expect(await getPhilDB().research.count()).toBe(0);
  });
});
describe("research corpus and examples", () => {
  it("resolves concept and reading links in both directions", () => {
    expect(MATRIX_DIMENSIONS).toHaveLength(20);
    expect(questions).toHaveLength(20);
    expect(propositions).toHaveLength(16);
    expect(critiques).toHaveLength(8);
    expect(Object.keys(concepts)).toHaveLength(23);
    expect(papers).toHaveLength(16);
    for (const c of Object.values(concepts)) {
      expect(concepts).toHaveProperty(c.related);
      expect(papers.map((p) => p.id)).toContain(c.source);
    }
    for (const p of papers) {
      expect(concepts).toHaveProperty(p.concept);
      expect(p.details).toHaveLength(facets.length);
      expect(p.url).toMatch(/^https:\/\//);
      expect(p.details.every((pair) => pair.every((t) => t.trim()))).toBe(true);
    }
  });
  it("recovers a balanced factorial interaction without noise and reproduces seeded samples", () => {
    const clean = factorial(42, 10, 2, 3, -1, 0);
    expect(clean.beta).toEqual([2, 2, 3, -1]);
    expect(clean.variance).toBe(0);
    expect(clean.fitted).toEqual(clean.rows.map((r) => r.y));
    expect(factorial(42, 4, 2, 3, -1, 1)).toEqual(factorial(42, 4, 2, 3, -1, 1));
  });
  it("keeps utility components signed and allows pleasure and suffering together", () => {
    expect(utility({ outcome: 0, intrinsic: 4, information: 3, effort: 2, harm: 1, opportunity: 1 })).toBe(3);
    expect(posterior(0.5, 3)).toBe(0.75);
    for (const family of families) {
      const values = { D: 8, E: 7, I: 7, M: 5, A: 6, C: 4, P: 7, X: 4, R: 3, O: 9 };
      const result = simulate(
        values,
        family,
        { cost: 0.4, interest: 0.6, relief: 0.2, cut: 6, cross: 0.1, prior: 0.5, reward: 0.5, burden: 0.2 },
        "ID",
      );
      expect(result.S).toBeGreaterThan(0);
      expect(result.J).toBeGreaterThan(0);
      expect(result.S + result.J).not.toBe(10);
      expect(result.W).toBeGreaterThanOrEqual(0);
      expect(result.W).toBeLessThanOrEqual(10);
    }
  });
});
