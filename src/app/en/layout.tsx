import type { Metadata } from "next";
import { buildLocaleMetadata, SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = buildLocaleMetadata("en");

export default function EnLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
