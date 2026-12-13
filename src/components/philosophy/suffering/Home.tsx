"use client";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { l } from "@/features/philosophy/content/l";
import { LIT_BY_ID } from "@/features/philosophy/content/literature";
import { CRITIQUES, DISTINCTIONS, GM_POINTS, GM_SOURCE } from "@/features/philosophy/content/suffering";
import { useT } from "@/stores/philosophy";
import { Caveat, NoteBox, Panel, PhilPage } from "../common";

export function SufferingHome() {
  const { tl } = useT();
  const gm = LIT_BY_ID[GM_SOURCE];
  return (
    <PhilPage
      wide
      kicker={tl(l("The Construction of Suffering: Beyond Meaning", "痛苦的认知建构：超越意义"))}
      title={tl(l("Why can the same challenge be suffering for one person and enjoyment for another?", "为什么同样的挑战，对一个人是痛苦，对另一个人却是享受？"))}
      intro={tl(
        l(
          "A research module that starts from Nietzsche's analysis of suffering and meaning, records your critique of its premise, and moves on to definitions, models and experiments.",
          "一个研究模块：从尼采对痛苦与意义的分析出发，记录你对其前提的批判，再走向定义、模型与实验。",
        ),
      )}
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Panel title={tl(l("1 · Nietzsche's proposition (GM III §28)", "1 · 尼采的命题（《谱系》第三篇第28节）"))}>
          <p className="mb-3 text-[13px] text-muted">
            {gm.authors}, <i>{gm.title}</i>. {gm.venue}.{" "}
            <a href={gm.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent-ink hover:underline">
              {tl(l("Read the text", "阅读原文"))} <ExternalLink size={11} />
            </a>
          </p>
          <ol className="space-y-3">
            {GM_POINTS.map((p, i) => (
              <li key={i} className="phil-prose">
                <p className="serif text-[15.5px] leading-snug text-ink">
                  {i + 1}. {tl(p.claim)}
                </p>
                <p className="text-[13px] text-muted">{tl(p.note)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[12px] italic text-muted">
            {tl(l("Paraphrased analysis, not quotation. This is the historical and philosophical starting point; the critique below is yours.", "转述性分析，并非引文。这是历史与哲学的起点；下面的批判属于你。"))}
          </p>
        </Panel>
        <Panel title={tl(l("Keep five questions apart", "把五个问题分开"))}>
          <ol className="space-y-2.5">
            {DISTINCTIONS.map((d, i) => (
              <li key={i}>
                <p className="text-[14px] font-medium text-ink">
                  {i + 1}. {tl(d.q)}
                </p>
                <p className="text-[12.5px] text-muted">{tl(d.note)}</p>
              </li>
            ))}
          </ol>
          <div className="mt-3">
            <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{tl(l("Apply them to one case", "把它们用于一个案例"))}</div>
            <NoteBox id="suff:distinctions" rows={4} placeholder={tl(l("e.g. my thesis year: (1) exists? (2) meaning? (3) worth it? (4) sought? (5) by-product?", "例如：我写论文的那一年：(1) 存在吗？(2) 有意义吗？(3) 值得吗？(4) 是被追求的吗？(5) 是副产品吗？"))} />
          </div>
        </Panel>
      </div>

      <section className="mt-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h2 className="serif text-[22px] text-ink">{tl(l("2 · Challenging Nietzsche's Premise", "2 · 挑战尼采的前提"))}</h2>
          <Caveat kind="user" />
        </div>
        <p className="mb-4 max-w-3xl text-[13.5px] text-muted">
          {tl(l("Your eight propositions, treated as philosophical claims and testable hypotheses — not established findings. Counterexamples, alternative explanations and tests are generated starting points.", "你的八个命题，被视为哲学主张与可检验的假设——而非已确立的发现。反例、替代解释与检验方案是生成的起点。"))}
        </p>
        <ol className="grid gap-3 lg:grid-cols-2">
          {CRITIQUES.map((c) => (
            <li key={c.n} className="rounded-lg border border-line bg-bg p-4">
              <p className="serif text-[16px] leading-snug text-ink">
                <span className="mr-1.5 font-mono text-[12px] text-gold">{c.n}.</span>
                {tl(c.text)}
              </p>
              <dl className="mt-2 space-y-1.5 text-[13px]">
                <div>
                  <dt className="inline font-medium text-ink">{tl(l("Counterexample", "反例"))}: </dt>
                  <dd className="inline text-muted">{tl(c.counterexample)}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-ink">{tl(l("Alternative explanation", "替代解释"))}: </dt>
                  <dd className="inline text-muted">{tl(c.alternative)}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-ink">{tl(l("How to test", "如何检验"))}: </dt>
                  <dd className="inline text-muted">{tl(c.test)}</dd>
                </div>
              </dl>
              {c.proposition && (
                <Link href={`/philosophy/my-philosophy#p-${c.proposition}`} className="mt-2 inline-block text-[12px] text-accent-ink hover:underline">
                  → {tl(l("Proposition", "命题"))} P{c.proposition}
                </Link>
              )}
              <div className="mt-2">
                <NoteBox id={`critique:${c.n}`} stance rows={2} placeholder={tl(l("Your response…", "你的回应……"))} />
              </div>
            </li>
          ))}
        </ol>
      </section>
      <p className="mt-8 text-[12px] text-muted">
        {tl(l("Note: no earlier 'Meaning of Suffering' module existed in this codebase, so this module begins from the Nietzsche analysis above.", "说明：本代码库中此前没有“痛苦的意义”模块，因此本模块以上述尼采分析为起点。"))}
      </p>
    </PhilPage>
  );
}
