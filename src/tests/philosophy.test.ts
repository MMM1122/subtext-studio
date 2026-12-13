import { describe, expect, it } from "vitest";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { MATRIX, DIMENSION_LABELS } from "@/features/philosophy/content/matrix";
import { DEBATE_TOPICS } from "@/features/philosophy/content/debates";
import { SOURCE_BY_ID, SOURCES } from "@/features/philosophy/content/sources";
import { SEED_EDGES, SEED_NODES } from "@/features/philosophy/content/network-seed";
import { LENSES } from "@/features/philosophy/content/lenses";
import {
  analyseNode,
  assembleDebate,
  diffBeliefs,
  frameworkConflicts,
  interpretDecision,
  searchLibrary,
  statusCounts,
} from "@/features/philosophy/logic";
import { FRAMEWORK_IDS, MATRIX_DIMENSIONS, VIEW_KEYS, type L } from "@/features/philosophy/types";
import { getPhilDB } from "@/lib/philosophy/db";
import {
  addBelief,
  addDecision,
  addEdge,
  addNode,
  addReflection,
  addTimelineEntry,
  deleteNode,
  ensureNetworkSeed,
  moveTimelineEntry,
  restoreSeedNetwork,
  saveDebate,
  saveVersion,
  updateBelief,
  updateDecision,
  updateReflection,
} from "@/lib/philosophy/repo";
import { exportLab, importLab, labMarkdown } from "@/lib/philosophy/export";

const filled = (v: L) => v.en.trim().length > 0 && v.zh.trim().length > 0;

describe("curated content integrity", () => {
  it("every framework has every required section in English and Chinese", () => {
    expect(FRAMEWORK_LIST.map((f) => f.id)).toEqual([...FRAMEWORK_IDS]);
    for (const f of FRAMEWORK_LIST) {
      for (const v of [f.thinker, f.works, f.summary, f.readingNote]) expect(filled(v), `${f.id} header`).toBe(true);
      for (const list of [f.context, f.problems, f.assumptions, f.tensions, f.applications, f.openQuestions]) {
        expect(list.length).toBeGreaterThanOrEqual(2);
        list.forEach((v) => expect(filled(v), f.id).toBe(true));
      }
      expect(f.concepts.length).toBeGreaterThanOrEqual(4);
      f.concepts.forEach((c) => expect(filled(c.term) && filled(c.definition)).toBe(true));
      expect(f.arguments.length).toBeGreaterThanOrEqual(2);
      f.arguments.forEach((a) => {
        expect(a.premises.length).toBeGreaterThanOrEqual(2);
        expect(filled(a.conclusion)).toBe(true);
      });
      for (const k of VIEW_KEYS) expect(filled(f.views[k].text), `${f.id}.${k}`).toBe(true);
      expect(f.criticisms.length).toBeGreaterThanOrEqual(2);
      expect(f.misunderstandings.length).toBeGreaterThanOrEqual(2);
      expect(f.referenceIds.length).toBeGreaterThanOrEqual(2);
      for (const r of f.referenceIds) expect(SOURCE_BY_ID[r], `${f.id} ref ${r}`).toBeDefined();
    }
  });

  it("novels distinguish characters' beliefs from argued positions", () => {
    for (const id of ["rand", "maugham"] as const) {
      const f = FRAMEWORK_LIST.find((x) => x.id === id)!;
      const voices = new Set([...f.concepts.map((c) => c.voice), ...VIEW_KEYS.map((k) => f.views[k].voice)]);
      expect(voices.has("character")).toBe(true);
    }
  });

  it("includes all required reference URLs and labels every source type", () => {
    const urls = SOURCES.map((s) => s.url);
    for (const u of [
      "https://plato.stanford.edu/entries/schopenhauer/",
      "https://plato.stanford.edu/entries/nietzsche/",
      "https://plato.stanford.edu/entries/thoreau/",
      "https://plato.stanford.edu/entries/camus/",
      "https://aynrand.org/novels/the-fountainhead/",
      "https://www.gutenberg.org/ebooks/205",
      "https://www.gutenberg.org/ebooks/222",
      "https://literator.org.za/index.php/literator/article/view/1141",
    ])
      expect(urls).toContain(u);
    expect(new Set(SOURCES.map((s) => s.type))).toEqual(new Set(["primary", "academic", "commentary", "author-affiliated", "generated"]));
  });

  it("the matrix is complete and qualitative (no numbers as scores)", () => {
    for (const d of MATRIX_DIMENSIONS) {
      expect(filled(DIMENSION_LABELS[d])).toBe(true);
      for (const f of FRAMEWORK_IDS) {
        const cell = MATRIX[d][f];
        expect(filled(cell.text), `${d}/${f}`).toBe(true);
        expect(["textual", "interpretive", "character"]).toContain(cell.basis);
      }
    }
  });

  it("debates cover all ten topics for every framework", () => {
    expect(DEBATE_TOPICS).toHaveLength(10);
    for (const t of DEBATE_TOPICS) {
      expect(filled(t.question) && filled(t.unresolved)).toBe(true);
      for (const f of FRAMEWORK_IDS) {
        const p = t.positions[f];
        for (const v of [p.position, p.assumptions, p.argument, p.rebuttal, p.definitions!, p.limitation!]) expect(v && filled(v), `${t.id}/${f}`).toBe(true);
      }
    }
  });

  it("seed network edges reference existing nodes and separate documented from interpretive", () => {
    const ids = new Set(SEED_NODES.map((n) => n.id));
    for (const e of SEED_EDGES) {
      expect(ids.has(e.source), e.id).toBe(true);
      expect(ids.has(e.target), e.id).toBe(true);
    }
    const influence = SEED_EDGES.filter((e) => e.kind === "influence");
    expect(influence.length).toBeGreaterThan(0);
    influence.forEach((e) => expect(e.basis).toBe("documented"));
    expect(SEED_EDGES.some((e) => e.basis === "interpretive")).toBe(true);
    // No personal / autobiographical seed content
    expect(SEED_NODES.some((n) => n.kind === "belief")).toBe(false);
  });

  it("every framework has a decision lens", () => {
    for (const f of FRAMEWORK_IDS) expect(LENSES[f].actionPrompt.en).toContain("{action}");
  });
});

