/**
 * Pure Philosophy Lab logic: search, debate assembly, decision readings,
 * version diffs and graph analysis. No I/O; fully unit-testable.
 */
import { FRAMEWORK_LIST, FRAMEWORKS } from "./content/frameworks";
import { DEBATE_BY_ID } from "./content/debates";
import { FRAMEWORK_CONFLICTS, LENSES, conflictKey } from "./content/lenses";
import { DIMENSION_LABELS, MATRIX } from "./content/matrix";
import { tr, UI, VIEW_LABELS } from "./i18n";
import type {
  BeliefItem,
  BeliefStatus,
  DecisionScenario,
  Framework,
  FrameworkId,
  Genre,
  L,
  Lang,
  MatrixDimension,
  ThoughtEdge,
  ThoughtNode,
} from "./types";
import { BELIEF_STATUSES, VIEW_KEYS } from "./types";

/* ---------------- Library search ---------------- */

export interface SearchHit {
  frameworkId: FrameworkId;
  section: string;
  anchor?: string;
  text: string;
}

/** Flatten a framework into labelled text passages (both languages are searchable). */
export function frameworkPassages(f: Framework, lang: Lang) {
  const out: Array<{ section: string; text: string; alt: string; anchor?: string }> = [];
  const other: Lang = lang === "en" ? "zh" : "en";
  const push = (label: L, v: L, anchor?: string) => {
    out.push({ section: tr(label, lang), text: tr(v, lang), alt: tr(v, other), anchor });
  };
  push(UI.overview, f.summary);
  f.context.forEach((v) => push(UI.s_context, v, "context"));
  f.problems.forEach((v) => push(UI.s_problems, v, "problems"));
  f.concepts.forEach((c) => {
    push(UI.s_concepts, c.term, "concepts");
    push(UI.s_concepts, c.definition, "concepts");
  });
  f.assumptions.forEach((v) => push(UI.s_assumptions, v, "assumptions"));
  f.arguments.forEach((a) => {
    push(UI.s_arguments, a.title, "arguments");
    a.premises.forEach((p) => push(UI.s_arguments, p, "arguments"));
    push(UI.s_arguments, a.conclusion, "arguments");
  });
  VIEW_KEYS.forEach((k) => push(VIEW_LABELS[k], f.views[k].text, "views"));
  f.tensions.forEach((v) => push(UI.s_tensions, v, "tensions"));
  f.criticisms.forEach((c) => push(UI.s_criticisms, c.text, "criticisms"));
  f.misunderstandings.forEach((m) => {
    push(UI.s_misunderstandings, m.myth, "misunderstandings");
    push(UI.s_misunderstandings, m.correction, "misunderstandings");
  });
  f.applications.forEach((v) => push(UI.s_applications, v, "applications"));
  f.openQuestions.forEach((v) => push(UI.s_open, v, "open"));
  return out;
}

export function searchLibrary(query: string, lang: Lang, limit = 60, genre: Genre | "all" = "all"): SearchHit[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length || limit <= 0) return [];
  const readings: SearchHit[] = [];
  const passages: SearchHit[] = [];
  for (const f of FRAMEWORK_LIST) {
    if (genre !== "all" && f.genre !== genre) continue;
    const head = `${f.thinker.en} ${f.thinker.zh} ${f.works.en} ${f.works.zh}`.toLowerCase();
    // A term like "will" can be both part of a title and a concept.
    const headerMatch = terms.every((term) => head.includes(term));
    if (headerMatch) readings.push({ frameworkId: f.id, section: tr(UI.overview, lang), text: tr(f.works, lang) });
    if (passages.length >= limit) continue;
    for (const p of frameworkPassages(f, lang)) {
      const hay = `${p.text} ${p.alt} ${headerMatch ? "" : head}`.toLowerCase();
      if (terms.every((term) => hay.includes(term))) {
        passages.push({ frameworkId: f.id, section: p.section, text: p.text, anchor: p.anchor });
        if (passages.length >= limit) break;
      }
    }
  }
  return [...readings, ...passages].slice(0, limit);
}

