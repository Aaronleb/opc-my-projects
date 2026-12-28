import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "@/app/globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionDirector } from "@/components/motion/MotionDirector";
import { siteConfig } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { htmlLang, ogLocale, type Locale } from "@/i18n/locale";
import { getSiteUrl } from "@/lib/base-path";
import { getSiteCopy } from "@/data/site";

export function buildLocaleMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const siteUrl = getSiteUrl();
  const zhUrl = `${siteUrl}/`;
  const enUrl = `${siteUrl}/en/`;

  return {
    metadataBase: new URL(`${siteUrl}/`),
    title: {
      default: dict.metadata.titleDefault,
      template: dict.metadata.titleTemplate,
    },
    description: dict.metadata.description,
    alternates: {
      canonical: locale === "en" ? enUrl : zhUrl,
      languages: {
        "zh-CN": zhUrl,
        en: enUrl,
        "x-default": zhUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      siteName: dict.metadata.siteName,
      images: [{ url: `${siteUrl}/og/default.png`, width: 1200, height: 630, alt: dict.metadata.ogAlt }],
    },
  };
}

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);
  const siteUrl = getSiteUrl();
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: copy.displayName,
    alternateName: locale === "en" ? siteConfig.name : siteConfig.englishName,
    jobTitle: dict.metadata.jobTitle,
    url: locale === "en" ? `${siteUrl}/en/` : siteUrl,
    sameAs: [siteConfig.githubUrl],
  };

  return (
    <html lang={htmlLang(locale)}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LocaleProvider locale={locale} dict={dict}>
          <a href="#main-content" className="skip-link">
            {dict.skipToContent}
          </a>
          <MotionDirector />
          <SiteHeader />
          {children}
          <SiteFooter locale={locale} />
        </LocaleProvider>
      </body>
    </html>
  );
}
