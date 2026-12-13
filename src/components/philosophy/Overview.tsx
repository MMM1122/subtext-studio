"use client";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { VOICE_HINTS, VOICE_LABELS } from "@/features/philosophy/i18n";
import type { Voice } from "@/features/philosophy/types";
import { useLabCounts } from "@/lib/philosophy/hooks";
import { useT } from "@/stores/philosophy";
import { PHIL_SECTIONS } from "./PhilosophyShell";
import { FrameworkDot, VoiceBadge } from "./common";
import { l } from "@/features/philosophy/content/l";

const DESCRIPTIONS: Record<string, ReturnType<typeof l>> = {
  library: l("Six frameworks: central questions, original texts, concepts, arguments, contradictions, criticisms and counterarguments — with your annotations.", "六种框架：核心问题、原始文本、概念、论证、矛盾、批评与反驳——附你的批注。"),
  matrix: l("Compare any frameworks across twenty dimensions, qualitatively, with your own “My Philosophy” column.", "在二十个维度上定性比较任意框架，并附上你自己的“我的思想”列。"),
  network: l("A knowledge graph of philosophers, books, concepts, papers, models and your beliefs — documented links kept apart from interpretation and hypothesis.", "由哲学家、书籍、概念、论文、模型与你的信念构成的知识图谱——有据可查的关联与诠释、假设分开。"),
  debate: l("Ten questions; each framework's position, definitions, assumptions, arguments, counterarguments, rebuttals and limits — then yours.", "十个问题；每个框架的立场、定义、假设、论证、反论证、再反驳与局限——然后是你的。"),
  reconstruction: l("A private timeline and reflections with version history, plus a cognitive-schema view of how beliefs connect and change.", "私人时间线与带版本历史的反思，以及展示信念如何关联与变化的认知图式视图。"),
  suffering: l("Why is the same challenge suffering for one person and enjoyment for another? From Nietzsche's GM III §28 to definitions, matrices and counterfactuals.", "为什么同样的挑战对一个人是痛苦、对另一个人却是享受？从《谱系》第三篇第28节到定义、矩阵与反事实。"),
  modeling: l("Conceptual models of suffering, enjoyment and willingness; interaction plots, sensitivity analysis, decision utility and Marr's levels.", "关于痛苦、享受与意愿的概念模型；交互图、敏感性分析、决策效用与马尔层次。"),
  research: l("A research-question library and an experimental design studio with hypotheses, confounders and synthetic data.", "研究问题库与实验设计工作室，含假设、混淆变量与合成数据。"),
  literature: l("Verified sources with structured summaries and private reading notes; philosophical sources by type.", "经核实的文献，附结构化摘要与私人阅读笔记；哲学文献按类型区分。"),
  sandbox: l("Set out a real decision and read it through six frameworks — no automatic verdict.", "列出一个真实的决定，透过六个框架来解读——不自动给出结论。"),
  "my-philosophy": l("Your propositions with statuses, versions and evolution; your belief system; and a meta-reasoning lab.", "你的命题（含状态、版本与演化）、你的信念体系，以及元推理实验室。"),
};

export function PhilosophyOverview() {
  const { t, tl, lang } = useT();
  const counts = useLabCounts();
  const countFor: Partial<Record<string, number | undefined>> = {
    network: counts?.nodes,
    reconstruction: counts ? counts.timeline + counts.reflections : undefined,
    sandbox: counts?.decisions,
    "my-philosophy": counts?.beliefs,
  };
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 md:px-8">
      <header className="phil-rule border-b pb-8">
        <div className="phil-kicker mb-3">{t("labName")}</div>
        <h1 className="serif text-[38px] leading-[1.1] text-ink md:text-[48px]">{t("labTitle")}</h1>
        <p className="serif mt-2 text-[19px] italic text-muted">{t("labSubtitle")}</p>
        <p className="phil-prose mt-5 max-w-3xl text-muted">
          {lang === "zh"
            ? "这不是一个读书摘要网站，而是一间思想实验室：审视已有的哲学，质疑自己的假设，重建自己的思考，并逐步形成个人的人生哲学。它融合了哲学、文学、认知科学与决策。"
            : "Not a book-summary site, but a laboratory for thinking: examine existing philosophies, challenge your own assumptions, reconstruct how you think, and develop a personal philosophy of life — at the meeting point of philosophy, literature, cognitive science and decision-making."}
        </p>
        <p className="mt-3 font-mono text-[12px] tracking-wide text-gold">
          {lang === "zh" ? "阅读 → 理解 → 比较 → 批判 → 定义 → 建模 → 实验 → 重建" : "Reading → Understanding → Comparison → Criticism → Definition → Modeling → Experimentation → Reconstruction"}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
          {FRAMEWORK_LIST.map((f) => (
            <Link key={f.id} href={`/philosophy/library/${f.id}`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink">
              <FrameworkDot id={f.id} />
              {tl(f.thinker)}
            </Link>
          ))}
        </div>
      </header>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {PHIL_SECTIONS.filter((s) => s.slug).map((s) => {
          const Icon = s.icon;
          const n = countFor[s.slug];
          return (
            <li key={s.slug}>
              <Link
                href={`/philosophy/${s.slug}`}
                className="group flex h-full gap-3 rounded-lg border border-line bg-bg p-4 transition-colors hover:border-gold/70"
              >
                <Icon size={18} className="mt-0.5 shrink-0 text-gold" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="serif text-[17px] text-ink">{t(s.key)}</h2>
                    <ArrowRight size={14} className="text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{DESCRIPTIONS[s.slug] ? tl(DESCRIPTIONS[s.slug]) : ""}</p>
                  {n !== undefined && n > 0 && (
                    <p className="mt-2 text-[11.5px] text-accent-ink">{lang === "zh" ? `${n} 条个人记录` : `${n} personal ${n === 1 ? "entry" : "entries"}`}</p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-lg border border-line bg-surface/60 p-4">
          <h2 className="mb-2 flex items-center gap-2 text-[13px] font-medium text-ink">
            <Lock size={14} className="text-gold" />
            {lang === "zh" ? "隐私" : "Privacy"}
          </h2>
          <p className="text-[13px] leading-relaxed text-muted">{t("privacy")}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            {lang === "zh"
              ? "反思类别（虚无感、荒诞感、无力感、孤独感、认知失序）是反思工具，而非临床诊断。本实验室不会自动填入任何个人经历。"
              : "Reflection categories (nihility, absurdity, powerlessness, loneliness, cognitive disorientation) are reflective tools, not clinical diagnoses. The lab never pre-fills autobiographical content."}
          </p>
        </section>
        <section className="rounded-lg border border-line bg-surface/60 p-4">
          <h2 className="mb-2 text-[13px] font-medium text-ink">{t("voiceLegend")}</h2>
          <ul className="space-y-1.5">
            {(Object.keys(VOICE_LABELS) as Voice[]).map((v) => (
              <li key={v} className="flex items-start gap-2 text-[12.5px] text-muted">
                <VoiceBadge voice={v} />
                <span>{tl(VOICE_HINTS[v])}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] italic text-muted">{t("generatedLabel")}</p>
        </section>
      </div>
    </div>
  );
}
