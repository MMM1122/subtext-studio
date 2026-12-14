"use client";
import { useState } from "react";
import { decisionFields, actionIds, scenarios } from "@/features/philosophy/personal/decisions";
import { BufferedInput, Select, Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { newId } from "@/lib/utils/id";
import { writeSheet, removeAudit } from "@/lib/philosophy/research";
import {
  Panel,
  Notes,
  Options,
  useGroup,
  useSheet,
  useWords,
  Versions,
  useFragment,
  type SheetState,
  type Pair,
} from "../research/Shared";

const auditTypes: Record<string, Pair> = {
  chosen: ["Chosen responsibility", "自选责任"],
  contract: ["Contractual responsibility", "合同责任"],
  moral: ["Moral responsibility", "道德责任"],
  social: ["Social expectation", "社会期待"],
  imposed: ["Imposed obligation", "强加的义务"],
  internal: ["Internalized obligation", "内化的义务"],
};
const bases: Record<string, Pair> = {
  consent: ["Consent", "同意"],
  promise: ["Commitment", "承诺"],
  cause: ["Causation", "因果关系"],
  duty: ["Moral obligation", "道德义务"],
};
const auditFields: Record<string, Pair> = {
  origin: ["Who or what created this responsibility?", "这项责任源自谁或什么？"],
  basis: ["What supports or challenges this basis?", "哪些理由支持或质疑这一依据？"],
  benefit: ["Who benefits?", "谁受益？"],
  burden: ["Who bears the cost?", "谁承担代价？"],
  reject: ["What happens if I refuse?", "拒绝会有什么后果？"],
  protect: ["Whose legitimate interests would this protect?", "这保护了谁的正当利益？"],
  reason: ["What makes the expectation reasonable or unreasonable?", "这一期待为何合理或不合理？"],
  other: ["How else could I meet the underlying need?", "还有什么方法可以满足实际需要？"],
};
function Checks({ items, sheet }: { items: Record<string, Pair>; sheet: SheetState }) {
  const w = useWords();
  return (
    <div className="rs-actions">
      {Object.entries(items).map(([key, label]) => (
        <Button
          key={key}
          aria-pressed={sheet.fields[key] === "yes"}
          onClick={() => void sheet.save({ [key]: sheet.fields[key] === "yes" ? "no" : "yes" })}
        >
          {w(...label)}
        </Button>
      ))}
    </div>
  );
}
export function Audit() {
  const w = useWords(),
    [text, setText] = useState("");
  const id = useFragment().split("/")[1],
    rows = useGroup("audit");
  const current = rows.find((row) => row.id === "audit:" + id) ?? rows[0];
  const s = useSheet(current?.id ?? "audit:none");
  return (
    <>
      <p className="rs-caution">
        {w(
          "An unchosen duty may still protect someone. A popular expectation still needs a reason. Examine consent and reliance separately.",
          "未选择的责任也可能保护他人。普遍的期待仍需正当理由。分别考察同意与信赖。",
        )}
      </p>
      <form
        className="flex gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!text.trim()) return;
          const key = newId();
          await writeSheet("audit:" + key, { title: text.trim() });
          setText("");
          window.location.hash = "responsibility/" + key;
        }}
      >
        <Input
          className="min-w-0"
          placeholder={w("Name a responsibility", "输入一项责任")}
          aria-label={w("New responsibility", "新责任")}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button type="submit" variant="primary" disabled={!text.trim()}>
          {w("Start audit", "开始审查")}
        </Button>
      </form>
      {current ? (
        <div className="rs-catalog">
          <aside>
            <nav>
              {rows.map((row) => (
                <a key={row.id} href={"#responsibility/" + row.id.slice(6)} aria-current={row.id === current.id ? "page" : undefined}>
                  {row.fields.title || w("Untitled audit", "未命名审查")}
                </a>
              ))}
            </nav>
          </aside>
          <Panel
            key={current.id}
            title={current.fields.title || w("Untitled audit", "未命名审查")}
            tag={w("Private audit", "私人审查")}
          >
            <Notes sheet={s} items={{ title: ["Responsibility", "责任"] }} rows={1} />
            <h3>{w("Which descriptions fit? Select any.", "符合哪些描述？可多选。")}</h3>
            <Checks items={auditTypes} sheet={s} />
            <h3>{w("Possible grounds", "可能的依据")}</h3>
            <Checks items={bases} sheet={s} />
            <Notes sheet={s} items={auditFields} />
            <Options
              sheet={s}
              name="assessment"
              title={["My assessment", "我的评估"]}
              choices={{
                open: ["Unresolved", "待定"],
                reasonable: ["Reasonable responsibility", "合理责任"],
                mixed: ["Partly justified", "部分正当"],
                unreasonable: ["Unreasonable expectation", "不合理的期待"],
              }}
            />
            <Notes sheet={s} items={{ next: ["What I will do or renegotiate", "我会如何行动或重新协商"] }} />
            <Versions sheet={s} labels={{ ...auditTypes, ...bases, ...auditFields }} />
            <div className="rs-actions">
              <a className="rs-link" href="#ethics">
                {w("Compare possible actions", "比较可行行动")} →
              </a>
              <Button
                variant="danger"
                onClick={async () => {
                  if (window.confirm(w("Delete this audit and its saved versions?", "删除这项审查及其历史版本？"))) {
                    await removeAudit(current.id);
                    window.location.hash = "responsibility";
                  }
                }}
              >
                {w("Delete audit", "删除审查")}
              </Button>
            </div>
          </Panel>
        </div>
      ) : (
        <Panel title={w("No responsibilities recorded", "尚无责任记录")}>
          <p>
            {w(
              "Start with one commitment or expectation. For example, consider the difference between promising to help and being expected to be always available.",
              "先记录一个承诺或期待。例如，答应帮忙与被期待随时待命有什么区别？",
            )}
          </p>
        </Panel>
      )}
      <div className="rs-actions">
        <a className="rs-link" href="https://plato.stanford.edu/entries/promises/" target="_blank" rel="noreferrer">
          {w("External reading · Promises", "外部参考 · 承诺")} ↗
        </a>
        <a className="rs-link" href="https://plato.stanford.edu/entries/special-obligations/" target="_blank" rel="noreferrer">
          {w("Special obligations", "特殊义务")} ↗
        </a>
      </div>
    </>
  );
}
export function useCase() {
  const w = useWords(),
    id = useFragment().split("/")[1];
  const item = scenarios.find((c) => c.id === id) ?? scenarios[0];
  const s = useSheet("v11:case:" + item.id);
  const names = item.actions.map((a, i) => s.fields["action-" + actionIds[i]]?.trim() || w(...a));
  return { item, s, names };
}
export function CaseHeader({ view }: { view: string }) {
  const w = useWords(),
    { item } = useCase();
  return (
    <section className="pf-case">
      <label className="rs-label">
        {w("Hypothetical scenario", "假设情境")}
        <Select
          aria-label={w("Scenario", "情境")}
          value={item.id}
          onChange={(e) => {
            window.location.hash = view + "/" + e.target.value;
          }}
        >
          {scenarios.map((x) => (
            <option key={x.id} value={x.id}>
              {x.id} · {w(...x.title)}
            </option>
          ))}
        </Select>
      </label>
      <p>{w(...item.context)}</p>
      <p className="serif">{w(...item.tension)}</p>
    </section>
  );
}
export function Decisions({ pursuit = false }: { pursuit?: boolean }) {
  const w = useWords(),
    { item, s, names } = useCase();
  const [section, set] = useState(0);
  const path = pursuit ? "pursuit" : "ethics";
  const model = "/philosophy/modeling#constrained/" + item.id;
  const groups = [
    ["Value and autonomy", "价值与自主"],
    ["Costs and risk", "代价与风险"],
    ["Obligations and alternatives", "义务与替代方案"],
    ["All dimensions", "所有维度"],
  ];
  return (
    <>
      <CaseHeader view={path} />
      <div className="rs-actions">
        <a href={"#" + (pursuit ? "ethics" : "pursuit") + "/" + item.id} className="rs-link">
          {pursuit ? w("Compare ethical consequences", "比较伦理后果") : w("Examine my reasons", "审视我的理由")} →
        </a>
        <a href="#responsibility" className="rs-link">
          {w("Responsibility Audit", "责任审查")} →
        </a>
        <a className="rs-link" href={model}>
          {w("Constrained Utility Model", "约束效用模型")} →
        </a>
      </div>
      <Panel
        key={item.id}
        title={
          pursuit
            ? w("What makes this pursuit worth choosing?", "这项追求为何值得选择？")
            : w("Compare three possible actions", "比较三种可能行动")
        }
        tag={w("Editable alternatives · shared with this scenario’s model", "可编辑的选择 · 与该情境的模型共用")}
      >
        <div className="pf-columns">
          {item.actions.map((a, i) => (
            <label key={i} className="rs-label">
              {w("Action", "行动") + " " + actionIds[i]}
              <BufferedInput
                aria-label={w("Action", "行动") + " " + actionIds[i]}
                value={s.fields["action-" + actionIds[i]] ?? w(...a)}
                onCommit={(v) => void s.save({ ["action-" + actionIds[i]]: v })}
              />
            </label>
          ))}
        </div>
        {pursuit ? (
          <>
            <p>
              {w(
                "Begin with a reason you would still endorse privately. Compare the activity itself with its promised result. Identify any limits before counting benefits.",
                "先找出即使无人知晓也愿认可的理由。比较活动本身与预期结果，计算收益前先明确界限。",
              )}
            </p>
            <Notes
              sheet={s}
              items={{
                want: ["Whose desire is this?", "这是谁的愿望？"],
                today: ["What is worth doing today even without success?", "即使未成功，今天做什么也值得？"],
                risk: ["What could go wrong and at whose expense?", "哪里可能出错？谁承担代价？"],
                limits: ["Which commitments or rights set limits?", "哪些承诺或权利划定界限？"],
                alternative: ["Which option preserves the goal at lower cost?", "哪个选项能以较低成本保留目标？"],
                future: ["What would my future self have to repair?", "未来的我需要补救什么？"],
                trial: ["Smallest reversible experiment", "最小的可逆尝试"],
                stop: ["When will I stop, rest or reassess?", "何时停止、休息或重新评估？"],
              }}
            />
          </>
        ) : (
          <>
            <div className="rs-actions">
              {groups.map(([en, zh], i) => (
                <Button key={en} aria-pressed={i === section} onClick={() => set(i)}>
                  {w(en, zh)}
                </Button>
              ))}
            </div>
            {Object.entries(decisionFields).map(
              ([key, label], i) =>
                (section === 3 || Math.floor(i / 4) === section) && (
                  <fieldset key={key} className="pf-field">
                    <legend>{w(...label)}</legend>
                    <div className="pf-columns">
                      {actionIds.map((id, j) => (
                        <label className="rs-label" key={id}>
                          {id} · {names[j]}
                          <BufferedInput
                            multiline
                            rows={2}
                            aria-label={w(...label) + " · " + id}
                            value={s.fields[id + "-" + key] ?? ""}
                            onCommit={(v) => void s.save({ [id + "-" + key]: v })}
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ),
            )}
          </>
        )}
        <p className="rs-caution">
          {w(
            "The final judgment is yours. You can leave it open and compare revisions later.",
            "由你撰写最终判断。可以暂时悬置，日后比较修订。",
          )}
        </p>
        <Notes
          sheet={s}
          items={{ judgment: ["Final judgment", "最终判断"], revisit: ["What would change my judgment?", "什么会改变我的判断？"] }}
        />
        <Versions
          sheet={s}
          initial={Object.fromEntries(actionIds.map((id, i) => ["action-" + id, names[i]]))}
          labels={{ judgment: ["Final judgment", "最终判断"], revisit: ["Reconsider if", "重新考虑的条件"] }}
        />
      </Panel>
    </>
  );
}
