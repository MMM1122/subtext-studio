export type Text = readonly [string, string];
export const frameworkTitle: Text = [
  "Rational Individualism: Autonomous Exploration, Ethical Responsibility, and Peaceful Striving",
  "理性个人主义：自主探索、伦理责任与平静进取",
];
export const additions: readonly Text[] = [
  ["The individual should retain authority over the direction of their own life.", "个人应当保有决定自己人生方向的权力。"],
  ["Personal fulfillment does not require conformity to external standards.", "个人的自我实现无需以符合外部标准为前提。"],
  ["Individualism does not necessarily imply disregard for others.", "个人主义并不必然意味着漠视他人。"],
  ["Intrinsic interest and autonomy provide direction for personal development.", "内在兴趣和自主性为个人发展提供方向。"],
  [
    "Rational self-pursuit requires evaluating consequences, costs, risks, and alternative actions.",
    "理性地追求自身目标需要评估后果、成本、风险和替代行动。",
  ],
  ["Freedom of choice is accompanied by responsibility for its consequences.", "选择的自由伴随着对其后果的责任。"],
  ["Personal ambition does not automatically justify harm to others.", "个人抱负并不能自动使伤害他人的行为正当化。"],
  [
    "Moral responsibility and socially imposed obligations must be critically distinguished.",
    "必须审慎区分道德责任与社会强加的义务。",
  ],
  ["Not every personal benefit justifies its ethical cost.", "并非每一种个人收益都值得付出相应的伦理代价。"],
  [
    "Individuals can pursue personal growth while maintaining inner peace, respecting others, and accepting uncertain outcomes.",
    "人可以在保持内心平静、尊重他人、接受结果不确定性的同时追求个人成长。",
  ],
];
export const reviewQuestions: readonly Text[] = [
  ["Can individualism coexist with moral responsibility?", "个人主义与道德责任可以共存吗？"],
  ["Is rational self-interest necessarily selfish?", "理性自利必然意味着自私吗？"],
  ["Where does responsibility end and imposed obligation begin?", "责任止于何处，强加的义务从何处开始？"],
  ["Can moral values be independently endorsed despite originating from society?", "源于社会的道德价值能否得到独立认可？"],
  ["When should individual freedom be constrained by the interests of others?", "何时应当以他人利益为由限制个人自由？"],
  ["Can an enjoyable activity still be irrational to pursue?", "一项令人愉快的活动仍可能不值得理性追求吗？"],
  ["Does responsibility require personal sacrifice?", "履行责任一定需要个人牺牲吗？"],
  ["Are some moral principles non-negotiable?", "有些道德原则是否不能妥协？"],
  ["Can a person live autonomously without becoming indifferent to others?", "人能否在自主生活的同时保持对他人的关切？"],
  [
    "What distinguishes rational self-pursuit from unrestricted pursuit of desire?",
    "理性追求自身目标与不加限制地追逐欲望有什么区别？",
  ],
];
export const manifesto: readonly Text[] = [
  [
    "I believe that the individual should retain authority over the direction of their own life.",
    "我相信，个人应当保有决定自己人生方向的权力。",
  ],
  [
    "I pursue my interests through independent judgment and rational reflection rather than unquestioned social expectations.",
    "我以独立判断和理性反思来追求自己的兴趣，不盲从社会期待。",
  ],
  ["However, personal freedom does not imply freedom from responsibility.", "然而，个人自由并不意味着可以免除责任。"],
  [
    "When pursuing my own goals, I must consider the costs, consequences, commitments, and ethical implications of my actions.",
    "在追求自己的目标时，我必须考虑行动的成本、后果、已有承诺和伦理影响。",
  ],
  [
    "I do not believe that personal fulfillment requires unconditional sacrifice, nor do I believe that personal ambition automatically justifies harming others.",
    "我不认为自我实现需要无条件牺牲，也不认为个人抱负可以自动使伤害他人正当化。",
  ],
  [
    "I seek to live autonomously, think independently, act responsibly, and pursue what I genuinely value.",
    "我希望自主地生活，独立地思考，负责任地行动，追求我真正珍视的事物。",
  ],
  [
    "I accept suffering as a possible by-product of living, rather than as the purpose of living.",
    "我接受痛苦可能是生活的副产品，但不会把它当作生活的目的。",
  ],
  ["I strive without becoming enslaved by achievement.", "我努力进取，同时不让成就支配自己。"],
  ["I value the present while remaining responsible for the future.", "我珍视当下，也对未来负责。"],
];

