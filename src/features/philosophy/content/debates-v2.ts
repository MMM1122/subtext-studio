import type { DebatePosition, DebateTopic, FrameworkId, L, Stance } from "../types";
import { l } from "./l";

type Pair = [string, string];
type Extra = { definitions: L; limitation: L };
const x = (d: Pair, lim: Pair): Extra => ({ definitions: l(...d), limitation: l(...lim) });
const p = (stance: Stance, position: Pair, assumptions: Pair, argument: Pair, rebuttal: Pair, d: Pair, lim: Pair): DebatePosition & Extra => ({
  stance,
  position: l(...position),
  assumptions: l(...assumptions),
  argument: l(...argument),
  rebuttal: l(...rebuttal),
  ...x(d, lim),
});

/** Per-framework definitions and limitations for the original seven topics. */
export const DEBATE_EXTRA: Record<string, Record<FrameworkId, Extra>> = {
  "suffering-growth": {
    schopenhauer: x(["Growth = insight into the will, not self-enhancement.", "成长 = 对意志的洞见，而非自我增强。"], ["Offers little for those who want to flourish in the world rather than renounce it.", "对想要在世间繁荣而非弃绝的人帮助不大。"]),
    nietzsche: x(["Growth = self-overcoming; suffering = resistance that can be shaped.", "成长 = 自我超越；苦难 = 可被塑造的阻力。"], ["Risks romanticising suffering others did not choose.", "可能浪漫化他人并未选择的苦难。"]),
    thoreau: x(["Growth = awakening to essentials through deliberate living.", "成长 = 通过审慎生活而觉醒于本质。"], ["Hardship at Walden was chosen and limited.", "瓦尔登的艰难是被选择且有限的。"]),
    camus: x(["Growth is not the point; lucidity is.", "成长不是重点；清醒才是。"], ["Says little about how people actually change.", "对人实际上如何改变谈得很少。"]),
    rand: x(["Growth = expanding productive ability by reason.", "成长 = 以理性扩展生产能力。"], ["May underrate how adversity shapes character.", "可能低估了逆境对性格的塑造。"]),
    maugham: x(["The novel shows art emerging amid privation, without defining growth.", "小说展示艺术诞生于困顿，却未定义成长。"], ["A fictional case, not an argument.", "这是虚构个案，而非论证。"]),
  },
  "desire-pain": {
    schopenhauer: x(["Desire = lack felt as striving; suffering = unsatisfied striving.", "欲望 = 被感受为追求的匮乏；痛苦 = 未被满足的追求。"], ["Treats all desire as lack, ignoring desires that are themselves pleasant.", "把一切欲望视为匮乏，忽视了本身令人愉快的欲望。"]),
    nietzsche: x(["Desire = expression of will to power.", "欲望 = 权力意志的表达。"], ["Gives few criteria for which desires to cultivate.", "很少给出应培养哪些欲望的标准。"]),
    thoreau: x(["Distinguishes necessary from superfluous wants.", "区分必要与多余的欲求。"], ["Where to draw the line is left to the individual.", "界线划在哪里留给个人决定。"]),
    camus: x(["The desire for meaning meets the world's silence.", "对意义的渴望遭遇世界的沉默。"], ["Focuses on one desire (for clarity), not desire in general.", "聚焦于一种欲望（对明晰的渴望），而非一般的欲望。"]),
    rand: x(["Rational desires = values pursued by reason.", "理性欲望 = 以理性追求的价值。"], ["Underplays frustration and loss.", "低估了挫败与失去。"]),
    maugham: x(["Desire appears as compulsion.", "欲望表现为冲动。"], ["Strickland's case may be exceptional.", "斯特里克兰的情况可能是特例。"]),
  },
  "solitude-freedom": {
    schopenhauer: x(["Freedom = relief from others' demands and from willing.", "自由 = 摆脱他人的要求与意欲。"], ["A temperament as much as an argument.", "这既是论证，也是一种气质。"]),
    nietzsche: x(["Freedom = becoming who one is; solitude = distance from the herd.", "自由 = 成为你自己；独处 = 与群氓的距离。"], ["Literary rather than systematic.", "文学性多于系统性。"]),
    thoreau: x(["Freedom = self-direction; solitude = chosen, partial withdrawal.", "自由 = 自我主导；独处 = 被选择的、部分的退隐。"], ["Walden's solitude was never complete.", "瓦尔登的独处从未完整。"]),
    camus: x(["Freedom = absurd freedom from eternal rules.", "自由 = 摆脱永恒规则的荒诞自由。"], ["Solitude is not his focus.", "独处并非其关注点。"]),
    rand: x(["Freedom = absence of coercion; independence of mind.", "自由 = 没有强制；心灵的独立。"], ["Treats solitude as incidental.", "把独处视为附带。"]),
    maugham: x(["Solitude as the artist's chosen condition.", "独处作为艺术家所选择的状态。"], ["Shows costs more than it argues.", "展示代价多于论证。"]),
  },
  "ambition-peace": {
    schopenhauer: x(["Ambition = a form of will; peace = will quieted.", "雄心 = 意志的一种形式；平静 = 意志的平息。"], ["Leaves little room for worthwhile striving.", "几乎没有为有价值的追求留下空间。"]),
    nietzsche: x(["Ambition as self-overcoming; peace as stagnation risk.", "雄心即自我超越；平静有停滞之险。"], ["Undervalues rest and contentment.", "低估了休息与满足。"]),
    thoreau: x(["Ambition for essentials vs ambition for things.", "对本质的雄心 vs. 对物的雄心。"], ["Its ideal is hard to apply in modern economies.", "其理想难以用于现代经济。"]),
    camus: x(["Ambition without illusion; serenity within revolt.", "不带幻想的雄心；反抗中的宁静。"], ["The coexistence is asserted more than explained.", "共存被断言多于被解释。"]),
    rand: x(["Ambition = productive purpose; peace = self-esteem.", "雄心 = 生产性目的；平静 = 自尊。"], ["Assumes success follows integrity.", "假设成功随正直而来。"]),
    maugham: x(["Ambition as artistic compulsion.", "雄心即艺术冲动。"], ["One extreme case.", "一个极端案例。"]),
  },
  purpose: {
    schopenhauer: x(["Purpose = an object of willing; value = relief from suffering.", "目的 = 意欲的对象；价值 = 痛苦的缓解。"], ["Doubts that life is valuable at all, so the question shifts.", "怀疑人生是否有价值，因此问题发生了转移。"]),
    nietzsche: x(["Ultimate purpose = a given telos; value = affirmation of life.", "终极目的 = 被给定的目的；价值 = 对生命的肯定。"], ["Created goals may feel arbitrary.", "被创造的目标可能显得任意。"]),
    thoreau: x(["Purpose = deliberate aims within daily life.", "目的 = 日常生活中的审慎目标。"], ["Assumes higher laws can be discovered.", "假设更高的法则可以被发现。"]),
    camus: x(["Ultimate purpose = appeal to a beyond; value = lived intensity.", "终极目的 = 诉诸彼岸；价值 = 生活的强度。"], ["'Quantity of experience' is under-specified.", "“经验的数量”说得不够清楚。"]),
    rand: x(["Purpose = chosen central productive aim; life itself is the ultimate value.", "目的 = 自选的核心生产性目标；生命本身是终极价值。"], ["Not everyone has or wants one central purpose.", "并非人人都有或想要一个核心目的。"]),
    maugham: x(["Purpose = a calling that seizes the person.", "目的 = 攫住人的召唤。"], ["The novel questions whether ordinary lives are lesser.", "小说追问普通人生是否更低。"]),
  },
  "creativity-sacrifice": {
    schopenhauer: x(["Creativity = genius as will-less perception.", "创造 = 作为无意志感知的天才。"], ["Says little about obligations to others.", "很少谈及对他人的义务。"]),
    nietzsche: x(["Creativity = value creation.", "创造 = 价值创造。"], ["Can seem to excuse harm in the name of greatness.", "似乎可以以伟大之名为伤害开脱。"]),
    thoreau: x(["Creativity in living, not only in art.", "生活中的创造，而不只是艺术中的。"], ["His sacrifices were mostly his own.", "他的牺牲主要是他自己的。"]),
    camus: x(["Creation as revolt without guarantee.", "创造即无保证的反抗。"], ["Rejects sacrificing others; personal sacrifice less discussed.", "拒绝牺牲他人；对个人牺牲讨论较少。"]),
    rand: x(["Creativity = original production; sacrifice = giving up a greater value for a lesser.", "创造 = 原创性生产；牺牲 = 以更大价值换取更小价值。"], ["Her definition of sacrifice is idiosyncratic.", "她对牺牲的定义很特殊。"]),
    maugham: x(["Creativity as compulsion; sacrifice borne by others.", "创造即冲动；牺牲由他人承担。"], ["Leaves judgment to the reader.", "把评判留给读者。"]),
  },
  "independence-relationships": {
    schopenhauer: x(["Independence = freedom from others' opinions.", "独立 = 不受他人意见左右。"], ["Compassion complicates detachment.", "同情使超脱变得复杂。"]),
    nietzsche: x(["Independence = self-legislation.", "独立 = 自我立法。"], ["Needs others as friends or adversaries.", "仍需要他人作为朋友或对手。"]),
    thoreau: x(["Independence = self-reliance in mind and economy.", "独立 = 心灵与经济上的自立。"], ["Relied on others more than the book admits.", "对他人的依赖比书中承认的更多。"]),
    camus: x(["Independence from false hopes, not from people.", "独立于虚假希望，而非他人。"], ["Solidarity's basis is debated.", "团结的基础存在争议。"]),
    rand: x(["Independence = primacy of one's own judgment.", "独立 = 自己判断的首要性。"], ["Interdependence (care, childhood) is underplayed.", "相互依存（照料、童年）被低估。"]),
    maugham: x(["Detachment as Strickland's stance.", "超脱作为斯特里克兰的姿态。"], ["Shows detachment is partial and costly.", "显示超脱是局部且代价高昂的。"]),
  },
};

