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

const DESCRIPTIONS = {
  library: l("Six intellectual frameworks examined through context, concepts, arguments, tensions and criticisms.", "从背景、概念、论证、张力与批评六个维度审视六种思想框架。"),
  matrix: l("Compare two or more frameworks across twelve dimensions — qualitatively, without scores.", "在十二个维度上比较两个或更多框架——定性比较，不打分。"),
  network: l("A graph of philosophers, books, concepts and arguments. Add your own beliefs and connect them.", "由哲学家、书籍、概念与论证构成的图谱。添加你自己的信念并建立连接。"),
  reconstruction: l("An editable timeline of how your thinking changed, with structured reflections.", "一条可编辑的时间线，记录你的思想如何变化，并附有结构化的反思。"),
  sandbox: l("Set out a real decision and read it through six frameworks — no automatic verdict.", "列出一个真实的决定，透过六个框架来解读——不自动给出结论。"),
  builder: l("Build an evolving personal philosophy with statuses, versions and visual comparison.", "构建不断演进的个人哲学，带有状态标记、版本与可视化比较。"),
  debate: l("Structured debates between frameworks on seven questions, ending in your own reflection.", "各框架围绕七个问题进行结构化辩论，以你自己的反思作结。"),
  sources: l("Primary texts, academic interpretations and author-affiliated sources, clearly distinguished.", "原始文献、学术诠释与作者关联来源，清晰区分。"),
} as const;

export function PhilosophyOverview() {
  const { t, tl, lang } = useT();
  const counts = useLabCounts();
  const countFor: Partial<Record<string, number | undefined>> = {
    network: counts?.nodes,
    reconstruction: counts ? counts.timeline + counts.reflections : undefined,
    sandbox: counts?.decisions,
    builder: counts?.beliefs,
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
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{tl(DESCRIPTIONS[s.slug as keyof typeof DESCRIPTIONS])}</p>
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
              ? "反思类别（虚无感、荒诞感、无力感、孤独感、认知迷失）是反思工具，而非临床诊断。本实验室不会自动填入任何个人经历。"
              : "Reflection categories (nihility, absurdity, powerlessness, loneliness, disorientation) are reflective tools, not clinical diagnoses. The lab never pre-fills autobiographical content."}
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
