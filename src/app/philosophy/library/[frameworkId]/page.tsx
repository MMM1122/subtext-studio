import { notFound } from "next/navigation";
import { FrameworkDetail } from "@/components/philosophy/Library";
import { isFrameworkId } from "@/features/philosophy/content/frameworks";
import { FRAMEWORK_IDS } from "@/features/philosophy/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return FRAMEWORK_IDS.map((frameworkId) => ({ frameworkId }));
}

export default async function FrameworkPage({ params }: { params: Promise<{ frameworkId: string }> }) {
  const { frameworkId } = await params;
  if (!isFrameworkId(frameworkId)) notFound();
  return <FrameworkDetail id={frameworkId} />;
}
