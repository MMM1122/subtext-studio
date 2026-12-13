/**
 * Philosophy Lab domain types.
 *
 * Curated content (frameworks, matrix, debates, sources) is static and bilingual.
 * Personal data (graph edits, reflections, decisions, beliefs) lives only in the
 * browser's IndexedDB (see lib/philosophy/db.ts).
 */

export type Lang = "en" | "zh";

/** A bilingual string: English and Simplified Chinese. */
export interface L {
  en: string;
  zh: string;
}

export const FRAMEWORK_IDS = ["schopenhauer", "nietzsche", "thoreau", "camus", "rand", "maugham"] as const;
export type FrameworkId = (typeof FRAMEWORK_IDS)[number];

/**
 * Whose claim is this? Keeps philosophical argument apart from what fictional
 * characters believe and from interpretations of a narrative.
 */
export type Voice =
  | "author" // the thinker's own argued position (treatise, essay, non-fiction)
  | "literary" // the thinker speaking through a literary persona (e.g. Zarathustra)
  | "character" // a fictional character's belief, not necessarily the author's
  | "narrator" // a novel's narrator's view
  | "interpretation" // a scholarly or editorial reading of the text
  | "historical"; // documented historical fact

export type Genre = "treatise" | "philosophical-literature" | "essay-memoir" | "philosophical-essay" | "novel";

export interface Claim {
  text: L;
  voice: Voice;
}

export interface Concept {
  term: L;
  definition: L;
  voice: Voice;
}

export interface ArgumentStructure {
  title: L;
  premises: L[];
  conclusion: L;
  voice: Voice;
}

export const VIEW_KEYS = ["suffering", "desire", "happiness", "freedom", "meaning", "society", "creativity"] as const;
export type ViewKey = (typeof VIEW_KEYS)[number];

export interface Criticism {
  /** Who made the criticism, when attributable. */
  source?: L;
  text: L;
}

export interface Misunderstanding {
  myth: L;
  correction: L;
}

export interface Framework {
  id: FrameworkId;
  thinker: L;
  works: L;
  years: string;
  genre: Genre;
  color: string;
  summary: L;
  /** How to read this framework: argument vs fiction vs persona. */
  readingNote: L;
  context: L[];
  problems: L[];
  concepts: Concept[];
  assumptions: L[];
  arguments: ArgumentStructure[];
  views: Record<ViewKey, Claim>;
  tensions: L[];
  criticisms: Criticism[];
  misunderstandings: Misunderstanding[];
  applications: L[];
  openQuestions: L[];
  referenceIds: string[];
}

/* ---------------- Sources ---------------- */

export type SourceType = "primary" | "academic" | "commentary" | "author-affiliated" | "generated";

export interface Source {
  id: string;
  type: SourceType;
  title: string;
  author: string;
  year?: string;
  publisher?: string;
  url?: string;
  frameworks: FrameworkId[];
  note: L;
  /** Primary text that is in the public domain (full text may be read legally). */
  publicDomain?: boolean;
}

/* ---------------- Matrix ---------------- */

export const MATRIX_DIMENSIONS = [
  "meaning",
  "desire",
  "suffering",
  "happiness",
  "freedom",
  "conformity",
  "rationality",
  "creativity",
  "growth",
  "responsibility",
  "wealth",
  "death", "peace","autonomy","interest","individualism","solitude","uncertainty","achievement","society",
] as const;
export type MatrixDimension = (typeof MATRIX_DIMENSIONS)[number];

/** How a matrix cell is grounded — never a numerical score. */
export type Basis = "textual" | "interpretive" | "character";

export interface MatrixCell {
  text: L;
  basis: Basis;
}

/* ---------------- Debate ---------------- */

export type Stance = "affirms" | "denies" | "qualified";

export interface DebatePosition {
  stance: Stance;
  position: L;
  assumptions: L;
  argument: L;
  rebuttal: L;
}

