import type { FrameworkId, L, MatrixCell, MatrixDimension } from "../types";
import { extended } from "../research/readings";
import { l } from "./l";

export const DIMENSION_LABELS: Record<MatrixDimension, L> = {
  meaning: l("Meaning of life", "人生的意义"),
  desire: l("Nature of desire", "欲望的本质"),
  suffering: l("Nature of suffering", "苦难的本质"),
  happiness: l("Happiness", "幸福"),
  freedom: l("Individual freedom", "个人自由"),
  conformity: l("Social conformity", "社会从众"),
  rationality: l("Rationality", "理性"),
  creativity: l("Creativity", "创造力"),
  growth: l("Personal growth", "个人成长"),
  responsibility: l("Moral responsibility", "道德责任"),
  wealth: l("Wealth and material needs", "财富与物质需求"),
  death: l("Death", "死亡"),
peace:l("Peacefulness","平静"),autonomy:l("Autonomy","自主性"),interest:l("Intrinsic interest","内在兴趣"),individualism:l("Individualism","个人主义"),solitude:l("Solitude","独处"),uncertainty:l("Uncertainty","不确定性"),achievement:l("Achievement","成就"),society:l("Relationship with society","与社会的关系"),
};

const t = (en: string, zh: string): MatrixCell => ({ text: l(en, zh), basis: "textual" });
const i = (en: string, zh: string): MatrixCell => ({ text: l(en, zh), basis: "interpretive" });
const c = (en: string, zh: string): MatrixCell => ({ text: l(en, zh), basis: "character" });

/**
 * Qualitative comparison. Each cell is a short original paraphrase with its basis:
 * textual (the author argues it), interpretive (a scholarly/editorial reading),
 * or character (a fictional character's view). No numerical scores.
 */
