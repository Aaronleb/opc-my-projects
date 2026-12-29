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
      className={`inline-flex items-center rounded-full bg-surface-muted p-0.5 ${
        compact ? "text-[11px]" : "text-xs"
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
            className={`inline-flex items-center justify-center rounded-full px-2.5 font-semibold transition-all duration-200 ${
              compact ? "h-7" : "h-8"
            } ${
              active
                ? "bg-surface text-ink shadow-[0_2px_8px_rgba(8,34,38,0.14)] ring-1 ring-ink/5"
                : "text-muted hover:bg-white/55 hover:text-ink"
            }`}
          >
            {option.label}
          </a>
        );
      })}
    </div>
  );
}
