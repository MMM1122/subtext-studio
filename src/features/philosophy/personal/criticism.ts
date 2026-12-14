import type { Text } from "./framework";
// Editorial objections to the supplied claims. No change to personal status or notes.
function test(objection: Text, rival: Text, boundary: Text, revision: Text, question: number) {
  return { objection, rival, boundary, revision, question };
}
export const challenges = [
  test(
    ["Some promises are valuable precisely because keeping them is difficult.", "有些承诺的价值恰恰在于难以履行。"],
    ["Loyalty may explain endurance better than meaning.", "忠诚也许比意义更能解释忍耐。"],
    ["Compare a less painful way to keep the same promise.", "比较代价更小的履约方式。"],
    ["Specify which costs could defeat the reason to persist.", "哪些代价足以推翻坚持的理由？"],
    2,
  ),
  test(
    [
      "Observers may recognize exploitation that has become ordinary to the person involved.",
      "旁观者可能发现当事人已习以为常的剥削。",
    ],
    ["A person may conceal distress to retain a role.", "为了保住职位，人可能隐瞒痛苦。"],
    ["Distinguish reported distress from independently observable harm.", "区分主观痛苦与可独立观察的伤害。"],
    ["What separate evidence would justify concern?", "还需要什么证据才能支持担忧？"],
    8,
  ),
  test(
    [
      "When discovery is held fixed, someone may still choose pain as a test of character.",
      "即使发现相同，仍有人可能选择痛苦来考验品格。",
    ],
    ["Status, mastery or belonging can reward the harder route.", "地位、掌握感或归属感可能使困难路径更有吸引力。"],
    ["Equalize novelty, feedback and recognition.", "保持新奇感、反馈和认可相同。"],
    ["What would count against discovery as the motive?", "什么观察可以反驳发现这一动机？"],
    7,
  ),
  test(
    ["Endorsing a goal may itself give that goal interest and meaning.", "认可目标本身就可能赋予它兴趣与意义。"],
    ["One general sense of engagement may drive all three reports.", "三种报告也许都来自总体投入感。"],
    ["Compare an enjoyable assignment with a freely accepted dull duty.", "比较有趣的指定任务与自愿承担的无趣责任。"],
    ["Where can these concepts come apart in practice?", "实践中这些概念在哪里分离？"],
    5,
  ),
  test(
    ["Greater skill may make the task easier and more interesting simultaneously.", "更熟练可能同时降低难度并增添趣味。"],
    ["Prior success can change confidence and reported interest.", "以往成功可能改变自信与自报兴趣。"],
    ["Match prior performance and vary task framing.", "匹配以往表现，再改变任务表述。"],
    ["Which part of difficulty do you expect to change?", "你预期改变的是难度的哪一方面？"],
    3,
  ),
  test(
    ["A judgment of intolerability may be part of the suffering itself.", "难以忍受的判断本身可能构成痛苦。"],
    ["A later benefit may reshape the memory of pain.", "事后的收益可能重塑痛苦记忆。"],
    ["Separate immediate reports from retrospective judgments.", "分开记录即时体验和回顾判断。"],
    ["Could the two questions interact and remain distinct?", "两个问题能否既有区别又相互影响？"],
    4,
  ),
  test(
    ["A sole decision maker can impose risks on dependants who had no say.", "独自决策者可能把风险转给没有发言权的受养人。"],
    [
      "A demand for authority may express a need to escape coercion in one relationship.",
      "要求自主权也可能源于想摆脱某段关系中的控制。",
    ],
    ["Distinguish personal direction from shared resources or consent.", "区分个人方向、共同资源与他人同意。"],
    ["Where does final authority become a duty to negotiate?", "最终决定权从何处开始伴随协商义务？"],
    15,
  ),
  test(
    [
      "Excellence in a shared practice can depend on meeting standards one did not choose.",
      "参与共同实践时，卓越可能取决于自己没有选择的标准。",
    ],
    ["Relief from scrutiny can feel like fulfillment at first.", "摆脱审视的轻松最初可能像自我实现。"],
    ["Separate safety and craft standards from prestige conventions.", "区分安全标准、技艺标准与声望惯例。"],
    ["Which outside standards would you adopt on reflection?", "反思之后，你会采纳哪些外部标准？"],
    14,
  ),
  test(
    [
      "Institutions built around individual exit may leave care to those least able to leave.",
      "鼓励个人退出的制度可能把照护留给最难离开的人。",
    ],
    ["Generosity might be motivated by reputation.", "慷慨也可能源于声誉考虑。"],
    ["Test an anonymous act that costs time and brings no praise.", "考察耗时且无人称赞的匿名行动。"],
    ["What minimum concern is owed even to a stranger?", "即使对陌生人也应有怎样的基本关切？"],
    11,
  ),
  test(
    [
      "A novice often cannot care about a field until disciplined practice reveals its possibilities.",
      "初学者可能要经过严格训练才会看到一个领域的可能性并产生兴趣。",
    ],
    ["Access to mentors might explain the direction of growth.", "获得指导的机会也许更能解释成长方向。"],
    ["Compare beginning a pursuit with sustaining it.", "区分开始探索与持续投入。"],
    ["How much time should an unfamiliar field get?", "该给陌生领域多少尝试时间？"],
    16,
  ),
  test(
    ["Exhaustive comparison can use up the very opportunity being evaluated.", "穷尽式比较可能耗尽正在评估的机会。"],
    ["Analysis can become a way of postponing commitment.", "分析也可能成为推迟承诺的手段。"],
    ["A reversible trial and an irreversible commitment warrant different scrutiny.", "可逆试验与不可逆承诺值得不同程度的审视。"],
    ["Set a stopping rule for gathering evidence.", "为收集证据设定停止条件。"],
    20,
  ),
  test(
    ["Responsibility for every consequence would make luck determine blame.", "让人对一切后果负责，会使运气决定责备。"],
    ["The duty to repair may come from capacity to help even when fault is absent.", "即使没有过错，补救责任也可能来自帮助的能力。"],
    ["Separate foreseeability, control, causal contribution and repair.", "区分可预见性、控制、因果贡献与补救。"],
    ["Which consequences require repair without blame?", "哪些后果无需归咎，却需要补救？"],
    17,
  ),
  test(
    ["Even fair competition can frustrate another person’s deeply held ambitions.", "即便公平竞争也可能挫败他人珍视的志向。"],
    ["An objection may reflect loss of status or a genuine rights violation.", "反对可能源于地位损失，也可能源于权利受侵。"],
    ["Ask about consent, severity, avoidability and who carries risk.", "考察同意、严重程度、可避免性和风险承担者。"],
    ["How would you distinguish disappointment from wrongful harm?", "如何区分失望与不正当伤害？"],
    15,
  ),
  test(
    [
      "Social practices can create legitimate reliance before anyone explicitly agrees.",
      "在明确同意之前，社会实践就可能产生正当信赖。",
    ],
    ["Guilt can signal concern for someone or fear of disapproval.", "内疚可能源于关心他人，也可能源于害怕非议。"],
    ["Separate the historical source of a norm from its present justification.", "区分规范的历史来源及当下正当性。"],
    ["Whose reliance survives when social pressure is removed?", "去掉社会压力之后，谁的信赖依然存在？"],
    13,
  ),
  test(
    [
      "With basic needs at stake, refusing every morally costly option may itself harm dependants.",
      "当基本需要受到威胁时，拒绝所有有伦理代价的选项也可能伤及受养人。",
    ],
    ["An apparent principle may conceal a desire to keep one’s hands clean.", "表面上的原则也可能掩盖独善其身的愿望。"],
    ["Distinguish a veto from a burden that can be repaired with consent.", "区分不可越过的底线和可以经同意补救的负担。"],
    ["What must remain outside a calculation of benefit?", "哪些东西必须排除在收益计算之外？"],
    18,
  ),
  test(
    [
      "Uncertainty can be deeply unsettling when others’ livelihoods depend on success.",
      "当他人生计取决于成功时，不确定性可能令人极度不安。",
    ],
    ["What looks like peace might reflect security, exhaustion or disengagement.", "看似平静也可能源于保障、疲惫或抽离。"],
    ["Look for continued effort and care after a serious setback.", "观察重大挫折后是否仍然努力并关心他人。"],
    ["How could peace include grief, protest or a change of direction?", "平静如何容纳悲伤、抗议或转向？"],
    19,
  ),
];
