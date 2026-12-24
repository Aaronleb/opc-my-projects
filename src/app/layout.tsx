import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionDirector } from "@/components/motion/MotionDirector";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/base-path";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "李朝阳 · 把模糊的需求，做成跑起来的系统",
    template: "%s | 李朝阳作品集",
  },
  description:
    "李朝阳个人作品集：10+ 年全栈与系统架构经验，提供老系统重构、AI Agent 业务落地、品牌小程序商城与复杂数据报表系统的远程技术合作与项目制交付。",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "李朝阳的项目作品集",
    images: [{ url: `${siteUrl}/og/default.png`, width: 1200, height: 630, alt: "李朝阳个人作品集" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "全栈工程师 / 系统架构与 AI Agent 独立交付",
    url: siteUrl,
    sameAs: [siteConfig.githubUrl],
  };

  return (
    <html lang="zh-CN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#main-content" className="skip-link">
          跳到主要内容
        </a>
        <MotionDirector />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
