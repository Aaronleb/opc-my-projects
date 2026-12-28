"use client";

import { usePathname } from "next/navigation";
import { withBasePath } from "@/lib/base-path";
import { useLocale } from "@/i18n/LocaleProvider";
import { switchLocalePath, type Locale } from "@/i18n/locale";

const OPTIONS: { locale: Locale; label: string; hrefLang: string }[] = [
  { locale: "zh", label: "中文", hrefLang: "zh-CN" },
  { locale: "en", label: "EN", hrefLang: "en" },
];

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname() || "/";

  function hrefFor(target: Locale): string {
    return withBasePath(switchLocalePath(pathname, target));
  }

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>, target: Locale) {
    const hash = window.location.hash;
    if (!hash) return;
    event.preventDefault();
    window.location.assign(withBasePath(switchLocalePath(pathname, target, hash)));
  }

  return (
    <div
      role="group"
      aria-label={locale === "en" ? "Language" : "语言"}
      className={`inline-flex items-center rounded-lg border border-line bg-surface p-0.5 ${
        compact ? "text-xs" : "text-sm"
      }`}
    >
      {OPTIONS.map((option) => {
        const active = option.locale === locale;
        return (
          <a
            key={option.locale}
            href={hrefFor(option.locale)}
            hrefLang={option.hrefLang}
            lang={option.hrefLang}
            aria-current={active ? "page" : undefined}
            onClick={(event) => handleClick(event, option.locale)}
            className={`rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
              active ? "bg-ink text-white" : "text-muted hover:text-ink"
            }`}
          >
            {option.label}
          </a>
        );
      })}
    </div>
  );
}