function principle(name: Text, reading: Text, question: Text, related: number[], claim: number) {
  return { name, reading, question, related, claim };
}
// One-based references follow the visible principle and proposition numbers.
export const principles = [
  principle(
    ["Individualism", "个人主义"],
    ["I can listen to advice and still choose my own direction.", "我可以听取建议，也可以自己决定人生方向。"],
    ["Whose approval would change my choice, and why?", "谁的认可会改变我的选择？为什么？"],
    [2, 5],
    7,
  ),
  principle(
    ["Authentic Desire", "真实欲望"],
    ["A wish can be learned from others and still survive my own scrutiny.", "一种愿望即使来自他人，也可能经得起我的独立审视。"],
    ["If nobody saw the result, what would I still want?", "如果没有人看到结果，我仍想要什么？"],
    [1, 3],
    8,
  ),
  principle(
    ["Autonomous Interest", "自主兴趣"],
    ["I can love the subject and still object to the terms under which I study it.", "我可以热爱一个学科，也可以质疑学习它的条件。"],
    ["What changes if I choose the pace and method?", "若由我决定节奏和方法，会有什么改变？"],
    [2, 4],
    10,
  ),
  principle(
    ["Rational Self-Pursuit", "理性自我追求"],
    ["A desired end needs a comparison of means, risks and forgone alternatives.", "即使目标合意，也要比较路径、风险与放弃的可能。"],
    ["Which smaller experiment could change my mind?", "什么小规模尝试可能改变我的判断？"],
    [3, 5, 7],
    11,
  ),
  principle(
    ["Ethical Responsibility", "伦理责任"],
    ["My decision can change what another person can safely count on.", "我的决定会改变他人可以安心依靠的条件。"],
    ["Whose consent, reliance or safety matters here?", "这里涉及谁的同意、信赖或安全？"],
    [1, 4, 6],
    12,
  ),
  principle(
    ["Suffering as a By-product", "痛苦作为副产品"],
    [
      "A valued activity can hurt. Pain alone does not show what makes the activity valuable.",
      "珍视的活动也会带来痛苦。单凭痛苦无法说明活动的价值。",
    ],
    ["Would I choose the same discovery with less distress?", "如果痛苦更少，我会选择同样的发现吗？"],
    [5, 7, 9],
    3,
  ),
  principle(
    ["Adaptive Representation", "适应性表征"],
    [
      "I can revise the way I describe a situation when a new account fits the evidence better.",
      "当另一种描述更符合证据时，我可以修正自己理解情境的方式。",
    ],
    ["Does a new description clarify the cost or hide it?", "新的描述让代价更清楚，还是把它藏起来？"],
    [4, 6, 8],
    2,
  ),
  principle(
    ["Present-Centered Living", "专注当下"],
    [
      "The quality of the days I spend pursuing a goal counts alongside what I hope to gain.",
      "追求目标时每一天的体验，与期待的收获同样值得重视。",
    ],
    ["Which future burden would this good day leave unpaid?", "今天的愉悦可能给未来留下什么负担？"],
    [7, 9],
    15,
  ),
  principle(
    ["Peaceful Striving", "平静进取"],
    [
      "I can work carefully and leave the outcome uncertain without treating failure as a verdict on my worth.",
      "我可以认真努力，接受结果的不确定，不用失败裁定自己的价值。",
    ],
    ["What would enough effort look like today?", "怎样的努力对今天来说就足够了？"],
    [6, 8, 1],
    16,
  ),
];