/** Stance overrides for topics reworded in v2. */
export const STANCE_V2: Record<string, Partial<Record<FrameworkId, Stance>>> = {
  purpose: { schopenhauer: "qualified", nietzsche: "affirms", thoreau: "qualified", camus: "affirms", rand: "qualified", maugham: "qualified" },
  "independence-relationships": { schopenhauer: "qualified", nietzsche: "qualified", thoreau: "qualified", camus: "denies", rand: "denies", maugham: "qualified" },
};

export const QUESTION_V2: Record<string, { question: L; unresolved?: L }> = {
  "desire-pain": { question: l("Does desire necessarily produce suffering?", "欲望是否必然产生痛苦？") },
  purpose: {
    question: l("Can life be valuable without an ultimate purpose?", "没有终极目的，人生能否有价值？"),
    unresolved: l("Whether value can be local (moments, relationships, activities) without an overarching purpose — and what 'ultimate' adds.", "价值能否是局部的（时刻、关系、活动）而无需总体目的——以及“终极”究竟增加了什么。"),
  },
  "independence-relationships": {
    question: l("Does independence require detachment from others?", "独立是否需要与他人疏离？"),
    unresolved: l("Whether independence is a stance within relationships or requires stepping outside them.", "独立是关系中的一种姿态，还是需要走出关系之外。"),
  },
};

