import type { ProjectSlug } from "@/data/projects";
import type { ArchLayer } from "@/components/case-study/ArchDiagram";
import type { GalleryItem } from "@/components/case-study/ScreenshotLightbox";

export interface CaseDecision {
  title: string;
  problem: string;
  options: string;
  choice: string;
  tradeoff: string;
}

export interface DeliverableItem {
  title: string;
  detail: string;
}

export interface FactItem {
  label: string;
  value: string;
  note: string;
}

export interface CaseStudyContent {
  slug: ProjectSlug;
  heroLayout: "mall-phones" | "single-image";
  heroImageSize?: { width: number; height: number };
  introFacts: { label: string; value: string }[];
  factsStrip: FactItem[];
  problems: { title: string; body: string }[];
  decisions: CaseDecision[];
  archLayers: ArchLayer[];
  archNote: string;
  metricsDemo?: boolean;
  segmentDemo?: boolean;
  videoDemo?: { src: string; poster: string; caption: string };
  gallery: GalleryItem[];
  deliverables: DeliverableItem[];
}
