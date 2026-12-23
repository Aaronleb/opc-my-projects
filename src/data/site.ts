export interface ContactConfig {
  wechat: string;
  email: string;
  qrImage: string;
}

export interface ContactChannel {
  type: "wechat" | "email";
  label: string;
  value: string;
  href?: string;
}

// 上线前在这里填入真实微信号、个人邮箱与二维码路径（如 "/contact/qr.webp"）。
// 保持空字符串时，页面不会展示任何虚假联系方式。
export const contactConfig: ContactConfig = {
  wechat: "",
  email: "",
  qrImage: "",
};

export const siteConfig = {
  name: "李朝阳",
  englishName: "Zhaoyang Li",
  tagline: "把模糊的需求，做成跑起来的系统。",
  summary:
    "10+ 年全栈与系统架构经验，帮企业落地传统系统重构、AI Agent 业务应用、品牌小程序商城与复杂数据后台。",
  githubUrl: "https://github.com/Aaronleb",
  adRoleLabel: "企业级协作产品 · 参与投放管理与跨媒体报表模块研发",
  aboutBio:
    "2012 年起从事软件开发，先后做过研发负责人与核心系统架构设计，10+ 年横跨 Java 后端、前端、小程序与数据系统。主导或深度参与过 CRM、教育教务、品牌电商与跨媒体广告系统的设计和重构，近两年专注 AI Agent 在真实业务里的工程化落地。支持远程技术合作、项目制独立交付和长期技术顾问合作。",
  contact: contactConfig,
} as const;

export function resolveContactChannels(contact: ContactConfig): ContactChannel[] {
  const channels: ContactChannel[] = [];
  const wechat = contact.wechat.trim();
  if (wechat) {
    channels.push({ type: "wechat", label: "微信号", value: wechat });
  }
  const email = contact.email.trim();
  if (email) {
    channels.push({ type: "email", label: "商务邮箱", value: email, href: `mailto:${email}` });
  }
  return channels;
}

export function getActiveContactChannels(): ContactChannel[] {
  return resolveContactChannels(contactConfig);
}

export function hasQrCode(): boolean {
  return contactConfig.qrImage.trim().length > 0;
}
