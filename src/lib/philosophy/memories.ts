import { z } from "zod";
import { FRAMEWORK_IDS } from "@/features/philosophy/types";
import { getPhilDB } from "./db";

const note = z.string().trim().min(1).max(16000);
const record = z.strictObject({
  reading: z.enum([...FRAMEWORK_IDS, "collision"]),
  impression: note.optional(),
  passage: note.optional(),
  feelings: note.optional(),
  questions: note.optional(),
  uncertain: note.optional(),
});
const memories = z.strictObject({
  format: z.literal("subtext-memories-v1"),
  entries: z.array(record).min(1).max(7),
});
export const memoryKey = (reading: z.infer<typeof record>["reading"]) => "journey:memory:" + reading;

// A reading file can only fill gaps. It cannot replace a lab backup, change
// the reading sequence, infer a stance, or write to other notebooks.
export async function importMemories(data: unknown) {
  const { entries } = memories.parse(data);
  if (new Set(entries.map((e) => e.reading)).size !== entries.length || entries.some((e) => Object.keys(e).length === 1))
    throw new Error("Invalid memory entries");
  const { research } = getPhilDB();
  return research.db.transaction("rw", research, async () => {
    let added = 0,
      kept = 0;
    for (const { reading, ...values } of entries) {
      const id = memoryKey(reading);
      const fields = { ...(await research.get(id))?.fields };
      let changed = false;
      for (const [k, value] of Object.entries(values)) {
        if (fields[k]?.trim()) {
          kept++;
          continue;
        }
        changed = true;
        fields[k] = value;
        added++;
      }
      if (changed) await research.put({ id, fields, updatedAt: Date.now() });
    }
    return { added, kept };
  });
}
