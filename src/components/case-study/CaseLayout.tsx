import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/data/projects";
import { getProjectBySlug } from "@/data/projects";
import type { CaseStudyContent } from "@/content/projects/types";
import { PhoneMockup } from "@/components/home/PhoneMockup";
import { ArrowLeftIcon, CheckIcon } from "@/components/ui/Icons";
import { ArchDiagram } from "./ArchDiagram";
import { ScreenshotLightbox } from "./ScreenshotLightbox";
import { withBasePath } from "@/lib/base-path";
import { AdMetricsDemo } from "./AdMetricsDemo";
import { SegmentSimulator } from "./SegmentSimulator";

export function CaseLayout({ meta, content }: { meta: ProjectMeta; content: CaseStudyContent }) {
  const related = meta.relatedSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is ProjectMeta => Boolean(p));

  const pageNav = [
    { href: "#problem-heading", label: "业务问题" },
    { href: "#decision-heading", label: "工程决策" },
    { href: "#arch-heading", label: "系统架构" },
    ...(content.metricsDemo || content.segmentDemo ? [{ href: "#demo-heading", label: "交互演示" }] : []),
    { href: "#evidence-heading", label: "实机证据" },
    { href: "#deliverable-heading", label: "交付物" },
  ];

  return (
    <main id="main-content">
      <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-8 sm:px-7 lg:px-12 lg:pt-12">
        <Link href="/#cases" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
          <ArrowLeftIcon className="h-4 w-4" />
          返回全部交付案例
        </Link>

        <div className="mt-8 max-w-4xl">
          <p className="text-sm font-medium leading-relaxed text-accent">{meta.categoryLabel}</p>
          <h1 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-5xl">{meta.name}</h1>
          <p className="mt-5 text-lg font-medium leading-relaxed text-ink sm:mt-6 sm:text-2xl">{meta.headline}</p>
          <p className="mt-4 max-w-[38em] text-base leading-[1.8] text-muted">{meta.summary}</p>
        </div>

        <nav aria-label="本页章节" className="mt-8 flex flex-wrap gap-2">
          {pageNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-ink/25 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 border-y border-line py-6 lg:grid-cols-4">
          {content.introFacts.map((f) => (
            <div key={f.label} className="min-w-0">
              <dt className="text-xs text-muted">{f.label}</dt>
              <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10">
          {content.heroLayout === "mall-phones" ? (
            <div className="rounded-[28px] bg-[#E8EEEC] px-6 pb-12 pt-10 sm:px-10 sm:pt-14">
              <div className="grid gap-8 sm:grid-cols-3 sm:items-center">
                <PhoneMockup src="/projects/atelier-mall/images/phone-home.webp" alt="品牌商城首页" priority />
                <PhoneMockup src="/projects/atelier-mall/images/phone-detail.webp" alt="商品详情页" className="sm:translate-y-6" />
                <PhoneMockup src="/projects/atelier-mall/images/phone-gift.webp" alt="礼赠流程页" />
              </div>
              <p className="mt-12 text-center text-xs text-muted">实机验收截图 · 商城小程序核心购物流程与礼赠特色流程</p>
            </div>
          ) : (
            <div>
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-32px_rgba(21,35,33,0.3)]">
                <Image
                  src={withBasePath(meta.heroImage)}
                  alt={meta.heroImageAlt}
                  width={content.heroImageSize?.width ?? 1600}
                  height={content.heroImageSize?.height ?? 1000}
                  sizes="(max-width: 1024px) 100vw, 1140px"
                  priority
                  className="h-auto w-full"
                />
              </div>
              <p className="mt-3 text-xs text-muted">{meta.heroImageAlt}（详见下方各图注说明演示数据与脱敏口径）</p>
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {content.factsStrip.map((f) => (
            <div key={f.label} className="border-t-2 border-ink pt-5">
              <div className="text-xs font-medium text-muted">{f.label}</div>
              <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-ink">{f.value}</div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="problem-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12">
        <h2 id="problem-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">业务问题与约束</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.problems.map((p) => (
            <div key={p.title} data-spotlight className="rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40">
              <h3 className="text-base font-semibold leading-snug text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-[1.8] text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="decision-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12">
        <div className="max-w-2xl">
          <h2 id="decision-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">关键工程决策与权衡</h2>
          <p className="mt-3 text-base text-muted">真正拉开工程差距的不是用了哪个框架，而是为什么做这个选择、愿意承担什么代价。</p>
        </div>
        <div className="mt-10 space-y-8">
          {content.decisions.map((d) => (
            <article key={d.title} data-spotlight className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:p-10">
              <h3 className="text-xl font-semibold text-ink sm:text-2xl">{d.title}</h3>
              <div className="mt-7 grid gap-5 md:grid-cols-2 md:gap-6">
                <div className="rounded-xl bg-[#F6F8F7] p-5">
                  <div className="text-xs font-semibold text-muted">要解决的问题</div>
                  <p className="mt-2 text-sm leading-[1.8] text-ink">{d.problem}</p>
                </div>
                <div className="rounded-xl bg-[#F6F8F7] p-5">
                  <div className="text-xs font-semibold text-muted">可选方案</div>
                  <p className="mt-2 text-sm leading-[1.8] text-muted">{d.options}</p>
                </div>
                <div className="rounded-xl border border-accent/15 bg-accent-soft/55 p-5">
                  <div className="text-xs font-semibold text-accent">最终选择与理由</div>
                  <p className="mt-2 text-sm leading-[1.85] text-ink">{d.choice}</p>
                </div>
                <div className="rounded-xl border border-line bg-base p-5">
                  <div className="text-xs font-semibold text-muted">付出的代价与边界</div>
                  <p className="mt-2 text-sm leading-[1.85] text-muted">{d.tradeoff}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="arch-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12">
        <h2 id="arch-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">系统架构与数据流</h2>
        <p className="mt-3 mb-8 text-sm text-muted">自上而下为请求与数据流向，模块卡片可交互查看职责。</p>
        <ArchDiagram layers={content.archLayers} />
        <p className="mt-4 text-xs leading-relaxed text-muted">{content.archNote}</p>
      </section>

      {(content.metricsDemo || content.segmentDemo) && (
        <section aria-labelledby="demo-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12">
          <h2 id="demo-heading" className="mb-8 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">在线交互演示</h2>
          {content.metricsDemo && <AdMetricsDemo />}
          {content.segmentDemo && <SegmentSimulator />}
        </section>
      )}

      <section aria-labelledby="evidence-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12">
        <h2 id="evidence-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">实机证据与画廊</h2>
        <p className="mt-3 mb-8 text-sm text-muted">点击图片可放大查看，支持键盘左右方向键切换与 Esc 关闭。</p>

        {content.videoDemo && (
          <div className="mb-10 overflow-hidden rounded-2xl border border-line bg-surface">
            <video
              controls
              playsInline
              muted
              loop
              preload="none"
              poster={withBasePath(content.videoDemo.poster)}
              src={withBasePath(content.videoDemo.src)}
              className="aspect-[16/10] w-full bg-ink object-contain"
            />
            <p className="px-5 py-4 text-sm leading-relaxed text-muted">{content.videoDemo.caption}</p>
          </div>
        )}

        <ScreenshotLightbox items={content.gallery} />
      </section>

      <section aria-labelledby="deliverable-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12">
        <h2 id="deliverable-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">交付物与工程资产</h2>
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {content.deliverables.map((item) => (
            <li key={item.title} className="flex gap-3.5 rounded-2xl border border-line bg-surface p-6">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <CheckIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="break-words text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 break-words text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-20 pt-10 sm:px-7 lg:px-12">
        <div className="rounded-[28px] bg-[#E8EEEC] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-semibold text-ink sm:text-3xl">也有类似的业务场景或系统需求？</h2>
              <p className="mt-2 text-sm text-muted">可以把你的现状简单说说，我帮你拆解可行的技术路径与交付里程碑。</p>
            </div>
            <Link href="/#contact" data-magnetic className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#183DBF]">
              联系李朝阳聊需求
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-10">
            <h3 className="text-sm font-semibold text-muted">继续查看相关案例</h3>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={r.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/50"
                >
                  <div className="text-xs font-medium leading-relaxed text-accent">{r.categoryLabel}</div>
                  <div className="mt-2 text-lg font-semibold text-ink group-hover:text-accent">{r.shortName}</div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{r.headline}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
