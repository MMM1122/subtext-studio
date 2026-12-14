"use client";
import { MetaWorkspace } from "./journey/Journey";
import { Home, ToolLinks, Manifesto, Evolution, Review } from "./personal/Framework";
import { Influences, Concepts, Literature } from "./personal/Perspectives";
import { Audit, Decisions } from "./personal/Cases";
import { Notebook, Meta } from "./research/Notebook";
import { useFragment } from "./research/Shared";
import { useEffect, useMemo, useState } from "react";
import { History, Plus, Save, Trash2 } from "lucide-react";
import { FRAMEWORK_LIST, FRAMEWORKS } from "@/features/philosophy/content/frameworks";
import { BELIEF_KIND_LABELS, BELIEF_STATUS_LABELS } from "@/features/philosophy/i18n";
import { diffBeliefs, statusCounts, type BeliefDiff } from "@/features/philosophy/logic";
import { BELIEF_KINDS, BELIEF_STATUSES, type BeliefItem, type BeliefKind, type BeliefStatus } from "@/features/philosophy/types";
import { useBeliefs, useVersions } from "@/lib/philosophy/hooks";
import { addBelief, deleteBelief, deleteVersion, saveVersion, updateBelief } from "@/lib/philosophy/repo";
import { useT } from "@/stores/philosophy";
import { toast } from "@/stores/ui";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
import { BufferedInput, Input, Select } from "@/components/ui/field";
import { EmptyState, Loading, Tabs } from "@/components/ui/misc";
import { cn } from "@/lib/utils/text";
import { FrameworkDot, PhilPage } from "./common";

export const STATUS_COLOR: Record<BeliefStatus, string> = {
  accepted: "#3f6b4f",
  rejected: "#a5574a",
  uncertain: "#8d9d8b",
  revising: "#b49a65",
};

function StatusChip({ status }: { status: BeliefStatus }) {
  const { tl } = useT();
  return (
    <span
      className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10.5px] leading-none"
      style={{ borderColor: STATUS_COLOR[status], color: STATUS_COLOR[status] }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: STATUS_COLOR[status] }} />
      {tl(BELIEF_STATUS_LABELS[status])}
    </span>
  );
}

export function PhilosophyBuilder() {
  const { t, lang } = useT(),
    zh = lang === "zh";
  const [hash, section] = useFragment().split("/");
  const pages = {
    home: [zh ? "总览" : "Overview", <Home key="home" />],
    influences: [zh ? "影响与立场" : "Influences & positions", <Influences key="influences" />],
    build: [zh ? "构建" : "Build", <BuildView key="build" />],
    propositions: [zh ? "命题" : "Propositions", <Notebook key="propositions" claims />],
    review: [zh ? "批判性审查" : "Critical review", <Review key="review" />],
    meta: [zh ? "元推理" : "Meta-reasoning", <MetaWorkspace key="meta"><Meta /></MetaWorkspace>],
    history: [zh ? "版本与比较" : "Versions & comparison", <HistoryView key="history" />],
    individualism: [zh ? "个人主义实验室" : "Individualism Lab", <Concepts key="concepts" />],
    pursuit: [zh ? "理性自我追求" : "Rational Self-Pursuit", <Decisions key="pursuit" pursuit />],
    responsibility: [zh ? "责任审查" : "Responsibility Audit", <Audit key="audit" />],
    ethics: [zh ? "伦理决策沙盘" : "Ethical Decision Sandbox", <Decisions key="ethics" />],
    literature: [zh ? "比较文学" : "Comparative Literature", <Literature key="literature" />],
    manifesto: [zh ? "个人宣言" : "Personal manifesto", <Manifesto key="manifesto" />],
    evolution: [zh ? "版本沿革" : "Edition comparison", <Evolution key="evolution" />],
  } as const;
  type Page = keyof typeof pages;
  const tab = Object.hasOwn(pages, hash) ? (hash as Page) : "home";
  useEffect(() => {
    document.getElementById("phil-main")?.scrollTo(0, 0);
  }, [tab]);
  const main: Page[] = ["home", "influences", "build", "propositions", "review", "meta", "history"];
  const tabs = (
    <Tabs<Page>
      className="pf-nav"
      value={main.includes(tab) ? tab : "home"}
      onChange={(v) => {
        window.location.hash = v;
      }}
      items={main.map((value) => ({ value, label: pages[value][0] }))}
    />
  );
  if (tab === "home" || (tab === "meta" && section === "journey"))
    return (
      <div className="lab-page pf-page">
        {tabs}
        <div className="rs">{pages[tab][1]}</div>
      </div>
    );
  return (
    <PhilPage
      wide
      title={pages[tab][0]}
      kicker={t("builder") + " · V1.1"}
      actions={
        <a className="rs-link" href="#home">
          ← {zh ? "我的思想" : "My Philosophy"}
        </a>
      }
    >
      {tabs}
      <div className="rs">
        {!main.includes(tab) && <ToolLinks current={tab} />}
        {tab === "history" && (
          <a className="rs-link" href="#evolution">
            {zh ? "对比 V1.0 和 V1.1" : "Compare V1.0 and V1.1"} →
          </a>
        )}
        {tab === "propositions" && (
          <p className="rs-caution">
            {zh
              ? "P001–006 保留自 V1.0，P007–016 为 V1.1 新增。这些个人命题可以质疑或反对。"
              : "P001–006 carry forward from V1.0. P007–016 are personal propositions introduced in V1.1. Each is open to challenge."}
          </p>
        )}
        {pages[tab][1]}
      </div>
    </PhilPage>
  );
}

