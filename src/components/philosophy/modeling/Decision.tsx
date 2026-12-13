"use client";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { l } from "@/features/philosophy/content/l";
import { UTILITY_LABELS } from "@/features/philosophy/content/modeling";
import { LIT_BY_ID } from "@/features/philosophy/content/literature";
import { UTILITY_KEYS, utility, type UtilityAction } from "@/features/philosophy/models";
import { useDoc } from "@/lib/philosophy/useDoc";
import { useT } from "@/stores/philosophy";
import { Button } from "@/components/ui/button";
import { Caveat, NoteBox, Panel, PhilPage, Tex } from "../common";

const PRESET: UtilityAction[] = [
  { name: "Investigate the unrewarded math problem", outcome: 0, intrinsic: 6, information: 2, effort: 3, harm: 0, opportunity: 2 },
  { name: "Do paid routine work instead", outcome: 4, intrinsic: 0, information: 0, effort: 2, harm: 0, opportunity: 3 },
];
const CHECKS = [
  l("Did I count the enjoyment of effort as intrinsic value AND as a lower effort cost? (count it once)", "我是否既把对努力的享受算作内在价值，又算作更低的努力成本？（只算一次）"),
  l("Is 'learning' in information value (better future choices) separate from enjoying learning (intrinsic)?", "信息价值中的“学习”（更好的未来选择）是否与享受学习（内在价值）分开？"),
  l("Is recognition counted in outcome value only, not again as identity value?", "认可是否只计入结果价值，而没有再计为身份价值？"),
  l("Does opportunity cost use the best alternative only, not the sum of all alternatives?", "机会成本是否只取最佳替代选项，而不是所有替代选项之和？"),
];

export function DecisionTheory() {
  const { tl } = useT();
  const [actions, setActions] = useDoc<UtilityAction[]>("decision:utility", PRESET);
  const [checks, setChecks] = useDoc<boolean[]>("decision:checks", CHECKS.map(() => false));
  const data = actions.map((a) => ({ name: a.name || "—", U: utility(a) }));
  const upd = (i: number, c: Partial<UtilityAction>) => setActions(actions.map((a, j) => (j === i ? { ...a, ...c } : a)));
  return (
    <PhilPage
      wide
      kicker={tl(l("Mathematical Modeling", "数学建模"))}
      title={tl(l("Decision theory workspace", "决策理论工作区"))}
      intro={
        <>
          <Tex tex={String.raw`U(a) = V_{\text{outcome}} + V_{\text{intrinsic}} + V_{\text{information}} - C_{\text{effort}} - C_{\text{harm}} - C_{\text{opportunity}}`} />
          {tl(l("An illustrative utility model. Can a person rationally choose an activity whose external expected reward is zero? Edit every component.", "一个示例效用模型。一个人能否理性地选择外部预期回报为零的活动？每个成分都可编辑。"))}
        </>
      }
      actions={<Caveat kind="illustrative" />}
    >
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[820px] text-[13px]">
          <thead className="bg-surface">
            <tr>
              <th className="p-2 text-left font-medium text-muted">{tl(l("Action", "行动"))}</th>
              {UTILITY_KEYS.map((k) => (
                <th key={k} className="p-2 text-left font-medium text-muted" title={tl(UTILITY_LABELS[k].hint)}>
                  {UTILITY_LABELS[k].sign > 0 ? "+" : "−"} {tl(UTILITY_LABELS[k].label)}
                </th>
              ))}
              <th className="p-2 text-left font-medium text-ink">U(a)</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {actions.map((a, i) => (
              <tr key={i} className="border-t border-line">
                <td className="p-2">
                  <input aria-label={tl(l("Action name", "行动名称"))} value={a.name} onChange={(e) => upd(i, { name: e.target.value })} className="h-8 w-56 rounded border border-line bg-bg px-2 text-ink" />
                </td>
                {UTILITY_KEYS.map((k) => (
                  <td key={k} className="p-2">
                    <input type="number" step={0.5} aria-label={`${a.name} · ${tl(UTILITY_LABELS[k].label)}`} value={a[k]} onChange={(e) => upd(i, { [k]: Number(e.target.value) || 0 })} className="h-8 w-20 rounded border border-line bg-bg px-2 text-ink" />
                  </td>
                ))}
                <td className="p-2 font-mono text-ink" data-testid={`utility-${i}`}>
                  {utility(a).toFixed(1)}
                </td>
                <td className="p-2">
                  <Button size="icon-sm" variant="ghost" aria-label={tl(l("Remove action", "删除行动"))} onClick={() => setActions(actions.filter((_, j) => j !== i))}>
                    <Trash2 size={13} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setActions([...actions, { name: "", outcome: 0, intrinsic: 0, information: 0, effort: 0, harm: 0, opportunity: 0 }])}>
          <Plus size={12} /> {tl(l("Add action", "添加行动"))}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setActions(PRESET)}>
          {tl(l("Load zero-external-reward example", "载入外部回报为零的示例"))}
        </Button>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Panel title={tl(l("Comparison", "比较"))}>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "var(--muted)" }} interval={0} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted)" }} />
                <Tooltip contentStyle={{ background: "var(--bg)", border: "1px solid var(--line)", fontSize: 12 }} />
                <ReferenceLine y={0} stroke="var(--muted)" />
                <Bar dataKey="U" isAnimationActive={false}>
                  {data.map((d, i) => (
                    <Cell key={i} fill={d.U >= 0 ? "#3f6b4f" : "#a5574a"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[12px] text-muted">
            {tl(l("With outcome value 0, the problem can still win if intrinsic and information value exceed effort and opportunity costs. Whether people actually choose this way is an empirical question — see", "即使结果价值为0，只要内在价值与信息价值超过努力与机会成本，这道题仍可能胜出。人们是否真的如此选择是一个实证问题——参见"))}{" "}
            <Link href="/philosophy/literature#lit-inzlicht-2018" className="text-accent-ink hover:underline">
              {LIT_BY_ID["inzlicht-2018"].authors.split(",")[0]} (2018)
            </Link>
            .
          </p>
        </Panel>
        <Panel title={tl(l("Avoid double counting", "避免重复计算"))}>
          <ul className="space-y-1.5 text-[13px]">
            {CHECKS.map((c, i) => (
              <li key={i}>
                <label className="flex items-start gap-2">
                  <input type="checkbox" checked={!!checks[i]} onChange={(e) => setChecks(checks.map((x, j) => (j === i ? e.target.checked : x)))} className="mt-1" />
                  <span className="text-ink">{tl(c)}</span>
                </label>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={tl(l("Normative: what should I choose?", "规范性：我应当选择什么？"))}>
          <p className="mb-2 text-[12.5px] text-muted">{tl(l("A normative model states what a reasoner with these values ought to choose.", "规范性模型说明持有这些价值的推理者应当如何选择。"))}</p>
          <NoteBox id="decision:normative" rows={3} />
        </Panel>
        <Panel title={tl(l("Descriptive: how do people actually choose?", "描述性：人们实际上如何选择？"))}>
          <p className="mb-2 text-[12.5px] text-muted">{tl(l("Descriptive models must account for effort avoidance, peak-end memory, social pressure and habit — which a clean utility sum ignores.", "描述性模型必须考虑努力回避、峰终记忆、社会压力与习惯——而简洁的效用加总忽略了这些。"))}</p>
          <NoteBox id="decision:descriptive" rows={3} />
        </Panel>
      </div>
    </PhilPage>
  );
}
