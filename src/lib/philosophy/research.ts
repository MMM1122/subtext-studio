import { getPhilDB } from "./db";
import { newId } from "@/lib/utils/id";
export type Fields = Record<string, string>;

// Merge individual fields transactionally, including edits from another tab.
export async function writeSheet(id: string, patch: Fields) {
  const { research } = getPhilDB();
  await research.db.transaction("rw", research, async () => {
    const row = await research.get(id);
    await research.put({ id, fields: { ...row?.fields, ...patch }, updatedAt: Date.now() });
  });
}
export function readGroup(prefix: string) {
  return getPhilDB()
    .research.where("id")
    .startsWith(prefix + ":")
    .toArray();
}
export async function snapshot(id: string, initial: Fields = {}) {
  const { research, reflections } = getPhilDB();
  await research.db.transaction("rw", research, reflections, async () => {
    const row = await research.get(id);
    const fields = { ...initial, ...row?.fields };
    // A blur can commit just before the click, before React receives the updated reflection.
    if (id.startsWith("reflection:")) {
      const reflection = await reflections.get(id.slice("reflection:".length));
      if (!reflection) throw new Error("Reflection no longer exists");
      for (const [key, value] of Object.entries(reflection)) if (Object.hasOwn(initial, key)) fields[key] = String(value ?? "");
    }
    await research.add({ id: "version:" + id + ":" + newId(), fields, updatedAt: Date.now() });
  });
}

export async function removeAudit(id: string) {
  if (!/^audit:[\w-]+$/.test(id)) throw new Error("Invalid audit ID");
  const { research } = getPhilDB();
  await research.db.transaction("rw", research, async () => {
    await research.delete(id);
    await research.where("id").startsWith("version:" + id + ":").delete();
  });
}
