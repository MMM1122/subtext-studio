import type { L } from "../types";
import { l } from "./l";

/** Starter scenarios (generic — no personal details). Users copy one and make it their own. */
export const SANDBOX_TEMPLATES: { id: string; title: L; context: L; actions: L[] }[] = [
  { id: "phd-money", title: l("Pursuing a PhD versus earning money", "读博 vs. 赚钱"), context: l("An offer to start a PhD and a well-paid job offer arrive at the same time.", "读博录取与一份高薪工作邀约同时到来。"), actions: [l("Start the PhD", "开始读博"), l("Take the job", "接受工作"), l("Defer one year", "推迟一年")] },
  { id: "interest-money", title: l("Interesting career versus financially rewarding career", "有趣的职业 vs. 收入高的职业"), context: l("One path fascinates you; the other pays far more.", "一条路让你着迷；另一条收入高得多。"), actions: [l("Choose the interesting path", "选择有趣的路"), l("Choose the lucrative path", "选择收入高的路"), l("Combine: lucrative work, interest on the side", "结合：高薪工作，业余追求兴趣")] },
  { id: "recognition-exploration", title: l("Pursuing recognition versus independent exploration", "追求认可 vs. 独立探索"), context: l("A prestigious, visible project competes with a quiet, self-directed one.", "一个声望高、受关注的项目，与一个安静、自主的项目相互竞争。"), actions: [l("Join the prestigious project", "加入高声望项目"), l("Pursue the independent project", "追求独立项目")] },
  { id: "failure", title: l("Responding to failure", "如何回应失败"), context: l("A long effort has just failed publicly.", "一次长期努力刚刚公开失败。"), actions: [l("Try again the same way", "以同样方式再试"), l("Change approach", "换一种方式"), l("Stop and redirect", "停下并转向")] },
  { id: "peace-growth", title: l("Choosing peacefulness versus continuous growth", "选择平静 vs. 持续成长"), context: l("Life is stable and calm; a demanding opportunity would disrupt it.", "生活稳定平静；一个高要求的机会会打破它。"), actions: [l("Keep the calm", "保持平静"), l("Take the demanding opportunity", "接受高要求的机会")] },
  { id: "meaningful-boring", title: l("Pursuing meaningful but uninteresting work", "从事有意义但无趣的工作"), context: l("Work that clearly helps others but does not engage your curiosity.", "明显帮助他人、却无法激发你好奇心的工作。"), actions: [l("Commit to it", "投入其中"), l("Look for work that is both", "寻找两者兼具的工作")] },
  { id: "difficult-enjoyment", title: l("Choosing difficult activities for intrinsic enjoyment", "为内在享受选择困难的活动"), context: l("A very hard problem with no external reward keeps drawing you in.", "一个没有外部回报、却持续吸引你的难题。"), actions: [l("Spend serious time on it", "认真投入时间"), l("Limit it to a hobby", "限定为爱好"), l("Set it aside", "暂时搁置")] },
];
