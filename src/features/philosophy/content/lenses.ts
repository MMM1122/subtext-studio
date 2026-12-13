import type { FrameworkId, L } from "../types";
import { l } from "./l";

/**
 * Framework "lenses" for the Decision Sandbox. Readings are assembled from these
 * templates and the user's own words; nothing is sent anywhere and no winner is chosen.
 */
export interface Lens {
  coreQuestion: L;
  emphasis: L;
  /** Question applied to each available action; `{action}` is replaced. */
  actionPrompt: L;
  valuesPrompt: L;
  uncertaintyPrompt: L;
  costPrompt: L;
  caution: L;
}

export const LENSES: Record<FrameworkId, Lens> = {
  schopenhauer: {
    coreQuestion: l(
      "Which option would quiet restless wanting rather than feed a cycle of new desires?",
      "哪个选项能平息不安的欲求，而不是喂养新一轮的欲望循环？",
    ),
    emphasis: l("Desire as lack, compassion, contemplative relief.", "欲望即匮乏、同情、静观中的解脱。"),
    actionPrompt: l(
      "If you choose “{action}”, will satisfying it simply make room for the next want, or reduce wanting itself? Who else's suffering does it touch?",
      "如果你选择“{action}”，满足它是否只会为下一个欲求腾出位置，还是会减少欲求本身？它触及了谁的苦难？",
    ),
    valuesPrompt: l(
      "Among your stated values, which are forms of striving, and which (compassion, contemplation) bring rest?",
      "在你列出的价值中，哪些是努力的形式，哪些（同情、静观）能带来安宁？",
    ),
    uncertaintyPrompt: l(
      "Expect that no outcome will bring lasting satisfaction; does that change how much the uncertainty matters?",
      "预期没有任何结果能带来持久的满足；这是否改变了不确定性对你的重要程度？",
    ),
    costPrompt: l(
      "An opportunity cost is painful only to the extent you still want the road not taken.",
      "机会成本之所以痛苦，只是因为你仍然想要那条未走的路。",
    ),
    caution: l("This lens can undervalue legitimate goals and agency.", "这一视角可能低估了正当的目标与能动性。"),
  },
  nietzsche: {
    coreQuestion: l(
      "Which option could you will again and again — would you affirm it if it recurred eternally?",
      "哪个选项是你愿意一次又一次去意愿的——如果它永恒轮回，你是否依然肯定它？",
    ),
    emphasis: l("Self-overcoming, affirmation, the origin of your values.", "自我超越、肯定、你的价值从何而来。"),
    actionPrompt: l(
      "Does “{action}” come from strength and a desire to grow, or from fear, resentment or the wish to be approved?",
      "“{action}”是出于力量与成长的渴望，还是出于恐惧、怨恨或被认可的愿望？",
    ),
    valuesPrompt: l(
      "Where did each of your values come from? Which did you inherit untested, and which are genuinely your own?",
      "你的每一个价值从何而来？哪些是未经检验继承来的，哪些真正属于你？",
    ),
    uncertaintyPrompt: l(
      "Uncertainty is the condition of creation; which option would you choose even knowing it might fail?",
      "不确定性是创造的条件；哪个选项是你即便知道可能失败也依然会选择的？",
    ),
    costPrompt: l(
      "Can you affirm the hardship each option brings as part of who you are becoming?",
      "你能否把每个选项带来的艰难，肯定为你正在成为的那个人的一部分？",
    ),
    caution: l("This lens can romanticise hardship and neglect obligations to others.", "这一视角可能浪漫化艰难，忽视对他人的责任。"),
  },
  thoreau: {
    coreQuestion: l(
      "Which option costs the least of your life for what it truly gives you?",
      "哪个选项为它真正给予你的东西所耗费的生命最少？",
    ),
    emphasis: l("Life-cost, simplicity, conscience, attention.", "生命代价、简朴、良知、专注。"),
    actionPrompt: l(
      "Estimate what “{action}” will cost in hours, attention and worry. Is it something you need, or something custom says you need?",
      "估算“{action}”将耗费多少时间、注意力与忧虑。它是你需要的，还是习俗说你需要的？",
    ),
    valuesPrompt: l(
      "Which of your values would you still hold if no one else could see your choice?",
      "如果没有人能看到你的选择，你还会坚持哪些价值？",
    ),
    uncertaintyPrompt: l(
      "Could you run a small, reversible experiment to test an option before committing?",
      "能否先做一个小规模、可逆的实验来检验某个选项，再做决定？",
    ),
    costPrompt: l(
      "Count opportunity costs in time and freedom, not only in money.",
      "用时间与自由来计算机会成本，而不只是金钱。",
    ),
    caution: l("This lens assumes the freedom to simplify, which not everyone has.", "这一视角预设了简化生活的自由，而并非人人都有。"),
  },
  camus: {
    coreQuestion: l(
      "Which option lets you live most lucidly, without leaning on a hope that the outcome will justify everything?",
      "哪个选项能让你最清醒地生活，而不依赖“结果会证明一切”的希望？",
    ),
    emphasis: l("Lucidity, revolt, presence, honesty about uncertainty.", "清醒、反抗、当下、对不确定性的诚实。"),
    actionPrompt: l(
      "If “{action}” led to no final reward, would it still be worth doing for how it lets you live now?",
      "如果“{action}”没有带来任何最终回报，它是否仍因为能让你此刻如何生活而值得去做？",
    ),
    valuesPrompt: l(
      "Which of your values are bets on the future, and which can be lived today?",
      "你的价值中，哪些是对未来的押注，哪些今天就可以活出来？",
    ),
    uncertaintyPrompt: l(
      "Uncertainty cannot be removed; can you name it plainly and still act?",
      "不确定性无法消除；你能否坦白地说出它，并依然行动？",
    ),
    costPrompt: l(
      "Accept that every path forecloses others; refuse to pretend the chosen path is the only meaningful one.",
      "接受每条路都会关闭其他路；拒绝假装所选之路是唯一有意义的。",
    ),
    caution: l("This lens offers little guidance about duties to particular people.", "这一视角对具体的人际责任指引不多。"),
  },
  rand: {
    coreQuestion: l(
      "Which option follows from your own rational judgment and serves your long-term values, rather than others' expectations?",
      "哪个选项出自你自己的理性判断，并服务于你的长期价值，而非他人的期待？",
    ),
    emphasis: l("Independent judgment, productive purpose, no sacrifice either way.", "独立判断、创造性目的、既不牺牲自己也不牺牲他人。"),
    actionPrompt: l(
      "Would you choose “{action}” if no one would approve or disapprove? Does it require sacrificing yourself or someone else?",
      "如果没有人会赞成或反对，你还会选择“{action}”吗？它是否要求牺牲你自己或他人？",
    ),
    valuesPrompt: l(
      "Rank your values by your own reasoning: which serves your central purpose?",
      "按你自己的推理为价值排序：哪一个服务于你的核心目的？",
    ),
    uncertaintyPrompt: l(
      "Which uncertainties can be reduced by thinking and gathering evidence before deciding?",
      "哪些不确定性可以在决定前通过思考与收集证据来减少？",
    ),
    costPrompt: l(
      "Giving up a lesser value for a greater one is not a sacrifice; giving up a greater for a lesser is.",
      "为更大的价值放弃较小的价值不是牺牲；为较小的价值放弃更大的价值才是。",
    ),
    caution: l("This lens can underrate relationships of care and dependence.", "这一视角可能低估关怀与依存的关系。"),
  },
  maugham: {
    coreQuestion: l(
      "If this choice is driven by a compulsion you cannot ignore, who will bear its costs, and can you look at them honestly?",
      "如果这个选择是由你无法忽视的强迫驱动的，谁将承担其代价，你能否诚实地正视这些代价？",
    ),
    emphasis: l("Passion versus obligation, the costs borne by others, moral luck.", "激情与责任、由他人承担的代价、道德运气。"),
    actionPrompt: l(
      "Does “{action}” feel like a calling or an escape? Whose life changes because of it, and did they choose that?",
      "“{action}”感觉像是召唤还是逃避？谁的人生因此改变，他们是否选择了这一点？",
    ),
    valuesPrompt: l(
      "Which value would you sacrifice everything else for — and would you still choose it if it led to no recognised success?",
      "你愿意为哪一个价值牺牲其他一切——如果它没有带来公认的成功，你是否依然选择它？",
    ),
    uncertaintyPrompt: l(
      "Success is partly luck; would your choice still be defensible if it failed?",
      "成功部分取决于运气；如果失败了，你的选择是否依然站得住？",
    ),
    costPrompt: l(
      "List the costs that fall on others, not only on you.",
      "列出落在他人身上的代价，而不只是落在你身上的。",
    ),
    caution: l("This is a reading of a novel's dilemma, not a normative theory.", "这是对一部小说困境的解读，而非规范理论。"),
  },
};