/* ---------------- Matrix ---------------- */

export function matrixRows(frameworks: FrameworkId[], dimensions: MatrixDimension[]) {
  return dimensions.map((d) => ({ dimension: d, label: DIMENSION_LABELS[d], cells: frameworks.map((f) => ({ frameworkId: f, ...MATRIX[d][f] })) }));
}

export function matrixMarkdown(frameworks: FrameworkId[], dimensions: MatrixDimension[], lang: Lang, personal:Record<string,string>={}): string {
  const head = `| ${tr(UI.matrix, lang)} | ${frameworks.map((f) => tr(FRAMEWORKS[f].thinker, lang)).join(" | ")} | ${tr(UI.builder,lang)} |`;
  const sep = `| --- | ${frameworks.map(() => "---").join(" | ")} | --- |`;
  const rows = matrixRows(frameworks, dimensions).map(
    (r) => `| ${tr(r.label, lang)} | ${r.cells.map((c) => `${tr(c.text, lang)} _(${c.basis})_`.replace(/\|/g, "/")).join(" | ")} | ${(personal[r.dimension]??"").replace(/[|\n]/g," ")} |`,
  );
  return [`# ${tr(UI.matrix, lang)}`, "", tr(UI.generatedLabel, lang), "", head, sep, ...rows, ""].join("\n");
}

/* ---------------- Debate ---------------- */

export interface DebateColumn {
  frameworkId: FrameworkId;
  position: L;
  assumptions: L;
  argument: L;
  counter: { from: FrameworkId; text: L } | null;
  rebuttal: L;
}

/**
 * Assemble a structured debate. Each framework's counterargument is drawn from the
 * selected framework whose stance differs most (affirm vs deny first, then any other).
 */
export function assembleDebate(topicId: string, frameworks: FrameworkId[]): { columns: DebateColumn[]; unresolved: L } | null {
  const topic = DEBATE_BY_ID[topicId];
  if (!topic || frameworks.length < 2) return null;
  const columns = frameworks.map<DebateColumn>((id) => {
    const me = topic.positions[id];
    const others = frameworks.filter((o) => o !== id);
    const opposite = me.stance === "affirms" ? "denies" : me.stance === "denies" ? "affirms" : null;
    const pick =
      others.find((o) => opposite && topic.positions[o].stance === opposite) ??
      others.find((o) => topic.positions[o].stance !== me.stance) ??
      others[0];
    return {
      frameworkId: id,
      position: me.position,
      assumptions: me.assumptions,
      argument: me.argument,
      counter: pick ? { from: pick, text: topic.positions[pick].argument } : null,
      rebuttal: me.rebuttal,
    };
  });
  return { columns, unresolved: topic.unresolved };
}

/* ---------------- Decision sandbox ---------------- */

export interface FrameworkReading {
  frameworkId: FrameworkId;
  coreQuestion: string;
  emphasis: string;
  actionQuestions: string[];
  values: string;
  uncertainty: string;
  cost: string;
  caution: string;
}

/** Framework-specific readings built from templates and the user's own scenario. Never picks a winner. */
export function interpretDecision(d: Pick<DecisionScenario, "actions">, lang: Lang): FrameworkReading[] {
  const actions = d.actions.map((a) => a.trim()).filter(Boolean);
  return FRAMEWORK_LIST.map((f) => {
    const lens = LENSES[f.id];
    return {
      frameworkId: f.id,
      coreQuestion: tr(lens.coreQuestion, lang),
      emphasis: tr(lens.emphasis, lang),
      actionQuestions: actions.map((a) => tr(lens.actionPrompt, lang).replace("{action}", a)),
      values: tr(lens.valuesPrompt, lang),
      uncertainty: tr(lens.uncertaintyPrompt, lang),
      cost: tr(lens.costPrompt, lang),
      caution: tr(lens.caution, lang),
    };
  });
}