export const NEW_TOPICS: (DebateTopic & { positions: Record<FrameworkId, DebatePosition & Extra> })[] = [
  {
    id: "happiness-peace",
    question: l("Is happiness more valuable than peacefulness?", "幸福比平静更有价值吗？"),
    unresolved: l("Whether happiness and peacefulness are rivals at all, or different answers to different needs.", "幸福与平静究竟是否对立，还是对不同需要的不同回答。"),
    positions: {
      schopenhauer: p("denies", ["Peace — the quieting of will — is worth more than any happiness, which is fleeting.", "平静——意志的平息——比任何转瞬即逝的幸福都更有价值。"], ["Happiness is only the temporary removal of pain.", "幸福只是痛苦的暂时消除。"], ["Satisfaction quickly turns to boredom; contemplation does not.", "满足很快变成无聊；静观则不会。"], ["Peace is not numbness: aesthetic absorption is intensely alive.", "平静不是麻木：审美沉浸极富生机。"], ["Happiness = satisfaction of desire; peace = freedom from desire.", "幸福 = 欲望的满足；平静 = 摆脱欲望。"], ["May mistake a temperament for a universal ranking.", "可能把一种气质当作普遍的排序。"]),
      nietzsche: p("qualified", ["Neither 'happiness' nor 'peace' as comfort; what matters is power and affirmation.", "既非作为舒适的“幸福”，也非“平静”；重要的是力量与肯定。"], ["Comfort-seeking signals declining life.", "追求舒适标志着生命的衰退。"], ["Joy arises in overcoming resistance, not in its absence.", "喜悦产生于克服阻力，而非阻力的缺席。"], ["Affirmation can include serenity (amor fati).", "肯定可以包含宁静（爱命运）。"], ["Happiness = feeling of power growing (GM / Antichrist usage).", "幸福 = 力量增长的感受。"], ["Hard to translate into everyday choices.", "难以转化为日常选择。"]),
      thoreau: p("qualified", ["Simple living yields both, and the distinction matters less than living deliberately.", "简朴生活兼得二者，区分不如审慎生活重要。"], ["Most unhappiness comes from unnecessary wants.", "大多数不幸来自不必要的欲求。"], ["Walden presents contentment and delight together.", "《瓦尔登湖》同时呈现满足与欣喜。"], ["He was also restless, and left Walden.", "他也曾不安，并离开了瓦尔登。"], ["Happiness = living in accordance with essentials.", "幸福 = 依照本质生活。"], ["Romanticises rural simplicity.", "浪漫化乡村的简朴。"]),
      camus: p("qualified", ["Happiness and the absurd are born together; neither peace-as-escape nor happiness-as-hope.", "幸福与荒诞同时诞生；既不是作为逃避的平静，也不是作为希望的幸福。"], ["No final reconciliation is available.", "不存在最终的和解。"], ["Sisyphus is imagined happy within struggle.", "西西弗被想象为在斗争中幸福。"], ["This is a lucid happiness, not tranquillity.", "这是清醒的幸福，而非安宁。"], ["Happiness = lucid, passionate living.", "幸福 = 清醒而热烈地生活。"], ["Underdetermined as practical guidance.", "作为实践指导不够明确。"]),
      rand: p("affirms", ["Happiness — the state that follows achieving one's values — is the moral purpose of life.", "幸福——实现自身价值后的状态——是人生的道德目的。"], ["Values are pursued through productive work.", "价值通过生产性工作来追求。"], ["Peace without achievement is stagnation.", "没有成就的平静就是停滞。"], ["Self-esteem brings its own serenity.", "自尊本身带来宁静。"], ["Happiness = non-contradictory joy from achieved values.", "幸福 = 来自已实现价值的无矛盾的喜悦。"], ["Defines happiness in a way that presupposes her ethics.", "其对幸福的定义预设了她的伦理学。"]),
      maugham: p("qualified", ["Strickland seeks neither; the narrator wonders if ordinary happiness is the wiser choice.", "斯特里克兰两者都不追求；叙述者思忖普通的幸福是否才是更明智的选择。"], ["The calling overrides both.", "召唤压倒二者。"], ["Dr Coutras and Ata suggest a hard-won peace at the end.", "库特拉斯医生与阿塔暗示了最终来之不易的平静。"], ["The novel does not rank them.", "小说并不排序。"], ["Happiness and peace as the narrator's terms, not Strickland's.", "幸福与平静是叙述者的用语，而非斯特里克兰的。"], ["Narrative suggestion, not argument.", "叙事暗示，而非论证。"]),
    },
  },
  {
    id: "achievement-recognition",
    question: l("Is achievement valuable independently of recognition?", "成就的价值是否独立于认可？"),
    unresolved: l("Whether recognition is part of what makes achievement valuable, or only evidence of it.", "认可是成就价值的组成部分，还是仅仅是其证据。"),
    positions: {
      schopenhauer: p("affirms", ["The genius's work is valuable whatever the crowd thinks; fame is the shadow of merit, often late.", "天才的作品无论大众如何看待都有价值；名声是功绩的影子，往往迟来。"], ["Most people cannot recognise true merit.", "大多数人无法识别真正的功绩。"], ["Concern with others' opinions is a major source of unhappiness.", "在意他人看法是不幸的主要来源之一。"], ["He himself craved recognition late in life.", "他本人晚年也渴望认可。"], ["Achievement = work of genius; recognition = fame.", "成就 = 天才之作；认可 = 名声。"], ["Elitist assumptions about who can judge.", "关于谁能评判的精英主义假设。"]),
      nietzsche: p("affirms", ["Value is created by the creator, not conferred by the herd.", "价值由创造者创造，而非由群氓授予。"], ["Herd judgment levels down.", "群氓的评判拉平一切。"], ["The noble type has reverence for itself.", "高贵的类型尊重自身。"], ["He hoped for future readers — 'some are born posthumously'.", "他寄望于未来的读者——“有些人是死后才出生的”。"], ["Recognition = herd approval.", "认可 = 群氓的赞同。"], ["Risks self-sealing: no one can contest the creator.", "有自我封闭之险：无人能质疑创造者。"]),
      thoreau: p("affirms", ["Worth lies in living and working well, not in reputation.", "价值在于好好地生活与工作，而非名声。"], ["Public opinion is a weak tyrant.", "公众舆论是一个软弱的暴君。"], ["He published little-read books and kept writing.", "他出版鲜有人读的书，却持续写作。"], ["He did want readers.", "他确实希望有读者。"], ["Achievement = quality of a life.", "成就 = 生活的品质。"], ["Ignores how recognition sustains work materially.", "忽视了认可如何在物质上支撑工作。"]),
      camus: p("qualified", ["Creation is valuable as revolt, yet art also seeks to communicate with others.", "创造作为反抗有价值，但艺术也寻求与他人沟通。"], ["Art speaks to a shared condition.", "艺术诉说共同的处境。"], ["Absurd creation expects no eternal reward.", "荒诞的创造不期待永恒的回报。"], ["Communication is not the same as fame.", "沟通不等于名声。"], ["Recognition = being understood, not celebrated.", "认可 = 被理解，而非被赞美。"], ["Leaves the role of audience vague.", "观众的角色模糊。"]),
      rand: p("affirms", ["Roark's buildings are good whether or not anyone approves (character); seeking approval is second-handedness.", "无论是否有人认可，洛克的建筑都是好的（人物）；追求认可即二手性。"], ["Value is objective, judged by reason.", "价值是客观的，由理性评判。"], ["Keating's success without integrity is hollow (character).", "基廷没有正直的成功是空洞的（人物）。"], ["Rand still valued being recognised by those who judge rationally.", "兰德仍重视被理性评判者认可。"], ["Achievement = objective productive value.", "成就 = 客观的生产性价值。"], ["Idealised heroes make the case look easy.", "理想化的英雄让论证显得容易。"]),
      maugham: p("affirms", ["Strickland is indifferent to recognition, which arrives after his death.", "斯特里克兰对认可漠不关心，认可在他死后才到来。"], ["The calling is its own justification (character).", "召唤本身即其理由（人物）。"], ["Posthumous fame does not change the work.", "身后之名并不改变作品。"], ["The narrator notes how fame rewrites the story.", "叙述者指出名声如何改写了故事。"], ["Recognition = market and critical fame.", "认可 = 市场与评论界的名声。"], ["A fictional extreme.", "一个虚构的极端。"]),
    },
  },
  {
    id: "interest-sufficient",
    question: l("Is intrinsic interest sufficient to justify an activity?", "内在兴趣是否足以为一项活动辩护？"),
    unresolved: l("Whether 'justify' means to explain why one does it, or to show one ought to — and what happens when interest conflicts with obligations.", "“辩护”是指解释为何去做，还是表明应当去做——以及当兴趣与义务冲突时会怎样。"),
    positions: {
      schopenhauer: p("qualified", ["Will-less contemplation is valuable in itself; ordinary interest is desire and brings no lasting release.", "无意志的静观本身有价值；普通兴趣是欲望，不能带来持久解脱。"], ["Most 'interest' is willing.", "大多数“兴趣”都是意欲。"], ["Aesthetic absorption needs no further end.", "审美沉浸不需要更进一步的目的。"], ["Interest in knowledge can be will-less (interpretive extension).", "对知识的兴趣可以是无意志的（诠释性延伸）。"], ["Interest ≈ desire; contemplation ≈ will-less absorption.", "兴趣 ≈ 欲望；静观 ≈ 无意志的沉浸。"], ["The question is posed in modern terms he did not use.", "这个问题使用了他并未使用的现代术语。"]),
      nietzsche: p("qualified", ["An activity is justified if it expresses and enhances life; interest may signal that.", "若一项活动表达并增强生命，它就是正当的；兴趣可能是其信号。"], ["Feelings can be symptoms of decline too.", "感受也可能是衰退的症状。"], ["Play and the child's 'sacred yes' (literary).", "游戏与孩子“神圣的肯定”（文学）。"], ["Not all interests deserve affirmation.", "并非所有兴趣都值得肯定。"], ["Justify = affirm as life-enhancing.", "辩护 = 肯定其为增强生命的。"], ["Interpretive extension of his terms.", "对其术语的诠释性延伸。"]),
      thoreau: p("affirms", ["Doing what one finds genuinely worthwhile is the point of deliberate living.", "做自己真正觉得值得的事，正是审慎生活的要义。"], ["Conventional justifications are often empty.", "传统的理由往往空洞。"], ["His surveying, botany and writing were pursued for their own sake.", "他的测量、植物学与写作都是为其自身而进行的。"], ["He also argued from conscience and duty.", "他也从良知与义务出发论证。"], ["Interest = what one truly values.", "兴趣 = 自己真正珍视的东西。"], ["Can ignore effects on others.", "可能忽视对他人的影响。"]),
      camus: p("affirms", ["Without ultimate justification, lived passion is what remains.", "没有终极理由，留下的是生活的激情。"], ["No external justification exists anyway.", "反正不存在外在理由。"], ["The absurd man multiplies experiences he cares about.", "荒诞的人增加他所在乎的体验。"], ["Revolt limits what can be done to others.", "反抗限制了可以对他人所做之事。"], ["Justify = make worth living lucidly, not prove.", "辩护 = 使之值得清醒地去过，而非证明。"], ["Interpretive application to 'interest'.", "对“兴趣”的诠释性应用。"]),
      rand: p("qualified", ["Interest must be rational: an activity is justified if it serves one's life as a rational being.", "兴趣必须是理性的：一项活动若服务于作为理性存在者的生命，则是正当的。"], ["Emotions are not tools of cognition.", "情感不是认知工具。"], ["Roark loves his work and has reasons (character).", "洛克热爱他的工作，也有理由（人物）。"], ["Interest and reason usually align in her heroes.", "在她的英雄身上兴趣与理性通常一致。"], ["Interest = emotional response; justification = rational value.", "兴趣 = 情感反应；辩护 = 理性价值。"], ["Sharp emotion/reason split is contested.", "情感与理性的截然二分有争议。"]),
      maugham: p("denies", ["The novel shows that compulsion can drive an activity while leaving its justification open.", "小说显示，冲动可以驱动一项活动，而其正当性仍悬而未决。"], ["Explaining why one does something is not justifying it.", "解释为何去做不等于为之辩护。"], ["Others pay for Strickland's absorption.", "他人为斯特里克兰的沉浸付出代价。"], ["The resulting art may complicate the verdict.", "由此产生的艺术可能使评判复杂化。"], ["Interest vs calling vs obligation.", "兴趣 vs. 召唤 vs. 义务。"], ["Narrative, not a thesis.", "叙事，而非论点。"]),
    },
  },
];