describe("pure logic", () => {
  it("searches the library in both languages", () => {
    expect(searchLibrary("eternal recurrence", "en").some((h) => h.frameworkId === "nietzsche")).toBe(true);
    expect(searchLibrary("荒诞", "zh").some((h) => h.frameworkId === "camus")).toBe(true);
    // Chinese query matches while viewing English
    expect(searchLibrary("简朴", "en").some((h) => h.frameworkId === "thoreau")).toBe(true);
    expect(searchLibrary("", "en")).toEqual([]);
    expect(searchLibrary("Thus Spoke Zarathustra", "zh", 1)[0].frameworkId).toBe("nietzsche");
    expect(searchLibrary("will", "en").some((hit) => hit.frameworkId === "schopenhauer" && hit.anchor === "concepts")).toBe(true);
    expect(searchLibrary("eternal recurrence", "en", 60, "novel")).toEqual([]);
    expect(searchLibrary("eternal recurrence", "en").some((hit) => hit.anchor === "concepts")).toBe(true);
  });

  it("assembles a debate with opposing counterarguments (single framework draws from the library)", () => {
    expect(assembleDebate("suffering-growth", [])).toBeNull();
    expect(assembleDebate("suffering-growth", ["nietzsche"])!.columns[0].counter).not.toBeNull();
    const d = assembleDebate("suffering-growth", ["nietzsche", "rand", "camus"])!;
    expect(d.columns).toHaveLength(3);
    const n = d.columns.find((c) => c.frameworkId === "nietzsche")!;
    expect(n.counter?.from).toBe("rand"); // affirms vs denies
  });

  it("produces six readings per decision with the user's actions and no verdict", () => {
    const r = interpretDecision({ actions: ["Quit my job", " ", "Stay"] }, "en");
    expect(r).toHaveLength(6);
    for (const reading of r) {
      expect(reading.actionQuestions).toHaveLength(2);
      expect(reading.actionQuestions[0]).toContain("Quit my job");
    }
    expect(frameworkConflicts(["schopenhauer", "nietzsche"])).toHaveLength(1);
  });

  it("diffs belief versions", () => {
    const base = { frameworks: [], note: "", order: 0, createdAt: 0, updatedAt: 0 };
    const before = [
      { ...base, id: "a", kind: "belief" as const, text: "A", status: "accepted" as const },
      { ...base, id: "b", kind: "value" as const, text: "B", status: "uncertain" as const },
      { ...base, id: "c", kind: "value" as const, text: "C", status: "uncertain" as const },
    ];
    const after = [
      { ...before[0], status: "rejected" as const },
      { ...before[1], text: "B2" },
      { ...base, id: "d", kind: "question" as const, text: "D", status: "revising" as const },
    ];
    const kinds = Object.fromEntries(diffBeliefs(before, after).map((d) => [d.id, d.kind]));
    expect(kinds).toEqual({ a: "status", b: "text", c: "removed", d: "added" });
    expect(statusCounts(after)).toEqual({ accepted: 0, rejected: 1, uncertain: 1, revising: 1 });
  });
});

