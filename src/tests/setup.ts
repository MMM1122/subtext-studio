import "fake-indexeddb/auto";
import { beforeEach } from "vitest";
import { SubtextDB, setDB } from "@/lib/database/db";
import { PhilosophyDB, setPhilDB } from "@/lib/philosophy/db";

let n = 0;
beforeEach(async () => {
  // Fresh, isolated databases per test.
  const id = `${Date.now()}-${n++}`;
  const db = new SubtextDB(`test-${id}`);
  await db.open();
  setDB(db);
  const phil = new PhilosophyDB(`test-phil-${id}`);
  await phil.open();
  setPhilDB(phil);
});
