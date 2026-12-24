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
          <h1 className="text-[38px] font-bold leading-[1.14] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[66px]">
            <span className="hero-line-mask">
              <span className="hero-line-inner hero-line-1">把模糊的需求，</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line-inner hero-line-2">做成跑起来的系统。</span>
            </span>
          </h1>
          <p className="hero-fade-up hero-fade-1 mt-6 max-w-[38em] text-base leading-[1.8] text-muted sm:text-lg">
            {siteConfig.summary}支持远程技术合作与项目制独立交付。
          </p>
          <div className="hero-fade-up hero-fade-2 mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              data-magnetic
              className="rounded-xl bg-accent px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(31,73,224,0.65)] transition-colors hover:bg-[#183DBF]"
            >
              直接聊需求
            </a>
            <a
              href="#cases"
              data-magnetic
              className="rounded-xl border border-line bg-surface px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-ink/30"
            >
              看交付案例
            </a>
          </div>
          <ul className="hero-fade-up hero-fade-3 mt-7 flex flex-wrap gap-x-7 gap-y-2 text-xs font-medium text-muted sm:text-sm">
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />10+ 年软件研发与系统架构</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />从 PRD 原型到部署上线全流程</li>
            <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />老系统不停机重构与 AI 业务落地</li>
          </ul>
        </div>

        <div className="bus-stage-enter mt-10 lg:mt-12">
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
