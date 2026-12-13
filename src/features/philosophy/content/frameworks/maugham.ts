import type { Framework } from "../../types";
import { l } from "../l";

export const maugham: Framework = {
  id: "maugham",
  thinker: l("W. Somerset Maugham", "威廉·萨默塞特·毛姆"),
  works: l("The Moon and Sixpence", "《月亮与六便士》"),
  years: "1874–1965 · 1919",
  genre: "novel",
  color: "#6E5A7E",
  summary: l(
    "A novel narrated by a young writer about Charles Strickland, a London stockbroker who abandons his family in middle age to paint, harms those around him, and dies in Tahiti having created extraordinary work. It poses, without settling, whether creative genius can justify the costs it imposes.",
    "一部由一位年轻作家叙述的小说，讲述伦敦证券经纪人查尔斯·斯特里克兰在中年抛妻弃子去画画，伤害身边的人，最终在塔希提去世，留下非凡作品。它提出却不解决这样一个问题：创造性的天才能否为其强加给他人的代价辩护。",
  ),
  readingNote: l(
    "A novel with an unreliable, ironic narrator. Strickland's beliefs belong to a character; the narrator's judgments are his own and shift; Maugham's personal views are found elsewhere (e.g. The Summing Up, 1938). The novel was loosely inspired by Paul Gauguin but is fiction, not biography. It is in the public domain in the United States (Project Gutenberg #222).",
    "这是一部叙述者不可靠且带有反讽的小说。斯特里克兰的信念属于人物；叙述者的判断是他自己的，并且不断变化；毛姆本人的观点见于别处（如1938年的《总结》）。小说灵感部分来自保罗·高更，但它是虚构而非传记。此书在美国属于公有领域（古腾堡计划第222号）。",
  ),
  context: [
    l(
      "Published in 1919, just after the First World War, when the ideals and conventions of Edwardian respectability were under strain.",
      "出版于1919年，正值第一次世界大战刚结束，爱德华时代体面生活的理想与规范承受着压力。",
    ),
    l(
      "Maugham travelled to Tahiti in 1916–17 to research Gauguin's life; the novel transforms that material freely.",
      "毛姆于1916至1917年间前往塔希提考察高更的生平；小说对这些素材进行了自由的改造。",
    ),
    l(
      "The title is often explained as the contrast between reaching for an ideal (the moon) and attending to money and ordinary obligations (the sixpence).",
      "书名常被解释为追求理想（月亮）与关注金钱和日常责任（六便士）之间的对比。",
    ),
  ],
  problems: [
    l("Does artistic achievement justify cruelty and abandonment?", "艺术成就能否为残忍与抛弃辩护？"),
    l("Is the creative drive a form of freedom, or a kind of possession?", "创作冲动是一种自由，还是一种被附身？"),
    l("Can conventional morality judge exceptional or alien lives?", "传统道德能否评判非凡的或异质的人生？"),
    l("How much can we ever know about another person's inner life?", "我们究竟能对他人的内心生活了解多少？"),
  ],
  concepts: [
    {
      term: l("Creative compulsion", "创作的强迫"),
      definition: l(
        "The narrator presents Strickland as driven by a force he cannot resist, more possessed than choosing.",
        "叙述者把斯特里克兰描绘为被一种无法抗拒的力量驱使，与其说是选择，不如说是被附身。",
      ),
      voice: "narrator",
    },
    {
      term: l("Aesthetic absolutism", "审美绝对主义"),
      definition: l(
        "Strickland treats beauty and the work as the only things that matter, indifferent to comfort, fame and others' needs.",
        "斯特里克兰把美与作品视为唯一重要的东西，对舒适、名声和他人的需要漠不关心。",
      ),
      voice: "character",
    },
    {
      term: l("Convention and respectability", "惯例与体面"),
      definition: l(
        "The narrator ironically exposes the performances of middle-class respectability that judge Strickland.",
        "叙述者以反讽揭示评判斯特里克兰的中产阶级体面背后的表演性。",
      ),
      voice: "narrator",
    },
    {
      term: l("The cost borne by others", "由他人承担的代价"),
      definition: l(
        "The novel shows the costs of Strickland's freedom falling on others: his wife Amy, the painter Dirk Stroeve, and Blanche Stroeve.",
        "小说展示斯特里克兰的自由的代价落在他人身上：他的妻子艾米、画家德克·施特略夫，以及布兰奇·施特略夫。",
      ),
      voice: "interpretation",
    },
    {
      term: l("Moral luck", "道德运气"),
      definition: l(
        "Bernard Williams' term, illustrated with a Gauguin-like painter: whether such a choice is justified may depend on success, which is partly a matter of luck.",
        "伯纳德·威廉斯提出的术语，以一位类似高更的画家为例：这样的选择是否正当，可能取决于成功与否，而成功部分取决于运气。",
      ),
      voice: "interpretation",
    },
  ],
  assumptions: [
    l("Genius may be enigmatic and not fully explicable to observers.", "天才可能是神秘的，旁观者无法完全理解。"),
    l("Outsiders' knowledge of another's inner life is partial and coloured by their own position.", "局外人对他人内心生活的了解是片面的，并受其自身位置的影响。"),
    l("Respectable morality can be a social performance rather than a considered ethic.", "体面的道德可能是一种社会表演，而非经过深思的伦理。"),
  ],
  arguments: [
    {
      title: l("The novel's unresolved question", "小说悬而未决的问题"),
      premises: [
        l("Strickland's paintings are presented as great.", "斯特里克兰的画作被呈现为伟大的作品。"),
        l("They seem to arise only from his ruthless single-mindedness.", "它们似乎只能来自他冷酷的专一。"),
        l("That single-mindedness causes real harm to others.", "这种专一给他人造成了真实的伤害。"),
      ],
      conclusion: l(
        "The novel leaves open whether the value of the work outweighs the harm; the narrator oscillates between admiration and revulsion.",
        "小说没有回答作品的价值是否胜过所造成的伤害；叙述者在钦佩与厌恶之间摇摆。",
      ),
      voice: "interpretation",
    },
    {
      title: l("Moral luck applied (Bernard Williams)", "道德运气的应用（伯纳德·威廉斯）"),
      premises: [
        l("A painter abandons obligations to pursue art.", "一位画家抛弃责任去追求艺术。"),
        l("Whether he is later justified depends on whether he succeeds.", "他事后是否能被证明正当，取决于他是否成功。"),
        l("Success depends partly on factors outside his control.", "成功部分取决于他无法控制的因素。"),
      ],
      conclusion: l(
        "Moral justification may be hostage to luck, which challenges the idea that morality is immune to fortune.",
        "道德上的正当性可能受制于运气，这挑战了“道德不受命运影响”的观念。",
      ),
      voice: "interpretation",
    },
  ],
  views: {
    suffering: {
      text: l(
        "Strickland is indifferent to his own suffering and to the suffering he causes; the narrative nonetheless makes those costs visible.",
        "斯特里克兰对自身的苦难和他造成的苦难都漠不关心；但叙事仍让这些代价清晰可见。",
      ),
      voice: "character",
    },
    desire: {
      text: l("A single overwhelming desire to create displaces all ordinary desires.", "一种压倒一切的创作欲望取代了所有寻常的欲望。"),
      voice: "character",
    },
    happiness: {
      text: l(
        "Strickland disregards happiness; the narrator suggests he finds a kind of peace in Tahiti with Ata.",
        "斯特里克兰无视幸福；叙述者暗示他在塔希提与爱塔一起找到了某种宁静。",
      ),
      voice: "narrator",
    },
    freedom: {
      text: l(
        "Freedom from obligation, but also bondage to a compulsion: the novel blurs liberation and possession.",
        "摆脱了责任的自由，同时也是对一种强迫的屈从：小说模糊了解放与附身的界限。",
      ),
      voice: "interpretation",
    },
    meaning: {
      text: l("For Strickland, meaning lies solely in realising a vision of beauty.", "对斯特里克兰而言，意义只在于实现一种美的愿景。"),
      voice: "character",
    },
    society: {
      text: l(
        "Society's judgments are treated with irony, but the novel does not simply endorse Strickland's contempt for them.",
        "社会的评判被以反讽处理，但小说并不简单地认同斯特里克兰对它们的蔑视。",
      ),
      voice: "narrator",
    },
    creativity: {
      text: l("Creativity appears as a daemonic, impersonal force that uses the artist.", "创造力被呈现为一种魔性的、非个人的力量，它驱使着艺术家。"),
      voice: "narrator",
    },
  },
  tensions: [
    l(
      "The novel both romanticises the myth of the tortured genius and exposes its cruelty.",
      "小说既浪漫化了受折磨天才的神话，又揭露了它的残忍。",
    ),
    l(
      "Strickland's misogyny is the character's, but the narrator also makes sweeping remarks about women; readers debate how far irony distances Maugham from them.",
      "斯特里克兰的厌女属于人物，但叙述者也对女性有笼统的议论；读者对反讽在多大程度上使毛姆与之拉开距离存在争论。",
    ),
    l(
      "The real Gauguin's relationships with very young Tahitian girls complicate any celebration of the source myth.",
      "真实的高更与年幼塔希提少女的关系，使任何对这一原型神话的颂扬都变得复杂。",
    ),
  ],
  criticisms: [
    {
      source: l("Postcolonial readings", "后殖民解读"),
      text: l(
        "Tahiti functions as an exotic backdrop for a European's self-realisation, with Tahitian characters given little inner life.",
        "塔希提沦为一个欧洲人自我实现的异域背景，塔希提人物几乎没有被赋予内心生活。",
      ),
    },
    {
      source: l("Feminist readings", "女性主义解读"),
      text: l(
        "Women in the novel mainly bear the costs of male genius, and the narrative voice sometimes shares the contempt it depicts.",
        "小说中的女性主要承担着男性天才的代价，叙述声音有时也分享着它所描绘的蔑视。",
      ),
    },
  ],
  misunderstandings: [
    {
      myth: l("The novel is a biography of Gauguin.", "这部小说是高更的传记。"),
      correction: l(
        "Strickland is English, a stockbroker, and his story departs widely from Gauguin's; the novel is fiction loosely inspired by him.",
        "斯特里克兰是英国人、证券经纪人，他的故事与高更相去甚远；小说只是受其启发的虚构作品。",
      ),
    },
    {
      myth: l("Maugham endorses Strickland as a model.", "毛姆把斯特里克兰当作楷模来推崇。"),
      correction: l(
        "The narrator is fascinated and repelled in turn; the novel presents rather than recommends.",
        "叙述者时而着迷，时而厌恶；小说是在呈现，而不是在推荐。",
      ),
    },
    {
      myth: l("The title simply means 'art versus money'.", "书名的意思就是“艺术对抗金钱”。"),
      correction: l(
        "It points more broadly to ideal versus ordinary life and obligation; the novel does not frame the choice as easy or clean.",
        "它更广泛地指向理想与日常生活和责任的对照；小说并没有把这一选择表现为轻松或干净的。",
      ),
    },
  ],
  applications: [
    l("Ethics of creative careers and sacrifices that affect family.", "创意职业的伦理，以及影响家庭的牺牲。"),
    l("Debates on separating art from the artist.", "关于“作品与作者能否分开”的争论。"),
    l("Mid-life career change and the costs of radical reinvention.", "中年转行与彻底重塑自我的代价。"),
  ],
  openQuestions: [
    l("Does success change the moral evaluation of a choice after the fact?", "成功是否会在事后改变对一个选择的道德评价？"),
    l("Is passion chosen, or does it choose us?", "激情是我们选择的，还是它选择了我们？"),
    l("Who has the right to judge a life lived by different values?", "谁有权评判一种以不同价值而活的人生？"),
  ],
  referenceIds: ["gut-moon", "wright-gauguin", "williams-moral-luck", "maugham-summing-up", "hastings-maugham"],
};
