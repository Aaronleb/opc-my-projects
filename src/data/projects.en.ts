import type {
  DeliveryMilestone,
  DeliveryPrinciple,
  ProjectMeta,
  SecondaryPractice,
  ServiceScenario,
} from "./projects";

export const projectsEn: ProjectMeta[] = [
  {
    slug: "atelier-mall",
    name: "ATELIER Direct-to-Consumer Wine Store",
    shortName: "ATELIER wine store",
    categoryLabel: "Private-domain commerce / mini program + H5 / WeCom CRM",
    roleLabel: "Independent full-stack design and delivery",
    headline:
      "More than a checkout page: source tracking, customer profiles, and WeCom operations in one loop",
    summary:
      "One Spring Boot 3 and uni-app codebase ships both a WeChat mini program and H5 storefront, plus a brand operations console. Covers gift checkout, dynamic customer profiles, tag-combination filters, points-to-coupon transactions with rollback, and WeCom external-contact sync.",
    cardLabel: "Brand commerce",
    cardSummary: "Gifting privacy, tag segments, and WeCom operations in one loop.",
    tags: ["uni-app dual client", "Member operations", "WeCom sync", "Spring Boot 3"],
    stack: ["Java 17", "Spring Boot 3.5", "uni-app (Vue 3)", "MySQL / Redis", "Vue 3 + Element Plus"],
    heroImage: "/projects/atelier-mall/images/phone-home.webp",
    heroImageAlt: "ATELIER mini program homepage with the Misty Bay theme and featured wines",
    href: "/projects/atelier-mall/",
    relatedSlugs: ["mingrui-edu", "mr-harness"],
  },
  {
    slug: "mingrui-edu",
    name: "Mingrui Education System Rebuild",
    shortName: "Mingrui Education",
    categoryLabel: "Legacy rebuild / ThinkPHP to Java / academic WeChat mini program",
    roleLabel: "Core system rebuild and mini program delivery",
    headline:
      "Replace a ThinkPHP academic system module by module while the school keeps running",
    summary:
      "No business freeze: the PHP and Java systems share one database while ThinkPHP 3.2 is replaced module by module. Delivered a Spring Boot 3 + Vue 3 admin, upgraded the Sea Salt WeChat mini program, and held the quality line with architecture guards and automated tests.",
    cardLabel: "Zero-downtime rebuild",
    cardSummary: "ThinkPHP to Java without interrupting school operations.",
    tags: ["Zero-downtime rebuild", "Shared-database cutover", "WeChat mini program", "Quality gates"],
    stack: ["Java 17", "Spring Boot 3.3", "Vue 3 + Vben Admin", "MySQL 8", "uni-app mini program"],
    heroImage: "/projects/mingrui-edu/images/web-admin-clean.webp",
    heroImageAlt: "Mingrui Education Java academic admin demo UI",
    href: "/projects/mingrui-edu/",
    relatedSlugs: ["mr-harness", "atelier-mall"],
  },
  {
    slug: "mr-harness",
    name: "mr-harness XiaoRui Academic AI Assistant",
    shortName: "mr-harness XiaoRui",
    categoryLabel: "Production AI agent / Agent Harness / human-reviewed writes and access control",
    roleLabel: "Agent runtime and business-integration design",
    headline:
      "An AI assistant that works inside the academic system: it respects permissions, calls tools, and waits for a human before writing",
    summary:
      "A lightweight six-concept Agent Harness runtime that packages advisor, teacher, and academic-ops scenarios as pluggable packs. Supports natural-language single and batch scheduling (up to 100 lessons), rechecks the whole batch for conflicts, then writes only after the academic owner confirms.",
    cardLabel: "Production AI agent",
    cardSummary: "Batch conflict checks with human-approved writes.",
    tags: ["Agent Harness", "Human-reviewed writes", "Guard against privilege abuse", "Eval and feedback loop"],
    stack: ["Node.js ESM", "SSE streaming UI", "Custom Harness Runtime", "Java scheduling APIs", "Intent regression evals"],
    heroImage: "/projects/mr-harness/images/workbench-real.webp",
    heroImageAlt: "mr-harness XiaoRui academic AI assistant workbench",
    href: "/projects/mr-harness/",
    relatedSlugs: ["mingrui-edu", "atelier-mall"],
  },
  {
    slug: "ad-platform",
    name: "Cross-Channel Advertising Management Platform",
    shortName: "Ads platform",
    categoryLabel: "Cross-border ad tech / Meta · Google · TikTok · Apple / multi-metric reporting",
    roleLabel: "Enterprise collaboration product · campaign management and cross-channel reporting",
    headline:
      "Multi-level campaign management and dense metric reporting across four overseas ad channels",
    summary:
      "Covers ad accounts, campaigns, ad sets, ads, creatives, and authorized creator posts. Supports custom metric columns, dimension breakdowns, cross-currency spend and conversion-cost analysis, and parameterized query compilation over multi-source data.",
    cardLabel: "Complex reporting",
    cardSummary: "One metric model across four channels with live recalculation.",
    tags: ["Four overseas channels", "Multi-metric reports", "Custom columns and export", "Query compiler rebuild"],
    stack: ["React / Vue frontend", "Dense tables and virtual scroll", "Cross-channel metric definitions", "Parameterized SQL compilation"],
    heroImage: "/projects/ad-platform/images/ad-board-showcase.webp",
    heroImageAlt: "Cross-channel ads platform multi-metric report skeleton demo",
    href: "/projects/ad-platform/",
    relatedSlugs: ["atelier-mall", "mingrui-edu"],
  },
];

