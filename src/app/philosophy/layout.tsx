import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./philosophy.css";
import { PhilosophyShell } from "@/components/philosophy/PhilosophyShell";

export const metadata: Metadata = {
  title: "Philosophy Lab",
  description: "The Architecture of Thought — Deconstruction, Conflict, and Reconstruction.",
};

export default function PhilosophyLayout({ children }: { children: React.ReactNode }) {
  return <PhilosophyShell>{children}</PhilosophyShell>;
}
