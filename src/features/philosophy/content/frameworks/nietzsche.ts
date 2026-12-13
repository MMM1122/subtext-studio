import type { Framework } from "../../types";
import { l } from "../l";

export const nietzsche: Framework = {
  id: "nietzsche",
  thinker: l("Friedrich Nietzsche", "弗里德里希·尼采"),
  works: l(
    "Thus Spoke Zarathustra · The Gay Science · Beyond Good and Evil · On the Genealogy of Morality",
    "《查拉图斯特拉如是说》·《快乐的科学》·《善恶的彼岸》·《道德谱系学》",
  ),
  years: "1844–1900 · 1882/1887, 1883–85, 1886, 1887",
  genre: "philosophical-literature",
  color: "#7A4E3A",
  summary: l(
    "A diagnosis of nihilism after the collapse of Christian belief, and an attempt to revalue values: to ask whether a way of valuing enhances or diminishes life, and to affirm life including its suffering.",
    "在基督教信仰崩塌之后对虚无主义的诊断，以及重估价值的尝试：追问一种评价方式是增强还是削弱生命，并肯定包括苦难在内的生命。",
  ),
  readingNote: l(
    "The Gay Science and Beyond Good and Evil are aphoristic philosophy (author's voice). Thus Spoke Zarathustra is philosophical fiction: its speeches belong to the persona Zarathustra and are marked 'literary'. Nietzsche's unpublished notes, edited posthumously, are treated with caution.",
    "《快乐的科学》与《善恶的彼岸》是格言体哲学（作者本人的声音）。《查拉图斯特拉如是说》是哲学性虚构作品：其中的演说属于查拉图斯特拉这一人物，标记为“文学人物”。尼采身后被编辑出版的遗稿须审慎对待。",
  ),
  context: [
    l(
      "A classical philologist at Basel who read Schopenhauer in 1865 and was profoundly shaped — and later repelled — by his pessimism and by Wagner.",
      "巴塞尔的古典语文学家，1865年读到叔本华，深受其悲观主义与瓦格纳的影响——后来又与之决裂。",
    ),
    l(
      "Wrote amid the decline of religious belief in Europe, the rise of Darwinian science, nationalism and mass democracy, all of which he scrutinised.",
      "写作于欧洲宗教信仰衰落、达尔文主义科学兴起、民族主义与大众民主高涨之际，他对这一切都进行了审视。",
    ),
    l(
      "His sister Elisabeth Förster-Nietzsche controlled his archive after his collapse in 1889 and promoted a distorted, nationalist image; 'The Will to Power' was compiled by editors from his notes.",
      "1889年他精神崩溃后，妹妹伊丽莎白·福斯特-尼采掌控了他的文稿，并塑造了一个被扭曲的民族主义形象；《权力意志》是编者从他的笔记中汇编而成的。",
    ),
  ],
  problems: [
    l("After the 'death of God', what can ground or orient human values?", "在“上帝之死”之后，什么能为人类价值奠基或提供方向？"),
    l("Where does morality come from, and what is the value of our values?", "道德从何而来？我们的价值本身有何价值？"),
    l("Can life be affirmed in its entirety, suffering included, without metaphysical consolation?", "能否在没有形而上学慰藉的情况下，完整地肯定生命，包括其中的苦难？"),
    l("What would a higher, self-overcoming form of human life look like?", "一种更高的、自我超越的人类生活会是什么样子？"),
  ],
  concepts: [
 {term:l("Three metamorphoses","精神三变"), definition:l("Zarathustra depicts the camel bearing inherited burdens, the lion winning freedom to refuse, and the child beginning creative play.","查拉图斯特拉以骆驼承担传统重负、狮子赢得拒绝的自由、孩子开启创造性游戏来描绘精神变化。"),voice:"literary"},
 {term:l("Ascetic ideal","禁欲理想"),definition:l("A way of valuing that gives distress a purpose through self-denial. In Genealogy III §28 it preserves willing at a cost.","通过自我否定赋予痛苦目的的价值方式。《道德谱系学》第三篇第28节指出，它以代价维系意志。"),voice:"author"},
 {term:l("Self-overcoming and revaluation","自我超越与价值重估"),definition:l("Turn critical attention toward the very standards by which one has judged success. Their origins and effects become objects of inquiry.","把批判指向自己用以判断成功的标准，考察其来源和影响。"),voice:"interpretation"},
    {
      term: l("Death of God", "上帝之死"),
      definition: l(
        "A cultural diagnosis (The Gay Science §125, §343): belief in the Christian God has become unbelievable, and with it the foundation of inherited values is collapsing — an event whose consequences have not yet been grasped.",
        "一种文化诊断（《快乐的科学》第125、343节）：对基督教上帝的信仰已变得不可信，继承而来的价值根基随之崩塌——其后果尚未被理解。",
      ),
      voice: "author",
    },
    {
      term: l("Nihilism", "虚无主义"),
      definition: l(
        "The situation in which the highest values devalue themselves, leaving the sense that nothing has worth.",
        "最高价值自我贬值，留下“一切都没有价值”之感的处境。",
      ),
      voice: "author",
    },
    {
      term: l("Will to power", "权力意志"),
      definition: l(
        "A drive to grow, overcome resistance and impose interpretations. Whether Nietzsche meant it as psychology or as metaphysics is debated among scholars.",
        "一种成长、克服阻力并施加诠释的冲动。尼采是将其作为心理学还是形而上学来使用，学界仍有争论。",
      ),
      voice: "interpretation",
    },
    {
      term: l("Eternal recurrence", "永恒轮回"),
      definition: l(
        "A thought experiment (The Gay Science §341): if your life were to recur infinitely, would you despair or will it? The response measures one's affirmation of life.",
        "一个思想实验（《快乐的科学》第341节）：如果你的人生无限次地重复，你会绝望还是会意愿它？这一反应衡量一个人对生命的肯定程度。",
      ),
      voice: "author",
    },
    {
      term: l("Übermensch (overhuman)", "超人（Übermensch）"),
      definition: l(
        "An image presented by the persona Zarathustra of a type that creates its own values and overcomes itself — not a biological or racial category.",
        "由查拉图斯特拉这一人物提出的意象：一种创造自身价值并自我超越的人的类型——而不是生物学或种族的范畴。",
      ),
      voice: "literary",
    },
    {
      term: l("Master and slave morality", "主人道德与奴隶道德"),
      definition: l(
        "Two types of valuation (Beyond Good and Evil §260): one affirms the self as 'good'; the other begins from resentment, calling the powerful 'evil'.",
        "两种评价类型（《善恶的彼岸》第260节）：一种把自我肯定为“好”；另一种从怨恨出发，把强者称为“恶”。",
      ),
      voice: "author",
    },
    {
      term: l("Amor fati", "爱命运"),
      definition: l(
        "Love of fate (The Gay Science §276): wanting nothing to be different, and seeing what is necessary as beautiful.",
        "爱命运（《快乐的科学》第276节）：不希望任何事有所不同，并把必然之事看作美的。",
      ),
      voice: "author",
    },
    {
      term: l("Perspectivism", "视角主义"),
      definition: l(
        "There is no view from nowhere; knowing is always from some perspective, and more perspectives yield a richer understanding.",
        "不存在“无处之见”；认识总是出于某个视角，更多的视角带来更丰富的理解。",
      ),
      voice: "author",
    },
  ],
  assumptions: [
    l("Values are human creations with histories, not timeless facts.", "价值是有历史的人类创造物，而非永恒的事实。"),
    l("Beliefs and moralities can be explained by the drives and needs they serve.", "信念与道德可以用它们所服务的冲动和需要来解释。"),
    l("Life and its flourishing provide the standard by which values are judged.", "生命及其繁盛提供了评判价值的标准。"),
  ],
  arguments: [
    {
      title: l("The genealogical critique of morality", "对道德的谱系学批判"),
      premises: [
        l("Moral values have a history; they emerged in particular conditions.", "道德价值有其历史；它们产生于特定的条件之中。"),
        l("Some of these origins lie in psychological needs such as resentment of the powerful.", "其中一些起源在于心理需要，例如对强者的怨恨。"),
        l("Knowing the origin does not refute a value, but it removes its claim to unconditional authority.", "了解起源并不能驳倒一种价值，但会解除它无条件权威的主张。"),
      ],
      conclusion: l(
        "Values must be re-examined by asking whether they enhance or diminish life.",
        "必须通过追问价值是增强还是削弱生命，来重新审视它们。",
      ),
      voice: "author",
    },
    {
      title: l("Eternal recurrence as a test of affirmation", "永恒轮回作为肯定的检验"),
      premises: [
        l("Imagine this exact life recurring endlessly.", "设想这同一个人生无止境地重复。"),
        l("Your reaction reveals whether you can affirm your life as a whole.", "你的反应揭示了你能否把人生作为整体来肯定。"),
        l("Affirming the whole means affirming its suffering, since all moments are bound together.", "肯定整体就意味着肯定其中的苦难，因为所有时刻是彼此关联的。"),
      ],
      conclusion: l(
        "The ideal is to live so that one could will one's life again, not to be redeemed from it.",
        "理想是如此生活，以至于能够再次意愿自己的人生，而非从中被救赎。",
      ),
      voice: "author",
    },
    {
      title: l("Against Schopenhauer's verdict on suffering", "反对叔本华对苦难的判决"),
      premises: [
        l("Schopenhauer concludes from suffering that life should be denied.", "叔本华从苦难得出生命应被否定的结论。"),
        l("But how one interprets suffering expresses the health or sickness of a way of life.", "然而，一个人如何诠释苦难，体现了一种生活方式的健康或病态。"),
        l("Great achievements have often required great suffering.", "伟大的成就往往需要巨大的苦难。"),
      ],
      conclusion: l(
        "Suffering is not an argument against life; denial is itself a symptom of weariness.",
        "苦难并不构成反对生命的论据；否定本身就是疲惫的症状。",
      ),
      voice: "author",
    },
  ],
  views: {
    suffering: {
      text: l(
        "Suffering can be the discipline that produces greatness; the question is what one makes of it.",
        "苦难可以是孕育伟大的磨砺；问题在于人如何对待它。",
      ),
      voice: "author",
    },
    desire: {
      text: l(
        "Drives should be cultivated and sublimated into higher forms, not extirpated.",
        "冲动应被培育并升华为更高的形式，而不是被根除。",
      ),
      voice: "author",
    },
    happiness: {
      text: l(
        "Comfortable contentment (the 'last man' in Zarathustra) is contemptible; joy comes from growth and overcoming.",
        "安逸的满足（《查拉图斯特拉》中的“末人”）是可鄙的；喜悦来自成长与克服。",
      ),
      voice: "literary",
    },
    freedom: {
      text: l(
        "Sceptical of free will in the traditional sense; freedom is self-mastery and 'giving style' to one's character.",
        "对传统意义上的自由意志持怀疑态度；自由是自我主宰，是为自己的性格“赋予风格”。",
      ),
      voice: "author",
    },
    meaning: {
      text: l("No meaning is given; meaning must be created through the revaluation of values.", "意义不是被给予的；它必须通过价值重估来创造。"),
      voice: "author",
    },
    society: {
      text: l(
        "Critical of 'herd' morality, mass culture and the state; his politics are aristocratic and anti-egalitarian.",
        "批判“群畜”道德、大众文化与国家；他的政治观是贵族式的、反平等主义的。",
      ),
      voice: "author",
    },
    creativity: {
      text: l("Central: the highest task is creating values and shaping one's life like a work of art.", "居于核心：最高的任务是创造价值，并像塑造艺术品那样塑造自己的人生。"),
      voice: "author",
    },
  },
  tensions: [
    l(
      "Perspectivism seems to undercut the confidence of his own strong evaluations.",
      "视角主义似乎削弱了他自己强烈评价的确定性。",
    ),
    l(
      "Affirming all of life sits uneasily with contempt for the 'herd' and the 'last man'.",
      "肯定整个生命与对“群畜”和“末人”的蔑视之间存在张力。",
    ),
    l(
      "Is will to power a psychological hypothesis or a metaphysics of everything? The texts support both readings.",
      "权力意志是心理学假设，还是关于万物的形而上学？文本两种解读都支持。",
    ),
  ],
  criticisms: [
    {
      source: l("Egalitarian critics (e.g. Philippa Foot)", "平等主义批评者（如菲利帕·富特）"),
      text: l(
        "His rejection of morality's universal concern licenses contempt for the weak and is not justified by his arguments.",
        "他对道德普遍关怀的拒斥为蔑视弱者开了方便之门，而他的论证并不足以为此辩护。",
      ),
    },
    {
      source: l("Self-reference objection", "自我指涉的反驳"),
      text: l(
        "If all truths are perspectival, the claim that all truths are perspectival is itself only a perspective.",
        "如果一切真理都是视角性的，那么“一切真理都是视角性的”这一主张本身也只是一种视角。",
      ),
    },
    {
      source: l("Political misuse (historical)", "政治滥用（历史）"),
      text: l(
        "Selective editing allowed National Socialists to appropriate him. This is a criticism of reception, not evidence of his views: he condemned antisemitism and German nationalism.",
        "选择性的编辑使国家社会主义者得以挪用他。这是对接受史的批评，而非他观点的证据：他谴责反犹主义和德意志民族主义。",
      ),
    },
  ],
  misunderstandings: [
    {
      myth: l("'God is dead' is a triumphant atheist slogan.", "“上帝死了”是一句得意的无神论口号。"),
      correction: l(
        "It is a diagnosis of a crisis: once the belief collapses, the values built on it lose their support, and nihilism threatens.",
        "它是对一场危机的诊断：信仰一旦崩塌，建立其上的价值便失去支撑，虚无主义随之而来。",
      ),
    },
    {
      myth: l("The Übermensch is a racial master type.", "超人是一种种族意义上的主宰者。"),
      correction: l(
        "It is a figure of self-overcoming spoken by a literary persona, with no biological or racial content.",
        "它是由文学人物说出的自我超越的形象，没有生物学或种族内涵。",
      ),
    },
    {
      myth: l("Nietzsche praises cruelty and domination of others.", "尼采赞美残忍与对他人的支配。"),
      correction: l(
        "His main concern is self-overcoming and the critique of values; his aristocratic remarks are real but must be read in context and remain contested.",
        "他的主要关切是自我超越与价值批判；他的贵族主义言论确实存在，但须结合语境阅读，并且仍有争议。",
      ),
    },
  ],
  applications: [
    l("Existential and narrative approaches to meaning in psychotherapy.", "心理治疗中关于意义的存在主义与叙事取向。"),
    l("Research on post-traumatic growth — a parallel to the idea that suffering can be transformed, not a proof.", "创伤后成长研究——与“苦难可以被转化”的观点平行，而非证明。"),
    l("Critical genealogy of institutions and norms (Foucault and others).", "对制度与规范的批判性谱系学（福柯等人）。"),
    l("Self-authorship: shaping a life as a coherent, chosen style.", "自我书写：把人生塑造为一种连贯的、自选的风格。"),
  ],
  openQuestions: [
    l("Can values be created without becoming arbitrary?", "价值能否被创造而不沦为任意？"),
    l("Is it morally acceptable to affirm all suffering, including the suffering of others?", "肯定一切苦难，包括他人的苦难，在道德上是否可接受？"),
    l("Is a life of self-overcoming compatible with peace?", "自我超越的生活与内心的平静能否相容？"),
  ],
  referenceIds: ["sep-nietzsche","genealogy", "gut-zarathustra", "gut-gayscience", "gut-bge", "kaufmann-nietzsche", "reginster-affirmation", "leiter-morality"],
};
