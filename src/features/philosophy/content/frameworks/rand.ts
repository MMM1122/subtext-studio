import type { Framework } from "../../types";
import { l } from "../l";

export const rand: Framework = {
  id: "rand",
  thinker: l("Ayn Rand", "安·兰德"),
  works: l("The Fountainhead", "《源泉》"),
  years: "1905–1982 · 1943",
  genre: "novel",
  color: "#3E5A70",
  summary: l(
    "A novel about the architect Howard Roark, who refuses to compromise his designs, set against characters who live through others' opinions. It dramatises individualism versus collectivism within the self; Rand later systematised related ideas as Objectivism in non-fiction.",
    "一部关于建筑师霍华德·洛克的小说：他拒绝在设计上妥协，与那些依靠他人看法而活的人物形成对照。它戏剧化地呈现了自我内部的个人主义与集体主义之争；兰德后来在非虚构作品中把相关观念系统化为“客观主义”。",
  ),
  readingNote: l(
    "A novel: Roark, Toohey, Keating, Wynand and Dominique hold beliefs as characters. Plot outcomes are authored, so they illustrate rather than prove a thesis. Rand's own philosophical arguments come mainly from later non-fiction (e.g. 'The Objectivist Ethics', 1961) and are labelled 'author'. The novel is under copyright and is summarised, not reproduced.",
    "这是一部小说：洛克、托黑、基廷、韦南德和多米尼克的信念属于人物。情节结果由作者安排，因而只是例示而非证明某个论点。兰德本人的哲学论证主要来自后期非虚构作品（如1961年的《客观主义伦理学》），标记为“作者”。此小说仍受版权保护，只做概述，不做复制。",
  ),
  context: [
    l(
      "Rand was born in St Petersburg, witnessed the Russian Revolution, and emigrated to the United States in 1926; her hostility to collectivism is rooted in that experience.",
      "兰德生于圣彼得堡，亲历俄国革命，1926年移居美国；她对集体主义的敌意根植于这段经历。",
    ),
    l(
      "The Fountainhead (1943) was rejected by many publishers before becoming a bestseller; a film version followed in 1949.",
      "《源泉》（1943）在成为畅销书之前曾被多家出版社拒绝；1949年被改编为电影。",
    ),
    l(
      "Her systematic philosophy, Objectivism, was articulated later in Atlas Shrugged (1957) and essays such as The Virtue of Selfishness (1964).",
      "她的系统哲学——客观主义——是后来在《阿特拉斯耸耸肩》（1957）以及《自私的德性》（1964）等文集中阐明的。",
    ),
  ],
  problems: [
    l("What does integrity require of a creative person?", "正直对一个创造者提出了什么要求？"),
    l("Is it better to live by one's own judgment or through the approval of others?", "依靠自己的判断生活，还是依靠他人的认可生活，哪一种更好？"),
    l("Is self-sacrifice a virtue, or a betrayal of the self?", "自我牺牲是美德，还是对自我的背叛？"),
  ],
  concepts: [
    {
      term: l("Second-hander", "二手者"),
      definition: l(
        "The novel's term for a person who lives through others — seeking prestige, approval or power over others rather than their own judgment (embodied by Peter Keating).",
        "小说中的术语，指通过他人而活的人——追求声望、认可或对他人的支配，而非自己的判断（以彼得·基廷为代表）。",
      ),
      voice: "character",
    },
    {
      term: l("Integrity", "正直"),
      definition: l(
        "In the novel, fidelity to one's own vision and judgment regardless of reward or opinion (embodied by Roark).",
        "在小说中，指不论回报或舆论如何，都忠于自己的眼光与判断（以洛克为代表）。",
      ),
      voice: "character",
    },
    {
      term: l("Rational egoism", "理性利己主义"),
      definition: l(
        "Rand's later ethical thesis: each person's own life and happiness is their highest moral purpose, pursued through reason and without sacrificing others or oneself.",
        "兰德后期的伦理论点：每个人自己的生命与幸福是其最高的道德目的，应通过理性去追求，既不牺牲他人，也不牺牲自己。",
      ),
      voice: "author",
    },
    {
      term: l("Altruism (as Rand defines it)", "利他主义（兰德的定义）"),
      definition: l(
        "The doctrine that self-sacrifice for others is the moral standard. Critics note this is narrower than everyday benevolence.",
        "把为他人自我牺牲当作道德标准的学说。批评者指出，这一定义比日常意义上的善意要狭窄。",
      ),
      voice: "author",
    },
    {
      term: l("Creator versus collectivist", "创造者与集体主义者"),
      definition: l(
        "The novel's opposition between those who produce from independent vision (Roark) and those who seek to rule through others' dependence (Ellsworth Toohey).",
        "小说中的对立：依据独立眼光进行创造的人（洛克），与试图借他人依赖来统治的人（埃尔斯沃思·托黑）。",
      ),
      voice: "character",
    },
  ],
  assumptions: [
    l("Reason is the individual's basic means of survival and knowledge.", "理性是个人生存与认知的基本手段。"),
    l("Creation originates in individual minds, not in groups.", "创造源于个体心灵，而非群体。"),
    l("Values are objective and can be grounded in the requirements of a human life.", "价值是客观的，可以建立在人类生活的需要之上。"),
  ],
  arguments: [
    {
      title: l("The novel's dramatic contrast", "小说中的戏剧对照"),
      premises: [
        l("Keating compromises to win approval and ends empty and dependent.", "基廷为赢得认可而妥协，最终空虚而依赖。"),
        l("Roark refuses to compromise, suffers setbacks, and remains whole.", "洛克拒绝妥协，遭受挫折，却始终完整。"),
      ],
      conclusion: l(
        "Independence of judgment is the condition of a genuine self. (Note: the outcomes are authored, so this illustrates the thesis rather than proving it.)",
        "判断的独立是真正自我的条件。（注意：结局由作者安排，因此这是例示论点，而非证明论点。）",
      ),
      voice: "interpretation",
    },
    {
      title: l("Rand's argument for egoism ('The Objectivist Ethics', 1961)", "兰德的利己主义论证（《客观主义伦理学》，1961）"),
      premises: [
        l("Only living things face the alternative of existence or non-existence, which makes values possible.", "唯有生物面临存在或不存在的抉择，这使价值成为可能。"),
        l("An organism's life is therefore its standard of value.", "因此，有机体的生命就是其价值标准。"),
        l("Human survival, as a rational being, requires the use of reason.", "作为理性存在者，人的生存需要运用理性。"),
      ],
      conclusion: l(
        "Pursuing one's own rational self-interest is moral; sacrifice of self or others is not.",
        "追求自身的理性利益是道德的；牺牲自己或他人则不是。",
      ),
      voice: "author",
    },
    {
      title: l("Roark's courtroom speech", "洛克的法庭演说"),
      premises: [
        l("Every advance has come from individuals who acted on their own vision.", "每一次进步都来自依据自身眼光行动的个人。"),
        l("Those who live through others depend on what creators produce.", "依靠他人而活的人依赖于创造者的成果。"),
      ],
      conclusion: l(
        "The creator owes no one the surrender of his work. (A character's speech; Rand endorsed its spirit, but it remains a dramatic monologue.)",
        "创造者不欠任何人交出自己作品的义务。（这是人物的演说；兰德认同其精神，但它仍是一段戏剧独白。）",
      ),
      voice: "character",
    },
  ],
  views: {
    suffering: {
      text: l(
        "Suffering is not the essence of life; in the novel, pain does not reach Roark's core self.",
        "苦难不是生命的本质；在小说中，痛苦触及不到洛克的核心自我。",
      ),
      voice: "character",
    },
    desire: {
      text: l(
        "Rational desire for one's own values is healthy, not something to be renounced.",
        "对自身价值的理性渴望是健康的，不应被弃绝。",
      ),
      voice: "author",
    },
    happiness: {
      text: l(
        "Happiness is the state that follows achieving one's values and is the moral purpose of one's life.",
        "幸福是实现自身价值后的状态，是一个人生命的道德目的。",
      ),
      voice: "author",
    },
    freedom: {
      text: l(
        "Political freedom means individual rights protected from force; later, Rand defends laissez-faire capitalism.",
        "政治自由意味着个人权利免受强制；后期兰德为自由放任的资本主义辩护。",
      ),
      voice: "author",
    },
    meaning: {
      text: l("Meaning lies in productive work and the achievement of one's own values.", "意义在于创造性的工作以及实现自身的价值。"),
      voice: "author",
    },
    society: {
      text: l(
        "Society should be based on voluntary exchange between independent individuals; collectivism is opposed.",
        "社会应建立在独立个体之间的自愿交换之上；反对集体主义。",
      ),
      voice: "author",
    },
    creativity: {
      text: l("The creator is the highest human type; creation is an act of the independent ego.", "创造者是最高的人的类型；创造是独立自我的行为。"),
      voice: "character",
    },
  },
  tensions: [
    l(
      "Roark dynamites the Cortlandt housing project when his design is altered, raising questions about contract, property and harm that the novel resolves by authorial fiat.",
      "当设计被改动时，洛克炸毁了科特兰住宅项目，引出关于契约、财产与伤害的问题，而小说以作者的安排化解了这些问题。",
    ),
    l(
      "The novel's depiction of Roark and Dominique's first sexual encounter is widely criticised and contested by readers and scholars.",
      "小说对洛克与多米尼克初次性关系的描写，受到读者与学者的广泛批评和争议。",
    ),
    l(
      "The step from 'life is the standard of value' to 'one's own life is one's highest value' is contested even by sympathetic philosophers.",
      "从“生命是价值标准”推进到“自己的生命是自己的最高价值”，即便是同情她的哲学家也有争议。",
    ),
  ],
  criticisms: [
    {
      source: l("Robert Nozick, 'On the Randian Argument' (1971)", "罗伯特·诺齐克，《论兰德式论证》（1971）"),
      text: l(
        "The argument from life as the standard of value does not establish egoism; it leaves gaps about why survival should be the ultimate value and why others' lives do not count equally.",
        "以生命为价值标准的论证并不能确立利己主义；它留下了空白：为什么生存应是终极价值，为什么他人的生命不能同样算数。",
      ),
    },
    {
      source: l("Critics of her definition of altruism", "对其利他主义定义的批评者"),
      text: l(
        "Defining altruism as total self-sacrifice attacks a position few people hold, setting up a false choice between self-immolation and egoism.",
        "把利他主义定义为彻底的自我牺牲，是在攻击一个很少有人持有的立场，制造了自我毁灭与利己主义之间的虚假二选一。",
      ),
    },
  ],
  misunderstandings: [
    {
      myth: l("Rand's 'selfishness' means exploiting others.", "兰德的“自私”意味着剥削他人。"),
      correction: l(
        "She explicitly rejected exploitation and the use of force; her egoism forbids sacrificing others as well as oneself.",
        "她明确拒绝剥削与使用强制；她的利己主义既禁止牺牲他人，也禁止牺牲自己。",
      ),
    },
    {
      myth: l("Roark is a portrait of Frank Lloyd Wright.", "洛克是弗兰克·劳埃德·赖特的肖像。"),
      correction: l(
        "Rand studied Wright's career, but Roark is a fictional ideal; his philosophy and character are her invention.",
        "兰德研究过赖特的职业生涯，但洛克是一个虚构的理想；他的哲学与性格出自她的创造。",
      ),
    },
    {
      myth: l("The Fountainhead is a treatise of Objectivism.", "《源泉》是一部客观主义论著。"),
      correction: l(
        "It is a novel that predates the systematic philosophy; characters' speeches are not the same as Rand's later argued claims.",
        "它是一部先于系统哲学的小说；人物的演说不同于兰德后期论证过的主张。",
      ),
    },
  ],
  applications: [
    l("Professional integrity under commercial and social pressure.", "在商业与社会压力下坚守职业操守。"),
    l("Creative autonomy and authorship in design and architecture.", "设计与建筑中的创作自主与作者身份。"),
    l("Debates about individualism, entrepreneurship and the welfare state.", "关于个人主义、创业精神与福利国家的争论。"),
  ],
  openQuestions: [
    l("Can independence be distinguished from isolation?", "独立能否与孤立区分开来？"),
    l("Is creative integrity worth harm to others' interests?", "创作上的正直是否值得以损害他人利益为代价？"),
    l("Can genuine care for others be a form of rational self-interest?", "真诚地关心他人能否是一种理性的自我利益？"),
  ],
  referenceIds: ["ari-fountainhead", "sep-rand", "nozick-randian", "smith-egoist", "mayhew-fountainhead"],
};
