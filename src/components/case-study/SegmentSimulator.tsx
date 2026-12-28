"use client";

import { useState } from "react";
import { useDictionary, useLocale } from "@/i18n/LocaleProvider";
import { matchesMultiGroup } from "./segment";

export function SegmentSimulator() {
  const locale = useLocale();
  const dict = useDictionary();
  const copy = dict.segmentDemo;
  const [userTags, setUserTags] = useState<string[]>(copy.defaultUserTags);
  const [useExclusion, setUseExclusion] = useState(true);

  const excluded = useExclusion ? [copy.exclusionTag] : [];
  const hit = matchesMultiGroup(userTags, copy.groups, excluded);

  function toggleUserTag(tag: string) {
    setUserTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7" data-testid="segment-simulator">
      <h3 className="text-xl font-bold text-ink">{copy.title}</h3>
      <p className="mt-1 text-xs text-muted">{copy.subtitle}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="text-sm font-semibold text-ink">{copy.memberTags}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {copy.candidateTags.map((tag) => {
              const on = userTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleUserTag(tag)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    on ? "bg-ink text-white" : "border border-line bg-base text-muted hover:text-ink"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <label className="mt-5 flex cursor-pointer items-center gap-2.5 text-sm text-ink">
            <input
              type="checkbox"
              checked={useExclusion}
              onChange={(e) => setUseExclusion(e.target.checked)}
              className="h-4 w-4 accent-[#1F49E0]"
            />
            {copy.exclusionLabel}
          </label>
        </div>

        <div className="rounded-xl bg-[#F6F8F7] p-5">
          <div className="text-xs font-medium text-muted">{copy.rulesTitle}</div>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>{copy.ruleA}</li>
            <li>{copy.ruleB}</li>
            <li>
              {locale === "en" ? "Exclusion: " : "排除项："}
              {useExclusion ? copy.exclusionOn : copy.exclusionOff}
            </li>
          </ul>
          <div
            data-testid="segment-result"
            className={`mt-4 rounded-lg px-4 py-3 text-sm font-semibold ${
              hit ? "bg-[#E6F6EE] text-[#1E7A4C]" : "bg-[#FFF3E0] text-[#B45B0D]"
            }`}
          >
            {hit ? copy.hit : copy.miss}
          </div>
        </div>
      </div>
    </div>
  );
}
