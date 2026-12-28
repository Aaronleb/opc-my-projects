"use client";

import { useEffect, useState } from "react";
import { getSiteCopy } from "@/data/site";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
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
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-line bg-[#F2F4F2]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[#F2F4F2]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-7 lg:px-12">
        <a href={withBasePath(localizePath(locale, "/"))} className="flex items-baseline gap-2.5 rounded-md sm:gap-3">
          <span className="text-[17px] font-semibold tracking-tight text-ink sm:text-xl">{copy.displayName}</span>
          <span className="hidden text-sm text-muted sm:inline">{copy.secondaryName}</span>
        </a>

        <nav aria-label={dict.nav.ariaMain} className="hidden items-center gap-5 md:flex lg:gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={withBasePath(localizePath(locale, item.href))}
              className="text-[15px] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <LanguageSwitcher />
          <a
            href={withBasePath(localizePath(locale, "/#contact"))}
            className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1F49E0]"
          >
            {dict.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="flex h-10 min-w-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink"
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
          className="border-t border-line bg-base px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line/80">
                <a
                  href={withBasePath(localizePath(locale, item.href))}
                  className="block py-3.5 text-base font-medium text-ink"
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
            className="mt-4 block rounded-lg bg-ink py-3 text-center text-sm font-medium text-white"
          >
            {dict.nav.contact}
          </a>
        </nav>
      )}
    </header>
  );
}
