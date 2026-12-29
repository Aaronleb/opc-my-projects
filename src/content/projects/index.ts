import type { ProjectSlug } from "@/data/projects";
import type { Locale } from "@/i18n/locale";
import type { CaseStudyContent } from "./types";
import { brandMallContent } from "./brand-mall";
import { academicAdminContent } from "./academic-admin";
import { academicAiContent } from "./academic-ai";
import { adPlatformContent } from "./ad-platform";
import { brandMallContentEn } from "./en/brand-mall";
import { academicAdminContentEn } from "./en/academic-admin";
import { academicAiContentEn } from "./en/academic-ai";
import { adPlatformContentEn } from "./en/ad-platform";

const zhMap: Record<ProjectSlug, CaseStudyContent> = {
  "brand-mall": brandMallContent,
  "academic-admin": academicAdminContent,
  "academic-ai": academicAiContent,
  "ad-platform": adPlatformContent,
};

const enMap: Record<ProjectSlug, CaseStudyContent> = {
  "brand-mall": brandMallContentEn,
  "academic-admin": academicAdminContentEn,
  "academic-ai": academicAiContentEn,
  "ad-platform": adPlatformContentEn,
};

export function getCaseStudy(slug: string, locale: Locale = "zh"): CaseStudyContent | undefined {
  const map = locale === "en" ? enMap : zhMap;
  return map[slug as ProjectSlug];
}
