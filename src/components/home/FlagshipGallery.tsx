import { withBasePath } from "@/lib/base-path";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { InteractivePhoneShowcase } from "./InteractivePhoneShowcase";

function BrowserFrame({ src, alt, label }: { src: string; alt: string; label: string; sizes?: string }) {
  return (
    <div
      data-spotlight
      className="spotlight-lift overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_40px_-24px_rgba(21,35,33,0.25)]"
    >
      <div className="flex items-center gap-3 border-b border-line bg-[#F8FAF9] px-4 py-2.5 text-xs text-muted">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="truncate">{label}</span>
      </div>
      <img src={withBasePath(src)} alt={alt} width={1600} height={1000} loading="lazy" decoding="async" className="h-auto w-full" />
    </div>
  );
}

function TechChips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
            dark ? "bg-white/[0.08] text-[#C6D5D1]" : "border border-line bg-surface text-muted"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function FlagshipGallery() {
  const mall = projects[0]!;
  const edu = projects[1]!;
  const harness = projects[2]!;
  const ads = projects[3]!;

  return (
    <section id="cases" aria-labelledby="cases-heading" className="mx-auto max-w-[1240px] px-5 pb-12 sm:px-7 lg:px-12">
      <div className="pt-8 lg:pt-12">
        <div className="h-px bg-line scroll-line-grow" />
        <div className="mt-12 lg:mt-16">
          <h2 id="cases-heading" className="text-[32px] font-semibold tracking-tight text-ink sm:text-4xl lg:text-[42px]">
            精选交付案例
          </h2>
          <p className="mt-4 max-w-[38em] text-base leading-relaxed text-muted">
            四个项目，分别回答四个真实的业务问题：私域怎么闭环、老系统怎么换、AI 怎么安全落地、复杂投放报表怎么撑住。
          </p>
        </div>
      </div>

      {/* 1. 杯间酒里商城：交互式 3D 手机展台 + 全幅后台横图 */}
      <div className="py-16 lg:py-24">
        <article className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm font-medium text-accent">{mall.categoryLabel}</p>
            <h3 className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">{mall.shortName}</h3>
            <p className="mt-4 text-lg font-medium leading-relaxed text-ink">{mall.headline}</p>
            <p className="mt-4 text-[15px] leading-[1.8] text-muted">{mall.summary}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink break-keep">
              <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />礼赠下单分享、收礼人填址、双方信息严格隔离</li>
              <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />动态画像问卷自动打标，支持跨组标签组合圈选</li>
              <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />积分兑券扣减与发券同事务，异常自动回滚</li>
              <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />企微外部联系人标签同步，失败日志可重试</li>
            </ul>
            <div className="mt-6"><TechChips items={mall.tags} /></div>
            <div className="mt-8">
              <a href={withBasePath(mall.href)} data-magnetic className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent">
                查看商城完整案例
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="scroll-drift-slow">
              <InteractivePhoneShowcase />
            </div>
          </div>
        </article>

        <div className="mt-12 lg:mt-14">
          <BrowserFrame
            src="/projects/atelier-mall/images/admin-showcase.webp"
            alt="ATELIER 品牌私域运营后台演示"
            label="ATELIER 私域运营后台 · 演示数据"
          />
          <p className="mt-3 text-xs text-muted">手机界面取自项目实机验收截图，后台看板按真实功能模块重绘演示；商品与品牌图仅作功能演示用途。</p>
        </div>
      </div>

      {/* 2. 明睿教育 */}
      <article className="grid grid-cols-1 items-center gap-12 border-t border-line py-16 lg:grid-cols-12 lg:py-24">
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <BrowserFrame
            src={edu.heroImage}
            alt={edu.heroImageAlt}
            label="明睿教育管理系统 · 学员管理（重绘演示界面）"
          />
          <div className="scroll-drift-reverse mt-6 overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_14px_32px_-22px_rgba(21,35,33,0.25)]">
            <div className="border-b border-line bg-[#F8FAF9] px-4 py-2.5 text-xs text-muted">
              配套微信小程序 · 教务工作台 / 课表 / 学员档案（演示界面）
            </div>
            <img
              src={withBasePath("/projects/mingrui-edu/images/miniprogram-board.webp")}
              alt="明睿教育微信小程序蓝色海盐四联屏"
              width={1680}
              height={1140}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
          <p className="text-sm font-medium text-accent">{edu.categoryLabel}</p>
          <h3 className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">{edu.shortName}重构</h3>
          <p className="mt-4 text-lg font-medium leading-relaxed text-ink">老系统还在跑业务，新系统怎么安全地换上去？</p>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">{edu.summary}</p>
          <ul className="mt-6 space-y-2.5 text-sm text-ink break-keep">
            <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />新老系统共用同一 MySQL，逐模块灰度替换不停机</li>
            <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />JWT + Redis 会话白名单，兼顾接口性能与账号管控</li>
            <li className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />ArchUnit 架构守护 + 单元测试，约束长期可维护性</li>
          </ul>
          <div className="mt-6"><TechChips items={edu.tags} /></div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={withBasePath(edu.href)} data-magnetic className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent">
              查看明睿重构案例
            </a>
            <a href={withBasePath("/projects/mr-harness/")} className="text-sm font-medium text-accent underline-offset-4 hover:underline">
              配套 AI 案例：小睿助手
            </a>
          </div>
        </div>
      </article>

      {/* 3. mr-harness：深岩青 AI 舞台 */}
      <article className="spotlight-dark my-16 overflow-hidden rounded-[28px] bg-ink text-white lg:my-24" data-spotlight>
        <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-end lg:p-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#8DA6FF]">{harness.categoryLabel}</p>
            <h3 className="mt-3 text-[28px] font-semibold tracking-tight text-white sm:text-[32px]">{harness.shortName}</h3>
            <p className="mt-4 max-w-[30em] text-lg font-medium leading-relaxed text-[#E6EFEA]">{harness.headline}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.8] text-[#BCCBC7]">{harness.summary}</p>
            <div className="mt-5"><TechChips items={harness.tags} dark /></div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 px-6 pb-8 sm:px-10 sm:pb-10 lg:grid-cols-12 lg:px-12 lg:pb-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-white/12 bg-white shadow-2xl">
              <img
                src={withBasePath(harness.heroImage)}
                alt={harness.heroImageAlt}
                width={1600}
                height={910}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
            <p className="mt-3 text-xs text-[#8FA6A0]">截图来自本地启动的 mr-harness mock 工作台：自然语言触发排课 → 冲突检测通过 → 生成待确认卡片。</p>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#4D7CFF]/40">
                <div className="font-mono text-2xl font-bold text-white">≤100 节</div>
                <div className="mt-1 text-xs leading-relaxed text-[#A8BCB7]">单次批量排课上限，整批通过 Java 冲突检测后才出草稿</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#4D7CFF]/40">
                <div className="font-mono text-2xl font-bold text-[#8DA6FF]">0 次越权写</div>
                <div className="mt-1 text-xs leading-relaxed text-[#A8BCB7]">Guard 白名单 + 数据域校验 + 人审二次复检后才允许落库</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#4D7CFF]/40">
                <div className="font-mono text-2xl font-bold text-white">6 个概念</div>
                <div className="mt-1 text-xs leading-relaxed text-[#A8BCB7]">profile / preset / skill / tool / session / guard 轻量运行时</div>
              </div>
            </div>
            <a href={withBasePath(harness.href)} data-magnetic className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1F49E0] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#2E5CFF]">
              深入拆解小睿 Agent 架构
            </a>
          </div>
        </div>
      </article>

      {/* 4. 广告投放平台 */}
      <article className="border-t border-line py-16 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-accent">{ads.categoryLabel}</p>
            <h3 className="mt-3 text-[28px] font-semibold tracking-tight text-ink sm:text-[32px]">{ads.name}</h3>
            <p className="mt-4 text-[15px] leading-[1.8] text-muted">{ads.summary}</p>
            <p className="mt-3 inline-block rounded-md bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">{siteConfig.adRoleLabel}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Meta", "Google", "TikTok", "Apple Search Ads"].map((ch) => (
              <span key={ch} className="rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5">
                {ch}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <BrowserFrame
            src={ads.heroImage}
            alt={ads.heroImageAlt}
            label="跨媒体广告投放平台 · 多维报表骨架演示（虚构数据）"
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[44em] text-xs leading-relaxed text-muted">
            首页展示的是按平台布局重绘的界面骨架与虚构数据；完整案例内含脱敏后的真实后台 Posts 页截图，以及可上手筛选、自定义列的交互式多维报表组件。
          </p>
          <a href={withBasePath(ads.href)} data-magnetic className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent">
            进入交互报表与案例详情
          </a>
        </div>
      </article>
    </section>
  );
}
