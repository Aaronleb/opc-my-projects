import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "李朝阳 · 把模糊的需求，做成跑起来的系统",
  description: "李朝阳个人作品集：10+ 年全栈与系统架构经验，提供系统重构、AI Agent 业务落地、品牌小程序商城与复杂数据后台的远程技术合作与项目制交付。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
