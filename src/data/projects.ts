import type { Locale } from "@/i18n/locale";
import {
  deliveryMilestonesEn,
  deliveryPrinciplesEn,
  projectsEn,
  secondaryPracticesEn,
  serviceScenariosEn,
} from "./projects.en";

export type ProjectSlug = "atelier-mall" | "mingrui-edu" | "mr-harness" | "ad-platform";

export interface ProjectMeta {
  slug: ProjectSlug;
  name: string;
  shortName: string;
  categoryLabel: string;
  roleLabel: string;
  headline: string;
  summary: string;
  cardLabel: string;
  cardSummary: string;
  tags: string[];
  stack: string[];
  heroImage: string;
  heroImageAlt: string;
  href: string;
  relatedSlugs: ProjectSlug[];
}

export const projects: ProjectMeta[] = [
  {
    slug: "atelier-mall",
    name: "杯间酒里 ATELIER 品牌直营商城",
    shortName: "杯间酒里商城",
    categoryLabel: "品牌私域电商 / 小程序 + H5 / 企微客户运营",
    roleLabel: "全栈独立设计与交付",
    headline: "不止能下单的酒品牌商城：把来源追踪、客户画像与企微运营串成闭环",
    summary:
      "基于 Spring Boot 3 与 uni-app 一套代码输出微信小程序和 H5，配套品牌运营后台。覆盖礼赠购物流程、动态客户画像、标签组合筛选、积分兑券事务回滚与企微外部联系人同步。",
    cardLabel: "品牌私域商城",
    cardSummary: "礼赠隔离、标签圈选与企微运营闭环。",
    tags: ["uni-app 双端", "私域会员运营", "企微联动", "Spring Boot 3"],
    stack: ["Java 17", "Spring Boot 3.5", "uni-app (Vue 3)", "MySQL / Redis", "Vue 3 + Element Plus"],
    heroImage: "/projects/atelier-mall/images/phone-home.webp",
    heroImageAlt: "杯间酒里品牌小程序首页，云雾之湾主题与精选酒款列表",
    href: "/projects/atelier-mall/",
    relatedSlugs: ["mingrui-edu", "mr-harness"],
  },
  {
    slug: "mingrui-edu",
    name: "明睿教育管理系统重构",
    shortName: "明睿教育",
    categoryLabel: "老系统重构 / ThinkPHP 到 Java / 教务微信小程序",
    roleLabel: "核心系统重构与小程序交付",
    headline: "在老系统正常营业的同时，把 ThinkPHP 教务系统逐模块换成 Java 现代架构",
    summary:
      "不中断业务、新老系统共用同一数据库逐模块灰度替换 ThinkPHP 3.2，完成 Spring Boot 3 + Vue 3 教务管理端与微信小程序「蓝色海盐」升级，并用架构守护与自动化测试守住质量底线。",
    cardLabel: "不停机重构",
    cardSummary: "ThinkPHP 到 Java，业务零中断迁移。",
    tags: ["不停机重构", "新老共库切换", "微信小程序", "质量门禁"],
    stack: ["Java 17", "Spring Boot 3.3", "Vue 3 + Vben Admin", "MySQL 8", "uni-app 小程序"],
    heroImage: "/projects/mingrui-edu/images/web-admin-clean.webp",
    heroImageAlt: "明睿教育新版 Java 教务管理后台界面演示",
    href: "/projects/mingrui-edu/",
    relatedSlugs: ["mr-harness", "atelier-mall"],
  },
  {
    slug: "mr-harness",
    name: "mr-harness 小睿教务 AI 助手",
    shortName: "mr-harness 小睿助手",
    categoryLabel: "AI Agent 落地 / Agent Harness / 人审写回与权限治理",
    roleLabel: "Agent 运行时与业务落地设计",
    headline: "嵌进教务系统里干活的 AI 助手：懂权限、会调工具，关键落库必须人审点头",
    summary:
      "自研轻量六概念 Agent Harness 运行时，把顾问、教师、教务场景封装成可插拔 Pack。支持自然语言单节与批量排课（单次上限 100 节），整批冲突复检后生成草稿，经教务本人确认才写入业务系统。",
    cardLabel: "AI Agent 落地",
    cardSummary: "批量排课冲突检测，人审确认才落库。",
    tags: ["Agent Harness", "人审写回", "防越权 Guard", "评测与反馈闭环"],
    stack: ["Node.js ESM", "SSE 流式交互", "自研 Harness Runtime", "Java 排课接口集成", "意图回归评测"],
    heroImage: "/projects/mr-harness/images/workbench-real.webp",
    heroImageAlt: "mr-harness 小睿教务 AI 助手工作台界面",
    href: "/projects/mr-harness/",
    relatedSlugs: ["mingrui-edu", "atelier-mall"],
  },
  {
    slug: "ad-platform",
    name: "跨媒体广告投放管理平台",
    shortName: "广告投放平台",
    categoryLabel: "跨境广告技术 / Meta · Google · TikTok · Apple / 多维数据报表",
    roleLabel: "企业级协作产品 · 参与投放管理与跨媒体报表模块研发",
    headline: "支撑四大海外渠道的多层级广告投放与高密度指标报表系统",
    summary:
      "覆盖广告账户、Campaign、Ad Set、Ad、素材与达人授权帖子的多层级管理，支持自定义指标列、维度拆分、跨币种消耗与转化成本分析，以及面向多源数据的参数化安全查询编译。",
    cardLabel: "复杂数据后台",
    cardSummary: "四渠道报表统一口径，筛选实时重算。",
    tags: ["四大海外渠道", "多维指标报表", "自定义列与导出", "查询编译重构"],
    stack: ["React / Vue 前端工程", "多维表格与虚拟滚动", "跨媒体指标口径", "参数化 SQL 编译"],
    heroImage: "/projects/ad-platform/images/ad-board-showcase.webp",
    heroImageAlt: "跨媒体广告投放平台多维报表界面骨架演示",
    href: "/projects/ad-platform/",
    relatedSlugs: ["atelier-mall", "mingrui-edu"],
  },
];

