import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/base-path";
import { localizePath } from "@/i18n/locale";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = new Date();
  const locales = ["zh", "en"] as const;

  return locales.flatMap((locale) => [
    { url: `${base}${localizePath(locale, "/")}`, lastModified },
    ...projects.map((p) => ({
      url: `${base}${localizePath(locale, p.href)}`,
      lastModified,
    })),
  ]);
}
