import type { Text } from "./framework";
import type { FrameworkId } from "../types";
function row(dimension: Text, roark: Text, strickland: Text, prompt: Text) {
  return { dimension, roark, strickland, prompt };
}
export const comparisons = [
  row(
    ["Individual autonomy", "个人自主性"],
    ["Roark refuses to let clients dictate a borrowed style.", "洛克拒绝按客户要求照搬风格。"],
    [
      "Strickland leaves a prescribed life. The force of his compulsion complicates the idea of self-rule.",
      "思特里克兰德离开既定生活。难以抵挡的冲动让自主问题变得复杂。",
    ],
    ["What distinguishes self-rule from being unable to stop?", "如何区分自主与无法停下？"],
  ),
  row(
    ["Intrinsic motivation", "内在动机"],
    ["The work of designing matters before anyone approves it.", "设计工作在获得认可之前就有价值。"],
    ["Painting persists without a ready audience or income.", "即使没有现成的观众或收入，他也继续绘画。"],
    ["Would interest survive an anonymous result?", "若成果匿名，兴趣还会持续吗？"],
  ),
  row(
    ["Creativity", "创造力"],
    ["A building must bring an original idea into contact with site, material and use.", "建筑让原创想法接受场地、材料和用途的检验。"],
    ["The narrator tries to make sense of an unfamiliar vision expressed in paint.", "叙述者试图理解画作表达的陌生视野。"],
    ["Does a public use change a creator’s obligations?", "公共用途会改变创作者的义务吗？"],
  ),
  row(
    ["Rationality", "理性"],
    [
      "Roark can give reasons connecting a design to its purpose. His confidence still invites scrutiny.",
      "洛克能说明设计与用途的联系。他的确信仍值得审视。",
    ],
    [
      "The narrator encounters a drive whose force exceeds Strickland’s willingness to explain it.",
      "叙述者看到强烈的驱力，思特里克兰德却不愿充分解释。",
    ],
    ["What evidence could make either reconsider?", "什么证据会使他们重新考虑？"],
  ),
  row(
    ["Artistic obsession", "艺术执念"],
    ["A refusal to compromise can protect a standard or make it immune to criticism.", "拒绝妥协可能保护标准，也可能使其免于批评。"],
    ["Painting appears almost compulsory, even when the costs accumulate.", "即使代价累积，绘画仍显得几乎无法抗拒。"],
    ["When does commitment narrow the capacity to choose?", "投入何时开始削弱选择的能力？"],
  ),
  row(
    ["Social recognition", "社会认可"],
    ["He turns down work rather than win approval through imitation.", "他放弃工作机会，不靠模仿赢得认可。"],
    [
      "Later acclaim shapes the narrator’s inquiry into a life lived largely without it.",
      "后来的声誉影响叙述者如何追索一段大多缺少认可的人生。",
    ],
    ["Would obscurity change your verdict?", "默默无闻会改变你的判断吗？"],
  ),
  row(
    ["Personal responsibility", "个人责任"],
    [
      "He takes authorship seriously. Exclusive control of a design leaves questions about shared stakes.",
      "他重视创作归属。设计的独占控制仍留下共同利益问题。",
    ],
    ["His departure leaves his wife and children to absorb a decision made without them.", "他离开后，妻儿承担了未曾参与的决定。"],
    ["Who relied on an earlier commitment?", "谁依赖先前的承诺？"],
  ),
  row(
    ["Treatment of other people", "对待他人"],
    [
      "Support for Mallory coexists with a deeply contested encounter with Dominique. Desire cannot establish consent.",
      "他支持马洛里，与多米尼克的相遇却极具争议。欲望无法证明同意。",
    ],
    [
      "He receives hospitality and care while showing little regard for the needs of those who offer it.",
      "他接受款待与照料，却很少顾及提供者的需要。",
    ],
    ["Whose account of the encounter is missing?", "缺少了哪一方对事件的叙述？"],
  ),
  row(
    ["Moral consequences", "道德后果"],
    ["A claim to creative integrity leaves the effects on other people open to judgment.", "诉诸创作完整性后，对他人的影响仍需评价。"],
    [
      "The narrator’s admiration for the paintings cannot restore abandoned relationships.",
      "叙述者对画作的欣赏无法恢复被抛弃的关系。",
    ],
    ["Which harms persist even if the work succeeds?", "即使作品成功，哪些伤害仍会存在？"],
  ),
  row(
    ["Personal sacrifice", "个人牺牲"],
    [
      "Loss of income can be a cost he chooses to bear to keep control of his work.",
      "为了保持创作主导权，收入损失可以是他选择承担的代价。",
    ],
    [
      "He accepts poverty, but some losses also fall on people who made no such choice.",
      "他接受贫困，一些损失也落在未作这种选择的人身上。",
    ],
    ["Which costs can a person volunteer to bear for someone else?", "哪些代价可以替别人自愿承担？"],
  ),
  row(
    ["Cost of pursuing a vision", "追求愿景的代价"],
    [
      "His vision limits which projects he can accept and raises the question of authority in collaborative work.",
      "他的愿景限制能接下的项目，也提出合作中的决定权问题。",
    ],
    [
      "The contrast between a celebrated body of work and private damage remains unresolved.",
      "广受赞誉的作品与私人生活中的伤害之间仍有张力。",
    ],
    ["What third path preserves the work while shifting less cost to others?", "怎样的第三条路既保留创作又少让他人承担代价？"],
  ),
];
export const lenses: { source: Exclude<FrameworkId, "rand" | "maugham">; name: Text; prompt: Text }[] = [
  {
    source: "nietzsche",
    name: ["Nietzsche", "尼采"],
    prompt: [
      "Which figure can revise his own values? Compare a chosen standard with obedience to a drive.",
      "谁能修正自己的价值？比较自选标准与服从冲动。",
    ],
  },
  {
    source: "schopenhauer",
    name: ["Schopenhauer", "叔本华"],
    prompt: [
      "Does making art briefly quiet striving, or does the demand to make it intensify striving? Who receives compassion?",
      "创作暂时平息欲求，还是使欲求更强？谁得到了同情？",
    ],
  },
  {
    source: "thoreau",
    name: ["Thoreau", "梭罗"],
    prompt: [
      "Who actually gains time by simplifying life, and whose labor makes that simplicity possible?",
      "谁通过简化生活得到时间？谁的劳动使之成为可能？",
    ],
  },
  {
    source: "camus",
    name: ["Camus", "加缪"],
    prompt: [
      "If lasting recognition never comes, could either continue lucidly without requiring a final justification?",
      "若持久的认可永不来临，谁能不依赖最终辩护而清醒地继续？",
    ],
  },
];