/**
 * Documented or interpretive tensions between pairs of frameworks, surfaced when
 * both appear in a decision or debate. Keys are sorted "a|b".
 */
export const FRAMEWORK_CONFLICTS: Record<string, L> = {
  "nietzsche|schopenhauer": l(
    "Documented: Nietzsche read Schopenhauer closely and turned against his verdict — where Schopenhauer counsels quieting desire, Nietzsche counsels affirming and directing it.",
    "有据可查：尼采细读叔本华并转而反对他的结论——叔本华主张平息欲望，尼采主张肯定并引导欲望。",
  ),
  "rand|thoreau": l(
    "Interpretive: both prize independence, but Thoreau reduces material wants while Rand celebrates productive wealth.",
    "诠释性：两者都珍视独立，但梭罗减少物质欲求，而兰德颂扬创造性的财富。",
  ),
  "camus|rand": l(
    "Interpretive: Rand grounds action in objective values and purpose; Camus denies any ultimate purpose and stresses lucidity.",
    "诠释性：兰德把行动建立在客观价值与目的之上；加缪否认任何终极目的，强调清醒。",
  ),
  "camus|schopenhauer": l(
    "Interpretive: both deny cosmic purpose, but Schopenhauer counsels resignation while Camus insists on revolt.",
    "诠释性：两者都否认宇宙目的，但叔本华主张顺从，而加缪坚持反抗。",
  ),
  "maugham|rand": l(
    "Interpretive: both depict uncompromising creators, but Maugham's novel lingers on the harm to others that Rand's novel minimises.",
    "诠释性：两部小说都描绘了不妥协的创造者，但毛姆的小说着墨于对他人的伤害，而兰德的小说则淡化了这一点。",
  ),
  "maugham|thoreau": l(
    "Interpretive: both leave conventional life, but Thoreau stays close to his community and conscience, while Strickland severs every obligation.",
    "诠释性：两者都离开了传统生活，但梭罗始终贴近社区与良知，而斯特里克兰斩断一切责任。",
  ),
  "nietzsche|rand": l(
    "Documented influence, interpretive difference: Rand admired Nietzsche early on but later rejected his anti-rationalism; Nietzsche distrusts systems that Rand builds.",
    "有据可查的影响，诠释性的差异：兰德早年钦佩尼采，后来拒斥其反理性主义；尼采不信任兰德所建构的那种体系。",
  ),
  "camus|nietzsche": l(
    "Documented engagement: Camus discusses Nietzsche in The Rebel; both reject consolation, but Camus stresses lucid confrontation with the absurd where Nietzsche asks who will create values.",
    "有据可查的讨论：加缪在《反抗者》中论及尼采；两者都拒绝慰藉，但加缪重视清醒面对荒诞，尼采则追问谁来创造价值。",
  ),
  "schopenhauer|thoreau": l(
    "Interpretive: both counsel reducing desire, but Thoreau finds vitality and joy in simplicity where Schopenhauer finds only relief.",
    "诠释性：两者都主张减少欲望，但梭罗在简朴中发现生机与喜悦，而叔本华只看到解脱。",
  ),
  "maugham|nietzsche": l(
    "Interpretive: Strickland can be read as a figure of hardness in the service of creation, but the novel's irony questions the myth Nietzsche's imagery can feed.",
    "诠释性：斯特里克兰可被解读为服务于创造的冷酷形象，但小说的反讽质疑了尼采意象可能助长的神话。",
  ),
  "camus|thoreau": l(
    "Interpretive: both value presence and the natural world; Thoreau seeks higher laws, Camus refuses any appeal beyond the world.",
    "诠释性：两者都珍视当下与自然；梭罗寻求更高的法则，加缪拒绝任何超出世界的诉求。",
  ),
  "maugham|schopenhauer": l(
    "Interpretive: Schopenhauer sees genius as will-less contemplation; Strickland's genius looks like will at its most ferocious.",
    "诠释性：叔本华把天才视为无意志的静观；斯特里克兰的天才则像是意志最凶猛的样子。",
  ),
  "rand|schopenhauer": l(
    "Interpretive: opposite poles — Schopenhauer counsels denial of the will, Rand the rational pursuit of one's own happiness.",
    "诠释性：两极对立——叔本华主张否定意志，兰德主张理性地追求自身幸福。",
  ),
  "camus|maugham": l(
    "Interpretive: both portray lives without external justification, but Camus asks for lucidity toward others, which Strickland lacks.",
    "诠释性：两者都描绘没有外在理由的人生，但加缪要求对他人保持清醒，而斯特里克兰缺乏这一点。",
  ),
  "nietzsche|thoreau": l(
    "Interpretive: both urge self-cultivation against conformity; Thoreau's path is simplicity and conscience, Nietzsche's is overcoming and revaluation.",
    "诠释性：两者都主张对抗从众的自我修养；梭罗的道路是简朴与良知，尼采的是超越与重估。",
  ),
};

export function conflictKey(a: FrameworkId, b: FrameworkId): string {
  return [a, b].sort().join("|");
}