function BuildView() {
  const { t, tl, lang } = useT();
  const items = useBeliefs();
  const [kind, setKind] = useState<BeliefKind>("belief");
  const [text, setText] = useState("");
  const [kindFilter, setKindFilter] = useState<BeliefKind | "all">("all");
  const [statusFilter, setStatusFilter] = useState<BeliefStatus | "all">("all");
  const [q, setQ] = useState("");
  const [del, setDel] = useState<BeliefItem | null>(null);
  const [versionLabel, setVersionLabel] = useState("");
  const zh = lang === "zh";
  if (!items) return <Loading />;
  const term = q.trim().toLowerCase();
  const shown = items.filter(
    (i) =>
      (kindFilter === "all" || i.kind === kindFilter) &&
      (statusFilter === "all" || i.status === statusFilter) &&
      (!term || `${i.text} ${i.note}`.toLowerCase().includes(term)),
  );
  const counts = statusCounts(items);

  return (
    <div className="space-y-5">
      <form
        className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-bg p-3"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!text.trim()) return;
          await addBelief(kind, text.trim());
          setText("");
        }}
      >
        <Select
          value={kind}
          onChange={(e) => setKind(e.target.value as BeliefKind)}
          aria-label={zh ? "类型" : "Kind"}
          className="w-auto"
        >
          {BELIEF_KINDS.map((k) => (
            <option key={k} value={k}>
              {tl(BELIEF_KIND_LABELS[k])}
            </option>
          ))}
        </Select>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={zh ? "写下一条信念、价值、原则……" : "Write a belief, value, principle…"}
          aria-label={zh ? "内容" : "Text"}
          className="min-w-[220px] flex-1"
        />
        <Button type="submit" variant="primary" disabled={!text.trim()}>
          <Plus size={14} /> {t("add")}
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="w-44" />
        <Select
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value as BeliefKind | "all")}
          aria-label={zh ? "类型筛选" : "Kind filter"}
          className="w-auto"
        >
          <option value="all">{zh ? "全部类型" : "All kinds"}</option>
          {BELIEF_KINDS.map((k) => (
            <option key={k} value={k}>
              {tl(BELIEF_KIND_LABELS[k])}
            </option>
          ))}
        </Select>
        <div className="flex flex-wrap gap-1" role="group" aria-label={zh ? "状态筛选" : "Status filter"}>
          {(["all", ...BELIEF_STATUSES] as const).map((s) => (
            <button
              key={s}
              aria-pressed={statusFilter === s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                "h-8 rounded-md border px-2 text-xs",
                statusFilter === s ? "border-accent bg-accent/10 text-ink" : "border-line text-muted hover:text-ink",
              )}
            >
              {s === "all" ? t("all") : `${tl(BELIEF_STATUS_LABELS[s])} · ${counts[s]}`}
            </button>
          ))}
        </div>
        <form
          className="ml-auto flex items-center gap-1.5"
          onSubmit={async (e) => {
            e.preventDefault();
            const v = await saveVersion(versionLabel);
            setVersionLabel("");
            toast(zh ? `已保存版本“${v.label}”` : `Saved version “${v.label}”`, "success");
          }}
        >
          <Input
            value={versionLabel}
            onChange={(e) => setVersionLabel(e.target.value)}
            placeholder={zh ? "版本名称" : "Version name"}
            aria-label={zh ? "版本名称" : "Version name"}
            className="h-8 w-36 text-xs"
          />
          <Button type="submit" size="sm" variant="outline" disabled={!items.length}>
            <Save size={13} /> {zh ? "保存版本" : "Save version"}
          </Button>
        </form>
      </div>

      {items.length === 0 ? (
        <EmptyState title={zh ? "你的个人哲学从一句话开始" : "Your philosophy starts with one sentence"}>
          {zh
            ? "写下一个你目前相信、但不完全确定的观点，并标记为“不确定”。之后添加支持它的证据与挑战它的反例。"
            : "Write down something you currently believe but aren't certain of, and mark it “uncertain”. Then add evidence that supports it and counterexamples that challenge it."}
        </EmptyState>
      ) : shown.length === 0 ? (
        <EmptyState title={t("noResults")} />
      ) : (
        <div className="space-y-5">
          {BELIEF_KINDS.filter((k) => shown.some((i) => i.kind === k)).map((k) => (
            <section key={k}>
              <h2 className="phil-kicker mb-2">{tl(BELIEF_KIND_LABELS[k])}</h2>
              <ul className="space-y-2">
                {shown
                  .filter((i) => i.kind === k)
                  .map((i) => (
                    <BeliefRow key={i.id} item={i} onDelete={() => setDel(i)} />
                  ))}
              </ul>
            </section>
          ))}
        </div>
      )}
      <ConfirmDialog
        open={!!del}
        onOpenChange={(o) => !o && setDel(null)}
        danger
        title={zh ? "删除此项？" : "Delete this item?"}
        description={zh ? "已保存的版本中仍会保留它。" : "Saved versions will still contain it."}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          if (del) await deleteBelief(del.id);
        }}
      />
    </div>
  );
}

