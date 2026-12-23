import Link from "next/link";
import { DeliveryBus } from "@/components/hero/DeliveryBus";
import { FlagshipGallery } from "@/components/home/FlagshipGallery";
import { ServiceScenarios } from "@/components/home/ServiceScenarios";
import { DeliveryProof } from "@/components/home/DeliveryProof";
import { SecondaryPractices } from "@/components/home/SecondaryPractices";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 sm:px-7 lg:px-12 lg:pb-20 lg:pt-14">
        <div className="max-w-4xl">
          <h1 className="text-[38px] font-bold leading-[1.14] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-[66px]">
            把模糊的需求，<br className="hidden lg:inline" />做成跑起来的系统。
          </h1>
          <p className="mt-6 max-w-[38em] text-base leading-[1.8] text-muted sm:text-lg">
            {siteConfig.summary}支持远程技术合作与项目制独立交付。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#contact"
              className="rounded-xl bg-accent px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#183DBF]"
            >
              直接聊需求
            </Link>
            <Link
              href="/#cases"
              className="rounded-xl border border-line bg-surface px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-ink/30"
            >
              看交付案例
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-xs font-medium text-muted sm:text-sm">
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />10+ 年软件研发与系统架构</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />从 PRD 原型到部署上线全流程</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />老系统不停机重构与 AI 业务落地</li>
          </ul>
        </div>

        <div className="mt-10 lg:mt-12">
          <DeliveryBus />
        </div>
      </section>

      <FlagshipGallery />
      <ServiceScenarios />
      <DeliveryProof />
      <SecondaryPractices />
    </main>
  );
}
