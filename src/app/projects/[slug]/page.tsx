import { notFound } from "next/navigation";

const slugs = ["atelier-mall", "mingrui-edu", "mr-harness", "ad-platform"] as const;

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug as (typeof slugs)[number])) {
    notFound();
  }
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-3xl font-bold">{slug}</h1>
    </main>
  );
}
