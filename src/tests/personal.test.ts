import { describe, it, expect } from "vitest";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { SEED_NODES } from "@/features/philosophy/content/network-seed";
import { propositions, originalPropositions, questions } from "@/features/philosophy/research/problems";
import { principles, manifesto, additions, reviewQuestions } from "@/features/philosophy/personal/framework";
import { lenses, comparisons } from "@/features/philosophy/personal/literature";
import { references, vocabulary } from "@/features/philosophy/personal/readings";
import { challenges } from "@/features/philosophy/personal/criticism";
import { constraints, decisionFields, evaluate, keys, scenarios, weights } from "@/features/philosophy/personal/decisions";
import { writeSheet, removeAudit, snapshot, readGroup } from "@/lib/philosophy/research";
import { exportLab, importLab, labMarkdown } from "@/lib/philosophy/export";
import { getPhilDB } from "@/lib/philosophy/db";
describe("Personal philosophy editions", () => {
  it("keeps the influence map and network limited to the original six", () => {
    const six = ["schopenhauer", "nietzsche", "thoreau", "camus", "rand", "maugham"];
    expect(FRAMEWORK_LIST.map((f) => f.id)).toEqual(six);
    expect(SEED_NODES.filter((n) => n.kind === "philosopher").map((n) => n.frameworkId)).toEqual(six);
    expect([...lenses.map((l) => l.source), "rand", "maugham"].sort()).toEqual(six.sort());
    expect(comparisons).toHaveLength(11);
    expect(Object.keys(vocabulary)).toHaveLength(11);
    for (const c of Object.values(vocabulary)) {
      for (const related of c.related) expect(vocabulary).toHaveProperty(related);
      for (const source of c.sources) expect(references[source][1]).toMatch(/^https:/);
    }
  });
  it("appends to stable claim and study numbers and resolves all review links", () => {
    expect(originalPropositions).toHaveLength(6);
    expect(propositions.slice(0, 6)).toEqual(originalPropositions);
    expect(propositions.slice(6)).toEqual(additions);
    expect(questions.slice(10)).toEqual(reviewQuestions);
    expect(challenges).toHaveLength(16);
    expect(manifesto).toHaveLength(9);
    expect(principles).toHaveLength(9);
    for (const p of principles) {
      expect(propositions[p.claim - 1]).toBeDefined();
      expect(p.related.every((i) => principles[i - 1])).toBe(true);
    }
    for (const c of challenges) {
      expect(questions[c.question - 1]).toBeDefined();
      for (const pair of [c.objection, c.rival, c.boundary, c.revision]) expect(pair.every((x) => x.trim())).toBe(true);
    }
  });
  it("preserves legacy versions, responses and private V1.1 edits during restore and audit deletion", async () => {
    await writeSheet("claim:1", { statement: "before", status: "rejected" });
    await snapshot("claim:1");
    await writeSheet("claim:7", { statement: "after", status: "accepted" });
    await writeSheet("v11:manifesto", { zh: "测试宣言" });
    await writeSheet("audit:a", { title: "one" });
    await snapshot("audit:a");
    await writeSheet("audit:ab", { title: "next" });
    await snapshot("audit:ab");
    const backup = await exportLab();
    await importLab(JSON.parse(JSON.stringify(backup)), "replace");
    await expect(removeAudit("claim:1")).rejects.toThrow();
    await removeAudit("audit:a");
    expect(await readGroup("version:audit:a")).toHaveLength(0);
    expect(await readGroup("version:audit:ab")).toHaveLength(1);
    expect((await readGroup("version:claim:1"))[0].fields.status).toBe("rejected");
    expect((await getPhilDB().research.get("claim:7"))?.fields.status).toBe("accepted");
    expect(await labMarkdown("zh")).toContain("测试宣言");
  });
});
describe("Constrained utility", () => {
  it("leaves unpriced considerations out of the objective", () => {
    expect(Object.keys(constraints)).toHaveLength(9);
    expect(Object.keys(decisionFields)).toHaveLength(12);
    expect(scenarios).toHaveLength(5);
    const base = evaluate({});
    expect(base.map((x) => x.utility)).toEqual([12, 11, 11]);
    expect(base.every((x) => x.input.conflict === 0 && x.input.harm === 0)).toBe(true);
    const soft = evaluate({ "rule-rights": "soft", "check-rights-A": "miss" });
    expect(soft.map((x) => x.utility)).toEqual(base.map((x) => x.utility));
    expect(soft[0].soft).toEqual(["rights"]);
  });
  it("excludes blocked and unresolved actions before maximization or Pareto comparisons", () => {
    const rows = evaluate({ "rule-rights": "hard", "check-rights-A": "miss", "check-rights-B": "met" });
    expect(rows.map((x) => x.state)).toEqual(["blocked", "feasible", "pending"]);
    expect(rows.map((x) => [x.maximum, x.pareto])).toEqual([
      [false, false],
      [true, true],
      [false, false],
    ]);
    expect(evaluate({ "rule-budget": "hard" }).every((x) => !x.maximum && !x.pareto)).toBe(true);
  });
  it("handles ties, domination and changes of objective without choosing a moral verdict", () => {
    const zero = Object.fromEntries(keys.map((k) => ["weight-" + k, "0"]));
    expect(evaluate({ ...zero, objective: "custom" }).every((x) => x.pareto && x.maximum)).toBe(true);
    const dominated = evaluate({ "term-B-outcome": "0", "term-B-effort": "10" });
    expect(dominated[1].pareto).toBe(false);
    expect(weights({ objective: "future" }).outcome).toBe(2);
    expect(evaluate({ objective: "future" }).find((x) => x.maximum)?.id).toBe("B");
    expect(evaluate({ objective: "custom", "weight-interest": "NaN", "term-A-interest": "999" })[0].input.interest).toBe(10);
  });
});
