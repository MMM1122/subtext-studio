import type { L } from "../types";
import { l } from "./l";

/**
 * Literature Library (Construction of Suffering & research design).
 *
 * Bibliographic details were checked against PubMed / PMC / publisher pages on
 * 2026-12-13 (see `verified`). Summaries are original, deliberately general
 * descriptions written for study — not quotations and not a substitute for
 * reading the source. Where a field could not be stated with confidence it is
 * left out rather than guessed. Detailed fields are in English; the Chinese
 * interface falls back to English where no translation is given.
 */

export const LIT_KINDS = ["primary", "academic", "empirical", "theory", "reference", "user", "generated"] as const;
export type LitKind = (typeof LIT_KINDS)[number];

export interface LitSource {
  id: string;
  kind: LitKind;
  authors: string;
  year: string;
  title: string;
  venue: string;
  url: string;
  verified: string; // what was checked, or "" if not verified online
  topics: string[]; // concept ids
  rq?: L;
  definitions?: L;
  assumptions?: L;
  method?: L;
  findings?: L;
  limitations?: L;
  relevance?: L;
  counter?: L;
  open?: L;
}

export const LIT_KIND_LABELS: Record<LitKind, L> = {
  primary: l("Primary philosophical text", "原始哲学文本"),
  academic: l("Academic interpretation", "学术诠释"),
  empirical: l("Empirical research / review", "实证研究/综述"),
  theory: l("Theoretical framework", "理论框架"),
  reference: l("Reference work", "参考工具"),
  user: l("User-originated hypothesis", "用户原创假设"),
  generated: l("Generated analysis", "生成的分析"),
};

const V = "Bibliographic details checked online, 2026-12-13";

