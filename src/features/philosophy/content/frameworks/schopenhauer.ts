import type { Framework } from "../../types";
import { l } from "../l";

export const schopenhauer: Framework = {
  id: "schopenhauer",
  thinker: l("Arthur Schopenhauer", "亚瑟·叔本华"),
  works: l("The World as Will and Representation", "《作为意志和表象的世界》"),
  years: "1788–1860 · first ed. 1818/19, expanded 1844",
  genre: "treatise",
  color: "#5E6E7A",
  summary: l(
    "A systematic metaphysics in which the world we perceive is representation, and its inner nature is a blind, endless striving — will. Because willing springs from lack, life oscillates between pain and boredom; relief comes through art, compassion, and finally the quieting of the will.",
    "一套系统的形而上学：我们感知到的世界是表象，而它的内在本质是盲目、无尽的努力——意志。由于意欲源于匮乏，人生在痛苦与无聊之间摆荡；解脱的途径是艺术、同情，以及最终对意志的平息。",
  ),
  readingNote: l(
    "A philosophical treatise: claims here are the author's own arguments. Later literary uses of Schopenhauer (Wagner, Hardy, Mann) are interpretations, not his positions.",
    "这是一部哲学论著：此处的主张是作者本人的论证。后世文学对叔本华的运用（瓦格纳、哈代、托马斯·曼）属于诠释，而非他本人的立场。",
  ),
  context: [
    l(
      "Written in the wake of Kant: Schopenhauer accepted Kant's split between appearances and the thing-in-itself but claimed we can know the inner nature of things through our own experience of willing.",
      "写于康德之后：叔本华接受康德关于现象与物自体的区分，但主张我们可以通过自身的意欲体验认识事物的内在本质。",
    ),
    l(
      "He drew on Plato, on Kant, and on Indian thought (the Upanishads, through a Latin translation, and Buddhist ideas), unusual for a European philosopher of his time.",
      "他汲取柏拉图、康德以及印度思想（经由拉丁文译本接触的《奥义书》和佛教观念），这在当时的欧洲哲学家中并不多见。",
    ),
    l(
      "The book was largely ignored on publication; he openly opposed Hegel's then-dominant philosophy, and only gained fame in the 1850s after Parerga and Paralipomena (1851).",
      "此书出版时几乎无人问津；他公开反对当时占主导地位的黑格尔哲学，直到1851年《附录与补遗》出版后，才在1850年代声名鹊起。",
    ),
  ],
  problems: [
    l("What is the world in itself, beyond how it appears to us?", "世界本身——超出它向我们显现的样子——是什么？"),
    l("Why is existence pervaded by suffering, and is that suffering essential or accidental?", "为何存在被苦难所渗透？这苦难是本质的还是偶然的？"),
    l("Is any genuine release from suffering possible, and what would it look like?", "真正摆脱苦难是否可能？它会是什么样子？"),
    l("What is the basis of morality if not reason or divine command?", "如果道德的基础不是理性或神的命令，那它是什么？"),
  ],
  concepts: [
    {
      term: l("Representation (Vorstellung)", "表象（Vorstellung）"),
      definition: l(
        "The world as it appears to a perceiving subject, ordered by space, time and causality (the forms of the principle of sufficient reason).",
        "向感知主体显现的世界，由空间、时间和因果性（充足理由律的诸形式）所组织。",
      ),
      voice: "author",
    },
    {
      term: l("Will (Wille)", "意志（Wille）"),
      definition: l(
        "The inner nature of everything: a blind, aimless striving. It is not conscious intention; it appears in gravity and growth as much as in human desire.",
        "万物的内在本质：一种盲目、无目的的努力。它不是有意识的意图；它在重力和生长中显现，正如在人类欲望中显现一样。",
      ),
      voice: "author",
    },
    {
      term: l("Principle of individuation", "个体化原理"),
      definition: l(
        "Space and time make the one will appear as many separate individuals, which grounds egoism and conflict.",
        "空间与时间使唯一的意志显现为众多分离的个体，这正是利己与冲突的根源。",
      ),
      voice: "author",
    },
    {
      term: l("Aesthetic contemplation", "审美静观"),
      definition: l(
        "A will-less perception in which one grasps the Platonic Ideas; a temporary release from striving. Music is a direct copy of the will itself.",
        "一种无意志的知觉，人在其中把握柏拉图式的理念；这是对努力的暂时解脱。音乐则是意志本身的直接摹本。",
      ),
      voice: "author",
    },
    {
      term: l("Compassion (Mitleid)", "同情（Mitleid）"),
      definition: l(
        "Directly feeling another's suffering as one's own; for Schopenhauer the sole source of genuine moral worth, since it sees through individuation.",
        "把他人的苦难直接感受为自己的苦难；在叔本华看来，这是真正道德价值的唯一来源，因为它看穿了个体化。",
      ),
      voice: "author",
    },
    {
      term: l("Denial of the will", "意志的否定"),
      definition: l(
        "The will turning against itself through ascetic insight and resignation — the only lasting release, approached by saints and mystics.",
        "通过禁欲的洞见与顺从，意志转而反对自身——这是唯一持久的解脱，圣徒与神秘主义者接近于此。",
      ),
      voice: "author",
    },
  ],
  assumptions: [
    l("Kant's distinction between appearance and thing-in-itself is fundamentally correct.", "康德关于现象与物自体的区分在根本上是正确的。"),
    l("Inner bodily experience of willing gives a privileged clue to reality's inner nature.", "对意欲的内在身体体验，为理解实在的内在本质提供了特殊线索。"),
    l("Pleasure is negative: it is only the removal of a pain or lack; pain is what is positively felt.", "快乐是消极的：它只是痛苦或匮乏的解除；痛苦才是被积极感受到的。"),
  ],
  arguments: [
    {
      title: l("The argument from desire to pessimism", "由欲望到悲观主义的论证"),
      premises: [
        l("All willing arises from need, that is, from lack.", "一切意欲都源于需要，也就是源于匮乏。"),
        l("Lack is felt as suffering.", "匮乏被感受为痛苦。"),
        l("Satisfying one desire ends it only briefly; new desires arise, or else boredom sets in.", "满足一个欲望只能使它短暂终止；新的欲望随之而起，否则便陷入无聊。"),
      ],
      conclusion: l(
        "A life driven by willing swings between pain and boredom; lasting happiness cannot be reached by satisfying desires.",
        "受意欲驱动的人生在痛苦与无聊之间摆荡；靠满足欲望无法获得持久的幸福。",
      ),
      voice: "author",
    },
    {
      title: l("The argument for will as the thing-in-itself", "意志即物自体的论证"),
      premises: [
        l("I know my body in two ways: as an object among objects, and from within as willing.", "我以两种方式认识我的身体：作为诸对象中的一个对象，以及从内部作为意欲。"),
        l("Other things are known to me only from outside, as representations.", "其他事物我只能从外部、作为表象来认识。"),
        l("By analogy, they too must have an inner side, and the only inner nature I know is will.", "以此类推，它们也必定有内在的一面，而我所知的唯一内在本质就是意志。"),
      ],
      conclusion: l("The inner nature of the whole world is will.", "整个世界的内在本质是意志。"),
      voice: "author",
    },
    {
      title: l("The argument for compassion ethics", "同情伦理的论证"),
      premises: [
        l("Egoism treats one's own individual as all-important.", "利己主义把自己这个个体视为最重要的。"),
        l("Individuality is mere appearance, produced by space and time.", "个体性只是由空间和时间产生的现象。"),
        l("In compassion, the distinction between my suffering and yours is felt to fall away.", "在同情中，我的痛苦与你的痛苦之间的区分被感到消失了。"),
      ],
      conclusion: l(
        "Actions from compassion alone have moral worth, because they track the deeper unity of all beings.",
        "唯有出于同情的行为才有道德价值，因为它们对应着一切存在者更深层的统一。",
      ),
      voice: "author",
    },
  ],
  views: {
    suffering: {
      text: l(
        "Suffering is essential and positive, built into the structure of willing, not an accident to be fixed.",
        "苦难是本质性的、积极的，内在于意欲的结构之中，而不是可以修补的偶然事故。",
      ),
      voice: "author",
    },
    desire: {
      text: l("Desire is the root of suffering; each satisfaction breeds a new lack.", "欲望是苦难的根源；每一次满足都孕育新的匮乏。"),
      voice: "author",
    },
    happiness: {
      text: l(
        "Happiness is only the temporary absence of pain; peace through contemplation and resignation is the higher aim.",
        "幸福只是痛苦的暂时缺席；通过静观与顺从获得的宁静才是更高的目标。",
      ),
      voice: "author",
    },
    freedom: {
      text: l(
        "Actions follow necessarily from character and motives; freedom exists only at the level of the will in itself, shown in its self-denial.",
        "行为必然地由性格与动机产生；自由只存在于意志本身的层面，体现在意志的自我否定中。",
      ),
      voice: "author",
    },
    meaning: {
      text: l(
        "The world has no purpose. What meaning there is lies in seeing through the will and quieting it.",
        "世界没有目的。若有意义，它在于看穿意志并使其平息。",
      ),
      voice: "author",
    },
    society: {
      text: l(
        "Society is a necessary compromise between need and mutual irritation; the state restrains egoism but cannot make people good.",
        "社会是需要与相互厌烦之间的必要妥协；国家约束利己主义，却不能使人变善。",
      ),
      voice: "author",
    },
    creativity: {
      text: l(
        "Genius is the capacity for will-less, objective perception; art, especially music, offers real if temporary release.",
        "天才是无意志的客观知觉能力；艺术，尤其是音乐，提供真实但暂时的解脱。",
      ),
      voice: "author",
    },
  },
  tensions: [
    l(
      "If everything is will, what is it in us that can turn against and deny the will?",
      "如果一切都是意志，那么我们身上能够反对并否定意志的又是什么？",
    ),
    l(
      "He claims knowledge of the thing-in-itself while accepting Kantian limits on knowledge; later he softens this to the will being the thing-in-itself only as it most directly appears.",
      "他在接受康德对知识的限制的同时，又声称认识了物自体；后来他将此缓和为：意志只是物自体最直接显现的样子。",
    ),
    l(
      "The descriptive metaphysics (everything strives) does not by itself establish the evaluative verdict (non-existence would be better).",
      "描述性的形而上学（万物都在努力）本身并不能确立评价性的结论（不存在会更好）。",
    ),
  ],
  criticisms: [
    {
      source: l("Friedrich Nietzsche", "尼采"),
      text: l(
        "Pessimism is a symptom of declining life; the ascetic ideal Schopenhauer praises is a will to nothingness rather than a release.",
        "悲观主义是生命衰退的症状；叔本华所赞美的禁欲理想是一种求虚无的意志，而非解脱。",
      ),
    },
    {
      source: l("Hedonic critics", "快乐论的批评者"),
      text: l(
        "The negativity thesis is doubtful: some pleasures, such as an unexpected beautiful sound, are not preceded by any felt lack.",
        "快乐消极论值得怀疑：有些快乐，例如意外听到的美妙声音，之前并没有任何被感受到的匮乏。",
      ),
    },
    {
      source: l("Analytic and empiricist critics", "分析哲学与经验主义的批评者"),
      text: l(
        "The inference from one's own will to the inner nature of all things is an unsupported analogy.",
        "从自身意志推及万物内在本质的推论，是缺乏支持的类比。",
      ),
    },
  ],
  misunderstandings: [
    {
      myth: l("Schopenhauer recommends suicide.", "叔本华提倡自杀。"),
      correction: l(
        "He argues the opposite: suicide affirms the will, since the suicide wants life but rejects its conditions. Only denial of the will itself is release.",
        "他的论证恰恰相反：自杀是对意志的肯定，因为自杀者想要生活，只是拒绝其条件。唯有否定意志本身才是解脱。",
      ),
    },
    {
      myth: l("'Will' means conscious choice or willpower.", "“意志”指的是有意识的选择或意志力。"),
      correction: l(
        "Will is blind striving present in all nature, including physical forces; conscious choice is only one of its appearances.",
        "意志是遍在于整个自然（包括物理力量）中的盲目努力；有意识的选择只是它的一种显现。",
      ),
    },
    {
      myth: l("His pessimism is simply a gloomy mood.", "他的悲观主义只是一种忧郁情绪。"),
      correction: l(
        "It is a structured argument about desire, pleasure and metaphysics, which can be assessed premise by premise.",
        "它是关于欲望、快乐和形而上学的结构化论证，可以逐一检验其前提。",
      ),
    },
  ],
  applications: [
    l(
      "Discussions of hedonic adaptation in psychology echo his claim that satisfied desires are quickly replaced — a parallel, not a confirmation.",
      "心理学中关于享乐适应的讨论呼应了他“欲望满足后很快被取代”的主张——这是一种平行，而非证实。",
    ),
    l("Compassion-based ethics, including concern for animal suffering.", "以同情为基础的伦理学，包括对动物苦难的关注。"),
    l("The idea of art and absorbed attention as relief from compulsive wanting.", "艺术与专注的注意力作为摆脱强迫性欲求的途径。"),
    l("Contemporary debates about antinatalism and the value of existence.", "当代关于反生育主义与存在价值的争论。"),
  ],
  openQuestions: [
    l("Is pleasure really only the relief of pain?", "快乐真的只是痛苦的解除吗？"),
    l("Can one live by compassion without accepting his metaphysics of a single will?", "不接受他“唯一意志”的形而上学，能否依同情而生活？"),
    l("Does the structure of desire make lasting contentment impossible, or only unlikely?", "欲望的结构使持久的满足变得不可能，还是只是不太可能？"),
  ],
  referenceIds: ["sep-schopenhauer", "gut-wwr1", "janaway-schopenhauer", "young-schopenhauer"],
};
