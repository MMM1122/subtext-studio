"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UI, tr, type UIKey } from "@/features/philosophy/i18n";
import type { L, Lang } from "@/features/philosophy/types";

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
}

/** Philosophy Lab display language (EN / 简体中文). UI preference only. */
export const usePhilLang = create<LangState>()(
  persist((set) => ({ lang: "en", setLang: (lang) => set({ lang }) }), { name: "subtext-phil-lang" }),
);

/** Translation helpers bound to the current language. */
export function useT() {
  const lang = usePhilLang((s) => s.lang);
  const t = (key: UIKey) => tr(UI[key], lang);
  const tl = (v: L) => tr(v, lang);
  return { lang, t, tl };
}
