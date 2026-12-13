"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Landmark, LibraryBig, Settings } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils/text";

export function Wordmark() {
  return (
    <Link href="/library" className="studio-wordmark">
      <Landmark aria-hidden size={26} strokeWidth={1.4} />
      <span>Subtext Studio</span>
    </Link>
  );
}

export function GlobalHeader() {
  const path = usePathname();
  return (
    <header className="studio-header">
      <div className="studio-header-inner">
        <Wordmark />
        <nav aria-label="Studio" className="flex items-center gap-1">
          {[
            { href: "/library", label: "Library", Icon: LibraryBig },
            { href: "/philosophy", label: "Philosophy Lab", Icon: Landmark },
            { href: "/settings", label: "Settings", Icon: Settings },
          ].map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              title={label}
              aria-current={path.startsWith(href) ? "page" : undefined}
              className={cn("studio-tab", path.startsWith(href) && "is-current")}
            >
              <Icon aria-hidden size={16} strokeWidth={1.6} />
              <span className={href === "/philosophy" ? "" : "hidden sm:inline"}>{label}</span>
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
