"use client";
import { l } from "@/features/philosophy/content/l";
import type { L } from "@/features/philosophy/types";
import { useT } from "@/stores/philosophy";
import { SubNav } from "./common";

type Item = { href: string; label: L; exact?: boolean };

const NAVS: Record<string, { label: L; items: Item[] }> = {
  suffering: {
    label: l("Construction of Suffering", "痛苦的认知建构"),
    items: [
      { href: "/philosophy/suffering", label: l("Nietzsche & critique", "尼采与批判"), exact: true },
      { href: "/philosophy/suffering/concepts", label: l("Concept Lab", "概念实验室") },
      { href: "/philosophy/suffering/architecture", label: l("Cognitive architecture", "认知架构") },
      { href: "/philosophy/suffering/matrices", label: l("2×2 matrices", "2×2 矩阵") },
      { href: "/philosophy/suffering/temporal", label: l("Temporal lab", "时间体验") },
      { href: "/philosophy/suffering/counterfactual", label: l("Suffering vs discovery", "痛苦 vs 发现") },
      { href: "/philosophy/suffering/compare", label: l("Six frameworks", "六种框架") },
    ],
  },
  modeling: {
    label: l("Mathematical Modeling", "数学建模"),
    items: [
      { href: "/philosophy/modeling", label: l("Models", "模型"), exact: true },
      { href: "/philosophy/modeling/decision", label: l("Decision theory", "决策理论") },
      { href: "/philosophy/modeling/marr", label: l("Marr's three levels", "马尔三层次") },
    ],
  },
  research: {
    label: l("Research Design", "研究设计"),
    items: [
      { href: "/philosophy/research", label: l("Research questions", "研究问题"), exact: true },
      { href: "/philosophy/research/design", label: l("Experimental design", "实验设计") },
    ],
  },
  literature: {
    label: l("Literature Library", "文献库"),
    items: [
      { href: "/philosophy/literature", label: l("Research literature", "研究文献"), exact: true },
      { href: "/philosophy/literature/philosophy", label: l("Philosophical sources", "哲学文献") },
    ],
  },
  mine: {
    label: l("My Philosophy", "我的思想"),
    items: [
      { href: "/philosophy/my-philosophy", label: l("Propositions", "命题"), exact: true },
      { href: "/philosophy/my-philosophy/beliefs", label: l("Belief system & versions", "信念体系与版本") },
      { href: "/philosophy/my-philosophy/meta", label: l("Meta-reasoning", "元推理") },
    ],
  },
  reconstruction: {
    label: l("Cognitive Reconstruction", "认知重建"),
    items: [
      { href: "/philosophy/reconstruction", label: l("Timeline & reflections", "时间线与反思"), exact: true },
      { href: "/philosophy/reconstruction/schema", label: l("Cognitive schema", "认知图式") },
    ],
  },
};

export function ModuleNav({ module }: { module: keyof typeof NAVS }) {
  const { tl } = useT();
  const nav = NAVS[module];
  return <SubNav label={tl(nav.label)} items={nav.items.map((i) => ({ href: i.href, label: tl(i.label), exact: i.exact }))} />;
}
