"use client";
import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { importMemories, memoryKey } from "@/lib/philosophy/memories";
import { Notes, useSheet, useWords } from "../research/Shared";

const labels = {
  impression: ["Personal impression", "个人印象"],
  passage: ["Recalled passage or image", "记得的片段或画面"],
  feelings: ["Emotional response", "情绪感受"],
  questions: ["Questions I remember asking", "还记得的疑问"],
  uncertain: ["Forgotten or uncertain details", "遗忘或不确定之处"],
} as const;

export function Memory({ reading }: { reading: Parameters<typeof memoryKey>[0] }) {
  const w = useWords(),
    sheet = useSheet(memoryKey(reading));
  const broad = reading === "collision";
  const records = Object.entries(labels).filter(([key]) => sheet.fields[key]?.trim());
  return (
    <div className="jm-memory">
      {broad && <h4>{w("Across this period · shared by both readings", "这一时期的回忆 · 两次阅读的共同背景")}</h4>}
      <p className="jm-hint">
        {broad
          ? w(
              "Keep impressions of the wider period here when you cannot place them with either book.",
              "无法确定属于哪本书的感受，可以留在这里。",
            )
          : w(
              "A remembered scene belongs to the reader. It may differ from the printed words. Leave any gaps open.",
              "这是读者的回忆，可能与原文有出入。想不起来的部分可以留空。",
            )}
      </p>
      {sheet.ready && (
        <details key={sheet.id}>
          <summary>{records.length ? w("Edit recollection", "编辑回忆") : w("Add a recollection", "记录回忆")}</summary>
          <Notes sheet={sheet} rows={3} items={labels} />
        </details>
      )}
      {records.length > 0 && (
        <dl>
          {records.map(([k, pair]) => (
            <div key={k}>
              <dt>{w(...pair)}</dt>
              <dd>{sheet.fields[k]}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function PrivateImport() {
  const w = useWords();
  const [report, setReport] = useState<{ added: number; kept: number } | "error" | null>(null);
  return (
    <details className="jm-import">
      <summary>
        <LockKeyhole size={14} />
        {w("Import private memories", "导入私人回忆")}
      </summary>
      <div>
        <p>
          {w(
            "Choose a Subtext memories JSON file. Only empty memory fields in this browser will be filled. The file stays on this device. Lab exports include these notes, so keep backups private.",
            "选择 Subtext 回忆 JSON 文件。只补充此浏览器里空白的回忆字段，文件不会上传。实验室导出包含私人笔记，请妥善保管备份。",
          )}
        </p>
        <input
          type="file"
          accept=".json,application/json"
          aria-label={w("Local memories file", "本机回忆文件")}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            e.target.value = "";
            setReport(null);
            try {
              if (file.size > 1024 * 1024) throw new Error();
              setReport(await importMemories(JSON.parse(await file.text())));
            } catch {
              setReport("error");
            }
          }}
        />
        <span role="status">
          {report === "error"
            ? w(
                "Import failed. Check the file format, 1 MB limit and local storage.",
                "导入失败。请检查文件格式、1 MB 大小限制和本地存储。",
              )
            : report &&
              w(
                report.added + " fields added · " + report.kept + " kept unchanged",
                "补充 " + report.added + " 项 · 原样保留 " + report.kept + " 项",
              )}
        </span>
      </div>
    </details>
  );
}