export const secondaryPracticesEn: SecondaryPractice[] = [
  {
    name: "Territory Run",
    description:
      "Close a running loop to claim H3 map cells. PostGIS computes area and ownership on the server, with safe coordinate conversion on the client.",
    tags: "H3 · PostGIS · real-time map compute",
  },
  {
    name: "Show Radar",
    description:
      "Multi-source event ingest, structured parsing with an LLM fallback, preference scoring and dedupe, plus a daily iOS digest of shows worth seeing.",
    tags: "Data pipeline · LLM fallback · personal preference engine",
  },
  {
    name: "HaTickets automation toolkit",
    description:
      "An Android automation toolkit built on Appium and ADB, with a local web console and a macOS DMG that installs without extra environment setup.",
    tags: "Mobile automation · Python · desktop packaging",
  },
];

export const serviceScenariosEn: ServiceScenario[] = [
  {
    title: "Legacy system rebuilds",
    symptom:
      "A PHP or early monolith is too risky to touch, slow to change, and cannot go offline for a rewrite.",
    approach:
      "Run old and new systems in parallel on a shared database, cut traffic over module by module, and leave behind automated tests, architecture gates, and an operable handbook.",
    projectSlug: "mingrui-edu",
    linkLabel: "Read the Mingrui Education rebuild",
  },
  {
    title: "Add an AI agent to an existing workflow",
    symptom:
      "The team bought model access, but it never landed in the real process. People worry about unauthorized actions and runaway cost.",
    approach:
      "Tool allow-lists and Guard permission checks, human review on critical writes, quota and token-cost metering, plus intent regression evals.",
    projectSlug: "mr-harness",
    linkLabel: "Read the XiaoRui assistant case study",
  },
  {
    title: "Brand store and private-domain operations",
    symptom:
      "The brand wants its own mini program to keep members and repeat purchases, without living entirely on marketplace fees and paid traffic.",
    approach:
      "One uni-app codebase for mini program and H5, wired to member profiles, tag-based segments, WeCom external-contact tags, and points campaigns.",
    projectSlug: "atelier-mall",
    linkLabel: "Read the ATELIER store case study",
  },
  {
    title: "Complex admin tools and multi-metric reports",
    symptom:
      "Ad platforms disagree on metric definitions, queries are slow, and operators still stitch Excel exports by hand every day.",
    approach:
      "Unify metric definitions and dimensional models, compile allow-listed parameterized queries to block injection, and support multi-level filters, breakdowns, custom columns, and export.",
    projectSlug: "ad-platform",
    linkLabel: "Read the ads platform case study",
  },
];

export const deliveryPrinciplesEn: DeliveryPrinciple[] = [
  {
    title: "Prototype and PRD first, code after sign-off",
    description:
      "I map the workflow, field definitions, and page prototypes for confirmation before development, which cuts rework and verbal misunderstandings.",
    evidenceLabel: "Mingrui / store / XiaoRui repos all keep full PRDs and prototype files",
  },
  {
    title: "Quality is gated, not promised verbally",
    description:
      "The backend runs JUnit, ArchUnit architecture rules, Checkstyle, and coverage. The frontend runs type checks, ESLint, and unit tests.",
    evidenceLabel: "mvn clean verify · ArchUnit · intent regression suite",
  },
  {
    title: "Docs, handbooks, and a real handover",
    description:
      "Delivery is more than a zip of source code. It includes deploy scripts, acceptance cases, and illustrated operating manuals for business users.",
    evidenceLabel: "Shipped academic-ops handbook and UAT acceptance documents",
  },
];

export const deliveryMilestonesEn: DeliveryMilestone[] = [
  {
    step: 1,
    title: "Requirements and prototype sign-off",
    description: "Map roles and workflows, lock the first-release scope and acceptance criteria",
  },
  {
    step: 2,
    title: "Core path working demo",
    description: "Get the highest-value business path running first so stakeholders can see something real",
  },
  {
    step: 3,
    title: "UAT in a test environment",
    description: "Run realistic business data and check edge cases and failure branches one by one",
  },
  {
    step: 4,
    title: "Launch, docs, and handover",
    description: "Complete production deploy, training materials, and maintenance handover",
  },
];