export const LITERATURE: LitSource[] = [
  {
    id: "nietzsche-gm",
    kind: "primary",
    authors: "Friedrich Nietzsche",
    year: "1887",
    title: "On the Genealogy of Morality (Zur Genealogie der Moral), Third Essay, §28",
    venue: "Public-domain English translation: The Genealogy of Morals, trans. Horace B. Samuel (1913), Project Gutenberg #52319",
    url: "https://www.gutenberg.org/ebooks/52319",
    verified: V,
    topics: ["suffering", "meaning", "purpose"],
    rq: l("What have ascetic ideals meant, and why have they had such power over human beings?", "禁欲理想意味着什么？它们为何对人类有如此大的支配力？"),
    findings: l(
      "Closing the Third Essay, Nietzsche argues (paraphrase) that the problem for humanity was not suffering as such but its apparent senselessness; the ascetic ideal supplied an interpretation that gave suffering a meaning, and humans preferred to will even nothingness rather than not will at all.",
      "在第三篇结尾，尼采论证（转述）：人类的问题不在于苦难本身，而在于苦难看似毫无意义；禁欲理想提供了一种诠释，赋予苦难意义，而人宁愿意愿虚无，也不愿无所意愿。",
    ),
    limitations: l("A genealogical, rhetorical argument rather than an empirical claim; translations differ in key terms (e.g. 'will to nothingness').", "这是谱系学的、修辞性的论证，而非经验主张；关键术语（如“求虚无的意志”）在不同译本中有差异。"),
    relevance: l("Historical starting point of the module, and the target of the user's critique: is meaning sufficient to make suffering worth enduring?", "本模块的历史起点，也是用户批判的对象：意义是否足以使苦难值得承受？"),
    open: l("Does Nietzsche's claim describe individuals, cultures, or both? Is 'suffering' here physical, psychological, or existential?", "尼采的主张描述的是个人、文化，还是两者？这里的“苦难”是身体的、心理的，还是存在层面的？"),
  },
  {
    id: "inzlicht-2018",
    kind: "empirical",
    authors: "Michael Inzlicht, Amitai Shenhav, Christopher Y. Olivola",
    year: "2018",
    title: "The Effort Paradox: Effort Is Both Costly and Valued",
    venue: "Trends in Cognitive Sciences 22(4), 337–349",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6172040/",
    verified: V,
    topics: ["effort", "expected-reward", "meaning"],
    rq: l("How can effort be treated as a cost by most models of decision-making, yet also add value to outcomes and activities?", "为什么大多数决策模型把努力视为成本，而努力又会为结果和活动增加价值？"),
    definitions: l("Effort is treated as the mobilisation of resources to pursue a goal; it is distinguished from task difficulty itself.", "努力被视为为追求目标而调动资源；它与任务难度本身相区分。"),
    method: l("Review and theoretical synthesis of findings across psychology, neuroscience, economics and animal behaviour.", "跨心理学、神经科学、经济学与动物行为研究的综述与理论整合。"),
    findings: l("Reviews evidence that people and animals often avoid effort, alongside evidence that effort can increase the value of what it produces and sometimes is sought for its own sake; discusses candidate explanations (e.g. learned industriousness, cognitive dissonance, meaning, competence signals).", "综述了人和动物常常回避努力的证据，以及努力可以提升其产出价值、有时本身即被追求的证据；讨论了若干候选解释（如习得勤奋、认知失调、意义、能力信号）。"),
    limitations: l("A review: it organises evidence and proposes accounts rather than settling which mechanism applies in a given case.", "这是一篇综述：它组织证据并提出解释，而不判定具体情境中哪种机制起作用。"),
    relevance: l("Directly bears on Propositions 002–003: valuing effortful activity is not the same as valuing suffering.", "直接关系到命题002–003：珍视费力的活动不等于珍视苦难。"),
    counter: l("If effort is valued partly because it signals meaning, meaning and effort may be harder to separate than the propositions assume.", "如果努力之所以被珍视，部分因为它标示着意义，那么意义与努力可能比命题所假设的更难分开。"),
  },
  {
    id: "ryan-deci-2000",
    kind: "theory",
    authors: "Richard M. Ryan, Edward L. Deci",
    year: "2000",
    title: "Self-Determination Theory and the Facilitation of Intrinsic Motivation, Social Development, and Well-Being",
    venue: "American Psychologist 55(1), 68–78",
    url: "https://pubmed.ncbi.nlm.nih.gov/11392867/",
    verified: V,
    topics: ["intrinsic-motivation", "extrinsic-motivation", "autonomy", "competence"],
    rq: l("What social conditions support or undermine intrinsic motivation, self-regulation and well-being?", "哪些社会条件支持或削弱内在动机、自我调节与幸福感？"),
    definitions: l("Intrinsic motivation: doing an activity for its inherent satisfactions. Extrinsic motivation ranges from externally controlled to well-integrated, autonomous forms.", "内在动机：因活动本身的满足而从事它。外在动机从外部控制到充分整合的自主形式不等。"),
    assumptions: l("Humans have basic psychological needs for competence, autonomy and relatedness.", "人类具有对胜任、自主与关系的基本心理需要。"),
    method: l("Theoretical article summarising a research programme of experimental and field studies.", "总结一系列实验与现场研究的理论文章。"),
    findings: l("Argues that conditions supporting competence, autonomy and relatedness foster intrinsic motivation and internalisation, while controlling conditions tend to undermine them.", "论证支持胜任、自主与关系的条件促进内在动机与内化，而控制性条件往往削弱它们。"),
    limitations: l("Measurement of 'autonomy' relies largely on self-report; cultural generality has been debated.", "“自主”的测量主要依赖自我报告；其跨文化普适性存在争议。"),
    relevance: l("Supplies vocabulary for Proposition 004 (interest, meaning and autonomy as distinct dimensions).", "为命题004（兴趣、意义与自主是不同维度）提供概念工具。"),
    counter: l("SDT links meaning (identified regulation) closely to autonomy — a challenge to treating them as fully independent.", "自我决定理论将意义（认同调节）与自主紧密相连——这对把它们视为完全独立构成挑战。"),
  },
  {
    id: "hidi-renninger-2006",
    kind: "theory",
    authors: "Suzanne Hidi, K. Ann Renninger",
    year: "2006",
    title: "The Four-Phase Model of Interest Development",
    venue: "Educational Psychologist 41(2), 111–127. doi:10.1207/s15326985ep4102_4",
    url: "https://doi.org/10.1207/s15326985ep4102_4",
    verified: V,
    topics: ["interest", "curiosity"],
    rq: l("How does interest develop over time?", "兴趣如何随时间发展？"),
    definitions: l("Distinguishes situational interest (triggered by the environment) from individual interest (a relatively enduring predisposition to re-engage).", "区分情境兴趣（由环境触发）与个体兴趣（相对持久的再投入倾向）。"),
    findings: l("Proposes four phases: triggered situational interest, maintained situational interest, emerging individual interest, well-developed individual interest.", "提出四个阶段：被触发的情境兴趣、维持的情境兴趣、萌发的个体兴趣、发展成熟的个体兴趣。"),
    limitations: l("A developmental model; transitions between phases are hard to measure precisely.", "这是一个发展模型；阶段之间的过渡难以精确测量。"),
    relevance: l("Grounds the Experimental Design Studio's distinction between measured individual interest and manipulated situational interest.", "为实验设计工作室中“测量的个体兴趣”与“操纵的情境兴趣”之分提供依据。"),
  },
  {
    id: "loewenstein-1994",
    kind: "theory",
    authors: "George Loewenstein",
    year: "1994",
    title: "The Psychology of Curiosity: A Review and Reinterpretation",
    venue: "Psychological Bulletin 116(1), 75–98",
    url: "https://doi.org/10.1037/0033-2909.116.1.75",
    verified: V,
    topics: ["curiosity", "interest"],
    rq: l("What causes curiosity, and why do people seek information with no instrumental value?", "好奇心由什么引起？人为何寻求没有工具价值的信息？"),
    findings: l("Reviews earlier theories and proposes an information-gap account: curiosity arises when attention is drawn to a gap between what one knows and what one wants to know.", "回顾早期理论并提出“信息缺口”解释：当注意力被引向“已知”与“想知”之间的缺口时，好奇心就会产生。"),
    limitations: l("Leaves open how gaps are represented and why some gaps feel aversive while others feel pleasant.", "未说明缺口如何被表征，以及为何有些缺口令人不适、有些令人愉快。"),
    relevance: l("Bears on RQ9 and on the claim that curiosity can motivate without external reward; also notes curiosity can feel aversive, complicating 'curiosity = enjoyment'.", "关系到RQ9以及“好奇心无需外部奖励也能驱动行为”的主张；也提示好奇心可能令人不适，使“好奇=享受”变得复杂。"),
  },
  {
    id: "shenhav-2017",
    kind: "empirical",
    authors: "Amitai Shenhav, Sebastian Musslick, Falk Lieder, Wouter Kool, Thomas L. Griffiths, Jonathan D. Cohen, Matthew M. Botvinick",
    year: "2017",
    title: "Toward a Rational and Mechanistic Account of Mental Effort",
    venue: "Annual Review of Neuroscience 40, 99–124",
    url: "https://pubmed.ncbi.nlm.nih.gov/28375769/",
    verified: V,
    topics: ["effort", "cognitive-load", "expected-reward"],
    rq: l("Why is mental effort experienced as costly, and how does the brain decide how much control to allocate?", "为什么心理努力被体验为有成本？大脑如何决定分配多少认知控制？"),
    method: l("Review integrating computational models (expected value of control) with behavioural and neural evidence.", "将计算模型（控制的期望价值）与行为及神经证据相整合的综述。"),
    findings: l("Frames effort allocation as a cost–benefit decision; discusses candidate explanations for why control is costly and reviews neural evidence implicating regions such as dorsal anterior cingulate cortex in control allocation.", "将努力分配视为成本-收益决策；讨论控制为何有成本的候选解释，并回顾了涉及背侧前扣带皮层等区域参与控制分配的神经证据。"),
    limitations: l("The source of effort costs remains debated in the paper itself.", "努力成本的来源在文中仍属争论。"),
    relevance: l("Algorithmic/implementational level in the Marr view; supports separating effort from suffering.", "在马尔视角中属于算法/实现层面；支持将努力与痛苦相区分。"),
  },
  {
    id: "kool-2010",
    kind: "empirical",
    authors: "Wouter Kool, Joseph T. McGuire, Zev B. Rosen, Matthew M. Botvinick",
    year: "2010",
    title: "Decision Making and the Avoidance of Cognitive Demand",
    venue: "Journal of Experimental Psychology: General 139(4), 665–682",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2970648/",
    verified: V,
    topics: ["effort", "difficulty", "cognitive-load"],
    method: l("Behavioural experiments with a demand-selection task in which participants freely choose between options differing in cognitive demand.", "使用“需求选择任务”的行为实验，参与者在认知需求不同的选项间自由选择。"),
    findings: l("On average participants tended to avoid the more demanding option, consistent with demand carrying a cost.", "平均而言参与者倾向于回避更高需求的选项，这与“需求带有成本”相一致。"),
    limitations: l("Average tendencies; individual differences and intrinsically interesting tasks may behave differently.", "这是平均趋势；个体差异与本身有趣的任务可能表现不同。"),
    relevance: l("A baseline against which 'voluntary difficulty' must be explained (RQ7).", "解释“自愿困难”（RQ7）时必须面对的基线。"),
  },
  {
    id: "csikszentmihalyi-1990",
    kind: "theory",
    authors: "Mihaly Csikszentmihalyi",
    year: "1990",
    title: "Flow: The Psychology of Optimal Experience",
    venue: "Harper & Row (book)",
    url: "",
    verified: "Standard citation; not re-checked online in this session",
    topics: ["challenge", "enjoyment", "mastery", "competence"],
    definitions: l("Flow: a state of deep absorption in an activity, often described when perceived challenge and skill are both high and balanced.", "心流：深度沉浸于活动的状态，常被描述为发生在感知挑战与技能都较高且平衡之时。"),
    relevance: l("A classic description of enjoyment within high difficulty — relevant to Matrix C and D.", "关于高难度中享受的经典描述——与矩阵C、D相关。"),
    limitations: l("Popular book drawing on experience-sampling research; the challenge–skill balance model has been refined and debated since.", "这是一本基于经验取样研究的通俗著作；挑战-技能平衡模型此后不断被修正与讨论。"),
  },
  {
    id: "lazarus-folkman-1984",
    kind: "theory",
    authors: "Richard S. Lazarus, Susan Folkman",
    year: "1984",
    title: "Stress, Appraisal, and Coping",
    venue: "Springer (book)",
    url: "",
    verified: "Standard citation; not re-checked online in this session",
    topics: ["perceived-control", "distress"],
    definitions: l("Stress depends on cognitive appraisal: whether a situation is judged relevant and threatening (primary appraisal) and whether one can cope (secondary appraisal).", "压力取决于认知评价：情境是否被判断为相关且有威胁（初级评价），以及自己能否应对（次级评价）。"),
    relevance: l("Theoretical basis for the Appraisal layer of the causal architecture.", "因果架构中“认知评价”层的理论基础。"),
  },
  {
    id: "cassell-1982",
    kind: "academic",
    authors: "Eric J. Cassell",
    year: "1982",
    title: "The Nature of Suffering and the Goals of Medicine",
    venue: "New England Journal of Medicine 306(11), 639–645",
    url: "https://pubmed.ncbi.nlm.nih.gov/7057823/",
    verified: V,
    topics: ["suffering", "physical-pain", "distress"],
    definitions: l("Argues that suffering is experienced by persons, not merely bodies, and is distinct from pain — associated with a perceived threat to the integrity of the person.", "论证苦难是由“人”而不仅是身体所经历的，并与疼痛不同——与对个人完整性的威胁感相关。"),
    relevance: l("Supports Proposition 6 of the critique: pain, effort and suffering are not equivalent.", "支持批判命题6：疼痛、努力与痛苦并不等同。"),
  },
  {
    id: "iasp-2020",
    kind: "reference",
    authors: "Srinivasa N. Raja et al.",
    year: "2020",
    title: "The revised International Association for the Study of Pain definition of pain: concepts, challenges, and compromises",
    venue: "Pain 161(9), 1976–1982",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7680716/",
    verified: V,
    topics: ["physical-pain"],
    definitions: l("Defines pain as an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage, and notes that pain and nociception are different phenomena.", "将疼痛定义为与实际或潜在组织损伤相关、或类似于此的不愉快的感觉与情绪体验，并指出疼痛与伤害感受是不同现象。"),
    relevance: l("Anchor definition for the Physical perspective.", "身体视角的锚定定义。"),
  },
  {
    id: "gottlieb-2013",
    kind: "empirical",
    authors: "Jacqueline Gottlieb, Pierre-Yves Oudeyer, Manuel Lopes, Adrien Baranes",
    year: "2013",
    title: "Information-seeking, curiosity, and attention: computational and neural mechanisms",
    venue: "Trends in Cognitive Sciences 17(11), 585–593",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4193662/",
    verified: V,
    topics: ["curiosity", "interest"],
    findings: l("Reviews computational and neural approaches to information seeking, including the idea that learning progress itself may be intrinsically rewarding.", "综述信息寻求的计算与神经研究，包括“学习进展本身可能具有内在奖励性”的观点。"),
    relevance: l("Candidate algorithmic mechanism for 'seeking discovery' (Counterfactual Lab, Marr's algorithmic level).", "“追求发现”的候选算法机制（反事实实验室、马尔算法层）。"),
  },
  {
    id: "kidd-hayden-2015",
    kind: "empirical",
    authors: "Celeste Kidd, Benjamin Y. Hayden",
    year: "2015",
    title: "The Psychology and Neuroscience of Curiosity",
    venue: "Neuron 88(3), 449–460",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4635443/",
    verified: V,
    topics: ["curiosity"],
    findings: l("Reviews definitions and theories of curiosity across psychology and neuroscience and argues the field lacks a unified definition.", "综述心理学与神经科学中关于好奇心的定义和理论，指出该领域缺乏统一定义。"),
    relevance: l("Caution against treating 'curiosity' as one well-defined variable in models.", "提醒不要在模型中把“好奇心”当作一个定义明确的单一变量。"),
  },
  {
    id: "gruber-2014",
    kind: "empirical",
    authors: "Matthias J. Gruber, Bernard D. Gelman, Charan Ranganath",
    year: "2014",
    title: "States of Curiosity Modulate Hippocampus-Dependent Learning via the Dopaminergic Circuit",
    venue: "Neuron 84(2), 486–496",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494/",
    verified: V,
    topics: ["curiosity"],
    method: l("fMRI study with trivia questions rated for curiosity.", "使用按好奇程度评分的常识问题进行的fMRI研究。"),
    findings: l("Reported that higher curiosity states were associated with better memory (including for incidental material) and with activity in midbrain and nucleus accumbens.", "报告较高的好奇状态与更好的记忆（包括附带材料）以及中脑和伏隔核的活动相关。"),
    limitations: l("Trivia curiosity in a scanner is far from long, effortful problem-solving.", "扫描仪中的常识好奇与漫长、费力的问题求解相去甚远。"),
    relevance: l("Implementational-level evidence — correlational, not proof of a mechanism for 'enjoyable difficulty'.", "实现层面的证据——属于相关性证据，并不能证明“愉快的困难”的机制。"),
  },
  {
    id: "kahneman-1993",
    kind: "empirical",
    authors: "Daniel Kahneman, Barbara L. Fredrickson, Charles A. Schreiber, Donald A. Redelmeier",
    year: "1993",
    title: "When More Pain Is Preferred to Less: Adding a Better End",
    venue: "Psychological Science 4(6), 401–405",
    url: "https://doi.org/10.1111/j.1467-9280.1993.tb00589.x",
    verified: V,
    topics: ["suffering", "enjoyment"],
    method: l("Cold-pressor experiment comparing a short trial with a longer trial whose extra period was slightly less painful.", "冷加压实验：比较一个短试次与一个额外阶段疼痛稍轻的较长试次。"),
    findings: l("Many participants chose to repeat the longer trial, illustrating that retrospective evaluations need not track the total amount of experienced discomfort.", "许多参与者选择重复较长的试次，说明回顾性评价不一定与体验到的不适总量一致。"),
    relevance: l("Basis for distinguishing momentary, cumulative and retrospective experience in the Temporal Lab.", "时间体验实验室中区分即时、累积与回顾体验的依据。"),
  },
  {
    id: "marr-1982",
    kind: "theory",
    authors: "David Marr",
    year: "1982",
    title: "Vision: A Computational Investigation into the Human Representation and Processing of Visual Information",
    venue: "W. H. Freeman (book)",
    url: "",
    verified: "Standard citation; not re-checked online in this session",
    topics: [],
    definitions: l("Proposes analysing information-processing systems at three levels: computational theory, representation and algorithm, and hardware implementation.", "提出在三个层次分析信息加工系统：计算理论、表征与算法、硬件实现。"),
    relevance: l("Organises the Marr's Three Levels workspace.", "组织“马尔三层次”工作区。"),
  },
];

export const LIT_BY_ID: Record<string, LitSource> = Object.fromEntries(LITERATURE.map((s) => [s.id, s]));

/** SEP entries reused from the philosophy source list. */
export const SEP_IDS = ["sep-schopenhauer", "sep-nietzsche", "sep-thoreau", "sep-camus"];
