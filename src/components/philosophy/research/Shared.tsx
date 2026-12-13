"use client";
import { useSyncExternalStore, useState, type ReactNode } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { useT } from "@/stores/philosophy";
import { toast } from "@/stores/ui";
import { getPhilDB } from "@/lib/philosophy/db";
import { writeSheet, readGroup, snapshot, type Fields } from "@/lib/philosophy/research";
import { BufferedInput, Select } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { History, Save } from "lucide-react";
export type Pair = readonly [string, string];
export const useWords = () => {
  const { lang } = useT();
  return (...[en, zh]: string[]) => (lang === "zh" ? zh : en);
};
export function useSheet(id: string) {
  const w = useWords();
  const row = useLiveQuery(async () => (await getPhilDB().research.get(id)) ?? null, [id]);
  const fields: Fields = row?.id === id ? row.fields : {};
  const save = (patch: Fields) =>
    writeSheet(id, patch).catch(() =>
      toast(w("Could not save locally. Check browser storage.", "无法保存，请检查浏览器存储空间。"), "error"),
    );
  return { id, fields, save, ready: row === null || row?.id === id };
}
export type SheetState = ReturnType<typeof useSheet>;
export function useGroup(prefix: string) {
  return useLiveQuery(() => readGroup(prefix), [prefix], []).filter((row) => row.id.startsWith(prefix + ":"));
}
export function Notes({ sheet, items, rows = 3 }: { sheet: SheetState; items: Record<string, Pair>; rows?: number }) {
  const w = useWords();
  return (
    <div className="rs-fields">
      {Object.entries(items).map(([id, pair]) => (
        <label key={sheet.id + id}>
          {w(...pair)}
          <BufferedInput
            aria-label={w(...pair)}
            multiline
            rows={rows}
            value={sheet.fields[id] ?? ""}
            onCommit={(value) => void sheet.save({ [id]: value })}
          />
        </label>
      ))}
    </div>
  );
}
export function Options({
  sheet,
  name,
  title,
  choices,
  initial,
}: {
  sheet: SheetState;
  name: string;
  title: Pair;
  choices: Record<string, Pair>;
  initial?: string;
}) {
  const w = useWords();
  return (
    <label className="rs-label">
      {w(...title)}
      <Select
        aria-label={w(...title)}
        value={sheet.fields[name] ?? initial ?? Object.keys(choices)[0]}
        onChange={(e) => void sheet.save({ [name]: e.target.value })}
      >
        {Object.entries(choices).map(([id, p]) => (
          <option value={id} key={id}>
            {w(...p)}
          </option>
        ))}
      </Select>
    </label>
  );
}
export function Note({ id, title }: { id: string; title: Pair }) {
  const sheet = useSheet(id);
  return <Notes sheet={sheet} items={{ notes: title }} />;
}
export function Numeric({
  title,
  value,
  onChange,
  min = 0,
  max = 10,
  step = 1,
}: {
  title: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className="rs-slider">
      <span>
        {title}
        <output>{value}</output>
      </span>
      <input
        aria-label={title}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
    </label>
  );
}
export function param(sheet: SheetState, k: string, defaultValue: number, min = 0, max = 10) {
  const n = Number(sheet.fields[k]);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : defaultValue;
}
const subscribe = (fn: () => void) => {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
};
export const useFragment = () =>
  useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
export function Sections({ pages }: { pages: Record<string, [string, string, ReactNode]> }) {
  const w = useWords();
  const hash = useFragment().split("/")[0];
  const active = Object.hasOwn(pages, hash) ? hash : Object.keys(pages)[0];
  return (
    <div className="rs">
      <nav aria-label={w("Study sections", "研究分区")} className="rs-nav">
        {Object.entries(pages).map(([id, p]) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "page" : undefined}>
            {w(p[0], p[1])}
          </a>
        ))}
      </nav>
      <div key={active} className="rs-stack">
        {pages[active][2]}
      </div>
    </div>
  );
}
export function Panel({ title, children, tag }: { title: string; children: ReactNode; tag?: string }) {
  return (
    <section className="rs-panel">
      {tag && <div className="phil-kicker">{tag}</div>}
      <h2 className="serif">{title}</h2>
      {children}
    </section>
  );
}
export function Versions({
  sheet,
  initial = {},
  labels = {},
}: {
  sheet: SheetState;
  initial?: Fields;
  labels?: Record<string, Pair>;
}) {
  const history = useGroup("version:" + sheet.id).sort((a, b) => b.updatedAt - a.updatedAt);
  const [selected, select] = useState("");
  const w = useWords();
  const before = history.find((x) => x.id === selected) ?? history[0];
  const current = { ...initial, ...sheet.fields };
  return (
    <div className="rs-history">
      <div className="flex flex-wrap gap-3 items-center">
        <Button
          size="sm"
          onClick={async () => {
            try {
              await snapshot(sheet.id, initial);
            } catch {
              toast(w("Version could not be saved", "无法保存版本"), "error");
              return;
            }
            select("");
            toast(w("Version saved", "已保存版本"), "success");
          }}
        >
          <Save size={14} />
          {w("Save version", "保存版本")}
        </Button>
        {before && (
          <>
            <History size={15} />
            <Select
              className="w-auto"
              aria-label={w("Previous version", "历史版本")}
              value={before.id}
              onChange={(e) => select(e.target.value)}
            >
              {history.map((h, i) => (
                <option value={h.id} key={h.id}>
                  v{history.length - i} · {new Date(h.updatedAt).toLocaleString()}
                </option>
              ))}
            </Select>
          </>
        )}
      </div>
      {before && (
        <details>
          <summary>{w("Compare with current", "与现在对比")}</summary>
          <div className="rs-scroll">
            <table>
              <thead>
                <tr>
                  <th>{w("Field", "字段")}</th>
                  <th>{w("Before", "之前")}</th>
                  <th>{w("Now", "现在")}</th>
                </tr>
              </thead>
              <tbody>
                {[...new Set([...Object.keys(before.fields), ...Object.keys(current)])].map((k) => (
                  <tr key={k} className={before.fields[k] !== current[k] ? "rs-change" : ""}>
                    <th>{Object.hasOwn(labels, k) ? w(...labels[k]) : k}</th>
                    <td>{before.fields[k] || "—"}</td>
                    <td>{current[k] || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </div>
  );
}
export function Synthetic() {
  const w = useWords();
  return (
    <p className="rs-caution">
      {w(
        "Synthetic example · Change the assumptions to explore possibilities. Values are illustrative and carry no diagnostic meaning.",
        "合成示例 · 改变假设以探索可能性。数值仅供演示，无诊断意义。",
      )}
    </p>
  );
}
