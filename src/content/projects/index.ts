import type { ProjectSlug } from "@/data/projects";
import type { Locale } from "@/i18n/locale";
import type { CaseStudyContent } from "./types";
import { atelierMallContent } from "./atelier-mall";
import { mingruiEduContent } from "./mingrui-edu";
import { mrHarnessContent } from "./mr-harness";
import { adPlatformContent } from "./ad-platform";
import { atelierMallContentEn } from "./en/atelier-mall";
import { mingruiEduContentEn } from "./en/mingrui-edu";
import { mrHarnessContentEn } from "./en/mr-harness";
import { adPlatformContentEn } from "./en/ad-platform";

const zhMap: Record<ProjectSlug, CaseStudyContent> = {
  "atelier-mall": atelierMallContent,
  "mingrui-edu": mingruiEduContent,
  "mr-harness": mrHarnessContent,
  "ad-platform": adPlatformContent,
};

const enMap: Record<ProjectSlug, CaseStudyContent> = {
  "atelier-mall": atelierMallContentEn,
  "mingrui-edu": mingruiEduContentEn,
  "mr-harness": mrHarnessContentEn,
  "ad-platform": adPlatformContentEn,
};

export function getCaseStudy(slug: string, locale: Locale = "zh"): CaseStudyContent | undefined {
  const map = locale === "en" ? enMap : zhMap;
  return map[slug as ProjectSlug];
}