/** All documented/interpretive tensions among the given frameworks. */
export function frameworkConflicts(ids: FrameworkId[]): { a: FrameworkId; b: FrameworkId; text: L }[] {
  const out: { a: FrameworkId; b: FrameworkId; text: L }[] = [];
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      const text = FRAMEWORK_CONFLICTS[conflictKey(ids[i], ids[j])];
      if (text) out.push({ a: ids[i], b: ids[j], text });
    }
  return out;
}

/* ---------------- Personal philosophy versions ---------------- */

export type DiffKind = "added" | "removed" | "status" | "text" | "unchanged";

export interface BeliefDiff {
  id: string;
  kind: DiffKind;
  before?: BeliefItem;
  after?: BeliefItem;
}

export function diffBeliefs(before: BeliefItem[], after: BeliefItem[]): BeliefDiff[] {
  const b = new Map(before.map((x) => [x.id, x]));
  const a = new Map(after.map((x) => [x.id, x]));
  const out: BeliefDiff[] = [];
  for (const item of after) {
    const prev = b.get(item.id);
    if (!prev) out.push({ id: item.id, kind: "added", after: item });
    else if (prev.status !== item.status) out.push({ id: item.id, kind: "status", before: prev, after: item });
    else if (prev.text.trim() !== item.text.trim() || prev.kind !== item.kind) out.push({ id: item.id, kind: "text", before: prev, after: item });
    else out.push({ id: item.id, kind: "unchanged", before: prev, after: item });
  }
  for (const item of before) if (!a.has(item.id)) out.push({ id: item.id, kind: "removed", before: item });
  return out;
}

export function statusCounts(items: BeliefItem[]): Record<BeliefStatus, number> {
  const c = Object.fromEntries(BELIEF_STATUSES.map((s) => [s, 0])) as Record<BeliefStatus, number>;
  for (const i of items) c[i.status]++;
  return c;
}

/* ---------------- Thought network analysis ---------------- */

export interface NodeAnalysis {
  degree: number;
  byKind: Partial<Record<ThoughtEdge["kind"], { edge: ThoughtEdge; other: ThoughtNode | undefined; outgoing: boolean }[]>>;
  documented: number;
  interpretive: number;
  personal: number;
  /** Nodes this node both agrees with (or resembles) and contradicts/criticises via different paths. */
  tensions: string[];
  frameworks: FrameworkId[];
}

export function analyseNode(nodeId: string, nodes: ThoughtNode[], edges: ThoughtEdge[]): NodeAnalysis {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const mine = edges.filter((e) => e.source === nodeId || e.target === nodeId);
  const byKind: NodeAnalysis["byKind"] = {};
  const fw = new Set<FrameworkId>();
  const positive = new Set<string>();
  const negative = new Set<string>();
  for (const e of mine) {
    const outgoing = e.source === nodeId;
    const otherId = outgoing ? e.target : e.source;
    const other = byId.get(otherId);
    (byKind[e.kind] ??= []).push({ edge: e, other, outgoing });
    if (other?.frameworkId) fw.add(other.frameworkId);
    const otherFw = other?.frameworkId ?? otherId;
    if (e.kind === "agreement" || e.kind === "similarity" || e.kind === "complementarity") positive.add(otherFw);
    if (e.kind === "contradiction" || e.kind === "criticism") negative.add(otherFw);
  }
  return {
    degree: mine.length,
    byKind,
    documented: mine.filter((e) => e.basis === "documented").length,
    interpretive: mine.filter((e) => e.basis === "interpretive").length,
    personal: mine.filter((e) => e.basis === "personal").length,
    tensions: [...positive].filter((x) => negative.has(x)),
    frameworks: [...fw],
  };
}
