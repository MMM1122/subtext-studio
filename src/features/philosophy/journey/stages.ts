import type { FrameworkId } from "../types";
import type { Text } from "../personal/framework";

export type Stage = {
  id: string;
  numeral: string;
  name: Text;
  title: Text;
  books: readonly FrameworkId[];
  conflict: Text;
  questions: readonly Text[];
};

export const stages = [
  {
    id: "solitude",
    numeral: "I",
    name: ["Solitude", "独处"],
    title: ["Solitude and Inner Dialogue", "独处与内在对话"],
    books: ["thoreau"],
    conflict: [
      "Time alone can give a thought room to develop. When does protecting that room cut off the conversation that could change my mind?",
      "独处给想法留下生长的空间。何时，保护这种空间也隔绝了可能改变我想法的对话？",
    ],
    questions: [
      [
        "Can an individual develop a rich inner world through solitude while remaining connected to others?",
        "一个人能否在独处中发展丰富的内心世界，同时保持与他人的联结？",
      ],
    ],
  },
  {
    id: "collision",
    numeral: "II",
    name: ["Collision", "碰撞"],
    title: ["The Collision of Will", "意志的碰撞与思想解构"],
    books: ["nietzsche", "schopenhauer"],
    conflict: [
      "A difficult task can stretch my abilities and keep me wanting more. Does freedom lie in expanding what I can do or in needing less?",
      "一道难题既可能拓展能力，也可能让我不断想要更多。自由来自扩大能力的边界，还是减少自己非要得到的东西？",
    ],
    questions: [
      ["If striving produces suffering, why should I continue striving?", "如果追求会带来痛苦，为什么还要继续追求？"],
      ["Can I pursue growth without becoming dominated by desire?", "我能否在追求成长的同时不受欲望支配？"],
      ["Does the existence of suffering invalidate the value of life?", "痛苦的存在会否定生命的价值吗？"],
    ],
  },
  {
    id: "recalibration",
    numeral: "III",
    name: ["Recalibration", "校准"],
    title: ["Recalibration", "在荒诞与内在追求中重新校准"],
    books: ["camus", "maugham"],
    conflict: [
      "An unfinished painting might matter even if nobody ever sees it. Does the value of painting change what the painter owes a family?",
      "即便无人看见，一幅未完成的画也可能值得画下去。作画本身的价值会改变画家对家人的责任吗？",
    ],
    questions: [
      ["Can life be worth living without an ultimate answer?", "没有终极答案，生命仍然值得过吗？"],
      ["Can an activity possess value independently of its final outcome?", "一项活动能否独立于最终结果而有价值？"],
      ["Does following an inner calling justify its personal and moral costs?", "听从内心召唤足以证明个人代价与道德代价正当吗？"],
    ],
  },
  {
    id: "reconstruction",
    numeral: "IV",
    name: ["Reconstruction", "重建"],
    title: ["Rational Reconstruction", "理性与个人主义的重建"],
    books: ["rand"],
    conflict: [
      "Once I question a rule I inherited, how do I test the principle I would put in its place? A choice can be mine and still require an answer to others.",
      "质疑继承而来的规则后，如何检验自己愿意确立的原则？一个选择可以出于自主，也依然需要向他人交代。",
    ],
    questions: [
      ["Who has the authority to determine the direction of my life?", "谁有权决定我的人生方向？"],
      ["How can I rationally pursue what I genuinely value?", "我怎样才能理性地追求真正珍视的事物？"],
      [
        "What responsibilities and ethical considerations should constrain individual pursuit?",
        "哪些责任与伦理考量应当约束个人追求？",
      ],
    ],
  },
  {
    id: "integration",
    numeral: "V",
    name: ["Integration", "整合"],
    title: ["Integration and Continuous Revision", "自主整合与持续修正"],
    books: [],
    conflict: [
      "Neither blindly affirm nor indiscriminately negate desire, but critically examine and autonomously direct one's aspirations and actions.",
      "既不盲目肯定欲望，也不一概否定欲望。批判地审视自己的愿望，自主决定追求的方向与行动。",
    ],
    questions: [
      [
        "Which parts of my thinking would survive a different reading of these books?",
        "如果换一种方式重读这些书，我的哪些观点仍然成立？",
      ],
      ["What experience would give me a reason to revise a principle?", "什么样的经历会让我有理由修订一项原则？"],
    ],
  },
] as const satisfies readonly Stage[];

export const authors: readonly FrameworkId[] = stages.flatMap((s: Stage) => s.books);
export const journeyLink = (author: FrameworkId) =>
  "#meta/journey/" + stages.find((s: Stage) => s.books.includes(author))!.id + "/" + author;

export const relations = {
  adopted: ["Adopted", "采纳"],
  modified: ["Modified", "修正"],
  rejected: ["Rejected", "拒绝"],
  possible: ["Possible influence", "可能影响"],
  similar: ["Conceptual similarity", "概念相似"],
  independent: ["Independently developed", "独立形成"],
  unresolved: ["Unresolved", "尚未确定"],
} as const;
export type Relation = keyof typeof relations;

export const sources = {
  walden: ["primary", "Walden · Solitude / Visitors", "https://www.gutenberg.org/files/205/205-h/205-h.htm"],
  nietzsche: [
    "academic",
    "Stanford Encyclopedia of Philosophy · Nietzsche §§1, 3.2, 6.1",
    "https://plato.stanford.edu/entries/nietzsche/",
  ],
  schopenhauer: [
    "academic",
    "Stanford Encyclopedia of Philosophy · Schopenhauer §§4–5",
    "https://plato.stanford.edu/entries/schopenhauer/",
  ],
  will: ["primary", "The World as Will and Idea · I, §§33, 57", "https://www.gutenberg.org/files/38427/38427-h/38427-h.html"],
  camus: ["academic", "Stanford Encyclopedia of Philosophy · Camus §3", "https://plato.stanford.edu/entries/camus/"],
  moon: ["primary", "The Moon and Sixpence · I, XII", "https://www.gutenberg.org/files/222/222-h/222-h.htm"],
  fountainhead: [
    "author-affiliated",
    "Ayn Rand Institute · The Fountainhead / Howard Roark",
    "https://aynrand.org/novels/the-fountainhead/",
  ],
  rand: ["academic", "Stanford Encyclopedia of Philosophy · Ayn Rand", "https://plato.stanford.edu/entries/ayn-rand/"],
  representation: [
    "academic",
    "Stanford Encyclopedia of Philosophy · Mental Representation",
    "https://plato.stanford.edu/entries/mental-representation/",
  ],
} as const;
export type Source = keyof typeof sources;
