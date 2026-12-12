import type { Framework, FrameworkId } from "../../types";
import { FRAMEWORK_IDS } from "../../types";
import { schopenhauer } from "./schopenhauer";
import { nietzsche } from "./nietzsche";
import { thoreau } from "./thoreau";
import { camus } from "./camus";
import { rand } from "./rand";
import { maugham } from "./maugham";

export const FRAMEWORKS: Record<FrameworkId, Framework> = { schopenhauer, nietzsche, thoreau, camus, rand, maugham };
export const FRAMEWORK_LIST: Framework[] = FRAMEWORK_IDS.map((id) => FRAMEWORKS[id]);

export function isFrameworkId(v: string): v is FrameworkId {
  return (FRAMEWORK_IDS as readonly string[]).includes(v);
}
