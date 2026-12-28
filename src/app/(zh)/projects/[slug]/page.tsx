import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { getCaseStudy } from "@/content/projects";
import { CaseLayout } from "@/components/case-study/CaseLayout";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteUrl } from "@/lib/base-path";
import { localizePath } from "@/i18n/locale";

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
  const meta = getProjectBySlug(slug, "zh");
  const dict = getDictionary("zh");
  if (!meta) {
    return { title: dict.metadata.notFound };
  }
  const siteUrl = getSiteUrl();
  return {
    title: meta.name,
    description: meta.summary,
    alternates: {
      canonical: `${siteUrl}${localizePath("zh", `/projects/${slug}/`)}`,
      languages: {
        "zh-CN": `${siteUrl}${localizePath("zh", `/projects/${slug}/`)}`,
        en: `${siteUrl}${localizePath("en", `/projects/${slug}/`)}`,
      },
    },
    openGraph: {
      title: meta.name,
      description: meta.summary,
      images: [{ url: `${siteUrl}/og/${slug}.png`, width: 1200, height: 630, alt: meta.name }],
    },
  };
}

export default async function ZhProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = getProjectBySlug(slug, "zh");
  const content = getCaseStudy(slug, "zh");
  if (!meta || !content) {
    notFound();
  }
  return <CaseLayout meta={meta} content={content} locale="zh" />;
}