export function getProjects(locale: Locale = "zh"): ProjectMeta[] {
  return locale === "en" ? projectsEn : projects;
}

export function getProjectBySlug(slug: string, locale: Locale = "zh"): ProjectMeta | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}

export interface SecondaryPractice {
  name: string;
  description: string;
  tags: string;
}

export const secondaryPractices: SecondaryPractice[] = [
  {
    name: "圈地跑",
    description: "跑步闭合轨迹占领 H3 地理格子，PostGIS 服务端计算面积与归属，前端坐标系安全转换。",
    tags: "H3 · PostGIS · 地图实时计算",
  },
  {
    name: "演出雷达 Show Radar",
    description: "多源演出抓取、结构化优先 LLM 兜底解析、偏好打分去重与 iOS 每日值得看推送。",
    tags: "数据管道 · LLM 兜底 · 个人偏好引擎",
  },
  {
    name: "HaTickets 自动化工具箱",
    description: "基于 Appium 与 ADB 的安卓自动化工具箱，带本地 Web 控制台与 macOS DMG 免环境安装包。",
    tags: "移动自动化 · Python · 桌面应用打包",
  },
];

export interface ServiceScenario {
  title: string;
  symptom: string;
  approach: string;
  projectSlug: ProjectSlug;
  linkLabel: string;
}

export const serviceScenarios: ServiceScenario[] = [
  {
    title: "老系统升级重构",
    symptom: "PHP 或早期单体系统没人敢动、加需求慢、还不能停机迁移。",
    approach: "新老系统共用数据库并行运行，按业务模块逐块灰度切流；补齐自动化测试、架构门禁和可交接的操作手册。",
    projectSlug: "mingrui-edu" as ProjectSlug,
    linkLabel: "看明睿教育重构案例",
  },
  {
    title: "给现有业务接入 AI Agent",
    symptom: "买了大模型账号却落不到业务流程里，担心 AI 越权乱操作、费用失控。",
    approach: "工具白名单与 Guard 权限校验、关键写入必须人审、调用额度与 token 成本计量，配套意图回归评测。",
    projectSlug: "mr-harness" as ProjectSlug,
    linkLabel: "看小睿 AI 助手案例",
  },
  {
    title: "品牌商城与私域运营",
    symptom: "想做自己的品牌小程序沉淀会员做复购，不想完全依赖平台抽佣和投流。",
    approach: "uni-app 一套代码出小程序和 H5，打通会员画像、标签分组运营、企微外部联系人标签与积分营销。",
    projectSlug: "atelier-mall" as ProjectSlug,
    linkLabel: "看杯间酒里商城案例",
  },
  {
    title: "复杂数据后台与多维报表",
    symptom: "多个投放平台数据口径对不上、查询慢，运营每天靠手工导 Excel 拼表。",
    approach: "统一指标口径与维度建模、白名单参数化查询编译防注入、多层级筛选拆分与自定义列导出。",
    projectSlug: "ad-platform" as ProjectSlug,
    linkLabel: "看广告投放平台案例",
  },
];

export interface DeliveryPrinciple {
  title: string;
  description: string;
  evidenceLabel: string;
}

export const deliveryPrinciples: DeliveryPrinciple[] = [
  {
    title: "先出原型和 PRD，确认后再写码",
    description: "先把业务流程、字段口径和页面原型画清楚给你确认，再进入开发，减少返工和口头理解偏差。",
    evidenceLabel: "明睿 / 商城 / 小睿仓库均留有完整 PRD 与原型设计稿",
  },
  {
    title: "代码质量有门禁，不靠口头保证",
    description: "后端跑 JUnit、ArchUnit 架构约束、Checkstyle 与覆盖率统计，前端跑类型检查、ESLint 和单元测试。",
    evidenceLabel: "mvn clean verify · ArchUnit · 意图回归测试集",
  },
  {
    title: "给文档、给手册、能交接",
    description: "交付的不只是代码压缩包，还包括部署发布脚本、验收用例和业务人员的图文操作手册。",
    evidenceLabel: "真实交付《教务管理模块操作使用手册》与 UAT 验收文档",
  },
];

export interface DeliveryMilestone {
  step: number;
  title: string;
  description: string;
}

export const deliveryMilestones: DeliveryMilestone[] = [
  { step: 1, title: "需求与原型确认", description: "梳理业务角色与流程，锁定首版范围与验收口径" },
  { step: 2, title: "核心链路跑通 Demo", description: "优先打通最值钱的主业务链路，尽早看到真东西" },
  { step: 3, title: "测试环境验收 UAT", description: "真实业务数据试跑，逐项核对边界与异常分支" },
  { step: 4, title: "上线部署与文档移交", description: "完成生产部署、操作培训材料与后续维护交接" },
];

export function getSecondaryPractices(locale: Locale = "zh"): SecondaryPractice[] {
  return locale === "en" ? secondaryPracticesEn : secondaryPractices;
}

export function getServiceScenarios(locale: Locale = "zh"): ServiceScenario[] {
  return locale === "en" ? serviceScenariosEn : serviceScenarios;
}

export function getDeliveryPrinciples(locale: Locale = "zh"): DeliveryPrinciple[] {
  return locale === "en" ? deliveryPrinciplesEn : deliveryPrinciples;
}

export function getDeliveryMilestones(locale: Locale = "zh"): DeliveryMilestone[] {
  return locale === "en" ? deliveryMilestonesEn : deliveryMilestones;
}
