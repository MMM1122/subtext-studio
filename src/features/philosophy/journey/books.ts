import type { FrameworkId } from "../types";
import type { Text } from "../personal/framework";
import type { Source } from "./stages";

type Reading = {
  title: Text;
  concepts: Text;
  context: Text;
  argument: Text;
  sources: Source[];
  then: Text;
  now: Text;
  lens: Text;
  alternative: Text;
  question: Text;
  theme: Text;
  principle: number;
  claim: number;
};

export const books: Record<FrameworkId, Reading> = {
  thoreau: {
    title: ["Walden", "《瓦尔登湖》"],
    concepts: ["Solitude · Inner dialogue · Reflection", "独处 · 内在对话 · 自省"],
    context: [
      "In this nineteenth-century account of life at a New England pond, read the chapter on solitude beside the one on visitors.",
      "在这部记述十九世纪新英格兰湖畔生活的作品中，可以把写独处和写访客的两章放在一起读。",
    ],
    argument: [
      "Thoreau questions whether physical proximity cures loneliness. Attention to the pond can feel companionable. His accounts of receiving guests leave room for friendship within an experiment in living alone.",
      "梭罗质疑空间上的接近能否消解孤独。专注于湖畔的事物也可以让人感到陪伴。他写到如何接待访客，独居的尝试仍为友谊留有余地。",
    ],
    sources: ["walden"],
    then: [
      "What image comes back before I try to explain it? Leave its meaning at the time open.",
      "先不解释，浮现的是哪幅画面？可以暂时搁置当时的含义。",
    ],
    now: [
      "Solitude can make space for inner dialogue, independent judgment and peace. I can return to conversation to test what I thought in private.",
      "独处可以为内在对话、独立判断与平静留出空间。回到交谈中，我还可以检验独自思考的结果。",
    ],
    lens: [
      "Looking at attention helps distinguish independent thinking from isolation.",
      "从注意力入手，可以区分独立思考与自我隔绝。",
    ],
    alternative: [
      "A quiet place might matter more than being alone. Could I think just as freely beside someone I trust?",
      "也许更重要的是环境安静。在信任的人身边，我能否同样自在地思考？",
    ],
    question: ["When does solitude deepen reflection, and when does it protect a blind spot?", "独处何时加深反思，何时保护了盲点？"],
    theme: ["Inner peace and reflection", "内心平静与反思"],
    principle: 9,
    claim: 16,
  },
  nietzsche: {
    title: ["The Will to Power", "《权力意志》"],
    concepts: ["Will to power · Self-overcoming · Revaluation", "权力意志 · 自我超越 · 价值重估"],
    context: [
      "The Will to Power is a posthumous compilation of Nietzsche’s notebooks. He never finalized it as a completed book. Its editorial order cannot establish the order of his argument.",
      "《权力意志》由后人从尼采的遗稿笔记中选编而成。尼采生前并未将它定稿成书。编排次序不能证明他的论证次序。",
    ],
    argument: [
      "One contested reading of the notebooks and published work treats overcoming resistance as an expression of power. Creating values can involve revising the very standards by which I judge growth. This offers one route to affirming life amid difficulty.",
      "综合遗稿与已出版作品，一种有争议的解读把克服阻力视为力量的表现。创造价值可能要求重估衡量成长的标准。这为在困难中肯定生命提供了一条思路。",
    ],
    sources: ["nietzsche"],
    then: [
      "Did overcoming mean changing myself, meeting a challenge or measuring up to someone else’s standard?",
      "当时的超越可能是改变自己、迎接挑战，还是达到他人的标准？",
    ],
    now: [
      "Engage an obstacle when it serves discovery. If an easier path preserves the discovery, pain has no special claim on the choice.",
      "当障碍与探索相关时，主动面对它。如果更轻松的路径也能带来发现，就无须特意选择痛苦。",
    ],
    lens: ["Self-overcoming asks who gets to set the standard for progress.", "自我超越让人追问，谁有权规定进步的标准。"],
    alternative: [
      "A demand to keep improving can reproduce the external standards it seems to challenge. Choosing to stop might take greater independence.",
      "不断提高自己的要求也可能重复原本想摆脱的外部标准。主动停下也许更需要独立判断。",
    ],
    question: ["If nobody compared results, which challenge would I still choose?", "如果无人比较结果，我仍会选择哪种挑战？"],
    theme: ["Active engagement", "主动面对障碍"],
    principle: 6,
    claim: 3,
  },
  schopenhauer: {
    title: ["The World as Will and Representation", "《作为意志和表象的世界》"],
    concepts: ["Will · Representation · Desire · Contemplation", "意志 · 表象 · 欲望 · 静观"],
    context: [
      "In this nineteenth-century metaphysical system, the world appears as an object for a subject. Schopenhauer takes our experience of willing through the body as a clue to its inner character.",
      "在这部十九世纪形而上学著作中，世界作为主体的对象而呈现。叔本华以通过身体体验到的意欲为线索，探究世界的内在性质。",
    ],
    argument: [
      "A blind will keeps striving. Want hurts, satisfaction passes and boredom can follow. Aesthetic contemplation briefly suspends the pressure to obtain something. Denial of the will goes further, questioning the hold of striving itself.",
      "盲目的意志不断追求。匮乏带来痛苦，满足转瞬即逝，随后可能是无聊。审美静观能暂时搁置占有的冲动。否定意志则更进一步，质疑追求本身对人的支配。",
    ],
    sources: ["will", "schopenhauer"],
    then: [
      "Could a critique of restless wanting have sounded like an objection to every pursuit?",
      "对无休止欲求的批判，当时会不会听起来像对一切追求的质疑？",
    ],
    now: [
      "Examine which desires merely renew pressure and let unnecessary ones go. Keep room for curiosity and interest in the activity itself.",
      "审视哪些欲望只会反复制造压力，减少不必要的欲求，为好奇心与活动本身的吸引力留出空间。",
    ],
    lens: [
      "A desire audit can separate the pleasure of inquiry from the relief of finally being done.",
      "审视欲望有助于区分探索的乐趣和终于完成任务时的如释重负。",
    ],
    alternative: [
      "Exhaustion or limited choice might explain an aversion to a task. Rest or greater control could change it without any change of desire.",
      "疲惫或缺少选择也能解释对任务的厌倦。即使欲望不变，休息或更多自主权也可能改变体验。",
    ],
    question: ["What evidence would distinguish curiosity from a compulsion to finish?", "什么证据能区分好奇心和非做完不可的冲动？"],
    theme: ["Desire audit", "欲望审视"],
    principle: 2,
    claim: 4,
  },
  camus: {
    title: ["The Myth of Sisyphus", "《西西弗斯神话》"],
    concepts: ["Absurdity · Lucidity · Revolt · Freedom", "荒诞 · 清醒 · 反抗 · 自由"],
    context: [
      "In his 1942 essay Camus asks how to live when the demand for an intelligible whole meets a world that gives no final answer.",
      "在这篇发表于 1942 年的随笔中，加缪追问，当人渴望理解世界的整体而世界不给出最终答案时，该如何生活。",
    ],
    argument: [
      "The absurd arises in this confrontation. Lucidity keeps both sides in view. Revolt renews that confrontation, leaving the freedom to act in the present without a guarantee of ultimate success. Consider Sisyphus walking back down the mountain.",
      "荒诞产生于这种对峙。清醒意味着同时看见双方。反抗使对峙延续，也留下在当下行动的自由，即使没有最终成功的保证。可以想想走下山的西西弗斯。",
    ],
    sources: ["camus"],
    then: [
      "Was it the repetition, the descent or the possibility of choosing an attitude that stood out?",
      "当时若有印象，突出的是重复、下山的片刻，还是选择态度的可能？",
    ],
    now: [
      "Act today while the outcome is uncertain. A preference for inner peace is a further personal choice. Camus’s sustained revolt need not feel peaceful.",
      "结果仍不确定，也可以在今天行动。偏爱内心平静是个人另作的选择。加缪所说的持续反抗未必平静。",
    ],
    lens: [
      "The descent gives a moment of life a value that the eventual result cannot settle.",
      "下山的片刻提示，一段生活的价值可能无法由最终结果裁定。",
    ],
    alternative: [
      "A modest, revisable purpose could sustain action just as well. A person can live without certainty and still want an explanation.",
      "具体而可修订的目标也能支持行动。人可以在不确定中生活，同时仍希望获得解释。",
    ],
    question: ["What would I do today if the final answer never arrived?", "如果最终答案永远不到来，今天我会做什么？"],
    theme: ["Present-centered living", "专注当下"],
    principle: 8,
    claim: 16,
  },
  maugham: {
    title: ["The Moon and Sixpence", "《月亮与六便士》"],
    concepts: ["Inner calling · Artistic creation · Obsession · Cost", "内在召唤 · 艺术创作 · 执念 · 代价"],
    context: [
      "A twentieth-century novel told through a narrator looking back after a painter’s reputation has grown. Compare the opening with the Paris conversation in Chapter XII.",
      "这部二十世纪小说的叙述者在画家成名后回望其生平。可对读开篇与第十二章的巴黎谈话。",
    ],
    argument: [
      "Charles Strickland insists on painting with little concern for recognition. His family bears costs they did not choose. The narrator’s fascination leaves open whether this is independence or compulsion. Maugham’s endorsement cannot be inferred from the character.",
      "查尔斯·思特里克兰德执意绘画，很少在意认可。家人却承受了他们未曾选择的代价。叙述者的着迷留下疑问，这究竟是独立还是强迫？无法从人物行为推断毛姆赞同他。",
    ],
    sources: ["moon"],
    then: [
      "Which part, if any, stayed with me first, the painting or the people left behind?",
      "如果有印象，先留下的是绘画，还是被留下的人？",
    ],
    now: [
      "Creating can be worthwhile without an audience. Ask whose sacrifice makes the work possible and whether they had a choice.",
      "即使没有观众，创作仍可能值得。还要追问谁为此作出牺牲，他们是否有选择。",
    ],
    lens: [
      "Looking at who pays the cost tests the limits of an appeal to intrinsic interest.",
      "看清代价由谁承担，有助于检验诉诸内在兴趣的限度。",
    ],
    alternative: [
      "Later fame may make compulsion look like destiny. Imagine the same choices followed by paintings nobody valued.",
      "事后的声名可能让执念看起来像命运。试想选择相同，画作却始终无人欣赏。",
    ],
    question: [
      "Would a different artistic outcome change the obligations already incurred?",
      "不同的艺术结果会改变早已承担的义务吗？",
    ],
    theme: ["Intrinsic pursuit and ethical cost", "内在追求与伦理代价"],
    principle: 5,
    claim: 15,
  },
  rand: {
    title: ["The Fountainhead", "《源泉》"],
    concepts: ["Individualism · Judgment · Integrity · Creativity", "个人主义 · 独立判断 · 正直 · 创造力"],
    context: [
      "In this twentieth-century American novel, architectural commissions put creative judgment under financial and social pressure.",
      "在这部二十世纪美国小说中，建筑委托让创作判断面对经济与社会压力。",
    ],
    argument: [
      "Howard Roark risks losing work to keep faith with his designs. Contrast the architect’s reasons for a choice with Peter Keating’s search for approval. Roark gives dramatic form to an ideal of integrity. His decisions remain open to ethical scrutiny.",
      "霍华德·洛克冒着失去工作的风险坚持设计。可把他的选择理由与彼得·基廷对认可的追逐对读。洛克让忠于判断的理想有了戏剧性的呈现。他的决定仍然可以接受伦理审查。",
    ],
    sources: ["fountainhead", "rand"],
    then: ["Did a refusal stand out, or did the reasons for the design matter more?", "当时突出的是一次拒绝，还是设计背后的理由？"],
    now: [
      "Choose aims independently, give reasons for the means and answer for foreseeable harm. This selective reading leaves Rand’s wider Objectivism open to dispute.",
      "自主决定目标，为手段给出理由，对可以预见的伤害负责。这种选择性理解保留了质疑兰德客观主义的空间。",
    ],
    lens: [
      "Rational individualism asks which reasons I can endorse after the approval of others has fallen away.",
      "理性个人主义追问，拿掉他人的认可后，哪些理由仍能得到我自己的认可。",
    ],
    alternative: [
      "The same refusal could express rigidity. A designer who changes course after hearing users may show stronger independent judgment.",
      "同一次拒绝也可能出于固执。听取使用者意见后改变方案的设计师，也许更能体现独立判断。",
    ],
    question: ["What would make me change a design without surrendering my judgment?", "什么会让我改变设计，同时仍保有独立判断？"],
    theme: ["Rational individualism", "理性个人主义"],
    principle: 1,
    claim: 7,
  },
};
