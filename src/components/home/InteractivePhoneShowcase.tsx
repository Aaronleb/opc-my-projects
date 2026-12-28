"use client";

import { useState } from "react";
import { useDictionary } from "@/i18n/LocaleProvider";
import { PhoneMockup } from "./PhoneMockup";

function posClass(index: number, active: number): string {
  const diff = (index - active + 3) % 3;
  if (diff === 0) return "pos-center is-center";
  if (diff === 1) return "pos-right";
  return "pos-left";
}

export function InteractivePhoneShowcase() {
  const dict = useDictionary();
  const phones = dict.phones.items;
  const [active, setActive] = useState(0);
  const current = phones[active]!;

  return (
    <div data-testid="phone-showcase">
      <div className="phone-showcase-stage h-[430px] sm:h-[490px] lg:h-[540px]">
        {phones.map((item, i) => {
          const cls = posClass(i, active);
          const isCenter = i === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${dict.phones.viewAriaPrefix}${item.label}${dict.phones.viewAriaSuffix}`}
              aria-pressed={isCenter}
              className={`phone-coverflow-card rounded-[32px] text-left ${cls}`}
            >
              <PhoneMockup src={item.src} alt={item.alt} priority={item.id === "home"} />
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label={dict.phones.groupAria}>
          {phones.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                active === i
                  ? "bg-ink text-white shadow-md"
                  : "border border-line bg-surface text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted">{dict.phones.hint}</span>
      </div>

      <div key={current.id} data-testid="phone-caption" className="phone-caption-in mt-4 rounded-2xl border border-line bg-surface p-5">
        <h4 className="text-base font-semibold text-ink">{current.title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-muted">{current.desc}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-accent">
          {current.bullets.map((b) => (
            <li key={b} className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
