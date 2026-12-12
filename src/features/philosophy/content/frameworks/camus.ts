import type { Framework } from "../../types";
import { l } from "../l";

export const camus: Framework = {
  id: "camus",
  thinker: l("Albert Camus", "阿尔贝·加缪"),
  works: l("The Myth of Sisyphus", "《西西弗神话》"),
  years: "1913–1960 · 1942",
  genre: "philosophical-essay",
  color: "#9A7B3F",
  summary: l(
    "An essay on the absurd: the confrontation between our demand for meaning and clarity and a world that remains silent. Camus rejects both suicide and the 'leap' of faith, and argues for living lucidly with the absurd through revolt, freedom and passion.",
    "一篇关于荒诞的随笔：我们对意义与清晰的要求，与一个保持沉默的世界之间的对峙。加缪既拒绝自杀，也拒绝信仰的“跳跃”，主张通过反抗、自由与激情，清醒地与荒诞共处。",
  ),
  readingNote: l(
    "A philosophical essay in Camus's own voice. His novel The Stranger and play Caligula explore the same ideas through characters whose views are not simply Camus's. The essay is under copyright; this lab summarises it and does not reproduce it.",
    "一篇以加缪本人声音写作的哲学随笔。他的小说《局外人》和戏剧《卡利古拉》通过人物探讨同样的观念，但人物的观点并不等同于加缪本人。此随笔仍受版权保护；本实验室只做概述，不复制原文。",
  ),
  context: [
    l(
      "Born in French Algeria into poverty; the Mediterranean world of sun, sea and the body shapes his sense of happiness.",
      "出生于法属阿尔及利亚的贫困家庭；阳光、大海与身体所构成的地中海世界塑造了他对幸福的理解。",
    ),
    l(
      "Published in 1942 in occupied France, alongside The Stranger and Caligula, as part of a 'cycle of the absurd'.",
      "1942年在被占领的法国出版，与《局外人》《卡利古拉》同属“荒诞系列”。",
    ),
    l(
      "Camus repeatedly rejected the label 'existentialist'; he later broke with Sartre over The Rebel (1951) and received the Nobel Prize in 1957.",
      "加缪多次拒绝“存在主义者”的标签；后来因《反抗者》（1951）与萨特决裂，并于1957年获得诺贝尔文学奖。",
    ),
  ],
  problems: [
    l("Is life worth living if it has no ultimate meaning? Camus calls this the fundamental philosophical question.", "如果人生没有终极意义，它还值得过吗？加缪称之为根本的哲学问题。"),
    l("Does the absurd require suicide, or hope in something beyond this world?", "荒诞是否要求人自杀，或寄希望于此世之外的东西？"),
    l("How can one live honestly without appeal to transcendent meaning?", "在不诉诸超越性意义的情况下，人如何诚实地生活？"),
  ],
  concepts: [
    {
      term: l("The absurd", "荒诞"),
      definition: l(
        "Not a property of the world or of humans alone, but of their relation: the human longing for unity and meaning meeting the world's unreasonable silence.",
        "荒诞既不单属于世界，也不单属于人，而属于二者的关系：人类对统一与意义的渴望，遭遇世界不讲理的沉默。",
      ),
      voice: "author",
    },
    {
      term: l("Philosophical suicide", "哲学上的自杀"),
      definition: l(
        "The 'leap' by which thinkers such as Kierkegaard and Jaspers escape the absurd into transcendence, abandoning the lucidity that revealed it.",
        "克尔凯郭尔、雅斯贝尔斯等思想家借以逃离荒诞、跃入超越性的“跳跃”，放弃了揭示荒诞的那份清醒。",
      ),
      voice: "author",
    },
    {
      term: l("Revolt", "反抗"),
      definition: l(
        "A constant, lucid confrontation with the absurd, refusing both resignation and false hope.",
        "持续而清醒地直面荒诞，既拒绝屈从，也拒绝虚假的希望。",
      ),
      voice: "author",
    },
    {
      term: l("Absurd freedom", "荒诞的自由"),
      definition: l(
        "Freedom gained by giving up appeal to a future or eternal purpose: one is no longer bound by goals imposed from outside.",
        "因放弃诉诸未来或永恒的目的而获得的自由：人不再受外加目标的束缚。",
      ),
      voice: "author",
    },
    {
      term: l("Passion", "激情"),
      definition: l(
        "Living as fully and intensely as possible in the present, since no further life is promised.",
        "既然没有被许诺的来世，就尽可能充分、强烈地活在当下。",
      ),
      voice: "author",
    },
    {
      term: l("Sisyphus as absurd hero", "作为荒诞英雄的西西弗"),
      definition: l(
        "Condemned to roll a rock uphill forever, Sisyphus becomes, in his conscious return down the slope, the image of a person who can be imagined happy in full awareness of his fate.",
        "西西弗被罚永远推石上山；在他清醒地走下山坡的时刻，他成为这样一个人的形象：在完全意识到自身命运的同时，人们可以想象他是幸福的。",
      ),
      voice: "author",
    },
  ],
  assumptions: [
    l("Lucidity — seeing one's condition clearly — is a value worth preserving.", "清醒——清楚地看见自身处境——是值得守护的价值。"),
    l("There is no rational evidence for a transcendent meaning of life.", "不存在关于人生超越性意义的理性证据。"),
    l("The human desire for meaning cannot simply be switched off.", "人对意义的渴望无法被简单地关闭。"),
  ],
  arguments: [
    {
      title: l("The argument against suicide and hope", "反对自杀与希望的论证"),
      premises: [
        l("Humans demand unity, clarity and meaning.", "人类要求统一、清晰与意义。"),
        l("The world does not provide them.", "世界并不提供这些。"),
        l("The absurd exists only in the confrontation between these two terms.", "荒诞只存在于这两项的对峙之中。"),
        l("Suicide abolishes the human term; the leap of faith abolishes the world's silence. Both escape rather than respond.", "自杀取消了“人”这一项；信仰的跳跃取消了世界的沉默。二者都是逃避，而非回应。"),
      ],
      conclusion: l(
        "The honest response is to keep the absurd alive: to live in revolt, freedom and passion.",
        "诚实的回应是让荒诞保持鲜活：在反抗、自由与激情中生活。",
      ),
      voice: "author",
    },
    {
      title: l("From quality to quantity of experience", "从经验的质到经验的量"),
      premises: [
        l("Without a scale of eternal values, no experience can be ranked as intrinsically superior.", "没有永恒价值的尺度，就没有哪种经验能被评为本质上更优。"),
        l("What remains is to live as much and as consciously as possible.", "剩下的就是尽可能多、尽可能清醒地去生活。"),
      ],
      conclusion: l("The absurd ethic values lived intensity and awareness over ranking.", "荒诞的伦理重视活出来的强度与觉知，而非排序。"),
      voice: "author",
    },
  ],
  views: {
    suffering: {
      text: l(
        "Suffering is not redeemed by any higher plan, but it can be faced lucidly and without self-deception.",
        "苦难不会被任何更高的计划所救赎，但人可以清醒地、不自欺地面对它。",
      ),
      voice: "author",
    },
    desire: {
      text: l(
        "The desire for clarity and meaning is ineradicable — it is one pole of the absurd.",
        "对清晰与意义的渴望无法根除——它是荒诞的一极。",
      ),
      voice: "author",
    },
    happiness: {
      text: l(
        "Happiness and the absurd are born of the same earth; happiness is possible in full awareness, rooted in the present and the senses.",
        "幸福与荒诞源自同一片土地；在完全清醒中，幸福依然可能，它扎根于当下与感官。",
      ),
      voice: "author",
    },
    freedom: {
      text: l("Freedom without appeal: liberated from false hopes, one is free in each act.", "无所诉求的自由：从虚假的希望中解放，人在每一次行动中都是自由的。"),
      voice: "author",
    },
    meaning: {
      text: l(
        "There is no ultimate meaning, and life may be lived all the better for having none to serve.",
        "不存在终极意义，而正因为无需服务于某种意义，人生或许能被活得更好。",
      ),
      voice: "author",
    },
    society: {
      text: l(
        "Little developed in this essay; Camus's later work (The Rebel) grounds solidarity in shared revolt against injustice.",
        "在这篇随笔中着墨不多；加缪后期作品（《反抗者》）把团结建立在共同反抗不义的基础上。",
      ),
      voice: "interpretation",
    },
    creativity: {
      text: l(
        "Absurd creation describes rather than explains; the artist creates knowing the work has no future guarantee.",
        "荒诞的创作是描述而非解释；艺术家在明知作品没有未来保证的情况下创作。",
      ),
      voice: "author",
    },
  },
  tensions: [
    l("If no values are given, why is lucidity itself a value?", "如果没有被给予的价值，为什么清醒本身是一种价值？"),
    l(
      "The 'quantity of experience' ethic seems hard to reconcile with Camus's later ethics of limits and solidarity.",
      "“经验之量”的伦理似乎难以与加缪后期关于限度与团结的伦理相调和。",
    ),
    l(
      "His readings of Kierkegaard, Husserl and others are brief and arguably selective.",
      "他对克尔凯郭尔、胡塞尔等人的解读简短，或许有所取舍。",
    ),
  ],
  criticisms: [
    {
      source: l("Thomas Nagel, 'The Absurd' (1971)", "托马斯·内格尔，《荒诞》（1971）"),
      text: l(
        "Absurdity comes from our capacity to step back and view our lives from outside; Camus's defiant response is too dramatic, and irony may be more fitting.",
        "荒诞源于我们后退一步、从外部审视自身生活的能力；加缪那种反抗的回应过于戏剧化，反讽或许更为恰当。",
      ),
    },
    {
      source: l("Logical critics", "逻辑层面的批评者"),
      text: l(
        "The argument against suicide shows suicide is not required by the absurd, but not that it is wrong; the step from description to prescription is underargued.",
        "反对自杀的论证表明荒诞并不要求自杀，但并没有表明自杀是错的；从描述到规范的推进论证不足。",
      ),
    },
  ],
  misunderstandings: [
    {
      myth: l("Absurdism is nihilism: nothing matters.", "荒诞主义就是虚无主义：什么都不重要。"),
      correction: l(
        "Camus starts from the feeling of meaninglessness in order to overcome nihilism, arguing that life is worth living without ultimate meaning.",
        "加缪从无意义感出发，正是为了克服虚无主义，论证人生在没有终极意义的情况下依然值得过。",
      ),
    },
    {
      myth: l("Camus was an existentialist like Sartre.", "加缪和萨特一样是存在主义者。"),
      correction: l(
        "He explicitly rejected the label and criticised existentialist 'leaps'; the two later broke publicly.",
        "他明确拒绝这一标签，并批评存在主义式的“跳跃”；两人后来公开决裂。",
      ),
    },
    {
      myth: l("Meursault in The Stranger is Camus's model of how to live.", "《局外人》中的默尔索是加缪推崇的生活典范。"),
      correction: l(
        "Meursault is a fictional character used to explore indifference and honesty; his beliefs are not Camus's argued position.",
        "默尔索是用来探讨冷漠与诚实的虚构人物；他的信念并非加缪所论证的立场。",
      ),
    },
  ],
  applications: [
    l("Persisting in meaningful work under uncertainty and repetition.", "在不确定与重复中坚持有意义的工作。"),
    l("Responses to climate despair and to illness: acting without guaranteed outcomes.", "面对气候焦虑与疾病：在没有结果保证的情况下行动。"),
    l("Acceptance-oriented approaches in therapy, which share the idea of facing reality without false hope — a parallel, not a derivation.", "心理治疗中以接纳为导向的方法，与“不抱虚假希望地直面现实”的观念相通——这是平行，而非衍生。"),
  ],
  openQuestions: [
    l("Is the desire for ultimate meaning really ineradicable, or culturally acquired?", "对终极意义的渴望真的无法根除，还是文化习得的？"),
    l("Can revolt ground an ethics of care for others?", "反抗能否为关怀他人的伦理奠基？"),
    l("Is it coherent to be happy in full awareness of futility?", "在完全意识到徒劳的同时感到幸福，这是否融贯？"),
  ],
  referenceIds: ["sep-camus", "camus-myth", "nagel-absurd", "camus-rebel"],
};
