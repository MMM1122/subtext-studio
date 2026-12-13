import { FRAMEWORK_IDS, type DebatePosition, type DebateTopic, type Stance } from "../types";
import { DEBATE_EXTRA, NEW_TOPICS, QUESTION_V2, STANCE_V2 } from "./debates-v2";
import { l } from "./l";

type Pair = [string, string];
const p = (stance: Stance, position: Pair, assumptions: Pair, argument: Pair, rebuttal: Pair): DebatePosition => ({
  stance,
  position: l(...position),
  assumptions: l(...assumptions),
  argument: l(...argument),
  rebuttal: l(...rebuttal),
});

/**
 * Structured debate positions. These are original reconstructions of how each
 * framework could answer — not quotations and not historical dialogue.
 */
const BASE_TOPICS: DebateTopic[] = [
  {
    id: "suffering-growth",
    question: l("Is suffering necessary for growth?", "苦难是成长的必要条件吗？"),
    unresolved: l(
      "Whether growth that follows suffering is caused by it, or happens in spite of it — and whether anyone may impose suffering for the sake of growth.",
      "苦难之后的成长，究竟是由苦难引起的，还是尽管有苦难仍然发生——以及是否有人可以为了成长而施加苦难。",
    ),
    positions: {
      schopenhauer: p(
        "qualified",
        ["Suffering does not produce growth in the ordinary sense, but deep suffering can break the will's grip and lead to insight and resignation.", "苦难并不带来通常意义上的成长，但深重的苦难可以打破意志的控制，引向洞见与顺从。"],
        ["Suffering is essential to willing; insight is the only real transformation.", "苦难是意欲的本质；洞见是唯一真正的转变。"],
        ["Those who turn from the will often do so after great suffering, which reveals the vanity of striving.", "那些背离意志的人往往是在巨大苦难之后，这苦难揭示了努力的虚妄。"],
        ["Growth as achievement is just more willing; the only change worth the name is the quieting of desire.", "作为成就的成长只是更多的意欲；唯一配称为改变的，是欲望的平息。"],
      ),
      nietzsche: p(
        "affirms",
        ["Great suffering is the discipline that has created every elevation of humanity.", "巨大的苦难是造就人类一切提升的磨砺。"],
        ["Strength is shown in what one can bear and transform.", "力量体现在一个人能承受并转化什么。"],
        ["Comfort produces the 'last man'; overcoming resistance is how a type becomes stronger.", "安逸造就“末人”；克服阻力是一种类型变得更强的方式。"],
        ["Not all suffering ennobles; what matters is the interpretation and response, which suffering makes possible.", "并非所有苦难都使人高贵；重要的是诠释与回应，而苦难使之成为可能。"],
      ),
      thoreau: p(
        "denies",
        ["Growth comes from deliberate living and attention, not from suffering as such.", "成长来自审慎的生活与专注，而非苦难本身。"],
        ["Much suffering is self-inflicted through conformity and excess.", "许多苦难是因从众与过度而自找的。"],
        ["Simplicity and nature awaken a person; hardship chosen deliberately differs from misery endured.", "简朴与自然唤醒人；主动选择的艰苦不同于被迫忍受的痛苦。"],
        ["Voluntary hardship can teach, but that is discipline, not suffering for its own sake.", "自愿的艰苦可以教人，但那是磨练，而非为受苦而受苦。"],
      ),
      camus: p(
        "qualified",
        ["Suffering need not be justified as a means to growth; lucidity in the face of it is what matters.", "苦难不必被辩护为成长的手段；在它面前保持清醒才是重要的。"],
        ["There is no plan that redeems suffering.", "没有任何计划能救赎苦难。"],
        ["To call suffering necessary for growth is a quiet form of hope that gives it a hidden purpose.", "把苦难称为成长的必要条件，是一种隐蔽的希望，赋予它一个隐藏的目的。"],
        ["One can be transformed by confronting suffering without claiming it was needed.", "人可以因直面苦难而转变，而无需宣称苦难是必要的。"],
      ),
      rand: p(
        "denies",
        ["Suffering is not a virtue or a requirement; growth comes from pursuing values through reason.", "苦难既非美德也非必要条件；成长来自通过理性追求价值。"],
        ["Life, not pain, is the standard of value.", "价值的标准是生命，而非痛苦。"],
        ["Glorifying suffering is a hallmark of the morality of sacrifice that Rand opposes.", "美化苦难正是兰德所反对的牺牲道德的标志。"],
        ["Obstacles may be met on the way to achievement, but they are incidental, not the source of worth.", "在通往成就的路上可能遇到障碍，但它们是附带的，而非价值的来源。"],
      ),
      maugham: p(
        "qualified",
        ["The novel suggests great work may come through hardship and isolation, but leaves open whether it required the suffering of others.", "小说暗示伟大的作品可能来自艰难与孤独，但没有回答它是否需要他人的苦难。"],
        ["Genius is enigmatic; its conditions cannot be read off a life.", "天才是神秘的；它的条件无法从一个人的生平中读出。"],
        ["Strickland's privation in Paris and Tahiti accompanies his artistic breakthrough (narrative interpretation).", "斯特里克兰在巴黎与塔希提的困顿伴随着他的艺术突破（叙事诠释）。"],
        ["Correlation in one fictional life is not necessity; the narrator himself cannot explain the link.", "一个虚构人生中的相关并非必然；叙述者本人也无法解释其中的联系。"],
      ),
    },
  },
  {
    id: "desire-pain",
    question: l("Is desire inherently painful?", "欲望本质上是痛苦的吗？"),
    unresolved: l(
      "Whether wanting can be enjoyable in itself (anticipation, play), or whether every desire is felt as a lack.",
      "欲求本身是否可以令人愉悦（期待、游戏），还是每一个欲望都被感受为匮乏。",
    ),
    positions: {
      schopenhauer: p(
        "affirms",
        ["Yes: all desire is lack, and lack is suffering.", "是的：一切欲望都是匮乏，而匮乏就是痛苦。"],
        ["Pleasure is merely the removal of a pain.", "快乐只是痛苦的解除。"],
        ["Each satisfied desire is replaced by another, or by boredom.", "每一个被满足的欲望都会被另一个欲望或无聊所取代。"],
        ["Apparent enjoyment of wanting is just the hope of relief, still grounded in lack.", "看似享受欲求，其实只是对解脱的希望，仍以匮乏为根基。"],
      ),
      nietzsche: p(
        "denies",
        ["Desire and drive are the very stuff of vitality; tension can be joyful.", "欲望与冲动正是生命力的实质；张力可以是喜悦的。"],
        ["Life is will to power, which seeks resistance.", "生命是权力意志，它寻求阻力。"],
        ["Feeling resistance and overcoming it is pleasure; a life without desire would be decline.", "感到阻力并克服它就是快乐；没有欲望的人生是衰退。"],
        ["Schopenhauer mistakes the pain inside striving for the meaning of striving.", "叔本华把努力中的痛苦误当作努力的意义。"],
      ),
      thoreau: p(
        "qualified",
        ["Superfluous desire is painful and enslaving; simple desires can be met freely.", "多余的欲望是痛苦且使人受奴役的；简单的欲望可以自由地得到满足。"],
        ["Most wants are conventional rather than necessary.", "大多数欲求是约定俗成而非必需的。"],
        ["Reducing wants removes the labour and anxiety that pursuing them demands.", "减少欲求就能免去追逐它们所需的劳作与焦虑。"],
        ["The fault is not desire as such but desire multiplied by custom and commerce.", "问题不在欲望本身，而在被习俗与商业放大的欲望。"],
      ),
      camus: p(
        "qualified",
        ["The desire for meaning is painful because unsatisfiable, yet it should not be abandoned.", "对意义的渴望之所以痛苦，是因为它无法被满足，但人不应放弃它。"],
        ["The absurd needs both the longing and the silent world.", "荒诞需要渴望与沉默的世界二者共存。"],
        ["Eliminating desire would end lucidity; living with it is revolt.", "消灭欲望就会终结清醒；与之共处就是反抗。"],
        ["Desire for the world's sensual presence can also be joyous.", "对世界感官性存在的渴望也可以是喜悦的。"],
      ),
      rand: p(
        "denies",
        ["Rational desire for one's values is healthy and the engine of achievement.", "对自身价值的理性渴望是健康的，是成就的动力。"],
        ["Values are objective and achievable.", "价值是客观的、可以实现的。"],
        ["Pursuing and attaining values produces happiness, not mere relief.", "追求并实现价值带来幸福，而不只是解脱。"],
        ["Desire is painful only when irrational or contradictory.", "只有当欲望非理性或自相矛盾时，它才是痛苦的。"],
      ),
      maugham: p(
        "qualified",
        ["Strickland's single desire torments him yet he would not be without it (character).", "斯特里克兰那唯一的欲望折磨着他，但他不愿失去它（人物）。"],
        ["The creative drive is a compulsion rather than a choice.", "创作冲动是一种强迫而非选择。"],
        ["The narrator presents his desire as possession that brings both agony and purpose.", "叙述者把他的欲望呈现为一种附身，带来痛苦也带来目的。"],
        ["Pain and fulfilment may be inseparable in such a desire.", "在这样的欲望中，痛苦与满足或许密不可分。"],
      ),
    },
  },
  {
    id: "solitude-freedom",
    question: l("Is solitude necessary for freedom?", "独处是自由的必要条件吗？"),
    unresolved: l(
      "Whether freedom is primarily inner (independence of mind) or relational (being free with others), and how much solitude each requires.",
      "自由首先是内在的（心灵独立）还是关系性的（与他人一起自由），以及各自需要多少独处。",
    ),
    positions: {
      schopenhauer: p(
        "affirms",
        ["Solitude spares one from others' wills and opinions and is the condition of independent thought.", "独处使人免受他人意志与舆论的干扰，是独立思考的条件。"],
        ["Society multiplies friction between competing wills.", "社会使相互竞争的意志之间的摩擦成倍增加。"],
        ["The more one has within oneself, the less one needs others.", "一个人内在拥有的越多，对他人的需要就越少。"],
        ["Compassion still binds us to others, but freedom of mind is found apart.", "同情仍将我们与他人相连，但心灵的自由在独处中获得。"],
      ),
      nietzsche: p(
        "qualified",
        ["Periods of solitude protect the free spirit from the herd, but friendship and rivalry are also needed.", "阶段性的独处保护自由精神免受群畜影响，但友谊与竞争同样必要。"],
        ["The herd pulls individuals toward conformity.", "群畜把个体拉向从众。"],
        ["Zarathustra withdraws to the mountain and returns to share his wisdom (literary).", "查拉图斯特拉退隐山中，又下山分享智慧（文学人物）。"],
        ["Solitude is a means of self-creation, not an end.", "独处是自我创造的手段，而非目的。"],
      ),
      thoreau: p(
        "qualified",
        ["Solitude helps awaken and simplify, but Walden was never total isolation.", "独处有助于觉醒与简化，但瓦尔登从来不是完全的隔绝。"],
        ["Nature is good company; society is often too cheap and frequent.", "自然是好的陪伴；社交往往过于廉价与频繁。"],
        ["Time alone allows one to hear one's own conscience.", "独处的时间让人听到自己的良知。"],
        ["Freedom also requires action in society, as his resistance to the poll tax shows.", "自由也需要在社会中行动，正如他抗拒人头税所表明的。"],
      ),
      camus: p(
        "denies",
        ["Freedom lies in lucidity and revolt, which can be lived among others; later, revolt implies solidarity.", "自由在于清醒与反抗，而这可以在人群中实现；后来，反抗意味着团结。"],
        ["The absurd is a shared human condition.", "荒诞是人类共同的处境。"],
        ["Recognising the absurd in others creates common ground rather than isolation.", "在他人身上认出荒诞，会创造共同基础而非孤立。"],
        ["Moments of solitude may sharpen lucidity, but they are not its condition.", "独处的时刻或许能加深清醒，但它们并非清醒的条件。"],
      ),
      rand: p(
        "denies",
        ["Freedom is independence of judgment, compatible with voluntary relationships and trade.", "自由是判断的独立，与自愿的关系和交易相容。"],
        ["The danger is dependence on others' minds, not their presence.", "危险在于依赖他人的头脑，而非他人在场。"],
        ["Roark works with clients and friends while never subordinating his judgment (character).", "洛克与客户和朋友合作，却从不让自己的判断屈从于人（人物）。"],
        ["Isolation is not independence; a second-hander can be alone and still live through others.", "孤立不等于独立；一个二手者即使独处，也依然通过他人而活。"],
      ),
      maugham: p(
        "affirms",
        ["Strickland seeks freedom by cutting ties, and finds his art in remoteness (character).", "斯特里克兰通过斩断联系寻求自由，并在偏远之地找到了他的艺术（人物）。"],
        ["Obligations are chains on the creative compulsion.", "责任是束缚创作冲动的锁链。"],
        ["Only away from London, Paris society and family does his vision mature.", "只有远离伦敦、巴黎社交圈与家庭，他的视野才得以成熟。"],
        ["Yet in Tahiti he lives with Ata, who sustains him; the novel complicates pure solitude.", "然而在塔希提，他与照顾他的爱塔生活在一起；小说使“纯粹的独处”变得复杂。"],
      ),
    },
  },
  {
    id: "ambition-peace",
    question: l("Can ambition coexist with inner peace?", "雄心能与内心的平静共存吗？"),
    unresolved: l(
      "Whether peace is the absence of striving or a quality of how one strives.",
      "平静是没有努力，还是努力的一种品质。",
    ),
    positions: {
      schopenhauer: p(
        "denies",
        ["Ambition is intensified willing and therefore opposed to peace.", "雄心是被强化的意欲，因而与平静相对立。"],
        ["Peace comes only from quieting the will.", "平静只来自意志的平息。"],
        ["Each ambition achieved gives way to the next; restlessness is structural.", "每实现一个雄心，就会让位于下一个；不安是结构性的。"],
        ["Contemplative work done without regard for reward approaches peace, but that is no longer ambition.", "不计回报地进行静观式工作接近平静，但那已不再是雄心。"],
      ),
      nietzsche: p(
        "qualified",
        ["The highest ambition is self-overcoming, and its peace is the serenity of strength, not rest.", "最高的雄心是自我超越，它的平静是力量的从容，而非休息。"],
        ["Life seeks growth; complacency is decline.", "生命寻求成长；自满即衰退。"],
        ["Amor fati allows striving without resentment of what is.", "爱命运使人能够努力而不怨恨现状。"],
        ["Ambition for status is herd-like; ambition to create is compatible with joy.", "对地位的雄心是群畜式的；创造的雄心与喜悦相容。"],
      ),
      thoreau: p(
        "qualified",
        ["Ambition for wealth disturbs peace; ambition to live well and see clearly supports it.", "对财富的雄心扰乱平静；想要过好生活、看清事物的雄心则支持平静。"],
        ["Most ambition is borrowed from society.", "多数雄心是从社会借来的。"],
        ["Redirecting ambition to inner goals frees time and attention.", "把雄心转向内在目标能释放时间与注意力。"],
        ["He himself was ambitious as a writer; the question is what ambition costs.", "他本人作为作家也有雄心；问题在于雄心的代价。"],
      ),
      camus: p(
        "affirms",
        ["One can strive fully knowing it leads nowhere ultimate, as Sisyphus pushes his rock.", "人可以在明知没有终极归宿的情况下全力以赴，正如西西弗推石。"],
        ["Peace does not require a guaranteed outcome.", "平静不需要有保证的结果。"],
        ["Giving up hope in final success frees striving from anxiety.", "放弃对最终成功的希望，使努力摆脱焦虑。"],
        ["Ambition becomes absurd revolt rather than a bet on the future.", "雄心成为荒诞的反抗，而非对未来的押注。"],
      ),
      rand: p(
        "affirms",
        ["Ambition to achieve one's values is the source of self-esteem and serenity.", "实现自身价值的雄心是自尊与宁静的来源。"],
        ["Achievement and happiness are linked.", "成就与幸福相互关联。"],
        ["Roark is calm because his actions match his convictions (character).", "洛克之所以平静，是因为他的行动与信念一致（人物）。"],
        ["Turmoil comes from seeking others' approval, not from ambition itself.", "动荡来自寻求他人的认可，而非雄心本身。"],
      ),
      maugham: p(
        "qualified",
        ["Strickland has no worldly ambition but a consuming artistic drive; peace arrives, if at all, only at the end.", "斯特里克兰没有世俗的雄心，却有吞噬一切的艺术冲动；平静若有，也只在最后到来。"],
        ["Creative compulsion is not ordinary ambition.", "创作强迫不是寻常的雄心。"],
        ["His restlessness only eases in Tahiti, where he paints his final work.", "他的不安只有在塔希提才得以缓解，他在那里画出了最后的作品。"],
        ["The novel also presents Dr Abraham, who gives up a brilliant career for a quiet life — an alternative answer.", "小说还呈现了亚伯拉罕医生，他放弃光明的前程而选择平静的生活——这是另一种答案。"],
      ),
    },
  },
  {
    id: "purpose",
    question: l("Does life require a purpose?", "人生需要目的吗？"),
    unresolved: l(
      "Whether a life without an overarching purpose can still be coherent and worthwhile, or whether purpose is what makes it a single life.",
      "一个没有总体目的的人生能否依然融贯而有价值，还是说正是目的使它成为一个完整的人生。",
    ),
    positions: {
      schopenhauer: p(
        "denies",
        ["Life has no purpose; pursuing purposes is how the will keeps us striving.", "人生没有目的；追逐目的正是意志让我们不停努力的方式。"],
        ["The will is aimless.", "意志是无目的的。"],
        ["Each purpose achieved reveals itself as hollow.", "每一个实现的目的都暴露出它的空洞。"],
        ["Insight and compassion give life depth without being purposes in the ordinary sense.", "洞见与同情赋予人生深度，却并非通常意义上的目的。"],
      ),
      nietzsche: p(
        "qualified",
        ["No purpose is given, but humans need goals, and must create them.", "目的不是被给予的，但人需要目标，并且必须创造它们。"],
        ["Without goals, nihilism follows.", "没有目标，就会陷入虚无主义。"],
        ["Zarathustra offers the overhuman as a goal for humanity (literary).", "查拉图斯特拉把超人作为人类的目标提出（文学人物）。"],
        ["A created purpose is not less real for being created.", "被创造出来的目的并不因此而更不真实。"],
      ),
      thoreau: p(
        "affirms",
        ["Life should be lived deliberately toward what one truly values.", "人生应当朝着自己真正珍视的东西审慎地度过。"],
        ["Each person can discover higher laws.", "每个人都能发现更高的法则。"],
        ["Without deliberate aims, people drift into quiet resignation.", "没有审慎的目标，人们会漂向无声的屈从。"],
        ["The purpose need not be grand; it can be the quality of daily attention.", "目的不必宏大；它可以是日常专注的品质。"],
      ),
      camus: p(
        "denies",
        ["Life does not need a purpose to be worth living; it may be lived better without one.", "人生不需要目的也值得过；没有目的或许能活得更好。"],
        ["No ultimate purpose is available.", "终极目的是不可得的。"],
        ["Purposes chain us to the future; the absurd frees us for the present.", "目的把我们拴在未来；荒诞让我们为当下而自由。"],
        ["Living without purpose is not living without values: lucidity, revolt and passion remain.", "没有目的地生活，并非没有价值地生活：清醒、反抗与激情依然存在。"],
      ),
      rand: p(
        "affirms",
        ["A central productive purpose integrates a life and is necessary for happiness.", "一个核心的创造性目的整合人生，是幸福所必需的。"],
        ["Values must be chosen and pursued.", "价值必须被选择和追求。"],
        ["Roark's architecture organises his whole existence (character); Rand later states this as principle (author).", "洛克的建筑组织了他的整个存在（人物）；兰德后来把它作为原则阐述（作者）。"],
        ["Purposelessness leaves one dependent on others for direction.", "没有目的的人只能依赖他人来获得方向。"],
      ),
      maugham: p(
        "affirms",
        ["For Strickland, one purpose — to paint — overrides everything (character).", "对斯特里克兰而言，一个目的——画画——压倒一切（人物）。"],
        ["The purpose seizes him rather than being chosen.", "这个目的攫住了他，而非被他选择。"],
        ["His life only makes sense in relation to the work.", "他的人生只有联系到作品才有意义。"],
        ["The narrator wonders whether ordinary lives without such purpose are any less complete.", "叙述者思忖，没有这种目的的普通人生是否就不那么完整。"],
      ),
    },
  },
  {
    id: "creativity-sacrifice",
    question: l("Can creativity justify personal sacrifice?", "创造能否为个人牺牲辩护？"),
    unresolved: l(
      "Whose sacrifice is in question — the creator's own, or that of people who did not choose it — and whether success changes the answer.",
      "所讨论的是谁的牺牲——创造者自己的，还是那些并未选择它的人的——以及成功是否会改变答案。",
    ),
    positions: {
      schopenhauer: p(
        "qualified",
        ["Genius often lives at the cost of ordinary happiness, but art cannot justify cruelty; compassion is the moral measure.", "天才往往以寻常的幸福为代价，但艺术不能为残忍辩护；同情才是道德的尺度。"],
        ["Artistic genius is rare objectivity; morality rests on compassion.", "艺术天才是罕见的客观性；道德建立在同情之上。"],
        ["A genius may sacrifice personal comfort, but harming others is egoism.", "天才可以牺牲个人的舒适，但伤害他人是利己主义。"],
        ["The value of art does not cancel the moral worth of actions.", "艺术的价值并不能抵消行为的道德价值。"],
      ),
      nietzsche: p(
        "affirms",
        ["Creating values and works may demand hardness toward oneself and others.", "创造价值与作品可能要求对自己和他人都严酷。"],
        ["Higher types justify existence aesthetically.", "更高的类型以审美的方式为存在辩护。"],
        ["The world is justified only as an aesthetic phenomenon (an early Nietzschean theme).", "世界唯有作为审美现象才是正当的（尼采早期的主题）。"],
        ["Hardness toward oneself comes first; this is not a licence for casual cruelty.", "首先是对自己严酷；这并非随意残忍的许可证。"],
      ),
      thoreau: p(
        "qualified",
        ["Sacrificing comfort and wealth for meaningful work is wise; sacrificing conscience is not.", "为有意义的工作牺牲舒适与财富是明智的；牺牲良知则不然。"],
        ["Higher laws bind the creator too.", "更高的法则同样约束创造者。"],
        ["Simplicity frees time for creation without harming others.", "简朴为创造腾出时间，而不伤害他人。"],
        ["What is sacrificed should be one's own, not one's neighbour's.", "被牺牲的应是自己的，而非邻人的。"],
      ),
      camus: p(
        "qualified",
        ["Creation is a privileged absurd activity, but it guarantees nothing that could justify harming others.", "创造是一种特别的荒诞活动，但它无法保证任何足以为伤害他人辩护的东西。"],
        ["No work survives eternally; there is no final tribunal.", "没有作品能永恒存续；不存在最终的审判庭。"],
        ["Justifying sacrifice by future greatness is another form of hope.", "以未来的伟大为牺牲辩护，是另一种形式的希望。"],
        ["One may give one's own life to creation; imposing sacrifice on others contradicts later solidarity.", "人可以把自己的生命献给创造；把牺牲强加给他人则与后期的团结相矛盾。"],
      ),
      rand: p(
        "denies",
        ["Creation is the highest activity, but it neither requires sacrifice nor justifies sacrificing others.", "创造是最高的活动，但它既不需要牺牲，也不能为牺牲他人辩护。"],
        ["Pursuing one's values is not a sacrifice; sacrifice means giving up a greater value for a lesser.", "追求自身价值不是牺牲；牺牲意味着为较小的价值放弃较大的价值。"],
        ["Roark gives up money and fame but regards this as no sacrifice (character).", "洛克放弃了金钱与名声，却认为这不是牺牲（人物）。"],
        ["Critics point to the Cortlandt dynamiting as an instance where others bear costs.", "批评者指出科特兰爆破事件是他人承担代价的例子。"],
      ),
      maugham: p(
        "qualified",
        ["The novel dramatises the question without answering it: great work arises alongside real harm.", "小说戏剧化地呈现这一问题而不作答：伟大作品伴随真实的伤害而产生。"],
        ["Artistic value and moral value are different scales.", "艺术价值与道德价值是不同的尺度。"],
        ["Bernard Williams' moral luck argument shows justification may depend on success (interpretation).", "伯纳德·威廉斯的道德运气论证表明，正当性可能取决于成功（诠释）。"],
        ["Strickland's final murals are burned at his wish, unsettling any tidy justification by legacy.", "斯特里克兰最后的壁画按他的遗愿被烧毁，动摇了任何以遗产为依据的整齐辩护。"],
      ),
    },
  },
  {
    id: "independence-relationships",
    question: l("Is independence possible without social relationships?", "没有社会关系，独立是否可能？"),
    unresolved: l(
      "Whether the self is formed through relationships, so that independence is always a stance within them, or can exist prior to them.",
      "自我是否在关系中形成，因而独立总是关系中的一种姿态；还是说它可以先于关系而存在。",
    ),
    positions: {
      schopenhauer: p(
        "qualified",
        ["Intellectual independence is best achieved alone, but compassion reveals our underlying unity with others.", "理智上的独立最好在独处中获得，但同情揭示了我们与他人之间深层的统一。"],
        ["Individuality is ultimately appearance.", "个体性归根结底是现象。"],
        ["The separation that independence presupposes is, metaphysically, an illusion.", "独立所预设的分离，在形而上学上是一种幻象。"],
        ["Practical independence is still valuable for a thinker.", "对思想者来说，实际上的独立依然有价值。"],
      ),
      nietzsche: p(
        "qualified",
        ["Independence is for the few and is forged against and through others.", "独立属于少数人，是在与他人的对抗中、也是借助他人而锻造出来的。"],
        ["Values are formed in social contexts that must be overcome.", "价值形成于必须被克服的社会语境之中。"],
        ["Even the free spirit needs friends and enemies worthy of it.", "即便是自由精神，也需要配得上它的朋友与敌人。"],
        ["Total isolation would remove the resistance that independence needs.", "完全的隔绝会消除独立所需的阻力。"],
      ),
      thoreau: p(
        "qualified",
        ["Self-reliance is possible, but Walden itself depended on neighbours, land and community.", "自立是可能的，但瓦尔登本身就依赖于邻人、土地与社区。"],
        ["Independence is primarily of mind and conscience.", "独立首先是心灵与良知的独立。"],
        ["Reducing dependence on markets increases freedom.", "减少对市场的依赖能增加自由。"],
        ["Critics note the hidden supports behind the experiment.", "批评者指出了这场实验背后隐藏的支撑。"],
      ),
      camus: p(
        "denies",
        ["Lucid independence from false hopes, yes; independence from others, no — revolt discovers a shared condition.", "从虚假希望中清醒地独立，是的；脱离他人而独立，不——反抗发现了共同的处境。"],
        ["The absurd is universal.", "荒诞是普遍的。"],
        ["Revolt against injustice affirms a value shared with all who suffer it.", "反抗不义肯定了一种与所有受害者共享的价值。"],
        ["Freedom without others becomes indifference, which Camus distrusted.", "脱离他人的自由会变成冷漠，而加缪对此心存疑虑。"],
      ),
      rand: p(
        "affirms",
        ["Independence of judgment does not require isolation; it requires never subordinating one's mind.", "判断的独立不需要孤立；它要求永远不让自己的头脑屈从。"],
        ["Relationships should be voluntary trade among independent people.", "关系应当是独立的人之间的自愿交换。"],
        ["Roark's friendships (e.g. with Mallory, Wynand) rest on shared values, not need (character).", "洛克的友谊（如与马洛里、韦南德）建立在共同价值而非需要之上（人物）。"],
        ["Dependence, not relationship, is the enemy.", "敌人是依赖，而不是关系。"],
      ),
      maugham: p(
        "denies",
        ["Strickland claims independence, yet relies on Stroeve, Blanche and Ata throughout (narrative).", "斯特里克兰宣称独立，却始终依赖施特略夫、布兰奇与爱塔（叙事）。"],
        ["The novel exposes the dependence behind the myth of the solitary genius.", "小说揭示了孤独天才神话背后的依赖。"],
        ["Others feed, house and nurse him while he disdains them.", "他人供他吃住、照料他，而他却鄙视他们。"],
        ["His artistic vision may be independent even if his life is not.", "即便他的生活并不独立，他的艺术视野或许是独立的。"],
      ),
    },
  },
];

/** v1 topics merged with v2 rewordings, stance changes, definitions and limitations, plus three new topics. */
export const DEBATE_TOPICS: DebateTopic[] = [
  ...BASE_TOPICS.map((t) => ({
    ...t,
    question: QUESTION_V2[t.id]?.question ?? t.question,
    unresolved: QUESTION_V2[t.id]?.unresolved ?? t.unresolved,
    positions: Object.fromEntries(
      FRAMEWORK_IDS.map((f) => [f, { ...t.positions[f], stance: STANCE_V2[t.id]?.[f] ?? t.positions[f].stance, ...DEBATE_EXTRA[t.id]?.[f] }]),
    ) as DebateTopic["positions"],
  })),
  ...NEW_TOPICS,
];

export const DEBATE_BY_ID: Record<string, DebateTopic> = Object.fromEntries(DEBATE_TOPICS.map((d) => [d.id, d]));
