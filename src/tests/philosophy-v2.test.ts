import Dexie from "dexie";
import { describe, expect, it } from "vitest";
import { CONCEPTS, CONCEPT_BY_ID } from "@/features/philosophy/content/concepts";
import { LIBRARY_V2 } from "@/features/philosophy/content/library-v2";
import { LITERATURE, LIT_BY_ID } from "@/features/philosophy/content/literature";
import { MATRIX } from "@/features/philosophy/content/matrix";
import { PROPOSITION_SEEDS } from "@/features/philosophy/content/propositions";
import { RQ_SEEDS } from "@/features/philosophy/content/research";
import { CRITIQUES, MATRICES, SCENARIOS, SUFFERING_MATRIX, SUFFERING_QUESTIONS } from "@/features/philosophy/content/suffering";
import { SEED_EDGES, SEED_NODES, SEED_V2_IDS } from "@/features/philosophy/content/network-seed";
import { defaultArchitecture, downstream } from "@/features/philosophy/content/architecture";
import { affectedBeliefs, detectTensions } from "@/features/philosophy/logic";
import { DEFAULT_INPUTS, DEFAULT_WEIGHTS, MODEL_KINDS, evaluate, ols, sweep, synthetic2x2, utility } from "@/features/philosophy/models";
import { FRAMEWORK_IDS, MATRIX_DIMENSIONS, type BeliefItem, type BeliefLink, type L } from "@/features/philosophy/types";
import { PhilosophyDB, getPhilDB, setPhilDB } from "@/lib/philosophy/db";
import { exportLab, importLab, labMarkdown } from "@/lib/philosophy/export";
import { ensureNetworkSeed } from "@/lib/philosophy/repo";
import {
  addBeliefLink,
  addDefinition,
  addProposition,
  addQuestion,
  ensurePropositionSeed,
  ensureQuestionSeed,
  saveSnapshot,
  setDoc,
  setNote,
  setPropositionStatus,
} from "@/lib/philosophy/repo2";

const filled = (v: L) => v.en.trim().length > 0 && v.zh.trim().length > 0;

describe("v2 content integrity", () => {
  it("defines all 23 concepts bilingually with every field", () => {
    expect(CONCEPTS).toHaveLength(23);
    for (const c of CONCEPTS) {
      for (const k of ["term", "definition", "philosophy", "cognitive", "operational", "example", "counterexample", "measurement", "limits"] as const) expect(filled(c[k]), `${c.id}.${k}`).toBe(true);
      for (const r of c.related) expect(CONCEPT_BY_ID[r], `${c.id} → ${r}`).toBeDefined();
      for (const r of c.refs) expect(LIT_BY_ID[r], `${c.id} ref ${r}`).toBeDefined();
    }
    expect(CONCEPT_BY_ID.suffering.perspectives?.social).toBeDefined();
  });

  it("has a 20-dimension matrix with no numeric scores", () => {
    expect(MATRIX_DIMENSIONS).toHaveLength(20);
    for (const d of MATRIX_DIMENSIONS) for (const f of FRAMEWORK_IDS) expect(filled(MATRIX[d][f].text), `${d}/${f}`).toBe(true);
  });

  it("covers library additions, the suffering comparison and the user's propositions", () => {
    for (const f of FRAMEWORK_IDS) {
      expect(filled(LIBRARY_V2[f].centralQuestion)).toBe(true);
      expect(LIBRARY_V2[f].originalTexts.length).toBeGreaterThan(0);
      expect(LIBRARY_V2[f].counterarguments.length).toBeGreaterThan(0);
    }
    expect(SUFFERING_QUESTIONS).toHaveLength(10);
    for (const q of SUFFERING_QUESTIONS) for (const f of FRAMEWORK_IDS) expect(filled(SUFFERING_MATRIX[q.id][f].text)).toBe(true);
    expect(CRITIQUES).toHaveLength(8);
    expect(PROPOSITION_SEEDS.map((p) => p.code)).toEqual(["001", "002", "003", "004", "005", "006"]);
    expect(RQ_SEEDS).toHaveLength(10);
    expect(MATRICES.map((m) => m.id)).toEqual(["A", "B", "C", "D"]);
  });

  it("literature entries are unique, linked over https and labelled by kind", () => {
    const ids = LITERATURE.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of LITERATURE) if (s.url) expect(s.url.startsWith("https://")).toBe(true);
    expect(LIT_BY_ID["nietzsche-gm"].kind).toBe("primary");
  });

  it("v2 seed rows exist and reference valid nodes", () => {
    const nodeIds = new Set(SEED_NODES.map((n) => n.id));
    for (const id of SEED_V2_IDS) expect(nodeIds.has(id) || SEED_EDGES.some((e) => e.id === id), id).toBe(true);
    expect(SEED_EDGES.filter((e) => e.id.startsWith("seed-e-t-"))).toHaveLength(6);
  });

  it("enjoyment and suffering are separate axes in matrix D", () => {
    const d = MATRICES.find((m) => m.id === "D")!;
    // A scenario can be high on both (chosen marathon), i.e. not inverses.
    const marathon = SCENARIOS.find((s) => s.id === "marathon")!.values;
    expect(d.x.derive(marathon)).toBeGreaterThanOrEqual(3);
    expect(d.y.derive(marathon)).toBeGreaterThanOrEqual(3);
  });
});

