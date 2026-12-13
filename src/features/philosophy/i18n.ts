import type {
  BeliefKind,
  BeliefStatus,
  Basis,
  EdgeBasis,
  EdgeKind,
  Genre,
  L,
  Lang,
  NodeKind,
  ReflectionCategory,
  SourceType,
  Stance,
  TimelineKind,
  Uncertainty,
  ViewKey,
  Voice,
} from "./types";
import { l } from "./content/l";

export function tr(v: L, lang: Lang): string {
  return v[lang] || v.en;
}

export const VOICE_LABELS: Record<Voice, L> = {
  author: l("Author's argument", "作者论证"),
  literary: l("Literary persona", "文学人物"),
  character: l("Character's belief", "人物信念"),
  narrator: l("Narrator's view", "叙述者观点"),
  interpretation: l("Interpretation", "诠释"),
  historical: l("Historical", "历史"),
};

export const VOICE_HINTS: Record<Voice, L> = {
  author: l("The thinker's own argued position.", "思想家本人论证过的立场。"),
  literary: l("Spoken through a literary persona; not a straightforward thesis.", "借文学人物之口说出；并非直接的论点。"),
  character: l("A fictional character's belief — not necessarily the author's.", "虚构人物的信念——不一定是作者本人的。"),
  narrator: l("A novel's narrator, who may be unreliable or ironic.", "小说的叙述者，可能不可靠或带有反讽。"),
  interpretation: l("A scholarly or editorial reading of the text.", "对文本的学术性或编辑性解读。"),
  historical: l("Documented historical fact.", "有据可查的历史事实。"),
};

export const GENRE_LABELS: Record<Genre, L> = {
  treatise: l("Philosophical treatise", "哲学论著"),
  "philosophical-literature": l("Philosophy & fiction", "哲学与小说"),
  "essay-memoir": l("Essay-memoir", "随笔式回忆录"),
  "philosophical-essay": l("Philosophical essay", "哲学随笔"),
  novel: l("Novel", "小说"),
};

export const VIEW_LABELS: Record<ViewKey, L> = {
  suffering: l("Suffering", "苦难"),
  desire: l("Desire", "欲望"),
  happiness: l("Happiness", "幸福"),
  freedom: l("Freedom", "自由"),
  meaning: l("Meaning", "意义"),
  society: l("Society", "社会"),
  creativity: l("Creativity", "创造力"),
};

export const BASIS_LABELS: Record<Basis, L> = {
  textual: l("Argued in text", "文本论证"),
  interpretive: l("Interpretive", "诠释性"),
  character: l("Character / narrative", "人物/叙事"),
};

export const SOURCE_TYPE_LABELS: Record<SourceType, L> = {
  primary: l("Primary source", "原始文献"),
  academic: l("Academic interpretation", "学术诠释"),
  commentary: l("Criticism & biography", "评论与传记"),
  "author-affiliated": l("Author-affiliated", "作者关联机构"),
  generated: l("Generated analysis", "生成的分析"),
};

export const NODE_KIND_LABELS: Record<NodeKind, L> = {
  philosopher: l("Philosopher / author", "哲学家/作者"),
  book: l("Book", "书籍"),
  concept: l("Concept", "概念"),
  assumption: l("Assumption", "假设"),
  argument: l("Argument", "论证"),
  counterargument: l("Counterargument", "反论证"),
  question: l("Research question", "研究问题"),
  belief: l("Personal belief", "个人信念"),
  experience: l("Experience", "经验"),
  paper: l("Academic paper", "学术论文"),
  model: l("Mathematical model", "数学模型"),
};

export const EDGE_KIND_LABELS: Record<EdgeKind, L> = {
  agreement: l("Agreement", "一致"),
  contradiction: l("Contradiction", "矛盾"),
  complementarity: l("Complementarity", "互补"),
  influence: l("Historical influence", "历史影响"),
  similarity: l("Conceptual similarity", "概念相似"),
  criticism: l("Criticism", "批评"),
  causation: l("Hypothesized causation", "假设的因果"),
  empirical: l("Empirical support", "实证支持"),
  source: l("Wrote / articulates", "著作/阐述"),
};

export const EDGE_BASIS_LABELS: Record<EdgeBasis, L> = {
  documented: l("Documented", "有据可查"),
  interpretive: l("Interpretive", "诠释性"),
  personal: l("My own link", "我的关联"),
};

export const TIMELINE_KIND_LABELS: Record<TimelineKind, L> = {
  "previous-belief": l("Previous belief", "过去的信念"),
  book: l("Book read", "读过的书"),
  influence: l("Intellectual influence", "思想影响"),
  question: l("Question raised by reading", "阅读引发的问题"),
  emotion: l("Emotional response", "情绪反应"),
  conflict: l("Conflicting assumption", "冲突的假设"),
  experience: l("Subsequent experience", "后来的经历"),
  "new-knowledge": l("New knowledge", "新知识"),
  interpretation: l("Current interpretation", "当前的诠释"),
  "current-belief": l("Current belief", "当前的信念"),
  unresolved: l("Unresolved question", "未解决的问题"),
};

export const REFLECTION_LABELS: Record<ReflectionCategory, L> = {
  nihility: l("Nihility", "虚无感"),
  absurdity: l("Absurdity", "荒诞感"),
  powerlessness: l("Powerlessness", "无力感"),
  loneliness: l("Loneliness", "孤独感"),
  disorientation: l("Cognitive disorientation", "认知失序"),
};

