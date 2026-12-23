"use client";

import { useState } from "react";
import { matchesMultiGroup } from "./segment";

const ALL_CANDIDATE_TAGS = ["偏好干白", "起泡酒", "高复购", "上海", "30天内已领券"];

const GROUPS = [
  { groupTag: "风味偏好", rule: "同组任一", tags: ["偏好干白", "起泡酒"] },
  { groupTag: "会员价值", rule: "跨组全部", tags: ["高复购"] },
];

export function SegmentSimulator() {
  const [userTags, setUserTags] = useState<string[]>(["偏好干白", "高复购", "上海"]);
  const [useExclusion, setUseExclusion] = useState(true);

  const excluded = useExclusion ? ["30天内已领券"] : [];
  const hit = matchesMultiGroup(userTags, GROUPS, excluded);

  function toggleUserTag(tag: string) {
    setUserTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7" data-testid="segment-simulator">
      <h3 className="text-xl font-bold text-ink">上手试一下：私域人群包筛选逻辑</h3>
      <p className="mt-1 text-xs text-muted">对应后台「同组任一 / 跨组全部 / 排除」的真实筛选引擎 · 演示数据</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <div className="text-sm font-semibold text-ink">模拟一位会员身上的标签（点击切换）</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {ALL_CANDIDATE_TAGS.map((tag) => {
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
            启用排除规则：剔除「30天内已领券」人群（控制补贴成本）
          </label>
        </div>

        <div className="rounded-xl bg-[#F6F8F7] p-5">
          <div className="text-xs font-medium text-muted">后台人群包配置规则</div>
          <ul className="mt-3 space-y-2 text-sm text-ink">
            <li>组 A（风味偏好，同组任一）：偏好干白 或 起泡酒</li>
            <li>组 B（会员价值，跨组全部）：必须包含「高复购」</li>
            <li>排除项：{useExclusion ? "命中「30天内已领券」则直接排除" : "已关闭排除规则"}</li>
          </ul>
          <div
            data-testid="segment-result"
            className={`mt-4 rounded-lg px-4 py-3 text-sm font-semibold ${
              hit ? "bg-[#E6F6EE] text-[#1E7A4C]" : "bg-[#FFF3E0] text-[#B45B0D]"
            }`}
          >
            {hit ? "判定结果：命中人群包，可进入定向营销推送" : "判定结果：未命中人群包，本次不推送"}
          </div>
        </div>
      </div>
    </div>
  );
}
