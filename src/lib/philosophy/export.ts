import { z } from "zod";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { DEBATE_BY_ID } from "@/features/philosophy/content/debates";
import {
  BELIEF_KIND_LABELS,
  BELIEF_STATUS_LABELS,
  EDGE_BASIS_LABELS,
  EDGE_KIND_LABELS,
  NODE_KIND_LABELS,
  REFLECTION_LABELS,
  TIMELINE_KIND_LABELS,
  UNCERTAINTY_LABELS,
  UI,
  tr,
} from "@/features/philosophy/i18n";
import type { Lang } from "@/features/philosophy/types";
import {
  BELIEF_KINDS,
  BELIEF_STATUSES,
  EDGE_BASES,
  EDGE_KINDS,
  FRAMEWORK_IDS,
  NODE_KINDS,
  REFLECTION_CATEGORIES,
  TIMELINE_KINDS,
  UNCERTAINTY_LEVELS,
} from "@/features/philosophy/types";
import { PHIL_SCHEMA_VERSION, PHIL_TABLES, getPhilDB } from "./db";

export const PHIL_EXPORT_FORMAT = "subtext-philosophy-lab";

export async function exportLab() {
  const db = getPhilDB();
  const [nodes, edges, timeline, reflections, decisions, beliefs, versions, debates, research] = await Promise.all([
    db.nodes.toArray(),
    db.edges.toArray(),
    db.timeline.orderBy("order").toArray(),
    db.reflections.toArray(),
    db.decisions.toArray(),
    db.beliefs.orderBy("order").toArray(),
    db.versions.orderBy("createdAt").toArray(),
    db.debates.toArray(),
    db.research.toArray(),
  ]);
  return {
    format: PHIL_EXPORT_FORMAT,
    schemaVersion: PHIL_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: { nodes, edges, timeline, reflections, decisions, beliefs, versions, debates, research },
  };
}

/* ---------------- Validation ---------------- */

const ts = z.number();
const fwId = z.enum(FRAMEWORK_IDS);
const nodeS = z.object({
  id: z.string(),
  kind: z.enum(NODE_KINDS),
  title: z.string(),
  titleZh: z.string().optional(),
  notes: z.string(),
  notesZh: z.string().optional(),
  frameworkId: fwId.nullable().optional(),
  position: z.object({ x: z.number(), y: z.number() }),
  seed: z.boolean().optional(),
  createdAt: ts,
  updatedAt: ts,
});
const edgeS = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  kind: z.enum(EDGE_KINDS),
  basis: z.enum(EDGE_BASES),
  note: z.string(),
  noteZh: z.string().optional(),
  seed: z.boolean().optional(),
  createdAt: ts,
  updatedAt: ts,
});
const timelineS = z.object({
  id: z.string(),
  kind: z.enum(TIMELINE_KINDS),
  period: z.string(),
  title: z.string(),
  body: z.string(),
  order: z.number(),
  createdAt: ts,
  updatedAt: ts,
});
const reflectionS = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(REFLECTION_CATEGORIES).nullable(),
  younger: z.string(),
  present: z.string(),
  remembered: z.string(),
  interpretation: z.string(),
  evidence: z.string(),
  alternative: z.string(),
  uncertainty: z.enum(UNCERTAINTY_LEVELS),
  uncertaintyNote: z.string(),
  createdAt: ts,
  updatedAt: ts,
});
const decisionS = z.object({
  id: z.string(),
  title: z.string(),
  context: z.string(),
  actions: z.array(z.string()),
  constraints: z.string(),
  values: z.string(),
  uncertainties: z.string(),
  consequences: z.string(),
  opportunityCosts: z.string(),
  frameworkNotes: z.partialRecord(fwId, z.string()),
  synthesis: z.string(),
  createdAt: ts,
  updatedAt: ts,
});
const beliefS = z.object({
  id: z.string(),
  kind: z.enum(BELIEF_KINDS),
  text: z.string(),
  status: z.enum(BELIEF_STATUSES),
  frameworks: z.array(fwId),
  note: z.string(),
  order: z.number(),
  createdAt: ts,
  updatedAt: ts,
});
const versionS = z.object({ id: z.string(), label: z.string(), note: z.string(), items: z.array(beliefS), createdAt: ts });
const debateS = z.object({ id: z.string(), frameworks: z.array(fwId), reflection: z.string(), updatedAt: ts });

