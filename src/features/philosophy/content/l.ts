import type { L } from "../types";

/** Compact constructor for bilingual strings. */
export function l(en: string, zh: string): L {
  return { en, zh };
}