function BeliefRow({ item, onDelete }: { item: BeliefItem; onDelete: () => void }) {
  const { t, tl, lang } = useT();
  const [more, setMore] = useState(false);
  const zh = lang === "zh";
  return (
    <li className="rounded-lg border border-line bg-bg p-3" style={{ borderLeft: `3px solid ${STATUS_COLOR[item.status]}` }}>
      <div className="flex flex-wrap items-start gap-2">
        <BufferedInput
          value={item.text}
          onCommit={(v) => void updateBelief(item.id, { text: v })}
          aria-label={zh ? "内容" : "Text"}
          className="serif min-w-[200px] flex-1 text-[15px]"
        />
        <div role="radiogroup" aria-label={zh ? "状态" : "Status"} className="flex flex-wrap gap-1">
          {BELIEF_STATUSES.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={item.status === s}
              onClick={() => void updateBelief(item.id, { status: s })}
              className={cn(
                "h-7 rounded-md border px-2 text-[11.5px] transition-colors",
                item.status === s ? "text-bg" : "border-line text-muted hover:text-ink",
              )}
              style={item.status === s ? { background: STATUS_COLOR[s], borderColor: STATUS_COLOR[s] } : undefined}
            >
              {tl(BELIEF_STATUS_LABELS[s])}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Select
          value={item.kind}
          onChange={(e) => void updateBelief(item.id, { kind: e.target.value as BeliefKind })}
          aria-label={zh ? "类型" : "Kind"}
          className="h-7 w-auto text-xs"
        >
          {BELIEF_KINDS.map((k) => (
            <option key={k} value={k}>
              {tl(BELIEF_KIND_LABELS[k])}
            </option>
          ))}
        </Select>
        {item.frameworks.map((f) => (
          <span key={f} className="inline-flex items-center gap-1 text-[11.5px] text-muted">
            <FrameworkDot id={f} /> {tl(FRAMEWORKS[f].thinker)}
          </span>
        ))}
        <button
          onClick={() => setMore(!more)}
          className="text-[11.5px] text-accent-ink underline-offset-2 hover:underline"
          aria-expanded={more}
        >
          {more ? (zh ? "收起" : "Less") : zh ? "关联框架与备注" : "Frameworks & note"}
        </button>
        <Button size="icon-sm" variant="ghost" className="ml-auto" onClick={onDelete} aria-label={t("delete")} title={t("delete")}>
          <Trash2 size={13} />
        </Button>
      </div>
      {more && (
        <div className="mt-2 space-y-2">
          <div className="flex flex-wrap gap-1" role="group" aria-label={zh ? "关联框架" : "Related frameworks"}>
            {FRAMEWORK_LIST.map((f) => {
              const on = item.frameworks.includes(f.id);
              return (
                <button
                  key={f.id}
                  aria-pressed={on}
                  onClick={() =>
                    void updateBelief(item.id, {
                      frameworks: on ? item.frameworks.filter((x) => x !== f.id) : [...item.frameworks, f.id],
                    })
                  }
                  className={cn(
                    "inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px]",
                    on ? "border-accent bg-accent/10 text-ink" : "border-line text-muted",
                  )}
                >
                  <FrameworkDot id={f.id} /> {tl(f.thinker)}
                </button>
              );
            })}
          </div>
          <BufferedInput
            multiline
            rows={2}
            value={item.note}
            onCommit={(v) => void updateBelief(item.id, { note: v })}
            placeholder={zh ? "理由、来源、反思……" : "Reasons, sources, reflections…"}
            aria-label={t("notes")}
          />
        </div>
      )}
    </li>
  );
}

function StatusBar({ items, label }: { items: BeliefItem[]; label: string }) {
  const { tl } = useT();
  const c = statusCounts(items);
  const total = items.length || 1;
  return (
    <div>
      <div className="mb-1 flex justify-between text-[12px] text-muted">
        <span className="text-ink">{label}</span>
        <span>{items.length}</span>
      </div>
      <div
        className="flex h-3 w-full overflow-hidden rounded-sm border border-line"
        role="img"
        aria-label={`${label}: ${BELIEF_STATUSES.map((s) => `${tl(BELIEF_STATUS_LABELS[s])} ${c[s]}`).join(", ")}`}
      >
        {BELIEF_STATUSES.map((s) =>
          c[s] ? <div key={s} style={{ width: `${(c[s] / total) * 100}%`, background: STATUS_COLOR[s] }} /> : null,
        )}
      </div>
    </div>
  );
}

function HistoryView() {
  const { t, tl, lang } = useT();
  const versions = useVersions();
  const items = useBeliefs();
  const [baseId, setBaseId] = useState<string>("");
  const [targetId, setTargetId] = useState<string>("current");
  const [del, setDel] = useState<string | null>(null);
  const zh = lang === "zh";

  const base = versions?.find((v) => v.id === baseId) ?? versions?.[0];
  const target = targetId === "current" ? null : versions?.find((v) => v.id === targetId);
  const targetItems = useMemo(() => (target ? target.items : (items ?? [])), [target, items]);
  const diffs = useMemo(() => (base ? diffBeliefs(base.items, targetItems) : []), [base, targetItems]);

  if (!versions || !items) return <Loading />;
  if (!versions.length)
    return (
      <EmptyState icon={<History size={26} />} title={zh ? "还没有保存的版本" : "No saved versions yet"}>
        {zh
          ? "在“构建”中点击“保存版本”，为你此刻的哲学拍一张快照。之后就能看到它如何变化。"
          : "Use “Save version” in Build to snapshot your philosophy as it stands. Later you can see how it has changed."}
      </EmptyState>
    );

  const changed = diffs.filter((d) => d.kind !== "unchanged");
  const DIFF_LABEL: Record<BeliefDiff["kind"], string> = zh
    ? { added: "新增", removed: "移除", status: "状态变化", text: "措辞修改", unchanged: "未变" }
    : { added: "Added", removed: "Removed", status: "Status changed", text: "Reworded", unchanged: "Unchanged" };

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <ul className="space-y-1.5">
        {versions.map((v) => (
          <li key={v.id} className="flex items-start gap-1 rounded-md border border-line px-3 py-2">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] text-ink">{v.label}</div>
              <div className="text-[11px] text-muted">
                {new Date(v.createdAt).toLocaleString()} · {v.items.length}
              </div>
            </div>
            <Button size="icon-sm" variant="ghost" onClick={() => setDel(v.id)} aria-label={t("delete")}>
              <Trash2 size={13} />
            </Button>
          </li>
        ))}
      </ul>

      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">{zh ? "比较" : "Compare"}</span>
          <Select
            value={base?.id ?? ""}
            onChange={(e) => setBaseId(e.target.value)}
            aria-label={zh ? "较早版本" : "Earlier version"}
            className="w-auto"
          >
            {versions.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </Select>
          <span className="text-muted">→</span>
          <Select
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            aria-label={zh ? "较新版本" : "Later version"}
            className="w-auto"
          >
            <option value="current">{zh ? "当前" : "Current"}</option>
            {versions.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </Select>
        </div>

        {base && (
          <div className="space-y-3 rounded-lg border border-line bg-bg p-4">
            <StatusBar items={base.items} label={base.label} />
            <StatusBar items={targetItems} label={target ? target.label : zh ? "当前" : "Current"} />
            <div className="flex flex-wrap gap-3 pt-1">
              {BELIEF_STATUSES.map((s) => (
                <StatusChip key={s} status={s} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="phil-kicker mb-2">
            {changed.length} {zh ? "处变化" : changed.length === 1 ? "change" : "changes"}
          </h3>
          {changed.length === 0 ? (
            <p className="text-sm text-muted">{zh ? "两个版本之间没有变化。" : "No differences between these versions."}</p>
          ) : (
            <ul className="space-y-2">
              {changed.map((d) => (
                <li key={d.id} className="grid gap-2 rounded-md border border-line p-3 md:grid-cols-[110px_1fr_1fr]">
                  <div className="text-[11.5px] font-medium uppercase tracking-wider text-muted">{DIFF_LABEL[d.kind]}</div>
                  <div className={cn("text-[13.5px]", d.kind === "removed" ? "text-muted line-through" : "text-muted")}>
                    {d.before ? (
                      <>
                        <div className="mb-1 flex items-center gap-1.5 text-[11px]">
                          {tl(BELIEF_KIND_LABELS[d.before.kind])} <StatusChip status={d.before.status} />
                        </div>
                        {d.before.text}
                      </>
                    ) : (
                      "—"
                    )}
                  </div>
                  <div className="text-[13.5px] text-ink">
                    {d.after ? (
                      <>
                        <div className="mb-1 flex items-center gap-1.5 text-[11px] text-muted">
                          {tl(BELIEF_KIND_LABELS[d.after.kind])} <StatusChip status={d.after.status} />
                        </div>
                        {d.after.text}
                      </>
                    ) : (
                      "—"
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <ConfirmDialog
        open={!!del}
        onOpenChange={(o) => !o && setDel(null)}
        danger
        title={zh ? "删除此版本？" : "Delete this version?"}
        confirmLabel={t("delete")}
        onConfirm={async () => {
          if (del) await deleteVersion(del);
          if (del === baseId) setBaseId("");
          if (del === targetId) setTargetId("current");
        }}
      />
    </div>
  );
}