describe("models", () => {
  it("keeps outputs in [0, 1] for every model", () => {
    for (const k of MODEL_KINDS) {
      const o = evaluate(k, DEFAULT_INPUTS, DEFAULT_WEIGHTS);
      for (const v of [o.S, o.J, o.W]) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(1);
      }
    }
  });

  it("the interaction model flattens the difficulty slope at high interest", () => {
    const pts = sweep("interaction", DEFAULT_INPUTS, DEFAULT_WEIGHTS, "D", "I", "S");
    const slope = (k: "low" | "high") => pts[pts.length - 1][k] - pts[0][k];
    expect(slope("high")).toBeLessThan(slope("low"));
  });

  it("OLS recovers known coefficients and synthetic 2×2 effects", () => {
    const X = [0, 1, 2, 3, 4].map((x) => [1, x]);
    const b = ols(X, [0, 1, 2, 3, 4].map((x) => 2 + 3 * x));
    expect(b[0]).toBeCloseTo(2, 6);
    expect(b[1]).toBeCloseTo(3, 6);
    const r = synthetic2x2({ n: 400, base: 4, interest: 1, meaning: 0.5, interaction: 0.8, sd: 0.5, seed: 3 });
    expect(r.coef.interest).toBeCloseTo(1, 0);
    expect(r.coef.interaction).toBeCloseTo(0.8, 0);
  });

  it("utility allows a zero-external-reward activity to win", () => {
    expect(utility({ outcome: 0, intrinsic: 6, information: 2, effort: 3, harm: 0, opportunity: 2 })).toBeGreaterThan(utility({ outcome: 4, intrinsic: 0, information: 0, effort: 2, harm: 0, opportunity: 3 }));
  });
});

describe("graphs", () => {
  it("traces downstream effects in the causal architecture, including loops", () => {
    const st = defaultArchitecture();
    const r = downstream(st, "interest");
    expect(r.has("curiosity")).toBe(true);
    expect(r.has("interest")).toBe(true);
  });

  it("finds beliefs affected by a revision and flags potential tensions without verdicts", () => {
    const b = (id: string, status: BeliefItem["status"]): BeliefItem => ({ id, kind: "belief", text: id, status, frameworks: [], note: "", order: 0, createdAt: 0, updatedAt: 0 });
    const items = [b("a", "accepted"), b("b", "accepted"), b("c", "rejected"), b("d", "accepted")];
    const k = (id: string, source: string, target: string, kind: BeliefLink["kind"]): BeliefLink => ({ id, source, target, kind, createdAt: 0 });
    const links = [k("1", "a", "b", "supports"), k("2", "d", "c", "depends"), k("3", "a", "d", "conflicts")];
    expect([...affectedBeliefs("a", links)]).toEqual(["b"]);
    expect([...affectedBeliefs("c", links)]).toEqual(["d"]);
    const t = detectTensions(items, links).map((x) => x.kind).sort();
    expect(t).toEqual(["conflict", "rejected-dependency"]);
  });
});

