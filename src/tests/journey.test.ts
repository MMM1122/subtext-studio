import { describe, it, expect } from "vitest";
import { stages, authors, journeyLink, relations, sources } from "@/features/philosophy/journey/stages";
import { books } from "@/features/philosophy/journey/books";
import { propositions } from "@/features/philosophy/research/problems";
import { principles } from "@/features/philosophy/personal/framework";
import { SEED_NODES } from "@/features/philosophy/content/network-seed";
import { importMemories, memoryKey } from "@/lib/philosophy/memories";
import { readGroup, writeSheet, snapshot } from "@/lib/philosophy/research";
import { exportLab, importLab, labMarkdown } from "@/lib/philosophy/export";
import { getPhilDB } from "@/lib/philosophy/db";

describe("Reading chronology", () => {
  it("preserves the reversed encounter and parallel readings", () => {
    expect(stages.map((stage) => stage.books)).toEqual([
      ["thoreau"],
      ["nietzsche", "schopenhauer"],
      ["camus", "maugham"],
      ["rand"],
      [],
    ]);
    expect(authors.map((id) => books[id].title[0])).toEqual([
      "Walden",
      "The Will to Power",
      "The World as Will and Representation",
      "The Myth of Sisyphus",
      "The Moon and Sixpence",
      "The Fountainhead",
    ]);
    expect(Object.keys(books).sort()).toEqual([...authors].sort());
    expect(books.nietzsche.context[0]).toContain("posthumous compilation");
  });
  it("resolves all references, bilingual prompts, graph nodes and links", () => {
    for (const id of authors) {
      const book = books[id];
      expect(journeyLink(id)).toMatch(/^#meta\/journey\/[a-z]+\/[a-z]+$/);
      expect(propositions[book.claim - 1]).toBeDefined();
      expect(principles[book.principle - 1]).toBeDefined();
      expect(SEED_NODES.find((n) => n.id === "seed-" + id)?.frameworkId).toBe(id);
      for (const source of book.sources) expect(sources[source][2]).toMatch(/^https:/);
      for (const pair of [book.title, book.then, book.now, book.argument, book.lens, book.alternative, book.question])
        expect(pair.every((x) => x.trim())).toBe(true);
    }
    expect(Object.keys(relations)).toHaveLength(7);
  });
});
describe("Private recollections", () => {
  const format = "subtext-memories-v1";
  it("imports only missing fields and keeps period notes separate from individual readings", async () => {
    const data = {
      format,
      entries: [
        { reading: "thoreau", impression: "incoming", questions: "test question" },
        { reading: "collision", feelings: "period only" },
      ],
    };
    await writeSheet(memoryKey("thoreau"), { impression: "my older note" });
    await expect(importMemories(data)).resolves.toEqual({ added: 2, kept: 1 });
    await expect(importMemories(data)).resolves.toEqual({ added: 0, kept: 3 });
    const db = getPhilDB();
    expect((await db.research.get(memoryKey("thoreau")))?.fields.impression).toEqual("my older note");
    expect((await db.research.get(memoryKey("collision")))?.fields.feelings).toBe("period only");
    expect(await db.research.get(memoryKey("nietzsche"))).toBeUndefined();
    expect(await db.research.get(memoryKey("schopenhauer"))).toBeUndefined();
  });
  it("rejects the entire import before writing invalid entries or changing positions", async () => {
    for (const reading of ["other", "claim:4", "nietzsche"]) {
      await expect(
        importMemories({
          format,
          entries: [
            { reading: "rand", impression: "skip" },
            { reading, status: "accepted" },
          ],
        }),
      ).rejects.toThrow();
    }
    await expect(
      importMemories({
        format,
        entries: [
          { reading: "rand", impression: "one" },
          { reading: "rand", impression: "two" },
        ],
      }),
    ).rejects.toThrow();
    expect(await getPhilDB().research.get(memoryKey("rand"))).toBeUndefined();
  });
  it("keeps versions, map edits, old notes and explicit stances independent in backups", async () => {
    const key = "journey:reading:camus";
    await writeSheet(key, { interpretation: "prior" });
    await snapshot(key);
    await writeSheet(key, { interpretation: "revised" });
    await writeSheet("claim:16", { status: "rejected" });
    await writeSheet("meta:0", { first: "original prompt" });
    await writeSheet("journey:link:camus", { kind: "adopted", target: "16" });
    const backup = await exportLab();
    await importLab(JSON.parse(JSON.stringify(backup)), "replace");
    expect((await readGroup("version:" + key))[0].fields.interpretation).toBe("prior");
    expect((await getPhilDB().research.get("claim:16"))?.fields.status).toBe("rejected");
    expect((await getPhilDB().research.get("journey:link:camus"))?.fields.kind).toBe("adopted");
    expect(await labMarkdown("en")).toContain("original prompt");
    expect(await labMarkdown("zh")).toContain("revised");
  });
});