export const labExportSchema = z.object({
  format: z.literal(PHIL_EXPORT_FORMAT),
  schemaVersion: z.number().int().min(1).max(PHIL_SCHEMA_VERSION),
  data: z.object({
    nodes: z.array(nodeS),
    edges: z.array(edgeS),
    timeline: z.array(timelineS),
    reflections: z.array(reflectionS),
    decisions: z.array(decisionS),
    beliefs: z.array(beliefS),
    versions: z.array(versionS),
    debates: z.array(debateS),
    research: z
      .array(
        z.object({
          id: z.string().min(1),
          fields: z.record(
            z.string().refine((key) => !Object.hasOwn(Object.prototype, key)),
            z.string(),
          ),
          updatedAt: ts,
        }),
      )
      .default([]),
  }),
});

/**
 * Import a lab export. "merge" upserts by id (imported rows win);
 * "replace" clears every personal table first. Runs in one transaction.
 */
export async function importLab(raw: unknown, mode: "merge" | "replace" = "merge") {
  const parsed = labExportSchema.safeParse(raw);
  if (!parsed.success) throw new Error("This file is not a valid Philosophy Lab export.");
  const { data } = parsed.data;
  const db = getPhilDB();
  const tables = PHIL_TABLES.map((t) => db[t]);
  await db.transaction("rw", [...tables, db.meta], async () => {
    if (mode === "replace") await Promise.all(tables.map((t) => t.clear()));
    for (const t of PHIL_TABLES) await (db[t] as unknown as { bulkPut: (rows: unknown[]) => Promise<unknown> }).bulkPut(data[t]);
    // Edges whose endpoints are missing are dropped to keep the graph consistent.
    const ids = new Set((await db.nodes.toArray()).map((n) => n.id));
    const dangling = (await db.edges.toArray()).filter((e) => !ids.has(e.source) || !ids.has(e.target)).map((e) => e.id);
    if (dangling.length) await db.edges.bulkDelete(dangling);
    if (data.nodes.length) await db.meta.put({ id: "networkSeeded", value: Date.now() });
  });
  return Object.fromEntries(PHIL_TABLES.map((t) => [t, data[t].length])) as Record<(typeof PHIL_TABLES)[number], number>;
}

/* ---------------- Markdown ---------------- */

const blank = (s: string) => (s.trim() ? s.trim() : "—");

