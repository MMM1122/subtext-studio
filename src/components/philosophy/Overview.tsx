"use client";
import Link from "next/link";
import { Lock, Search } from "lucide-react";
import { FRAMEWORK_LIST } from "@/features/philosophy/content/frameworks";
import { VOICE_HINTS, VOICE_LABELS } from "@/features/philosophy/i18n";
import type { Voice } from "@/features/philosophy/types";
import { useLabCounts } from "@/lib/philosophy/hooks";
import { useT } from "@/stores/philosophy";
import { PHIL_SECTIONS } from "./PhilosophyShell";
import { FrameworkShelf } from "./Library";
import { VoiceBadge } from "./common";
import { l } from "@/features/philosophy/content/l";

const DESCRIPTIONS = {
  matrix: l("Compare twenty dimensions and record your own position.", "比较二十个维度，记录自己的立场。"),
  suffering: l(
    "Explore why one problem can feel like a burden or a discovery.",
    "探究同一难题为何既可能是负担，也可能带来发现的乐趣。",
  ),
  modeling: l("Change assumptions and trace their consequences.", "改变假设，追踪结果。"),
  research: l("Connect questions, design a study and simulate a test.", "连接问题，设计研究并模拟检验。"),
  network: l("Trace historical influences and connect your own ideas.", "追踪历史影响，连接你自己的想法。"),
  reconstruction: l("Look back at a belief through your younger and present selves.", "对照过去与当下，回顾一种信念。"),
  sandbox: l("Examine a decision from six perspectives.", "从六种视角审视一个决定。"),
  builder: l("Record principles, revise them, and compare versions.", "记录原则，修订并比较不同版本。"),
  debate: l("Test a position against objections and possible replies.", "通过反驳与回应来检验一种立场。"),
  sources: l("Follow the readings back to original texts and scholarship.", "追溯原典与学术研究。"),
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
    <div className="lab-overview">
      <header className="lab-hero">
        <div className="studio-kicker">{t("labName")}</div>
        <h1 className="serif">{t("labTitle")}</h1>
        <p className="serif">{t("labSubtitle")}</p>
      </header>

      <Link href="/philosophy/suffering" className="research-feature">
        <span className="phil-kicker">{lang === "zh" ? "研究专题" : "Research study"}</span>
        <span className="serif">{lang === "zh" ? "痛苦的认知建构：超越意义" : "The Construction of Suffering: Beyond Meaning"}</span>
        <span aria-hidden>↗</span>
      </Link>
      <Link href="/philosophy/builder#meta/journey/solitude" className="research-feature">
        <span className="phil-kicker">{lang === "zh" ? "元推理" : "Meta-reasoning"}</span>
        <span className="serif">{lang === "zh" ? "思想的演变" : "The Evolution of My Mind"}</span>
        <span aria-hidden>↗</span>
      </Link>
      <section aria-labelledby="collection-name">
        <div className="lab-section-title">
          <div>
            <h2 id="collection-name" className="serif">
              {t("library")}
            </h2>
            <p>
              {lang === "zh"
                ? "从一个问题出发，探索六位思想家的著作与论证。"
                : "Start with a question and explore the arguments behind it."}
            </p>
          </div>
          <Link href="/philosophy/library" className="lab-action">
            <Search size={16} />
            {lang === "zh" ? "搜索文库" : "Search library"}
          </Link>
        </div>
        <FrameworkShelf items={FRAMEWORK_LIST} />
      </section>

      <section aria-labelledby="workspace-title">
        <div className="lab-section-title">
          <h2 id="workspace-title" className="serif">
            {lang === "zh" ? "实验室工具" : "Lab tools"}
          </h2>
        </div>
        <ul className="lab-tools">
          {PHIL_SECTIONS.slice(2).map((s) => {
            const Icon = s.icon;
            const n = countFor[s.slug];
            return (
              <li key={s.slug}>
                <Link href={`/philosophy/${s.slug}`}>
                  <Icon size={21} strokeWidth={1.5} />
                  <div>
                    <h3 className="serif">{t(s.key)}</h3>
                    <p>{tl(DESCRIPTIONS[s.slug as keyof typeof DESCRIPTIONS])}</p>
                    {!!n && <small>{lang === "zh" ? `${n} 条个人记录` : `${n} personal ${n === 1 ? "entry" : "entries"}`}</small>}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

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
