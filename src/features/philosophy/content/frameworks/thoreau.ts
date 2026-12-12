import type { Framework } from "../../types";
import { l } from "../l";

export const thoreau: Framework = {
  id: "thoreau",
  thinker: l("Henry David Thoreau", "亨利·戴维·梭罗"),
  works: l("Walden; or, Life in the Woods", "《瓦尔登湖》"),
  years: "1817–1862 · 1854",
  genre: "essay-memoir",
  color: "#4F6B4A",
  summary: l(
    "An account of a two-year experiment in deliberate, simple living by Walden Pond, used to question what we truly need, what our possessions cost us in life, and how attention to nature and conscience can make a person free.",
    "记录在瓦尔登湖畔为期两年的审慎、简朴生活实验，借此追问我们真正需要什么、财物以生命为代价耗费了我们多少，以及对自然与良知的关注如何使人自由。",
  ),
  readingNote: l(
    "A first-person essay-memoir: the narrator is a literary shaping of Thoreau's own experience, and its claims are his arguments, often expressed through irony and metaphor. The related essay on civil disobedience (1849) is a separate work.",
    "第一人称的随笔式回忆录：叙述者是对梭罗本人经历的文学塑造，其中的主张是他的论证，常以反讽与隐喻表达。相关的《论公民的不服从》（1849）是另一部作品。",
  ),
  context: [
    l(
      "Thoreau lived at Walden Pond near Concord, Massachusetts, from July 1845 to September 1847, in a cabin he built on land owned by Ralph Waldo Emerson.",
      "梭罗于1845年7月至1847年9月住在马萨诸塞州康科德附近的瓦尔登湖畔，木屋是他在爱默生拥有的土地上亲手建造的。",
    ),
    l(
      "He belonged to the Transcendentalist circle, which emphasised intuition, self-reliance and the spiritual significance of nature.",
      "他属于超验主义圈子，这一思潮强调直觉、自立以及自然的精神意义。",
    ),
    l(
      "The book (1854) responds to America's market revolution, railways and wage labour; Thoreau was also an abolitionist who refused to pay a poll tax in protest against slavery and the Mexican–American War.",
      "此书（1854）回应了美国的市场革命、铁路与雇佣劳动；梭罗也是废奴主义者，曾拒绝缴纳人头税以抗议奴隶制和美墨战争。",
    ),
  ],
  problems: [
    l("What does a human being actually need, as opposed to what custom says we need?", "人真正需要什么，而不是习俗告诉我们需要什么？"),
    l("How much of our life do we trade away for possessions and status?", "为了财物与地位，我们拿多少生命去交换？"),
    l("How can one live deliberately and awake rather than by habit?", "如何审慎而清醒地生活，而不是靠习惯度日？"),
    l("What does individual conscience owe to, and demand of, the state?", "个人良知对国家负有什么义务，又对它提出什么要求？"),
  ],
  concepts: [
    {
      term: l("Economy", "经济"),
      definition: l(
        "In Thoreau's sense: an accounting of the real cost of things, measured in the amount of life one exchanges for them.",
        "梭罗意义上的“经济”：对事物真实代价的核算，以人为它们交换出去的生命多少来衡量。",
      ),
      voice: "author",
    },
    {
      term: l("Simplicity", "简朴"),
      definition: l(
        "Reducing wants to what is necessary so that time and attention are free for what matters.",
        "把欲求减少到必要的程度，使时间与注意力能投入真正重要的事物。",
      ),
      voice: "author",
    },
    {
      term: l("Living deliberately", "审慎地生活"),
      definition: l(
        "Treating one's life as an experiment: testing received ideas by living them, rather than inheriting them untested.",
        "把人生当作一场实验：通过亲身生活来检验既有观念，而不是未经检验地继承它们。",
      ),
      voice: "author",
    },
    {
      term: l("Awakening", "觉醒"),
      definition: l(
        "A recurring image of morning and waking: most people live half-asleep, and the task is to become fully alert to reality.",
        "反复出现的清晨与苏醒意象：多数人半睡半醒地活着，任务是对现实变得完全警觉。",
      ),
      voice: "author",
    },
    {
      term: l("Higher laws", "更高的法则"),
      definition: l(
        "Moral and spiritual principles discerned by conscience and in nature, which take precedence over custom and statute.",
        "由良知和在自然中辨识出的道德与精神原则，优先于习俗与成文法。",
      ),
      voice: "author",
    },
  ],
  assumptions: [
    l("Each person has access to moral truth through conscience and intuition.", "每个人都能通过良知与直觉通达道德真理。"),
    l("Nature reveals truths about how to live.", "自然揭示了关于如何生活的真理。"),
    l("Many 'necessities' are conventional and can be dispensed with.", "许多“必需品”是约定俗成的，可以舍弃。"),
  ],
  arguments: [
    {
      title: l("The life-cost argument", "生命代价论证"),
      premises: [
        l("The real cost of a thing is the amount of life exchanged for it.", "一件东西的真实代价，是为它交换出去的生命。"),
        l("Many goods require far more life (labour, worry, debt) than they give back.", "许多物品所需的生命（劳作、忧虑、债务）远多于它们所回报的。"),
        l("Time is the substance of a life and cannot be recovered.", "时间是人生的实质，无法追回。"),
      ],
      conclusion: l(
        "Reduce wants, and you gain the time to live; simplicity is a form of wealth.",
        "减少欲求，你就赢得了生活的时间；简朴是一种财富。",
      ),
      voice: "author",
    },
    {
      title: l("The argument from experiment", "实验论证"),
      premises: [
        l("Conventional ways of living are assumed, not tested.", "传统的生活方式是被假定的，而非被检验过的。"),
        l("At Walden, Thoreau reports supporting himself with a few weeks of labour a year.", "在瓦尔登湖，梭罗记述自己每年只需工作几周就能维持生活。"),
      ],
      conclusion: l(
        "Much of what seems necessary is optional; each person can test their own life.",
        "许多看似必要的东西其实是可选的；每个人都可以检验自己的生活。",
      ),
      voice: "author",
    },
    {
      title: l("The argument from conscience (in 'Civil Disobedience')", "良知论证（见《论公民的不服从》）"),
      premises: [
        l("Conscience, not majority rule, is the final judge of right.", "判断是非的最终依据是良知，而非多数决。"),
        l("Paying taxes to a state that supports slavery and unjust war makes one complicit.", "向支持奴隶制与不义战争的国家纳税，使人成为共犯。"),
      ],
      conclusion: l("One should peacefully refuse cooperation with injustice and accept the consequences.", "人应当和平地拒绝与不义合作，并承担后果。"),
      voice: "author",
    },
  ],
  views: {
    suffering: {
      text: l(
        "Much suffering is self-imposed through debt, luxury and conformity — a quiet resignation people mistake for necessity.",
        "许多苦难是因债务、奢侈与随波逐流而自找的——人们把一种无声的屈从误认为必然。",
      ),
      voice: "author",
    },
    desire: {
      text: l("Superfluous desires enslave; few, simple wants make freedom possible.", "多余的欲望使人受奴役；少而简单的欲求使自由成为可能。"),
      voice: "author",
    },
    happiness: {
      text: l(
        "Found in simplicity, attention to the present and communion with nature, closer to peace and vitality than to pleasure.",
        "存在于简朴、对当下的专注以及与自然的交融之中，更接近宁静与生机，而非快感。",
      ),
      voice: "author",
    },
    freedom: {
      text: l(
        "Economic self-reliance and freedom of conscience; inner freedom from opinion and habit.",
        "经济上的自立与良知的自由；免于舆论与习惯束缚的内在自由。",
      ),
      voice: "author",
    },
    meaning: {
      text: l("Meaning lies in an awakened, deliberate life lived according to one's own principles.", "意义在于依照自己的原则、清醒而审慎地生活。"),
      voice: "author",
    },
    society: {
      text: l(
        "Critical of commerce and conformity, but not a hermit: he received visitors and walked to town; he wanted better neighbours, not none.",
        "批判商业与随波逐流，但并非隐士：他接待访客、步行进城；他希望有更好的邻人，而不是没有邻人。",
      ),
      voice: "author",
    },
    creativity: {
      text: l(
        "Writing as patient craft; life itself as an experiment and a work to be composed.",
        "写作是耐心的技艺；人生本身是一场实验、一部有待创作的作品。",
      ),
      voice: "author",
    },
  },
  tensions: [
    l(
      "The experiment depended on Emerson's land, proximity to Concord and family support; how independent was it?",
      "这场实验依赖于爱默生的土地、靠近康科德以及家人的支持；它到底有多独立？",
    ),
    l(
      "Voluntary simplicity assumes the freedom to choose it, which the poor do not have in the same way.",
      "自愿的简朴预设了选择它的自由，而穷人并不以同样的方式拥有这种自由。",
    ),
    l(
      "His individualism coexists with active commitment to social reform (abolition).",
      "他的个人主义与积极投身社会改革（废奴）并存。",
    ),
  ],
  criticisms: [
    {
      source: l("Kathryn Schulz, 'Pond Scum' (The New Yorker, 2015)", "凯瑟琳·舒尔茨，《池塘浮渣》（《纽约客》，2015）"),
      text: l(
        "Portrays Thoreau as sanctimonious and misanthropic, preaching austerity while relying on others; defenders reply that this misreads his irony and his public activism.",
        "把梭罗描绘为自以为是、厌恶人类，一边宣扬清苦一边依赖他人；辩护者回应说，这误读了他的反讽与公共行动。",
      ),
    },
    {
      source: l("Social critics", "社会批评者"),
      text: l(
        "Individual withdrawal does not change the economic structures that compel overwork.",
        "个人的退隐并不能改变迫使人们过度劳动的经济结构。",
      ),
    },
  ],
  misunderstandings: [
    {
      myth: l("Thoreau withdrew completely from society.", "梭罗完全脱离了社会。"),
      correction: l(
        "The cabin was about two kilometres from town, he went to Concord often, had visitors, and stayed just over two years.",
        "木屋距镇上约两公里，他经常去康科德，也有访客，而且只住了两年多。",
      ),
    },
    {
      myth: l("Walden is a manual for living in the wild.", "《瓦尔登湖》是一本野外生存手册。"),
      correction: l(
        "It is a literary and philosophical work; the experiment is an occasion for examining how anyone might live.",
        "它是一部文学与哲学作品；这场实验是审视每个人可能如何生活的契机。",
      ),
    },
    {
      myth: l("He rejected all technology and progress.", "他拒绝一切技术与进步。"),
      correction: l(
        "He observed the railway with ambivalence, questioning whether improvements served real ends, not rejecting them outright.",
        "他对铁路怀有矛盾的态度，追问这些改进是否服务于真正的目的，而非全盘拒绝。",
      ),
    },
  ],
  applications: [
    l("Voluntary simplicity, minimalism and 'digital minimalism'.", "自愿简朴、极简主义与“数字极简主义”。"),
    l("Environmental ethics and nature writing.", "环境伦理与自然写作。"),
    l(
      "Nonviolent resistance: Gandhi and Martin Luther King Jr. both acknowledged 'Civil Disobedience'.",
      "非暴力抵抗：甘地和马丁·路德·金都承认受到《论公民的不服从》的影响。",
    ),
    l("Calculating the true 'life cost' of career and consumption decisions.", "计算职业与消费决策的真实“生命代价”。"),
  ],
  openQuestions: [
    l("Is solitude necessary for self-knowledge, or only one route to it?", "独处是自我认识的必要条件，还是只是途径之一？"),
    l("Can simplicity be a genuine choice for people without economic security?", "对缺乏经济保障的人来说，简朴能否是真正的选择？"),
    l("How much dependence on others is compatible with self-reliance?", "多大程度上对他人的依赖与自立相容？"),
  ],
  referenceIds: ["sep-thoreau", "gut-walden", "cavell-walden", "schulz-pond"],
};