export interface DebateTopic {
  id: string;
  question: L;
  unresolved: L;
  positions: Record<FrameworkId, DebatePosition>;
}

/* ---------------- Thought network ---------------- */

export const NODE_KINDS = ["philosopher", "book", "concept", "argument", "question", "belief", "assumption", "counterargument", "experience", "paper", "model"] as const;
export type NodeKind = (typeof NODE_KINDS)[number];

/** The eight analytical edge types, plus "source" (wrote / articulates) for structural links. */
export const EDGE_KINDS = ["agreement", "contradiction", "complementarity", "influence", "similarity", "criticism", "source", "causal", "evidence"] as const;
export type EdgeKind = (typeof EDGE_KINDS)[number];

/** documented = attested historically; interpretive = a reading/association; personal = the user's own link. */
export const EDGE_BASES = ["documented", "interpretive", "personal"] as const;
export type EdgeBasis = (typeof EDGE_BASES)[number];

export interface ThoughtNode {
  id: string;
  kind: NodeKind;
  title: string;
  titleZh?: string;
  notes: string;
  notesZh?: string;
  frameworkId?: FrameworkId | null;
  position: { x: number; y: number };
  seed?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface ThoughtEdge {
  id: string;
  source: string;
  target: string;
  kind: EdgeKind;
  basis: EdgeBasis;
  note: string;
  noteZh?: string;
  seed?: boolean;
  createdAt: number;
  updatedAt: number;
}

/* ---------------- Cognitive reconstruction ---------------- */

export const TIMELINE_KINDS = [
  "previous-belief",
  "influence",
  "question",
  "emotion",
  "conflict",
  "new-knowledge","reading","experience","interpretation",
  "current-belief",
  "unresolved",
] as const;
export type TimelineKind = (typeof TIMELINE_KINDS)[number];

export const REFLECTION_CATEGORIES = ["nihility", "absurdity", "powerlessness", "loneliness", "disorientation"] as const;
export type ReflectionCategory = (typeof REFLECTION_CATEGORIES)[number];

export const UNCERTAINTY_LEVELS = ["low", "moderate", "high", "unknown"] as const;
export type Uncertainty = (typeof UNCERTAINTY_LEVELS)[number];

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  period: string;
  title: string;
  body: string;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface Reflection {
  id: string;
  title: string;
  category: ReflectionCategory | null;
  /** Dual perspective. */
  younger: string;
  present: string;
  /** Epistemic separation. */
  remembered: string;
  interpretation: string;
  evidence: string;
  alternative: string;
  uncertainty: Uncertainty;
  uncertaintyNote: string;
  createdAt: number;
  updatedAt: number;
}

/* ---------------- Decision sandbox ---------------- */

export interface DecisionScenario {
  id: string;
  title: string;
  context: string;
  actions: string[];
  constraints: string;
  values: string;
  uncertainties: string;
  consequences: string;
  opportunityCosts: string;
  frameworkNotes: Partial<Record<FrameworkId, string>>;
  synthesis: string;
  createdAt: number;
  updatedAt: number;
}

/* ---------------- Personal philosophy ---------------- */

export const BELIEF_KINDS = [
  "belief",
  "value",
  "principle",
  "assumption",
  "counterexample",
  "contradiction",
  "evidence",
  "question",
] as const;
export type BeliefKind = (typeof BELIEF_KINDS)[number];

export const BELIEF_STATUSES = ["accepted", "rejected", "uncertain", "revising"] as const;
export type BeliefStatus = (typeof BELIEF_STATUSES)[number];

export interface BeliefItem {
  id: string;
  kind: BeliefKind;
  text: string;
  status: BeliefStatus;
  frameworks: FrameworkId[];
  note: string;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface PhilosophyVersion {
  id: string;
  label: string;
  note: string;
  items: BeliefItem[];
  createdAt: number;
}

/* ---------------- Debate reflections ---------------- */

export interface DebateRecord {
  id: string; // topic id
  frameworks: FrameworkId[];
  reflection: string;
  updatedAt: number;
}