export const REFLECTION_HINTS: Record<ReflectionCategory, L> = {
  nihility: l("A sense that nothing has value or weight.", "感到一切都没有价值或分量。"),
  absurdity: l("A felt gap between the wish for meaning and how the world responds.", "对意义的渴望与世界的回应之间的落差感。"),
  powerlessness: l("A sense that one's choices make little difference.", "感到自己的选择无足轻重。"),
  loneliness: l("A sense of being unseen or unaccompanied in one's thinking.", "感到自己的思考不被看见、无人相伴。"),
  disorientation: l("When previous frameworks no longer seem to fit.", "当过去的框架似乎不再适用时。"),
};

export const UNCERTAINTY_LABELS: Record<Uncertainty, L> = {
  low: l("Low", "低"),
  moderate: l("Moderate", "中"),
  high: l("High", "高"),
  unknown: l("Not yet assessed", "尚未评估"),
};

export const BELIEF_KIND_LABELS: Record<BeliefKind, L> = {
  belief: l("Belief", "信念"),
  value: l("Value", "价值"),
  principle: l("Principle", "原则"),
  assumption: l("Assumption", "假设"),
  counterexample: l("Counterexample", "反例"),
  contradiction: l("Contradiction", "矛盾"),
  evidence: l("Evidence", "证据"),
  question: l("Open question", "开放问题"),
};

export const BELIEF_STATUS_LABELS: Record<BeliefStatus, L> = {
  accepted: l("Accepted", "接受"),
  rejected: l("Rejected", "拒绝"),
  uncertain: l("Uncertain", "不确定"),
  revising: l("Under revision", "修订中"),
};

export const STANCE_LABELS: Record<Stance, L> = {
  affirms: l("Tends to affirm", "倾向肯定"),
  denies: l("Tends to deny", "倾向否定"),
  qualified: l("Qualified", "有保留"),
};

/** UI strings. */
export const UI = {
  labTitle: l("The Architecture of Thought", "思想的建筑"),
  labSubtitle: l("Deconstruction, Conflict, and Reconstruction.", "解构、冲突与重建。"),
  labName: l("Philosophy Lab", "哲学实验室"),
  overview: l("Overview", "总览"),
  library: l("Philosophy Library", "哲学文库"),
  matrix: l("Comparative Philosophy", "比较哲学"),
  network: l("Thought Network", "思想网络"),
  reconstruction: l("Cognitive Reconstruction", "认知重建"),
  sandbox: l("Decision Sandbox", "决策沙盘"),
  builder: l("My Philosophy", "我的思想"),
  suffering: l("Construction of Suffering", "痛苦的认知建构"),
  modeling: l("Mathematical Modeling", "数学建模"),
  research: l("Research Design", "研究设计"),
  literature: l("Literature Library", "文献库"),
  debate: l("Debate Studio", "辩论工作室"),
  sources: l("Reading & Sources", "阅读与文献"),
  search: l("Search", "搜索"),
  searchLibrary: l("Search concepts, arguments, criticisms…", "搜索概念、论证、批评……"),
  noResults: l("No matches.", "没有匹配结果。"),
  export: l("Export", "导出"),
  exportJson: l("Export my lab data (.json)", "导出我的实验室数据（.json）"),
  exportMd: l("Export my lab notes (.md)", "导出我的实验室笔记（.md）"),
  importJson: l("Import lab data (.json)", "导入实验室数据（.json）"),
  privacy: l(
    "Everything you write here stays in this browser (IndexedDB). Nothing is uploaded, and no account is needed.",
    "你在这里写下的一切都保存在本浏览器（IndexedDB）中。不会上传任何内容，也无需账户。",
  ),
  seedLabel: l("Curated seed content", "策划的种子内容"),
  generatedLabel: l(
    "Original summary written for study — not a quotation. Verify against the sources.",
    "为学习而写的原创概述——并非引文。请对照文献核实。",
  ),
  add: l("Add", "添加"),
  delete: l("Delete", "删除"),
  cancel: l("Cancel", "取消"),
  save: l("Save", "保存"),
  close: l("Close", "关闭"),
  edit: l("Edit", "编辑"),
  title: l("Title", "标题"),
  notes: l("Notes", "笔记"),
  all: l("All", "全部"),
  open: l("Open", "打开"),
  back: l("Back", "返回"),
  moveUp: l("Move earlier", "上移"),
  moveDown: l("Move later", "下移"),
  untitled: l("Untitled", "未命名"),
  language: l("Language", "语言"),
  readMore: l("Read framework", "阅读框架"),
  // Library sections
  s_context: l("Historical context", "历史背景"),
  s_original: l("Original texts", "原始文本"),
  s_problems: l("Central philosophical problems", "核心哲学问题"),
  s_concepts: l("Core concepts and definitions", "核心概念与定义"),
  s_assumptions: l("Fundamental assumptions", "基本假设"),
  s_arguments: l("Logical argument structures", "逻辑论证结构"),
  s_views: l("Views on the great questions", "对重大问题的看法"),
  s_tensions: l("Internal contradictions and limitations", "内部矛盾与局限"),
  s_criticisms: l("Major philosophical criticisms", "主要哲学批评"),
  s_counter: l("Counterarguments", "反驳与回应"),
  s_misunderstandings: l("Common misunderstandings", "常见误解"),
  s_applications: l("Modern applications", "现代应用"),
  s_open: l("Open philosophical questions", "开放的哲学问题"),
  s_references: l("References", "参考文献"),
  howToRead: l("How to read this framework", "如何阅读这一框架"),
  premise: l("Premise", "前提"),
  conclusion: l("Conclusion", "结论"),
  myth: l("Misunderstanding", "误解"),
  correction: l("Correction", "更正"),
  voiceLegend: l("Voice labels", "声音标签"),
};

export type UIKey = keyof typeof UI;
