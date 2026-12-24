"use client";

import { useState } from "react";
import { PhoneMockup } from "./PhoneMockup";

const PHONES = [
  {
    id: "home",
    label: "品牌首页",
    title: "品牌主题视觉与会员私域入口同屏",
    desc: "云雾之湾主题 banner 拉高品牌调性，新品首发、礼赠甄选、会员中心与分类四个入口直达核心业务。",
    bullets: ["品牌视觉与商品卡片同源配置", "礼赠入口直接放在首页核心位"],
    src: "/projects/atelier-mall/images/phone-home.webp",
    alt: "杯间酒里小程序品牌首页",
  },
  {
    id: "detail",
    label: "风土详情",
    title: "讲清风味与产区的商品详情页",
    desc: "价格与规格、风味短句描述和用户评价同屏呈现，帮助顾客快速判断一款酒适不适合自己。",
    bullets: ["促销价对比与实时评价信任背书", "风味短句与产区信息降低选择门槛"],
    src: "/projects/atelier-mall/images/phone-detail.webp",
    alt: "酒款风土详情页",
  },
  {
    id: "gift",
    label: "杯间礼赠",
    title: "送礼人支付留祝福，收礼人自己填址",
    desc: "双方信息严格隔离，单笔分享链接唯一绑定，内置成年提示与超期未领取自动退款保障。",
    bullets: ["送礼人订单与余额对收礼人不可见", "超期自动取消退款，状态双方透明"],
    src: "/projects/atelier-mall/images/phone-gift.webp",
    alt: "杯间礼赠规则与流程页",
  },
];

function posClass(index: number, active: number): string {
  const diff = (index - active + 3) % 3;
  if (diff === 0) return "pos-center is-center";
  if (diff === 1) return "pos-right";
  return "pos-left";
}

export function InteractivePhoneShowcase() {
  const [active, setActive] = useState(0);
  const current = PHONES[active]!;

  return (
    <div data-testid="phone-showcase">
      <div className="phone-showcase-stage h-[430px] sm:h-[490px] lg:h-[540px]">
        {PHONES.map((item, i) => {
          const cls = posClass(i, active);
          const isCenter = i === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`查看${item.label}界面`}
              aria-pressed={isCenter}
              className={`phone-coverflow-card rounded-[32px] text-left ${cls}`}
            >
              <PhoneMockup src={item.src} alt={item.alt} priority={item.id === "home"} />
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="切换手机界面焦点">
          {PHONES.map((item, i) => (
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
        <span className="text-xs text-muted">点击手机或标签切换</span>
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
