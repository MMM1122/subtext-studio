"use client";
import dynamic from "next/dynamic";
import { Loading } from "@/components/ui/misc";

/** React Flow is client-only and heavy: load it on demand. */
export const LazyThoughtNetwork = dynamic(() => import("./ThoughtNetwork").then((m) => m.ThoughtNetwork), {
  ssr: false,
  loading: () => <Loading />,
});
