import { describe, expect, it } from "vitest";
import { getCaseStudy } from "@/content/projects";
import { getPipelines } from "@/components/hero/pipelines";
import { getProjects } from "@/data/projects";
import { getSiteCopy, resolveContactChannels } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import {
  localeFromPathname,
  localizePath,
  projectPath,
  switchLocalePath,
} from "@/i18n/locale";

describe("locale routing helpers", () => {
  it("keeps Chinese routes unprefixed and prefixes English routes with /en", () => {
    expect(localizePath("zh", "/")).toBe("/");
    expect(localizePath("zh", "/#cases")).toBe("/#cases");
    expect(localizePath("zh", "/projects/mr-harness/")).toBe("/projects/mr-harness/");
    expect(localizePath("en", "/")).toBe("/en/");
    expect(localizePath("en", "/#cases")).toBe("/en/#cases");
    expect(projectPath("en", "atelier-mall")).toBe("/en/projects/atelier-mall/");
  });

  it("detects locale from pathnames with or without the GitHub Pages base path", () => {
    const original = process.env.NEXT_PUBLIC_BASE_PATH;
    expect(localeFromPathname("/")).toBe("zh");
    expect(localeFromPathname("/projects/ad-platform/")).toBe("zh");
    expect(localeFromPathname("/en/")).toBe("en");
    process.env.NEXT_PUBLIC_BASE_PATH = "/opc-my-projects";
    expect(localeFromPathname("/opc-my-projects/en/projects/mingrui-edu/")).toBe("en");
    expect(localeFromPathname("/opc-my-projects/projects/mingrui-edu/")).toBe("zh");
    if (original === undefined) delete process.env.NEXT_PUBLIC_BASE_PATH;
    else process.env.NEXT_PUBLIC_BASE_PATH = original;
  });

  it("switches between equivalent Chinese and English pages", () => {
    expect(switchLocalePath("/projects/mr-harness/", "en")).toBe("/en/projects/mr-harness/");
    expect(switchLocalePath("/en/projects/mr-harness/", "zh")).toBe("/projects/mr-harness/");
    expect(switchLocalePath("/en/", "zh", "#contact")).toBe("/#contact");
    expect(switchLocalePath("/", "en", "#cases")).toBe("/en/#cases");
  });
});

describe("localized content completeness", () => {
  it("exposes English metadata, name, and dictionaries", () => {
    expect(getSiteCopy("en").displayName).toBe("Aaron Lee");
    expect(getDictionary("en").workShowcase.role).toMatch(/systems architect/i);
    expect(getDictionary("zh").workShowcase.role).toContain("系统架构");
    expect(getDictionary("zh").metadata.titleDefault).toContain("作品集");
    expect(getDictionary("zh").metadata.titleDefault).not.toContain("把模糊的需求");
  });

  it("translates all four flagship projects and case studies", () => {
    const english = getProjects("en");
    expect(english.map((p) => p.slug)).toEqual([
      "atelier-mall",
      "mingrui-edu",
      "mr-harness",
      "ad-platform",
    ]);
    for (const project of english) {
      expect(project.name).toBeTruthy();
      expect(project.cardLabel).toBeTruthy();
      expect(project.cardSummary).toBeTruthy();
      expect(getCaseStudy(project.slug, "en")?.problems.length).toBeGreaterThan(0);
      expect(getCaseStudy(project.slug, "zh")?.slug).toBe(project.slug);
    }
  });

  it("keeps English demo pipelines aligned with the Chinese state machine", () => {
    const zh = getPipelines("zh");
    const en = getPipelines("en");
    expect(en.map((p) => p.id)).toEqual(zh.map((p) => p.id));
    expect(en[0]?.nodes).toHaveLength(6);
    expect(en[0]?.approvalPrompt).toBeTruthy();
    expect(en[0]?.nodes.every((node) => node.title && node.payload)).toBe(true);
  });

  it("localizes contact labels without inventing contact values", () => {
    const channels = resolveContactChannels(
      { wechat: "real-wechat-id", email: "dev@example.com", qrImage: "" },
      "en",
    );
    expect(channels[0]).toMatchObject({ type: "wechat", label: "WeChat ID", value: "real-wechat-id" });
    expect(channels[1]).toMatchObject({ type: "email", label: "Email", href: "mailto:dev@example.com" });
  });
});
