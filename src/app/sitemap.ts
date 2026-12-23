import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified },
    ...projects.map((p) => ({
      url: `${base}${p.href}`,
      lastModified,
    })),
  ];
}
