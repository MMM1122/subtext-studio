"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookMarked,
  FlaskConical,
  Sigma,
  Microscope,
  Brain,
  Menu as MenuIcon,
  ChevronRight,
  LibraryBig,
  ShieldCheck,
  Columns3,
  Download,
  FileText,
  GitFork,
  Landmark,
  Library,
  MessagesSquare,
  ChevronDown,
  Scale,
  Sprout,
  Upload,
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
  { slug: "suffering", key: "suffering", icon: FlaskConical },
  { slug: "modeling", key: "modeling", icon: Sigma },
  { slug: "research", key: "research", icon: Microscope },
  { slug: "sources", key: "sources", icon: BookMarked },
  { slug: "sandbox", key: "sandbox", icon: Scale },
  { slug: "builder", key: "builder", icon: Sprout },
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
          className={cn(
            "h-6 whitespace-nowrap rounded px-2 text-[11.5px] transition-colors",
            lang === l ? "bg-accent text-bg" : "text-muted hover:text-ink",
          )}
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
          <Button variant="ghost" size="sm" aria-label={t("export")} title={t("export")}>
            <Download size={16} />
            <span className="hidden sm:inline">{t("export")}</span>
            <ChevronDown size={12} />
          </Button>
        </MenuTrigger>
        <MenuContent>
          <MenuItem
            icon={<Download size={14} />}
            onSelect={async () =>
              downloadFile(
                `philosophy-lab-${new Date().toISOString().slice(0, 10)}.json`,
                JSON.stringify(await exportLab(), null, 2),
                "application/json",
              )
            }
          >
            {t("exportJson")}
          </MenuItem>
          <MenuItem
            icon={<FileText size={14} />}
            onSelect={async () =>
              downloadFile(
                `philosophy-lab-${new Date().toISOString().slice(0, 10)}.md`,
                await labMarkdown(lang),
                "text/markdown;charset=utf-8",
              )
            }
          >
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
  const [menuOpen, setMenuOpen] = useState(false);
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

  const sectionLink = (section: typeof current) => (
    <Link
      key={section.key}
      href={section.slug ? `/philosophy/${section.slug}` : "/philosophy"}
      aria-current={active(section.slug) ? "page" : undefined}
      onClick={() => setMenuOpen(false)}
      className="lab-nav-item"
    >
      <section.icon size={18} strokeWidth={1.6} />
      {t(section.key)}
    </Link>
  );
  const navigation = (
    <nav aria-label={t("labName")} className="lab-navigation">
      <Link className="studio-wordmark" href="/library">
        <Landmark size={27} strokeWidth={1.4} />
        <span>Subtext Studio</span>
      </Link>
      <p>{lang === "zh" ? "探索" : "Explore"}</p>
      {PHIL_SECTIONS.slice(0, 6).map(sectionLink)}
      <p>{lang === "zh" ? "研究" : "Research"}</p>
      {PHIL_SECTIONS.slice(6, 10).map(sectionLink)}
      <p>{lang === "zh" ? "个人工作区" : "Personal workspace"}</p>
      {PHIL_SECTIONS.slice(10).map(sectionLink)}
      <div className="lab-nav-end">
        <Link href="/library" className="lab-nav-item">
          <LibraryBig size={18} strokeWidth={1.6} />
          {lang === "zh" ? "我的文稿" : "Manuscripts"}
        </Link>
        <div className="lab-storage">
          <ShieldCheck size={15} />
          {lang === "zh" ? "仅保存在本浏览器中" : "Stored in this browser"}
        </div>
      </div>
    </nav>
  );

  return (
    <div className="phil flex h-dvh overflow-hidden">
      <aside className="lab-rail">{navigation}</aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="lab-toolbar">
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            aria-label={lang === "zh" ? "打开导航" : "Open navigation"}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon size={20} />
          </Button>
          <Link href="/library" className="hidden items-center gap-2 hover:underline md:flex">
            <LibraryBig size={16} />
            Subtext Studio
          </Link>
          <ChevronRight size={13} className="hidden md:block" />
          <Link href="/philosophy" className="min-w-0 truncate font-medium text-ink">
            {t("labName")}
          </Link>
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3">
            <LangToggle />
            <ExportMenu />
            <ThemeToggle />
          </div>
        </header>
        <main id="phil-main" key={pathname} className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      <Dialog open={menuOpen} onOpenChange={setMenuOpen} title={lang === "zh" ? "导航" : "Navigation"}>
        <div className="lab-mobile-menu">{navigation}</div>
      </Dialog>
    </div>
  );
}
