"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { withBasePath } from "@/lib/base-path";

const NAV_ITEMS = [
  { label: "案例", href: "/#cases" },
  { label: "服务场景", href: "/#services" },
  { label: "交付保障", href: "/#delivery" },
  { label: "关于我", href: "/#about" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
        <a href={withBasePath("/")} className="flex items-baseline gap-2.5 rounded-md sm:gap-3">
          <span className="text-[17px] font-semibold tracking-tight text-ink sm:text-xl">{siteConfig.name}</span>
          <span className="hidden text-sm text-muted sm:inline">{siteConfig.englishName}</span>
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={withBasePath(item.href)}
              className="text-[15px] text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href={withBasePath("/#contact")}
            className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1F49E0]"
          >
            联系我
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 min-w-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "关闭" : "菜单"}
          {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="移动端导航"
          className="border-t border-line bg-base px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-line/80">
                <a
                  href={withBasePath(item.href)}
                  className="block py-3.5 text-base font-medium text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={withBasePath("/#contact")}
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-lg bg-ink py-3 text-center text-sm font-medium text-white"
          >
            联系我
          </a>
        </nav>
      )}
    </header>
  );
}
