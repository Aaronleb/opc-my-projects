"use client";

import { useEffect, useState } from "react";
import { getSiteCopy } from "@/data/site";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { withBasePath } from "@/lib/base-path";
import { useDictionary, useLocale } from "@/i18n/LocaleProvider";
import { localizePath } from "@/i18n/locale";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader() {
  const locale = useLocale();
  const dict = useDictionary();
  const copy = getSiteCopy(locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: dict.nav.cases, href: "/#cases" },
    { label: dict.nav.services, href: "/#services" },
    { label: dict.nav.delivery, href: "/#delivery" },
    { label: dict.nav.about, href: "/#about" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink/10 bg-base/88 shadow-[0_18px_42px_-38px_rgba(8,34,38,0.55)] backdrop-blur-xl"
          : "border-b border-transparent bg-base/80 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-7 lg:px-12">
        <a
          href={withBasePath(localizePath(locale, "/"))}
          className="flex shrink-0 items-baseline gap-2.5 rounded-md sm:gap-3"
        >
          <span className="text-[17px] font-semibold tracking-tight text-ink sm:text-xl">{copy.displayName}</span>
          <span className="hidden text-sm text-muted sm:inline">{copy.secondaryName}</span>
        </a>

        <nav
          aria-label={dict.nav.ariaMain}
          className="hidden items-center gap-1 rounded-full border border-ink/10 bg-surface/90 p-1.5 shadow-[0_16px_36px_-26px_rgba(8,34,38,0.45)] ring-1 ring-white/70 backdrop-blur-md md:flex"
        >
          <div className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={withBasePath(localizePath(locale, item.href))}
                className="inline-flex h-9 items-center rounded-full px-2.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-accent-soft hover:text-accent xl:px-3.5"
              >
                {item.label}
              </a>
            ))}
          </div>
          <span className="mx-1 h-5 w-px shrink-0 bg-ink/10" aria-hidden="true" />
          <LanguageSwitcher />
          <a
            href={withBasePath(localizePath(locale, "/#contact"))}
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-sm font-semibold text-white shadow-[0_10px_22px_-12px_rgba(8,34,38,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_14px_26px_-14px_rgba(7,118,122,0.75)] xl:px-4"
          >
            {dict.nav.contact}
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-3.5 text-sm font-semibold text-ink shadow-[0_8px_20px_-16px_rgba(8,34,38,0.5)] transition-colors hover:border-ink/20"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? dict.nav.close : dict.nav.menu}
            {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={dict.nav.ariaMobile}
          className="mx-4 mb-4 rounded-2xl border border-ink/10 bg-surface p-2 shadow-[0_24px_50px_-28px_rgba(8,34,38,0.55)] md:hidden"
        >
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={withBasePath(localizePath(locale, item.href))}
                  className="block rounded-xl px-3.5 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-accent-soft hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={withBasePath(localizePath(locale, "/#contact"))}
            onClick={() => setOpen(false)}
            className="group mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-ink py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            {dict.nav.contact}
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </nav>
      )}
    </header>
  );
}
