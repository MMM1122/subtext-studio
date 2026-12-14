import { additions, reviewQuestions } from "../personal/framework";
export const originalPropositions = [
  ["Believing that suffering has meaning does not necessarily make it worth enduring.", "相信痛苦有意义，并不必然使它值得忍受。"],
  [
    "An activity should not be classified as suffering solely because it requires substantial effort or because society perceives it as painful.",
    "不能仅因活动费力或社会认为它痛苦，就把它归为痛苦。",
  ],
  [
    "An individual voluntarily pursuing a difficult activity may be seeking discovery rather than suffering.",
    "主动选择困难活动的人可能在追求发现，而非痛苦。",
  ],
  ["Intrinsic interest, meaning, and autonomy are distinct dimensions of motivation.", "内在兴趣、意义与自主性是不同的动机维度。"],
  ["Interest may change how difficulty is experienced.", "兴趣可能改变人体验困难的方式。"],
  ["Whether suffering exists and whether it is worth enduring are separate questions.", "痛苦是否存在与它是否值得承受，是两个问题。"],
] as const;
export const propositions = [...originalPropositions, ...additions];
export const critiques = [
  [
    propositions[0],
    [
      "A painful rehabilitation can serve a chosen aim. What if a gentler route is equally effective?",
      "痛苦的康复可能服务于自选目标。如果温和的方法同样有效呢？",
    ],
  ],
  [
    ["Meaning alone cannot establish whether suffering is worth pursuing.", "仅凭意义无法确定痛苦是否值得追求。"],
    [
      "A vow might make endurance constitutive of a practice. Whose values make the vow binding?",
      "誓言可能使忍耐成为实践的一部分。谁的价值使誓言有约束力？",
    ],
  ],
  [
    ["Examine intrinsic interest and autonomous motivation independently.", "应分别考察内在兴趣与自主动机。"],
    [
      "An uninteresting duty can be freely endorsed. Interest and choice may also change together.",
      "人可能自愿承担无趣的责任。兴趣和选择也可能共同变化。",
    ],
  ],
  [
    propositions[2],
    [
      "If discovery is guaranteed either way, a harder route may still test mastery.",
      "若两条路都能保证发现，难路仍可能检验掌握程度。",
    ],
  ],
  [
    ["An experience called suffering by observers may feel different to its subject.", "旁人称之为痛苦的经历，当事人未必觉得痛苦。"],
    [
      "A smiling solver might conceal distress. Compare reports privately and over time.",
      "微笑的解题者可能掩饰痛苦。私下多次询问，比较报告。",
    ],
  ],
  [
    ["Difficulty, effort, cognitive load and suffering are distinct.", "困难、努力、认知负荷与痛苦互不等同。"],
    ["Easy repetition can be unbearable. Prior training may also mask effort.", "简单重复也可能难以忍受。训练也可能使努力不明显。"],
  ],
  [
    ["Define suffering before asking what it means.", "在追问意义之前先定义痛苦。"],
    [
      "A narrow definition may exclude unfamiliar experiences. Let contrary cases revise it.",
      "狭窄定义可能排除陌生体验。用反例修订定义。",
    ],
  ],
  [
    [
      "Intrinsic interest may turn otherwise aversive difficulty into enjoyable exploration.",
      "内在兴趣可能使原本令人厌恶的困难成为愉快探索。",
    ],
    [
      "Absorption may coexist with distress. Better preparation could explain both interest and enjoyment.",
      "投入与痛苦可能并存。更充分的准备或许同时解释兴趣与愉悦。",
    ],
  ],
] as const;
const originalQuestions = [
  ["Does task difficulty independently predict subjective suffering?", "任务难度能否独立预测主观痛苦？"],
  ["Does meaning reduce suffering or increase willingness to endure it?", "意义减轻痛苦，还是提高忍受意愿？"],
  ["Does intrinsic interest alter the experience of cognitive effort?", "内在兴趣是否改变认知努力的体验？"],
  ["Can enjoyment and suffering coexist?", "愉悦与痛苦能否共存？"],
  ["Does autonomy moderate the link between difficulty and suffering?", "自主性会调节难度与痛苦的关系吗？"],
  ["Can identical persistence arise from different motives?", "相同的坚持行为能否源于不同动机？"],
  ["Can people prefer difficulty without valuing suffering?", "人能偏好困难而不看重痛苦吗？"],
  ["Does a social label of suffering influence individual appraisal?", "社会对痛苦的标签会影响个人评价吗？"],
  ["Can curiosity motivate without external reward?", "没有外在奖励，好奇心足以激励行动吗？"],
  ["When does meaning justify unnecessary suffering in people’s eyes?", "在何种条件下，人们用意义为不必要的痛苦辩护？"],
] as const;
export const questions = [...originalQuestions, ...reviewQuestions];
export const meta = [
  ["Who defines suffering?", "谁定义痛苦？"],
  ["Who determines whether suffering has meaning?", "谁判定痛苦有没有意义？"],
  ["Who decides whether suffering is worth enduring?", "谁决定痛苦值不值得承受？"],
  ["Can imposed meaning become internalized?", "强加的意义会被内化吗？"],
  ["Is my motivation intrinsic, autonomous, or externally controlled?", "动机来自兴趣、自主选择，还是外界控制？"],
  ["Am I questioning the correct problem?", "我在质疑正确的问题吗？"],
  ["Am I confusing the task with the experience of performing it?", "我是否混淆了任务属性和执行任务的体验？"],
] as const;
