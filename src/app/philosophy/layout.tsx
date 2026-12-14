import type { Metadata } from "next";
import "./philosophy.css";
import "./research.css";
import "./personal.css";
import "./journey.css";
import { PhilosophyShell } from "@/components/philosophy/PhilosophyShell";

export const metadata: Metadata = {
  title: "Philosophy Lab",
  description: "The Architecture of Thought — Deconstruction, Conflict, and Reconstruction.",
};

export default function PhilosophyLayout({ children }: { children: React.ReactNode }) {
  return <PhilosophyShell>{children}</PhilosophyShell>;
}
