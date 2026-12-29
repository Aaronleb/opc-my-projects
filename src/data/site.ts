import type { Locale } from "@/i18n/locale";

export interface ContactConfig {
  wechat: string;
  email: string;
  phone: string;
  qrImage: string;
}

export interface ContactChannel {
  type: "wechat" | "email" | "phone";
  label: string;
  value: string;
  href?: string;
}

// 上线前在这里填入真实微信号、个人邮箱、联系电话与二维码路径（如 "/contact/qr.webp"）。
// 保持空字符串的项不会展示，页面也不会生成虚假的联系方式。
export const contactConfig: ContactConfig = {
  wechat: "",
  email: "baoer.lee@foxmail.com",
  phone: "18514254573",
  qrImage: "",
};

export const siteConfig = {
  name: "李朝阳",
  englishName: "Zhaoyang Li",
  tagline: "独立全栈工程师 · 作品与交付案例",
  summary:
    "10+ 年全栈与系统架构经验，帮企业落地传统系统重构、AI Agent 业务应用、品牌小程序商城与复杂数据后台。",
  githubUrl: "https://github.com/Aaronleb",
  adRoleLabel: "企业级协作产品 · 参与投放管理与跨媒体报表模块研发",
  aboutBio:
    "2012 年起从事软件开发，先后做过研发负责人与核心系统架构设计，10+ 年横跨 Java 后端、前端、小程序与数据系统。主导或深度参与过 CRM、教育教务、品牌电商与跨媒体广告系统的设计和重构，近两年专注 AI Agent 在真实业务里的工程化落地。支持远程技术合作、项目制独立交付和长期技术顾问合作。",
  contact: contactConfig,
} as const;

export function getSiteCopy(locale: Locale = "zh") {
  if (locale === "en") {
    return {
      displayName: "Aaron Lee",
      secondaryName: "李朝阳",
      tagline: "Independent full-stack engineer · selected work and delivery cases",
      summary:
        "10+ years of full-stack and system architecture experience, helping teams ship legacy rebuilds, production AI agents, branded mini-program stores, and complex reporting backends.",
      adRoleLabel: "Enterprise collaboration product · campaign management and cross-channel reporting",
      aboutBio:
        "I have been building software since 2012, including roles as engineering lead and core system architect. Over 10+ years I have worked across Java backends, frontend, mini programs, and data systems. I have led or deeply contributed to CRM, education operations, branded commerce, and cross-channel advertising systems, and in the last two years I have focused on putting AI agents into real business workflows. Available for remote collaboration, fixed-scope delivery, and ongoing technical advisory.",
    };
  }
  return {
    displayName: siteConfig.name,
    secondaryName: siteConfig.englishName,
    tagline: siteConfig.tagline,
    summary: siteConfig.summary,
    adRoleLabel: siteConfig.adRoleLabel,
    aboutBio: siteConfig.aboutBio,
  };
}

export function resolveContactChannels(
  contact: ContactConfig,
  locale: Locale = "zh",
): ContactChannel[] {
  const channels: ContactChannel[] = [];
  const wechat = contact.wechat.trim();
  if (wechat) {
    channels.push({
      type: "wechat",
      label: locale === "en" ? "WeChat ID" : "微信号",
      value: wechat,
    });
  }
  const email = contact.email.trim();
  if (email) {
    channels.push({
      type: "email",
      label: locale === "en" ? "Email" : "商务邮箱",
      value: email,
      href: `mailto:${email}`,
    });
  }
  const phone = contact.phone.trim();
  if (phone) {
    const normalizedPhone = phone.replace(/[^\d+]/g, "");
    const displayPhone = /^1\d{10}$/.test(normalizedPhone)
      ? `${normalizedPhone.slice(0, 3)} ${normalizedPhone.slice(3, 7)} ${normalizedPhone.slice(7)}`
      : phone;
    channels.push({
      type: "phone",
      label: locale === "en" ? "Phone" : "联系电话",
      value: displayPhone,
      href: `tel:${normalizedPhone}`,
    });
  }
  return channels;
}

export function getActiveContactChannels(locale: Locale = "zh"): ContactChannel[] {
  return resolveContactChannels(contactConfig, locale);
}

export function hasQrCode(): boolean {
  return contactConfig.qrImage.trim().length > 0;
}
