import { FRAMEWORK_IDS, type DebateTopic, type Stance, type L } from "../types";
import { l } from "../content/l";
import { MATRIX } from "../content/matrix";
import { FRAMEWORKS } from "../content/frameworks";

type Reading = [Stance, L, L];
function topic(
  id: "peace" | "achievement" | "interest",
  question: L,
  unresolved: L,
  readings: Record<(typeof FRAMEWORK_IDS)[number], Reading>,
): DebateTopic {
  const positions = Object.fromEntries(
    FRAMEWORK_IDS.map((key) => {
      const [stance, position, rebuttal] = readings[key];
      return [key, { stance, position, rebuttal, argument: MATRIX[id][key].text, assumptions: FRAMEWORKS[key].assumptions[0] }];
    }),
  ) as DebateTopic["positions"];
  return { id, question, unresolved, positions };
}
export const researchDebates = [
  topic(
    "peace",
    l("Is happiness more valuable than peacefulness?", "幸福比平静更有价值吗？"),
    l("Should the answer change when tranquillity becomes indifference?", "当安宁变成冷漠时，答案会改变吗？"),
    {
      schopenhauer: [
        "denies",
        l("Relief from wanting is more stable than another fulfilled wish.", "摆脱欲求比再次如愿更稳定。"),
        l("Peace can leave room for compassion without renewing rivalry.", "平静容得下同情，无需重启竞争。"),
      ],
      nietzsche: [
        "qualified",
        l("Joy in overcoming may merit the loss of calm.", "超越的快乐或许值得失去安宁。"),
        l("Rest can serve a larger affirmation of life.", "休息可以服务于更广泛的生命肯定。"),
      ],
      thoreau: [
        "qualified",
        l("Attentive stillness may already be a kind of happiness.", "专注的宁静本身就可能是幸福。"),
        l("Experiment with fewer demands before treating calm as withdrawal.", "先试着减少需求，再判断平静是否意味着退缩。"),
      ],
      camus: [
        "qualified",
        l("Lucid happiness matters more than a consoling illusion.", "清醒的幸福胜过安慰性的幻觉。"),
        l("Lucidity need not rule out moments of repose.", "清醒也容许片刻安宁。"),
      ],
      rand: [
        "affirms",
        l("Roark’s satisfaction in building outweighs the comfort of compliance.", "对洛克而言，建造的满足胜于顺从的舒适。"),
        l("Restoring one’s strength can sustain productive happiness.", "恢复精力可以延续创造的快乐。"),
      ],
      maugham: [
        "qualified",
        l("The novel leaves open whether intense creation brings its maker happiness.", "小说没有确定强烈的创作是否带来幸福。"),
        l("The artist’s intensity tells us little about the peace lost by others.", "艺术家的激情难以说明他人失去的安宁。"),
      ],
    },
  ),
  topic(
    "achievement",
    l("Is achievement valuable independently of recognition?", "成就的价值独立于认可吗？"),
    l(
      "When standards are learned socially, what would entirely private success mean?",
      "当标准源自社会学习，完全私人的成功意味着什么？",
    ),
    {
      schopenhauer: [
        "qualified",
        l("Private success still risks renewing desire.", "私下的成功仍可能重燃欲望。"),
        l("Freedom from comparison can be valuable even when satisfaction fades.", "即使满足消退，免于比较仍有价值。"),
      ],
      nietzsche: [
        "affirms",
        l("A changed capacity may exceed the standards of the audience.", "新的能力可能超出观众的标准。"),
        l("Learning from a rival need not make applause the goal.", "向对手学习无需以掌声为目的。"),
      ],
      thoreau: [
        "affirms",
        l("Winning back one’s day matters even in obscurity.", "收回自己的一天，即使默默无闻也值得。"),
        l("A private experiment can eventually instruct a community.", "个人试验最终也可能启迪群体。"),
      ],
      camus: [
        "qualified",
        l("Recognition cannot supply a final justification for a task.", "认可无法给任务提供终极理由。"),
        l("Sharing the work can matter without making fame its measure.", "分享劳动可以有意义，无须用名声衡量。"),
      ],
      rand: [
        "affirms",
        l("Roark tests a design against its purpose before asking who admires it.", "洛克先按用途检验设计，再考虑谁欣赏它。"),
        l("A client’s needs and public praise are different tests.", "客户需求与公众称赞是不同的检验。"),
      ],
      maugham: [
        "qualified",
        l("The novel invites us to imagine a masterpiece lost to all viewers.", "小说让我们想象无人得见的杰作。"),
        l("Even a masterpiece cannot settle the artist’s debts to others.", "即使是杰作也无法偿清艺术家对他人的亏欠。"),
      ],
    },
  ),
  topic(
    "interest",
    l("Is intrinsic interest sufficient to justify an activity?", "内在兴趣足以证明活动合理吗？"),
    l("Whose interests and forgone alternatives must enter the justification?", "论证时应考虑谁的利益和哪些被放弃的选择？"),
    {
      schopenhauer: [
        "denies",
        l("Fascination can sustain the very craving one hopes to escape.", "迷恋可能延续人想摆脱的欲求。"),
        l("Consider whether attention quiets grasping or intensifies it.", "要看专注是平息还是加剧执取。"),
      ],
      nietzsche: [
        "qualified",
        l("An interest earns weight through the powers it cultivates.", "兴趣的分量来自它培养的能力。"),
        l("An initially playful experiment can develop into discipline.", "起初的游戏可以发展为自律。"),
      ],
      thoreau: [
        "affirms",
        l("Watching the seasons needs no commercial return to justify the time.", "观察四季无需商业回报就值得花时间。"),
        l("A sufficient personal reason need not cancel duties to neighbours.", "充分的个人理由不必取消对邻人的义务。"),
      ],
      camus: [
        "qualified",
        l("Curiosity can sustain action without an ultimate purpose.", "好奇心可以在没有终极目的时支持行动。"),
        l("A reason to begin still leaves the costs to others open to scrutiny.", "开始的理由仍需接受对他人代价的审视。"),
      ],
      rand: [
        "denies",
        l("Roark’s passion is answerable to the structure he builds.", "洛克的激情须对建筑结构负责。"),
        l("Enjoying a design does not certify that it will stand.", "喜欢设计不保证建筑能屹立。"),
      ],
      maugham: [
        "denies",
        l(
          "Strickland’s absorption explains choices without excusing their costs.",
          "思特里克兰德的沉迷可以解释选择，却无法免除代价。",
        ),
        l("Admiring the work need not excuse neglect.", "欣赏作品不必宽恕疏忽。"),
      ],
    },
  ),
];
