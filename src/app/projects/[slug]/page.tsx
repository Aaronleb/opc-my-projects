import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { getCaseStudy } from "@/content/projects";
import { CaseLayout } from "@/components/case-study/CaseLayout";
import { getSiteUrl } from "@/lib/base-path";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getProjectBySlug(slug);
  if (!meta) {
    return { title: "未找到项目" };
  }
  const siteUrl = getSiteUrl();
  return {
    title: meta.name,
    description: meta.summary,
    alternates: { canonical: `${siteUrl}/projects/${slug}/` },
    openGraph: {
      title: meta.name,
      description: meta.summary,
      images: [{ url: `${siteUrl}/og/${slug}.png`, width: 1200, height: 630, alt: meta.name }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = getProjectBySlug(slug);
  const content = getCaseStudy(slug);
  if (!meta || !content) {
    notFound();
  }
  return <CaseLayout meta={meta} content={content} />;
}
