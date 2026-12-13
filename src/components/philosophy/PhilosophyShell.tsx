"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookMarked,
  Brain,
  Columns3,
  Download,
  FileText,
  FlaskConical,
  GitFork,
  Landmark,
  Library,
  MessagesSquare,
  MoreHorizontal,
  Scale,
  Sigma,
  Sprout,
  Upload,
  Waves,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { usePhilLang, useT } from "@/stores/philosophy";
import { toast } from "@/stores/ui";
import { cn } from "@/lib/utils/text";
import { downloadFile, readFileAsText } from "@/lib/export/download";
import { exportLab, importLab, labMarkdown } from "@/lib/philosophy/export";
import type { UIKey } from "@/features/philosophy/i18n";

export const PHIL_SECTIONS: { slug: string; key: UIKey; icon: typeof Library }[] = [
  { slug: "", key: "overview", icon: Landmark },
  { slug: "library", key: "library", icon: Library },
  { slug: "matrix", key: "matrix", icon: Columns3 },
  { slug: "network", key: "network", icon: GitFork },
  { slug: "debate", key: "debate", icon: MessagesSquare },
  { slug: "reconstruction", key: "reconstruction", icon: Brain },
  { slug: "suffering", key: "suffering", icon: Waves },
  { slug: "modeling", key: "modeling", icon: Sigma },
  { slug: "research", key: "research", icon: FlaskConical },
  { slug: "literature", key: "literature", icon: BookMarked },
  { slug: "sandbox", key: "sandbox", icon: Scale },
  { slug: "my-philosophy", key: "builder", icon: Sprout },
];

function LangToggle() {
  const { lang, setLang } = usePhilLang();
  return (
    <div role="radiogroup" aria-label="Language / 语言" className="inline-flex rounded-md border border-line p-0.5">
      {(["en", "zh"] as const).map((l) => (
        <button
          key={l}
          role="radio"
          aria-checked={lang === l}
          onClick={() => setLang(l)}
          className={cn("h-6 whitespace-nowrap rounded px-2 text-[11.5px] transition-colors", lang === l ? "bg-accent text-bg" : "text-muted hover:text-ink")}
        >
          {l === "en" ? "EN" : "中文"}
        </button>
      ))}
    </div>
  );
}

function ExportMenu() {
  const { t, lang } = useT();
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<unknown>(null);

  const doImport = async (mode: "merge" | "replace") => {
    try {
      const counts = await importLab(pending, mode);
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      toast(lang === "zh" ? `已导入 ${total} 条记录` : `Imported ${total} records`, "success");
    } catch (e) {
      toast(e instanceof Error ? e.message : String(e), "error");
    } finally {
      setPending(null);
    }
  };

  return (
    <>
      <Menu>
        <MenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={t("export")} title={t("export")}>
            <MoreHorizontal size={16} />
          </Button>
        </MenuTrigger>
        <MenuContent>
          <MenuItem
            icon={<Download size={14} />}
            onSelect={async () => downloadFile(`philosophy-lab-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(await exportLab(), null, 2), "application/json")}
          >
            {t("exportJson")}
          </MenuItem>
          <MenuItem icon={<FileText size={14} />} onSelect={async () => downloadFile(`philosophy-lab-${new Date().toISOString().slice(0, 10)}.md`, await labMarkdown(lang), "text/markdown;charset=utf-8")}>
            {t("exportMd")}
          </MenuItem>
          <MenuSeparator />
          <MenuItem icon={<Upload size={14} />} onSelect={() => fileRef.current?.click()}>
            {t("importJson")}
          </MenuItem>
        </MenuContent>
      </Menu>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        aria-hidden
        tabIndex={-1}
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          try {
            setPending(JSON.parse(await readFileAsText(f)));
          } catch {
            toast(lang === "zh" ? "无法读取该文件。" : "Could not read that file.", "error");
          }
        }}
      />
      <Dialog
        open={pending !== null}
        onOpenChange={(o) => !o && setPending(null)}
        title={t("importJson")}
        description={
          lang === "zh"
            ? "合并：按 ID 更新或添加记录，保留其他现有数据。替换：先清空本浏览器中的全部实验室数据。"
            : "Merge updates or adds records by id and keeps everything else. Replace first clears all lab data in this browser."
        }
        footer={
          <>
            <Button variant="ghost" onClick={() => setPending(null)}>
              {t("cancel")}
            </Button>
            <Button variant="danger" onClick={() => doImport("replace")}>
              {lang === "zh" ? "替换" : "Replace"}
            </Button>
            <Button variant="primary" onClick={() => doImport("merge")}>
              {lang === "zh" ? "合并" : "Merge"}
            </Button>
          </>
        }
      />
    </>
  );
}

export function PhilosophyShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t, lang } = useT();
  const active = (slug: string) => (slug ? pathname.startsWith(`/philosophy/${slug}`) : pathname === "/philosophy");
  const current = PHIL_SECTIONS.find((s) => s.slug && active(s.slug)) ?? PHIL_SECTIONS[0];

  useEffect(() => {
    document.title = `${t(current.key)} · ${t("labName")} · Subtext Studio`;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    return () => {
      document.documentElement.lang = "en";
    };
  }, [current.key, lang, t]);

  return (
    <div className="phil flex h-dvh flex-col overflow-hidden">
      <header className="phil-rule flex h-12 shrink-0 items-center gap-3 border-b px-4">
        <Link href="/library" className="serif hidden whitespace-nowrap text-[16px] tracking-wide text-ink sm:inline" title="Subtext Studio">
          Subtext <span className="text-gold">Studio</span>
        </Link>
        <span className="hidden text-line sm:inline">/</span>
        <Link href="/philosophy" className="serif min-w-0 truncate whitespace-nowrap text-[15px] text-ink">
          {t("labName")}
        </Link>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <LangToggle />
          <ExportMenu />
          <ThemeToggle />
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <nav aria-label={t("labName")} className="phil-rule shrink-0 border-b bg-surface/50 md:w-56 md:border-b-0 md:border-r md:py-4">
          <ul className="flex gap-0.5 overflow-x-auto px-2 py-1.5 md:flex-col md:overflow-visible md:py-0">
            {PHIL_SECTIONS.map((s) => {
              const on = active(s.slug);
              const Icon = s.icon;
              return (
                <li key={s.key} className="shrink-0">
                  <Link
                    href={s.slug ? `/philosophy/${s.slug}` : "/philosophy"}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex h-9 items-center gap-2.5 whitespace-nowrap rounded-md px-2.5 text-[13.5px] transition-colors",
                      on ? "bg-surface-2 text-ink" : "text-muted hover:bg-surface hover:text-ink",
                    )}
                  >
                    <Icon size={15} className={on ? "text-gold" : undefined} />
                    {t(s.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <main id="phil-main" className="min-h-0 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