describe("v2 persistence & migration", () => {
  it("upgrades a v1 database in place without losing rows", async () => {
    const name = `mig-${Date.now()}`;
    const v1 = new Dexie(name);
    v1.version(1).stores({ nodes: "id, kind, updatedAt", edges: "id, source, target, kind", timeline: "id, order, kind", reflections: "id, updatedAt, category", decisions: "id, updatedAt", beliefs: "id, order, kind, status", versions: "id, createdAt", debates: "id", meta: "id" });
    await v1.open();
    await v1.table("reflections").add({ id: "r1", title: "kept", category: null, younger: "", present: "", remembered: "", interpretation: "", evidence: "", alternative: "", uncertainty: "unknown", uncertaintyNote: "", createdAt: 1, updatedAt: 1 });
    await v1.table("meta").put({ id: "networkSeeded", value: 1 });
    await v1.table("nodes").put({ ...SEED_NODES[0], seed: true, createdAt: 1, updatedAt: 1 });
    v1.close();

    const v2 = new PhilosophyDB(name);
    await v2.open();
    setPhilDB(v2);
    expect(v2.verno).toBe(2);
    expect((await v2.reflections.get("r1"))?.title).toBe("kept");
    expect(await v2.propositions.count()).toBe(0);
    // v1-seeded graphs receive the new tension nodes once
    expect(await ensureNetworkSeed()).toBe(true);
    expect(await v2.nodes.get("seed-genealogy")).toBeDefined();
    expect(await v2.edges.get("seed-e-t-schop-nietz")).toBeUndefined(); // endpoint philosophers were not in this partial graph
    expect(await ensureNetworkSeed()).toBe(false);
  });

  it("seeds propositions and research questions once and records status history and versions", async () => {
    const r = await Promise.all([ensurePropositionSeed(), ensurePropositionSeed()]);
    expect(r.filter(Boolean)).toHaveLength(1);
    await ensureQuestionSeed();
    const db = getPhilDB();
    expect(await db.propositions.count()).toBe(6);
    expect(await db.questions.count()).toBe(10);
    await setPropositionStatus("seed-prop-001", "investigating");
    await setPropositionStatus("seed-prop-001", "partial", "after reading");
    const p = (await db.propositions.get("seed-prop-001"))!;
    expect(p.history.map((h) => h.status)).toEqual(["proposed", "investigating", "partial"]);
    await saveSnapshot("proposition", p.id, p);
    expect(await db.snapshots.where("entityId").equals(p.id).count()).toBe(1);
    const id = await addProposition("New claim");
    expect((await db.propositions.get(id))?.code).toBe("007");
    const q = await addQuestion("RQ new");
    expect((await db.questions.get(q))?.code).toBe("RQ11");
  });

  it("exports v2 data, re-imports it, and still accepts v1 files", async () => {
    await ensurePropositionSeed();
    await setNote("matrix:freedom", { text: "I disagree", stance: "disagree" });
    await setDoc("suff:temporal", { x: 1 });
    await addDefinition("suffering", "My definition", "psychological");
    const exp = await exportLab();
    expect(exp.schemaVersion).toBe(2);
    expect(exp.data.notes).toHaveLength(1);
    const md = await labMarkdown("en");
    expect(md).toContain("P001");
    expect(md).toContain("I disagree");

    const db = getPhilDB();
    await Promise.all([db.notes.clear(), db.propositions.clear(), db.docs.clear(), db.definitions.clear()]);
    const counts = await importLab(JSON.parse(JSON.stringify(exp)), "merge");
    expect(counts.propositions).toBe(6);
    expect((await db.notes.get("matrix:freedom"))?.stance).toBe("disagree");

    const v1File = { format: "subtext-philosophy-lab", schemaVersion: 1, data: { nodes: [], edges: [], timeline: [], reflections: [], decisions: [], beliefs: [], versions: [], debates: [] } };
    const c1 = await importLab(v1File, "merge");
    expect(c1.notes).toBe(0);
    expect(await db.notes.count()).toBe(1);
  });

  it("refuses self-links between beliefs", async () => {
    await expect(addBeliefLink("x", "x", "supports")).rejects.toThrow();
  });
});
