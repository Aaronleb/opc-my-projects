"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CloseIcon } from "@/components/ui/Icons";
import { withBasePath } from "@/lib/base-path";
import { useDictionary } from "@/i18n/LocaleProvider";

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  portrait?: boolean;
  wide?: boolean;
  tag?: string;
}

export function ScreenshotLightbox({ items }: { items: GalleryItem[] }) {
  const dict = useDictionary();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, items.length]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((item, i) => (
          <button
            key={item.src + i}
            type="button"
            onClick={(e) => {
              triggerRef.current = e.currentTarget;
              setActiveIndex(i);
            }}
            className={`group overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors hover:border-accent/50 ${
              item.wide ? "sm:col-span-2" : ""
            }`}
          >
            <div className={`overflow-hidden bg-surface-muted ${item.portrait ? "aspect-[4/5]" : "aspect-[16/10]"}`}>
              <Image
                src={withBasePath(item.src)}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={item.wide ? "(max-width: 1024px) 100vw, 1100px" : "(max-width: 1024px) 50vw, 360px"}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>
            <div className="p-4">
              {item.tag && <span className="text-xs font-medium text-accent">{item.tag}</span>}
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {isOpen && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.lightbox.dialogAria}
          data-testid="lightbox-dialog"
          className="lb-backdrop fixed inset-0 z-50 flex flex-col bg-dark/92 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between px-5 py-4 text-sm text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {activeIndex! + 1} / {items.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length))}
                className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20"
              >
                {dict.lightbox.prev}
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))}
                className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20"
              >
                {dict.lightbox.next}
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-accent-soft"
              >
                {dict.lightbox.close} <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div
            className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div key={current.src} className="lb-panel lb-slide flex max-h-full max-w-full items-center justify-center">
              <img
                src={withBasePath(current.src)}
                alt={current.alt}
                className="max-h-[76vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
            </div>
          </div>
          <p
            className="mx-auto max-w-3xl px-5 pb-6 text-center text-sm leading-relaxed text-on-dark-muted"
            onClick={(e) => e.stopPropagation()}
          >
            {current.caption}
          </p>
        </div>
      )}
    </div>
  );
}
