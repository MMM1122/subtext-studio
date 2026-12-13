import { l } from "../content/l";
import { FRAMEWORK_IDS, type FrameworkId, type MatrixCell } from "../types";
export const central = {
  schopenhauer: l("Can we loosen the hold of endless wanting?", "怎样才能减轻无尽欲望的支配？"),
  nietzsche: l("How can we create values and affirm life beyond inherited ideals?", "我们如何超越继承的理想，创造价值并肯定生命？"),
  thoreau: l("What remains essential when we set aside socially manufactured needs?", "放下社会制造的需求后，什么还是必需的？"),
  camus: l("Can we live fully without an ultimate justification for existence?", "没有终极理由，我们仍能充实地活着吗？"),
  rand: l("How can judgment stay independent under pressure to conform?", "面对从众压力，如何坚持独立判断？"),
  maugham: l("Who pays for a life devoted to an inner calling?", "为内心的召唤而活，代价由谁承担？"),
};
export const replies = {
  schopenhauer: l(
    "If renunciation is another desire, quiet contemplation might still interrupt striving without requiring a fresh goal. Can a brief interval support a metaphysical conclusion?",
    "即使弃欲也是欲望，静观仍可能暂时中止追逐而无需新目标。短暂的间歇能支持形而上学结论吗？",
  ),
  nietzsche: l(
    "Value creation need not make every whim authoritative. Enduring a test of recurrence would demand consistency. Does that protect other people from a consistent tyrant?",
    "创造价值未必意味着任性。永恒轮回的检验要求一致性，但这能保护他人免受一贯暴虐者之害吗？",
  ),
  thoreau: l(
    "A borrowed plot limits generalisation, but the experiment can still expose the time cost of possessions. Who can afford to repeat it?",
    "借地生活限制了普适性，但仍能揭示财物的时间成本。谁有条件重复实验？",
  ),
  camus: l(
    "Refusing ultimate guarantees can coexist with finite commitments. Why would lucidity alone oblige solidarity?",
    "拒绝终极保证与有限的承诺可以并存。仅凭清醒何以产生团结的义务？",
  ),
  rand: l(
    "Roark collaborates with clients, so independence can concern judgment within cooperation. Which dependencies does the story leave invisible?",
    "洛克与客户合作，独立可以指合作中的判断。故事隐去了哪些依赖？",
  ),
  maugham: l(
    "A narrator fascinated by Strickland can reveal the temptation to excuse cruelty without endorsing it. Whose testimony might change the portrait?",
    "叙述者对思特里克兰德的迷恋可以暴露为残酷开脱的诱惑。谁的证言会改变这幅肖像？",
  ),
};
export function readings(...values: [string, string, string, string, string, string]): Record<FrameworkId, MatrixCell> {
  return Object.fromEntries(
    FRAMEWORK_IDS.map((id, i) => {
      const [en, zh] = values[i].split("|");
      return [id, { text: l(en, zh), basis: id === "maugham" || id === "rand" ? "character" : "interpretive" }];
    }),
  ) as Record<FrameworkId, MatrixCell>;
}
export const extended = {
  peace: readings(
    "A pause in willing gives relief.|意欲暂歇便有解脱。",
    "A peace that precludes struggle could impoverish life.|排除斗争的平静可能贫乏。",
    "Fewer demands leave room for attention.|减少所需，留下专注的空间。",
    "Clarity can steady us without resolving the absurd.|清醒让人安定，荒诞仍在。",
    "Roark can work calmly even under attack.|面对攻击，洛克仍能平静工作。",
    "Strickland forfeits calm for the need to paint.|作画的冲动让思特里克兰德放弃安宁。",
  ),
  autonomy: readings(
    "Character and motives constrain individual choice.|性格和动机制约个人选择。",
    "Can I give myself a law I could affirm again?|我能为自己立下愿意再次肯定的法则吗？",
    "Examine what habit has made necessary.|审查习惯塑造的必需品。",
    "Live without outsourcing judgment to a final answer.|不把判断寄托于终极答案。",
    "Roark retains authorship of his design.|洛克保有设计主导权。",
    "An inner compulsion can defeat self-rule.|内在强迫也会侵蚀自主。",
  ),
  interest: readings(
    "Attention to form can suspend personal craving.|专注形式可暂停私欲。",
    "An absorbing pursuit can train a drive.|全神贯注的追求可以锻炼冲动。",
    "Observing a pond can be its own reason.|观察池塘本身就值得。",
    "An experience needs no eternal warrant.|体验无须永恒的保证。",
    "Building matters to Roark before approval.|对洛克而言，建造先于赞许。",
    "The pull of painting outlasts applause.|绘画的吸引力不依赖掌声。",
  ),
  individualism: readings(
    "Compassion unsettles the boundary of self.|同情动摇自我边界。",
    "Singularity may resist herd valuations.|独特性可以抵抗群体评价。",
    "Conscience may require public dissent.|良知可能要求公开异议。",
    "Private revolt raises a question of solidarity.|个人反抗引出团结问题。",
    "Roark will not let a committee dictate form.|洛克不让委员会决定形式。",
    "Strickland tests the harm of radical self-priority.|思特里克兰德呈现极端自我优先的危害。",
  ),
  solitude: readings(
    "Distance can quiet competition yet leave desire intact.|独处可减轻竞争，欲望仍在。",
    "Withdrawal can prepare a return with new values.|退隐可能为带着新价值回归做准备。",
    "Solitude makes a different kind of company audible.|独处使另一种陪伴可感。",
    "Isolation alone cannot resolve the absurd.|隔离本身无法消解荒诞。",
    "Roark works alone yet depends on collaborators.|洛克独自工作，也依靠合作者。",
    "Distance hides costs borne by those left behind.|距离掩盖了被留下之人的代价。",
  ),
  uncertainty: readings(
    "Uncertain satisfaction renews striving.|满足的不确定性延续追逐。",
    "Experiment risks the loss of a familiar identity.|试验可能失去熟悉的身份。",
    "Test a way of life before accepting its costs.|先试验一种生活，再接受其成本。",
    "Live with an unanswered demand for clarity.|与未获回应的清晰诉求共处。",
    "Roark accepts commercial risk over compromise.|洛克宁可承担商业风险也不妥协。",
    "Later fame colours judgment of an uncertain gamble.|后来的名声影响对当初冒险的评判。",
  ),
  achievement: readings(
    "Success may merely reset the cycle of lack.|成功可能重启匮乏循环。",
    "Overcoming an old standard can matter without witnesses.|超越旧标准即使无人见证也有价值。",
    "Time recovered may count more than output.|收回的时间可能比产出更重要。",
    "An unfinished task can still be lived fully.|未完成的任务仍可充分体验。",
    "The building stands independently of praise.|建筑的价值独立于赞美。",
    "The final mural tests the value of unseen art.|最后的壁画考验无人看见的艺术价值。",
  ),
  society: readings(
    "Common vulnerability grounds concern beyond self.|共同脆弱性使关怀超越自身。",
    "A culture can cultivate excellence or suppress difference.|文化可以培养卓越，也能压抑差异。",
    "The cabin remained connected to the village.|小屋仍与村庄相连。",
    "Shared limits can invite solidarity.|共同的限度可以促成团结。",
    "Voluntary exchange links independent creators.|自愿交换连接独立创造者。",
    "The artist relies on care he fails to return.|艺术家依赖他未曾回报的照料。",
  ),
};
