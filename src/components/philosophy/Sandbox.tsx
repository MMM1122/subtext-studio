"use client";
import { Notes, useSheet } from "./research/Shared";
import { Select } from "@/components/ui/field";
import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { frameworkConflicts, interpretDecision } from "@/features/philosophy/logic";
import { FRAMEWORK_IDS, type DecisionScenario } from "@/features/philosophy/types";
import { useDecisions } from "@/lib/philosophy/hooks";
import { addDecision, deleteDecision, removeDecisionAction, updateDecision } from "@/lib/philosophy/repo";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { BufferedInput } from "@/components/ui/field";
import { EmptyState, Loading, Notice } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { FrameworkDot, PhilPage, Field } from "./common";

export function DecisionSandbox() {
  const { t, lang } = useT();
  const decisions = useDecisions();
  const [open, setOpen] = useState<string | null>(null);
  const zh = lang === "zh";
  if (!decisions) return <Loading />;
  const current = decisions.find((d) => d.id === open) ?? decisions[0] ?? null;

  return (
    <PhilPage
      wide
      kicker={t("labName")}
      title={t("sandbox")}
      intro={
        zh
          ? "写下你面临的选择，从六种视角权衡得失，再写下自己的判断。"
          : "Describe a decision and weigh its trade-offs from six perspectives. Write your own conclusion."
      }
      actions={
        <Button
          variant="primary"
          onClick={async () => {
            const d = await addDecision();
            setOpen(d.id);
          }}
        >
          <Plus size={14} /> {zh ? "新建情境" : "New scenario"}
        </Button>
      }
    >
      <a href="/philosophy/builder#ethics" className="rs-link mb-4 inline-block">{zh?"伦理决策沙盘":"Ethical Decision Sandbox"} →</a>
      <Select
        className="mb-5 w-full"
        value=""
        aria-label={zh ? "使用示例" : "Use a scenario template"}
        onChange={async (e) => {
          const row = cases[Number(e.target.value)];
          if (!row) return;
          const [title, ...actions] = row[zh ? 1 : 0].split("|");
          const d = await addDecision(title);
          await updateDecision(d.id, { actions });
          setOpen(d.id);
        }}
      >
        <option value="" disabled>
          {zh ? "从假设情境开始…" : "Start from a hypothetical scenario…"}
        </option>
        {cases.map((row, i) => (
          <option value={i} key={i}>
            {row[zh ? 1 : 0].split("|")[0]}
          </option>
        ))}
      </Select>
      {decisions.length === 0 ? (
        <EmptyState
          title={zh ? "还没有决策情境" : "No decision scenarios yet"}
          action={
            <Button
              variant="primary"
              onClick={async () => {
                const d = await addDecision();
                setOpen(d.id);
              }}
            >
              <Plus size={14} /> {zh ? "新建情境" : "New scenario"}
            </Button>
          }
        >
          {zh
            ? "例如：是否接受一份收入更高但更占用时间的工作；是否搬到另一座城市；是否把一项爱好变成职业。"
            : "For example: whether to take a better-paid job that demands more time; whether to move cities; whether to turn a pastime into a profession."}
        </EmptyState>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <ul className="space-y-1.5">
            {decisions.map((d) => (
              <li key={d.id}>
                <button
                  onClick={() => setOpen(d.id)}
                  aria-current={current?.id === d.id}
                  className={cn(
                    "w-full rounded-md border px-3 py-2 text-left",
                    current?.id === d.id ? "border-accent bg-surface" : "border-line hover:bg-surface/60",
                  )}
                >
                  <div className="truncate text-[13.5px] text-ink">{d.title || (zh ? "未命名情境" : "Untitled scenario")}</div>
                  <div className="text-[11px] text-muted">
                    {d.actions.filter(Boolean).length} {zh ? "个选项" : "options"} · {new Date(d.updatedAt).toLocaleDateString()}
                  </div>
                </button>
              </li>
            ))}
          </ul>
          {current && <ScenarioEditor key={current.id} d={current} onDeleted={() => setOpen(null)} />}
        </div>
      )}
    </PhilPage>
  );
}

