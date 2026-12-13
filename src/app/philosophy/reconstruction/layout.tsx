import { ModuleNav } from "@/components/philosophy/ModuleNav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ModuleNav module="reconstruction" />
      {children}
    </>
  );
}