export async function labMarkdown(lang: Lang): Promise<string> {
  const { data } = await exportLab();
  const L = (v: { en: string; zh: string }) => tr(v, lang);
  const out: string[] = [`# ${L(UI.labTitle)}`, `_${L(UI.labSubtitle)}_`, "", `> ${L(UI.privacy)}`, ""];

  out.push(`## ${L(UI.builder)}`, "");
  if (!data.beliefs.length) out.push("—", "");
  for (const b of data.beliefs) {
    const fw = b.frameworks.map((f) => L(FRAMEWORKS[f].thinker)).join(", ");
    out.push(
      `- **${L(BELIEF_KIND_LABELS[b.kind])}** [${L(BELIEF_STATUS_LABELS[b.status])}] ${blank(b.text)}${fw ? ` _(${fw})_` : ""}${b.note.trim() ? `\n  - ${b.note.trim()}` : ""}`,
    );
  }
  if (data.versions.length) {
    out.push("", `### Versions`);
    for (const v of data.versions) out.push(`- ${v.label} — ${new Date(v.createdAt).toISOString().slice(0, 10)} (${v.items.length})`);
  }

  out.push("", `## ${L(UI.reconstruction)}`, "");
  for (const e of data.timeline)
    out.push(`### ${L(TIMELINE_KIND_LABELS[e.kind])}${e.period ? ` · ${e.period}` : ""}: ${blank(e.title)}`, "", blank(e.body), "");
  for (const r of data.reflections) {
    out.push(`### ${blank(r.title)}${r.category ? ` (${L(REFLECTION_LABELS[r.category])})` : ""}`, "");
    out.push(`- Younger self / 过去的自己: ${blank(r.younger)}`);
    out.push(`- Present self / 现在的自己: ${blank(r.present)}`);
    out.push(`- Remembered experience / 记忆中的经历: ${blank(r.remembered)}`);
    out.push(`- Current interpretation / 当前的诠释: ${blank(r.interpretation)}`);
    out.push(`- Supporting evidence / 支持证据: ${blank(r.evidence)}`);
    out.push(`- Alternative explanation / 替代解释: ${blank(r.alternative)}`);
    out.push(
      `- Uncertainty / 不确定程度: ${L(UNCERTAINTY_LABELS[r.uncertainty])}${r.uncertaintyNote.trim() ? ` — ${r.uncertaintyNote.trim()}` : ""}`,
      "",
    );
  }

  out.push(`## ${L(UI.sandbox)}`, "");
  for (const d of data.decisions) {
    out.push(`### ${blank(d.title)}`, "", `**Context:** ${blank(d.context)}`, "");
    out.push(`**Actions:**`, ...(d.actions.length ? d.actions.map((a) => `- ${a}`) : ["—"]), "");
    out.push(
      `**Constraints:** ${blank(d.constraints)}`,
      `**Values:** ${blank(d.values)}`,
      `**Uncertainties:** ${blank(d.uncertainties)}`,
    );
    out.push(`**Expected consequences:** ${blank(d.consequences)}`, `**Opportunity costs:** ${blank(d.opportunityCosts)}`, "");
    for (const [f, note] of Object.entries(d.frameworkNotes))
      if (note?.trim()) out.push(`- _${L(FRAMEWORKS[f as keyof typeof FRAMEWORKS].thinker)}:_ ${note.trim()}`);
    out.push("", `**Synthesis:** ${blank(d.synthesis)}`, "");
  }

  out.push(`## ${L(UI.debate)}`, "");
  for (const r of data.debates) {
    const topic = DEBATE_BY_ID[r.id];
    if (!topic || !r.reflection.trim()) continue;
    out.push(`### ${L(topic.question)}`, "", r.reflection.trim(), "");
  }

  out.push(`## ${L(UI.network)}`, "");
  const byId = new Map(data.nodes.map((n) => [n.id, n]));
  const title = (id: string) => {
    const n = byId.get(id);
    return n ? (lang === "zh" && n.titleZh ? n.titleZh : n.title) : id;
  };
  for (const n of data.nodes.filter((x) => !x.seed))
    out.push(`- **${n.title}** (${L(NODE_KIND_LABELS[n.kind])})${n.notes.trim() ? ` — ${n.notes.trim()}` : ""}`);
  for (const e of data.edges.filter((x) => !x.seed))
    out.push(
      `- ${title(e.source)} → ${title(e.target)}: ${L(EDGE_KIND_LABELS[e.kind])} [${L(EDGE_BASIS_LABELS[e.basis])}]${e.note.trim() ? ` — ${e.note.trim()}` : ""}`,
    );
  out.push("", lang === "zh" ? "## 研究笔记" : "## Research notebook");
  for (const s of data.research) {
    out.push("", "### " + s.id, "");
    for (const [name, value] of Object.entries(s.fields))
      if (value.trim()) out.push("- **" + name + "** — " + value.replaceAll("\n", "\n  "));
  }
  out.push("");
  return out.join("\n");
}