function ScenarioEditor({ d, onDeleted }: { d: DecisionScenario; onDeleted: () => void }) {
  const { t, tl, lang } = useT();
  const [confirm, setConfirm] = useState(false);
  const zh = lang === "zh";
  const set = (changes: Partial<DecisionScenario>) => void updateDecision(d.id, changes);
  const sheet = useSheet("decision:" + d.id);
  const readings = interpretDecision(d, lang);
  const conflicts = frameworkConflicts([...FRAMEWORK_IDS]);
  // Original indices of the non-empty actions, so letters match the list above.
  const letters = d.actions.flatMap((a, i) => (a.trim() ? [i] : []));

  return (
    <div className="min-w-0 space-y-6">
      <section className="space-y-3 rounded-lg border border-line bg-bg p-4">
        <Field label={t("title")}>
          <BufferedInput
            value={d.title}
            onCommit={(v) => set({ title: v })}
            placeholder={zh ? "这个决定是关于什么的？" : "What is this decision about?"}
            className="serif text-[16px]"
          />
        </Field>
        <Field label={zh ? "背景" : "Context"}>
          <BufferedInput multiline rows={3} value={d.context} onCommit={(v) => set({ context: v })} />
        </Field>
        <div>
          <div className="mb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
            {zh ? "可选的行动" : "Available actions"}
          </div>
          <ul className="space-y-1.5">
            {d.actions.map((a, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-5 text-right font-mono text-[11px] text-muted">{String.fromCharCode(65 + i)}</span>
                <BufferedInput
                  value={a}
                  onCommit={(v) => set({ actions: d.actions.map((x, j) => (j === i ? v : x)) })}
                  aria-label={`${zh ? "行动" : "Action"} ${i + 1}`}
                />
                <Button size="icon-sm" variant="ghost" onClick={() => void removeDecisionAction(d.id, i)} aria-label={t("delete")}>
                  <X size={14} />
                </Button>
              </li>
            ))}
          </ul>
          <Button size="sm" variant="outline" className="mt-2" onClick={() => set({ actions: [...d.actions, ""] })}>
            <Plus size={13} /> {zh ? "添加行动" : "Add action"}
          </Button>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label={zh ? "约束条件" : "Constraints"}>
            <BufferedInput multiline rows={2} value={d.constraints} onCommit={(v) => set({ constraints: v })} />
          </Field>
          <Field label={zh ? "个人价值" : "Personal values"}>
            <BufferedInput multiline rows={2} value={d.values} onCommit={(v) => set({ values: v })} />
          </Field>
          <Field label={zh ? "不确定因素" : "Uncertainties"}>
            <BufferedInput multiline rows={2} value={d.uncertainties} onCommit={(v) => set({ uncertainties: v })} />
          </Field>
          <Field label={zh ? "预期后果" : "Expected consequences"}>
            <BufferedInput multiline rows={2} value={d.consequences} onCommit={(v) => set({ consequences: v })} />
          </Field>
          <Field label={zh ? "潜在机会成本" : "Potential opportunity costs"} className="md:col-span-2">
            <BufferedInput multiline rows={2} value={d.opportunityCosts} onCommit={(v) => set({ opportunityCosts: v })} />
          </Field>
        </div>
        <Notes
          sheet={sheet}
          rows={2}
          items={{
            interest: ["Interest", "兴趣"],
            autonomy: ["Autonomy", "自主性"],
            harm: ["Potential harm", "潜在伤害"],
            short: ["Short-term outcome", "短期结果"],
            long: ["Long-term outcome", "长期结果"],
            counterfactual: ["What changes if reward or recognition disappears?", "奖励或认可消失会怎样？"],
          }}
        />
        <div className="rs-two">
          {d.actions.map(
            (a, i) =>
              a.trim() && (
                <Notes
                  key={i}
                  rows={2}
                  sheet={sheet}
                  items={{ ["option-" + i]: ["Without external reward · " + a, "无外在回报 · " + a] }}
                />
              ),
          )}
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="serif text-[21px] text-ink">{zh ? "六种框架的解读" : "Six framework readings"}</h2>
          <p className="text-[12px] italic text-muted">
            {zh
              ? "由策划模板与你的文字生成，并非人工智能，也不代表这些作者本人的言论。"
              : "Built from curated templates and your own words — not AI, and not the authors' actual words."}
          </p>
        </div>
        {d.actions.filter((a) => a.trim()).length === 0 && (
          <Notice className="mb-3">
            {zh
              ? "添加至少一个行动，每个框架会针对它提出具体的问题。"
              : "Add at least one action and each framework will pose specific questions about it."}
          </Notice>
        )}
        <div className="grid gap-3 xl:grid-cols-2">
          {readings.map((r) => {
            const f = FRAMEWORKS[r.frameworkId];
            return (
              <article key={r.frameworkId} className="flex flex-col rounded-lg border border-line bg-bg p-4">
                <div className="mb-2 flex items-center gap-2">
                  <FrameworkDot id={r.frameworkId} />
                  <h3 className="serif text-[16px] text-ink">{tl(f.thinker)}</h3>
                  <span className="ml-auto text-[11px] text-muted">{r.emphasis}</span>
                </div>
                <p className="serif text-[15px] italic leading-relaxed text-ink">{r.coreQuestion}</p>
                {r.actionQuestions.length > 0 && (
                  <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-ink">
                    {r.actionQuestions.map((q, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono text-[11px] leading-5 text-gold">
                          {String.fromCharCode(65 + (letters[i] ?? i))}
                        </span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <dl className="mt-3 space-y-1.5 text-[12.5px] leading-relaxed">
                  <div>
                    <dt className="phil-kicker inline">{zh ? "价值 " : "Values "}</dt>
                    <dd className="inline text-muted">{r.values}</dd>
                  </div>
                  <div>
                    <dt className="phil-kicker inline">{zh ? "不确定性 " : "Uncertainty "}</dt>
                    <dd className="inline text-muted">{r.uncertainty}</dd>
                  </div>
                  <div>
                    <dt className="phil-kicker inline">{zh ? "机会成本 " : "Opportunity cost "}</dt>
                    <dd className="inline text-muted">{r.cost}</dd>
                  </div>
                </dl>
                <p className="mt-2 text-[11.5px] italic text-muted">
                  {zh ? "局限：" : "Limit: "}
                  {r.caution}
                </p>
                <div className="mt-3 flex-1" />
                <BufferedInput
                  multiline
                  rows={2}
                  value={d.frameworkNotes[r.frameworkId] ?? ""}
                  onCommit={(v) => set({ frameworkNotes: { ...d.frameworkNotes, [r.frameworkId]: v } })}
                  placeholder={zh ? "你对这一解读的回应……" : "Your response to this reading…"}
                  aria-label={`${tl(f.thinker)} — ${t("notes")}`}
                />
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="serif mb-2 text-[19px] text-ink">
          {zh ? "哲学冲突与不同视角" : "Philosophical conflicts and alternative perspectives"}
        </h2>
        <ul className="grid gap-2 md:grid-cols-2">
          {conflicts.map((c) => (
            <li key={`${c.a}-${c.b}`} className="rounded-md border border-line p-3 text-[12.5px] leading-relaxed text-muted">
              <div className="mb-1 flex items-center gap-1.5 text-[13px] text-ink">
                <FrameworkDot id={c.a} /> {tl(FRAMEWORKS[c.a].thinker)} <span className="text-muted">×</span> <FrameworkDot id={c.b} />{" "}
                {tl(FRAMEWORKS[c.b].thinker)}
              </div>
              {tl(c.text)}
            </li>
          ))}
        </ul>
        <Notice className="mt-3">
          {zh
            ? "沙盘不会宣布任何框架获胜。分歧本身就是信息。"
            : "The sandbox does not declare any framework the winner. The disagreement is itself information."}
        </Notice>
      </section>

      <section className="rounded-lg border border-gold/50 bg-bg p-4">
        <h2 className="serif mb-1 text-[19px] text-ink">{zh ? "你的综合" : "Your synthesis"}</h2>
        <p className="mb-2 text-[12.5px] text-muted">
          {zh
            ? "在权衡这些视角之后，你倾向于什么？为什么？哪些问题仍然悬而未决？"
            : "Having weighed these perspectives, where do you lean, and why? What remains unresolved?"}
        </p>
        <BufferedInput
          multiline
          rows={5}
          value={d.synthesis}
          onCommit={(v) => set({ synthesis: v })}
          aria-label={zh ? "你的综合" : "Your synthesis"}
        />
      </section>

      <div className="flex justify-end">
        <Button size="sm" variant="danger" onClick={() => setConfirm(true)}>
          <Trash2 size={13} /> {zh ? "删除情境" : "Delete scenario"}
        </Button>
      </div>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        danger
        title={zh ? "删除此情境？" : "Delete this scenario?"}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          await deleteDecision(d.id);
          onDeleted();
        }}
      />
    </div>
  );
}

const cases = [
  ["Doctorate or income?|Enter a PhD program|Take a paid role", "读博还是收入？|攻读博士|从事有薪工作"],
  ["Interest or a higher salary?|Choose the interesting career|Choose higher pay", "兴趣还是高薪？|选择感兴趣的职业|选择高薪"],
  ["Recognition or inquiry?|Pursue an award|Explore independently", "认可还是探索？|追求奖项|独立探索"],
  ["After a failure|Try again|Change direction", "失败之后|再次尝试|改变方向"],
  ["Peace or growth?|Protect quiet time|Take a demanding opportunity", "平静还是成长？|保留安静时间|接受高要求的机会"],
  [
    "Meaningful but uninteresting work|Accept a meaningful duty|Find another contribution",
    "有意义但无趣的工作|承担责任|寻找其他贡献方式",
  ],
  ["Challenge for enjoyment|Choose a difficult puzzle|Choose an easier route", "享受挑战|选一道难题|选择轻松途径"],
];
