import type { ItemLink, L, PropositionField } from "../types";
import { l } from "./l";

/**
 * The user's own propositions (user-originated, recorded verbatim from the brief).
 * `starter` holds generated starting points — prompts to test the proposition,
 * clearly labelled as generated analysis, never as the user's view or as findings.
 */
export interface PropositionSeed {
  code: string;
  statement: L;
  links: ItemLink[];
  starter: Partial<Record<PropositionField, L>>;
}

export const PROPOSITION_SEEDS: PropositionSeed[] = [
  {
    code: "001",
    statement: l("Believing that suffering has meaning does not necessarily make it worth enduring.", "相信痛苦有意义，并不必然使它值得承受。"),
    links: [{ kind: "framework", ref: "nietzsche" }, { kind: "concept", ref: "meaning" }, { kind: "source", ref: "nietzsche-gm" }, { kind: "rq", ref: "RQ10" }],
    starter: {
      definitions: l("'Has meaning' = is interpreted as significant within a value or story. 'Worth enduring' = its expected value, all things considered, exceeds the cost.", "“有意义”= 在某种价值或叙事中被诠释为重要。“值得承受”= 综合考虑，其预期价值超过代价。"),
      assumptions: l("Meaning and worth are separable judgments; one can coherently grant the first and deny the second.", "意义与价值是可分离的判断；可以一致地承认前者而否认后者。"),
      supporting: l("Meaning has been used to justify harmful suffering (Nietzsche's own worry about the ascetic ideal); so meaning cannot by itself settle worth.", "意义曾被用来为有害的痛苦辩护（这正是尼采对禁欲理想的担忧）；因此意义本身不能决定价值。"),
      counterarguments: l("For some, worth just is meaning: if an experience is significant to them, that is what makes it worth it.", "对一些人而言，价值就是意义：一段经历对他们重要，这就是它值得的原因。"),
      counterexamples: l("Grief for a loved one is meaningful and arguably worth enduring, because avoiding it would mean not having loved.", "为所爱之人悲伤是有意义的，也可说值得承受，因为回避它就意味着未曾爱过。"),
      alternatives: l("Worth = meaning × autonomy × (absence of a less costly path).", "价值 = 意义 × 自主 ×（不存在代价更低的路径）。"),
    },
  },
  {
    code: "002",
    statement: l("An activity should not be classified as suffering solely because it requires substantial effort or because society perceives it as painful.", "不应仅仅因为一项活动需要大量努力，或因为社会认为它痛苦，就把它归为痛苦。"),
    links: [{ kind: "concept", ref: "effort" }, { kind: "concept", ref: "suffering" }, { kind: "source", ref: "inzlicht-2018" }, { kind: "rq", ref: "RQ8" }],
    starter: {
      definitions: l("Separates task properties (effort demanded), social attribution (how others label it) and experience (what the person feels).", "区分任务属性（所需努力）、社会归因（他人如何标记）与体验（当事人的感受）。"),
      supporting: l("Effort is sometimes valued for its own sake (effort paradox); pain can be enjoyed in context (endurance sport).", "努力有时本身即被珍视（努力悖论）；疼痛在特定情境下可被享受（耐力运动）。"),
      counterarguments: l("People may under-report suffering to protect an identity; the social label may capture something they deny.", "人们可能为维护身份而少报痛苦；社会标签可能捕捉到当事人否认的东西。"),
      counterexamples: l("A student who insists their 80-hour weeks are 'fine' but shows signs of distress.", "坚称每周80小时“没问题”却出现困扰迹象的学生。"),
      evidence: l("See Inzlicht, Shenhav & Olivola (2018) for reviewed evidence that effort can add value. This does not test the proposition directly.", "参见Inzlicht、Shenhav与Olivola（2018）关于努力可增加价值的综述证据。这并未直接检验该命题。"),
    },
  },
  {
    code: "003",
    statement: l("An individual voluntarily pursuing a difficult activity may be seeking discovery rather than suffering.", "一个自愿从事困难活动的人，追求的可能是发现，而不是痛苦。"),
    links: [{ kind: "concept", ref: "curiosity" }, { kind: "source", ref: "loewenstein-1994" }, { kind: "rq", ref: "RQ7" }],
    starter: {
      assumptions: l("Targets of choice can be separated from by-products of the chosen path.", "选择的目标可以与所选道路的副产品相区分。"),
      supporting: l("Counterfactual test: if a less painful route to the same discovery were available, would they take it? If yes, suffering was not the target.", "反事实检验：如果存在通向同一发现、却更少痛苦的路径，他们会选择吗？若会，痛苦就不是目标。"),
      counterarguments: l("Some people do seek hardship for identity or self-testing; difficulty can be part of what is sought.", "有些人确实为身份或自我检验而寻求艰难；困难可能是所求的一部分。"),
      counterexamples: l("Climbers who choose a harder route to the same summit.", "为登上同一山顶而选择更难路线的登山者。"),
      alternatives: l("Difficulty may be sought instrumentally, for competence feedback or achievement, without suffering being valued.", "困难可能被工具性地追求，为获得胜任反馈或成就感，而痛苦本身并不被珍视。"),
    },
  },
  {
    code: "004",
    statement: l("Intrinsic interest, meaning, and autonomy are distinct dimensions of motivation.", "内在兴趣、意义与自主是动机的不同维度。"),
    links: [{ kind: "concept", ref: "interest" }, { kind: "concept", ref: "autonomy" }, { kind: "source", ref: "ryan-deci-2000" }, { kind: "rq", ref: "RQ5" }],
    starter: {
      supporting: l("Each can vary while the others are held fixed: meaningful but boring work; interesting but imposed tasks; autonomous but pointless hobbies.", "每一个都可以在其他维度固定时变化：有意义但无聊的工作；有趣但被强加的任务；自主但无意义的爱好。"),
      counterarguments: l("SDT ties identified regulation (meaning) to autonomy; in practice they correlate.", "自我决定理论把认同调节（意义）与自主联系起来；实际中它们相关。"),
      evidence: l("Whether they are statistically separable is an empirical question (factor analysis) not yet addressed here.", "它们在统计上是否可分是一个实证问题（因素分析），此处尚未处理。"),
      alternatives: l("A hierarchical model: autonomy as a higher-order factor over interest and meaning.", "层级模型：自主作为兴趣与意义之上的高阶因素。"),
    },
  },
  {
    code: "005",
    statement: l("Interest may change how difficulty is experienced.", "兴趣可能改变人们体验困难的方式。"),
    links: [{ kind: "concept", ref: "interest" }, { kind: "concept", ref: "difficulty" }, { kind: "rq", ref: "RQ3" }, { kind: "model", ref: "interaction" }],
    starter: {
      definitions: l("A moderation hypothesis: the effect of difficulty on suffering depends on interest (I × D).", "一个调节假设：难度对痛苦的影响取决于兴趣（I × D）。"),
      counterarguments: l("Reverse causation: experiencing success on hard tasks may produce interest, not the other way round.", "反向因果：在难题上取得成功可能产生兴趣，而非相反。"),
      counterexamples: l("Deep interest that does not stop frustration from being miserable.", "深厚的兴趣并未阻止挫败带来的痛苦。"),
      evidence: l("Testable in the 2×2 design (Research Design) with measured and manipulated interest.", "可在2×2设计（研究设计）中以测量和操纵的兴趣加以检验。"),
    },
  },
  {
    code: "006",
    statement: l("Whether suffering exists and whether it is worth enduring are separate questions.", "痛苦是否存在，与它是否值得承受，是两个不同的问题。"),
    links: [{ kind: "concept", ref: "suffering" }, { kind: "framework", ref: "camus" }],
    starter: {
      supporting: l("The first is descriptive (what is experienced); the second is evaluative (what ought to be accepted).", "前者是描述性的（体验到了什么）；后者是评价性的（应当接受什么）。"),
      counterarguments: l("On some views, suffering is defined as what is not worth having — then the questions collapse.", "按某些观点，痛苦被定义为不值得拥有的东西——那么两个问题就合而为一。"),
      implications: l("Requires a definition of suffering that does not build in disvalue (see Concept Lab).", "需要一个不预设负价值的痛苦定义（见概念实验室）。"),
    },
  },
];