describe("persistence", () => {
  it("seeds the thought network once, even under concurrent calls", async () => {
    const results = await Promise.all([ensureNetworkSeed(), ensureNetworkSeed(), ensureNetworkSeed()]);
    expect(results.filter(Boolean)).toHaveLength(1);
    expect(await getPhilDB().nodes.count()).toBe(SEED_NODES.length);
    expect(await getPhilDB().edges.count()).toBe(SEED_EDGES.length);
  });

  it("creates, connects and deletes user nodes with edge cascade; restores seed", async () => {
    await ensureNetworkSeed();
    const mine = await addNode("belief", "Suffering is optional", { x: 0, y: 0 });
    const e1 = await addEdge(mine.id, "seed-recurrence", "contradiction");
    await addEdge("seed-simplicity", mine.id, "agreement", "personal");
    await expect(addEdge(mine.id, mine.id)).rejects.toThrow();
    const nodes = await getPhilDB().nodes.toArray();
    const edges = await getPhilDB().edges.toArray();
    const a = analyseNode(mine.id, nodes, edges);
    expect(a.degree).toBe(2);
    expect(a.personal).toBe(2);
    expect(a.byKind.contradiction?.[0].edge.id).toBe(e1.id);

    await deleteNode(mine.id);
    expect(await getPhilDB().edges.where("source").equals(mine.id).count()).toBe(0);
    expect(await getPhilDB().edges.where("target").equals(mine.id).count()).toBe(0);

    await deleteNode("seed-absurd");
    expect(await getPhilDB().nodes.get("seed-absurd")).toBeUndefined();
    const restored = await restoreSeedNetwork();
    expect(restored).toBeGreaterThan(1);
    expect(await getPhilDB().nodes.get("seed-absurd")).toBeDefined();
    expect(await getPhilDB().edges.count()).toBe(SEED_EDGES.length);
  });

  it("orders and reorders timeline entries", async () => {
    const a = await addTimelineEntry("previous-belief", "A");
    const b = await addTimelineEntry("influence", "B");
    const c = await addTimelineEntry("current-belief", "C");
    await moveTimelineEntry(c.id, -1);
    await moveTimelineEntry(a.id, -1); // no-op at top
    const order = (await getPhilDB().timeline.orderBy("order").toArray()).map((e) => e.title);
    expect(order).toEqual(["A", "C", "B"]);
    expect(b.order).toBe(1);
  });

  it("stores reflections, decisions, beliefs, versions and debates, and round-trips export/import", async () => {
    const r = await addReflection("absurdity");
    await updateReflection(r.id, { remembered: "x", alternative: "y", uncertainty: "high" });
    const d = await addDecision("Move cities?");
    await updateDecision(d.id, { actions: ["Move", "Stay"], synthesis: "Undecided", frameworkNotes: { camus: "note" } });
    const b = await addBelief("value", "Honesty");
    await saveVersion("v1");
    await updateBelief(b.id, { status: "accepted" });
    await saveVersion("v2");
    await saveDebate("purpose", { frameworks: ["camus", "rand"], reflection: "Mine" });
    await saveDebate("purpose", { reflection: "Mine, revised" });
    await ensureNetworkSeed();

    const versions = await getPhilDB().versions.orderBy("createdAt").toArray();
    expect(versions.map((v) => v.items[0].status)).toEqual(["uncertain", "accepted"]);
    expect((await getPhilDB().debates.get("purpose"))?.frameworks).toEqual(["camus", "rand"]);

    const dump = JSON.parse(JSON.stringify(await exportLab()));
    const md = await labMarkdown("en");
    expect(md).toContain("Honesty");
    expect(md).toContain("Mine, revised");

    await importLab(dump, "replace");
    expect((await getPhilDB().reflections.get(r.id))?.uncertainty).toBe("high");
    expect((await getPhilDB().decisions.get(d.id))?.actions).toEqual(["Move", "Stay"]);
    expect(await getPhilDB().versions.count()).toBe(2);
    expect(await getPhilDB().nodes.count()).toBe(SEED_NODES.length);

    await expect(importLab({ format: "nope" })).rejects.toThrow();
  });
});
