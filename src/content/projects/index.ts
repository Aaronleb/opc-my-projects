import type { ProjectSlug } from "@/data/projects";
import type { CaseStudyContent } from "./types";
import { atelierMallContent } from "./atelier-mall";
import { mingruiEduContent } from "./mingrui-edu";
import { mrHarnessContent } from "./mr-harness";
import { adPlatformContent } from "./ad-platform";

const map: Record<ProjectSlug, CaseStudyContent> = {
  "atelier-mall": atelierMallContent,
  "mingrui-edu": mingruiEduContent,
  "mr-harness": mrHarnessContent,
  "ad-platform": adPlatformContent,
};

export function getCaseStudy(slug: string): CaseStudyContent | undefined {
  return map[slug as ProjectSlug];
}
