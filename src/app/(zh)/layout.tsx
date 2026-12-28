import type { Metadata } from "next";
import { buildLocaleMetadata, SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = buildLocaleMetadata("zh");

export default function ZhLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="zh">{children}</SiteShell>;
}