export const MATRIX: Record<MatrixDimension, Record<FrameworkId, MatrixCell>> = {
  ...extended,
  meaning: {
    schopenhauer: t("No purpose in the world; insight into the will and its quieting is the deepest response.", "世界没有目的；洞察意志并使之平息是最深刻的回应。"),
    nietzsche: t("Not given but created; the task is to revalue values and affirm life.", "意义不是被给予的，而是被创造的；任务是重估价值并肯定生命。"),
    thoreau: t("Found in living deliberately, awake to nature and conscience.", "存在于审慎的生活中，对自然与良知保持清醒。"),
    camus: t("No ultimate meaning; life can be lived fully in lucid revolt without one.", "没有终极意义；人可以在清醒的反抗中充分地生活。"),
    rand: t("Productive achievement of one's own values (Rand's non-fiction).", "实现自身价值的创造性成就（兰德的非虚构作品）。"),
    maugham: c("For Strickland, realising beauty in art is the only thing that matters.", "对斯特里克兰而言，在艺术中实现美是唯一重要的事。"),
  },
  desire: {
    schopenhauer: t("Desire springs from lack and is endless; it is the root of suffering.", "欲望源于匮乏且永无止境；它是苦难的根源。"),
    nietzsche: t("Drives are to be cultivated and sublimated, not eliminated.", "冲动应被培育和升华，而非被消灭。"),
    thoreau: t("Superfluous desires enslave; simplicity frees.", "多余的欲望使人受奴役；简朴使人自由。"),
    camus: t("The desire for clarity and unity is ineradicable and generates the absurd.", "对清晰与统一的渴望无法根除，并产生了荒诞。"),
    rand: t("Rational desire for one's values is healthy and moral.", "对自身价值的理性渴望是健康且道德的。"),
    maugham: c("One consuming desire to create overrides every other attachment.", "一种吞噬一切的创作欲压倒了所有其他牵挂。"),
  },
  suffering: {
    schopenhauer: t("Essential and positive; built into willing.", "本质的、积极的；内在于意欲之中。"),
    nietzsche: t("Can be formative; how one interprets it reveals one's health.", "可以是塑造性的；人如何诠释它揭示了其健康状态。"),
    thoreau: t("Much is self-imposed by conformity and excess.", "许多苦难是因从众与过度而自找的。"),
    camus: t("Not redeemed by any plan; faced lucidly without hope or despair.", "不被任何计划所救赎；在既不抱希望也不绝望中清醒面对。"),
    rand: c("In the novel, pain does not touch the hero's core; suffering is not life's essence.", "在小说中，痛苦触及不到主人公的核心；苦难不是生命的本质。"),
    maugham: i("The narrative shows suffering largely displaced onto those around the artist.", "叙事显示苦难很大程度上被转嫁到艺术家身边的人身上。"),
  },
  happiness: {
    schopenhauer: t("Happiness is negative and fleeting; peace through resignation is higher.", "幸福是消极而短暂的；通过顺从获得的宁静更高。"),
    nietzsche: t("Comfortable happiness is rejected in favour of joy in growth and overcoming.", "拒斥安逸的幸福，推崇成长与克服中的喜悦。"),
    thoreau: t("Closer to tranquil vitality than pleasure; found in simplicity and attention.", "更接近宁静的生机而非快感；存在于简朴与专注之中。"),
    camus: t("Happiness is possible within the absurd, rooted in the present.", "幸福在荒诞之中依然可能，扎根于当下。"),
    rand: t("Happiness is the moral purpose of life, following from achievement.", "幸福是人生的道德目的，源于成就。"),
    maugham: i("Strickland disregards happiness; the narrator hints at a late peace in Tahiti.", "斯特里克兰无视幸福；叙述者暗示他晚年在塔希提获得了宁静。"),
  },
  freedom: {
    schopenhauer: t("Acts are determined; freedom appears only in the will's self-denial.", "行为是被决定的；自由只体现在意志的自我否定中。"),
    nietzsche: t("Sceptical of free will; freedom as self-mastery and style.", "怀疑自由意志；自由是自我主宰与风格。"),
    thoreau: t("Self-reliance and freedom of conscience.", "自立与良知的自由。"),
    camus: t("Freedom without appeal to future or eternity.", "不诉诸未来或永恒的自由。"),
    rand: t("Individual rights free from force; independence of judgment.", "免于强制的个人权利；判断的独立。"),
    maugham: i("Freedom from obligation that may also be bondage to compulsion.", "摆脱责任的自由，或许也是对强迫的屈从。"),
  },
  conformity: {
    schopenhauer: t("Most people are governed by will and opinion; the wise keep distance.", "多数人受意志与舆论支配；智者保持距离。"),
    nietzsche: t("Herd morality is a principal target of critique.", "群畜道德是主要的批判对象。"),
    thoreau: t("Conformity leads to quiet resignation; march to one's own measure.", "从众导致无声的屈从；应按自己的节拍行走。"),
    camus: i("Not central in this essay; the absurd person lives without borrowed justifications.", "在这篇随笔中并非核心；荒诞的人不依赖借来的理由生活。"),
    rand: c("The 'second-hander' who lives through others is the novel's anti-ideal.", "依靠他人而活的“二手者”是小说的反面理想。"),
    maugham: i("Respectability is ironised, though the novel does not simply side with the rebel.", "体面被反讽，尽管小说并不简单地站在反叛者一边。"),
  },
  rationality: {
    schopenhauer: t("Reason is the servant of the will; intellect can, rarely, see through it.", "理性是意志的仆人；智性在罕见情况下能看穿意志。"),
    nietzsche: t("Reason is shaped by drives; distrust of systems, yet intellectual honesty is prized.", "理性受冲动塑造；不信任体系，但珍视理智上的诚实。"),
    thoreau: i("Intuition and observation together; reason subordinate to conscience.", "直觉与观察并重；理性从属于良知。"),
    camus: t("Reason reaches its limits; lucidity means not pretending otherwise.", "理性会触及其界限；清醒意味着不假装并非如此。"),
    rand: t("Reason is man's basic means of survival and the source of values.", "理性是人生存的基本手段，也是价值的来源。"),
    maugham: c("Strickland acts from instinct and vision, contemptuous of explanation.", "斯特里克兰凭本能与眼光行事，鄙视解释。"),
  },
  creativity: {
    schopenhauer: t("Genius is will-less perception; art gives temporary release.", "天才是无意志的知觉；艺术带来暂时的解脱。"),
    nietzsche: t("Creating values and life as art is the highest task.", "创造价值、以人生为艺术是最高的任务。"),
    thoreau: t("Writing as craft and life as an experiment.", "写作是技艺，人生是实验。"),
    camus: t("Absurd creation describes without explaining and expects no future.", "荒诞的创作只描述不解释，也不期待未来。"),
    rand: c("The creator is the highest human type.", "创造者是最高的人的类型。"),
    maugham: i("Creativity appears as a daemonic force that uses the artist.", "创造力表现为一种驱使艺术家的魔性力量。"),
  },
  growth: {
    schopenhauer: t("Character is fixed; one can come to know it and, rarely, transcend willing.", "性格是固定的；人能认识它，并在罕见情况下超越意欲。"),
    nietzsche: t("Self-overcoming: becoming who one is.", "自我超越：成为你自己。"),
    thoreau: t("Continuous awakening through simplicity and attention.", "通过简朴与专注不断觉醒。"),
    camus: i("Growth is deepening lucidity rather than progress toward a final goal.", "成长是清醒的加深，而非趋向终极目标的进步。"),
    rand: c("Roark is presented as complete from the start; growth means achievement, not self-revision.", "洛克一开始就被呈现为完整的；成长意味着成就，而非自我修正。"),
    maugham: i("Radical reinvention in mid-life, at others' expense.", "中年时的彻底重塑，以他人为代价。"),
  },
  responsibility: {
    schopenhauer: t("Compassion is the basis of morality; we feel responsible for character itself.", "同情是道德的基础；我们对自己的性格本身感到负有责任。"),
    nietzsche: t("Critique of guilt and universal duty; responsibility as owning oneself.", "批判罪责与普遍义务；责任是拥有自己。"),
    thoreau: t("Duty to conscience, including refusing complicity with injustice.", "对良知的义务，包括拒绝与不义同流合污。"),
    camus: i("In this essay, responsibility is lucidity; later works ground it in solidarity.", "在这篇随笔中，责任即清醒；后期作品把它建立在团结之上。"),
    rand: t("Responsible to one's own judgment; no unchosen duty to sacrifice.", "对自己的判断负责；不存在未经选择的牺牲义务。"),
    maugham: c("Strickland denies any responsibility to his family; the novel shows the consequences.", "斯特里克兰否认对家人有任何责任；小说展示了后果。"),
  },
  wealth: {
    schopenhauer: t("Wealth may reduce want but cannot satisfy the will.", "财富或许能减少匮乏，却无法满足意志。"),
    nietzsche: i("Indifferent to wealth as such; disdain for mercantile values.", "对财富本身漠然；鄙视商业价值。"),
    thoreau: t("Measure cost in life spent; few needs make one rich.", "以耗费的生命衡量代价；需求少便是富有。"),
    camus: i("Material poverty need not prevent happiness (cf. his Algerian youth).", "物质贫困未必妨碍幸福（参见他在阿尔及利亚的青年时代）。"),
    rand: t("Wealth earned by production is morally legitimate and admirable.", "通过生产获得的财富在道德上正当且值得钦佩。"),
    maugham: c("Strickland abandons wealth and comfort entirely for art.", "斯特里克兰为了艺术彻底抛弃财富与舒适。"),
  },
  death: {
    schopenhauer: t("Death ends the individual appearance, not the will; it is no evil to fear.", "死亡终结的是个体现象，而非意志；它不是值得恐惧的恶。"),
    nietzsche: t("Eternal recurrence replaces hope of an afterlife with affirmation of this life.", "永恒轮回以对此生的肯定取代对来世的希望。"),
    thoreau: i("Living fully so as not to discover at death that one has not lived.", "充分地活着，以免临死时才发现自己从未生活过。"),
    camus: t("Death is the certainty that makes the absurd vivid; no appeal beyond it.", "死亡是使荒诞变得鲜明的确定之事；在它之外别无诉求。"),
    rand: i("Life is the ultimate value; death is its negation, not a doorway.", "生命是终极价值；死亡是对它的否定，而非一扇门。"),
    maugham: c("Strickland faces illness and death absorbed in his final work.", "斯特里克兰在专注于最后的作品中面对疾病与死亡。"),
  },
};
