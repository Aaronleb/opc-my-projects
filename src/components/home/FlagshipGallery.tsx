import { withBasePath } from "@/lib/base-path";
import { getProjects } from "@/data/projects";
import { getSiteCopy } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { projectPath, type Locale } from "@/i18n/locale";
import { InteractivePhoneShowcase } from "./InteractivePhoneShowcase";

function BrowserFrame({ src, alt, label }: { src: string; alt: string; label: string; sizes?: string }) {
  return (
    <div
      data-spotlight
      className="spotlight-lift overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_18px_40px_-24px_rgba(8,34,38,0.25)]"
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface-soft px-4 py-2.5 text-xs text-muted">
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
            dark ? "bg-white/[0.08] text-on-dark-muted" : "border border-line bg-surface text-muted"
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function FlagshipGallery({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);
  const projects = getProjects(locale);
  const mall = projects[0]!;
  const edu = projects[1]!;
  const harness = projects[2]!;
  const ads = projects[3]!;

  return (
    <section id="flagship" aria-labelledby="flagship-heading" className="mx-auto max-w-[1240px] px-5 pb-12 sm:px-7 lg:px-12">
      <div className="pt-8 lg:pt-12">
        <div className="h-px bg-line scroll-line-grow" />
        <div className="mt-12 lg:mt-16">
          <h2 id="flagship-heading" className="text-[32px] font-semibold tracking-tight text-ink sm:text-4xl lg:text-[42px]">
            {dict.cases.heading}
          </h2>
          <p className="mt-4 max-w-[38em] text-base leading-relaxed text-muted">{dict.cases.intro}</p>
        </div>
      </div>

      <div className="py-16 lg:py-24">
        <article className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm font-medium text-accent">{mall.categoryLabel}</p>
            <h3 className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">{mall.shortName}</h3>
            <p className="mt-4 text-lg font-medium leading-relaxed text-ink">{mall.headline}</p>
            <p className="mt-4 text-[15px] leading-[1.8] text-muted">{mall.summary}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink break-keep">
              {dict.cases.mallBullets.map((bullet) => (
                <li key={bullet} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-6"><TechChips items={mall.tags} /></div>
            <div className="mt-8">
              <a href={withBasePath(projectPath(locale, mall.slug))} data-magnetic className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent">
                {dict.cases.mallCta}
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
            src="/projects/brand-mall/images/admin-showcase.webp"
            alt={dict.cases.mallAdminAlt}
            label={dict.cases.mallAdminLabel}
          />
          <p className="mt-3 text-xs text-muted">{dict.cases.mallCaption}</p>
        </div>
      </div>

      <article className="grid grid-cols-1 items-center gap-12 border-t border-line py-16 lg:grid-cols-12 lg:py-24">
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
          <BrowserFrame
            src={edu.heroImage}
            alt={edu.heroImageAlt}
            label={dict.cases.eduFrameLabel}
          />
          <div className="scroll-drift-reverse mt-6 overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_14px_32px_-22px_rgba(8,34,38,0.25)]">
            <div className="border-b border-line bg-surface-soft px-4 py-2.5 text-xs text-muted">
              {dict.cases.eduMiniLabel}
            </div>
            <img
              src={withBasePath("/projects/academic-admin/images/miniprogram-board.webp")}
              alt={dict.cases.eduMiniAlt}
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
          <h3 className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">
            {locale === "zh" ? `${edu.shortName}${dict.cases.eduTitleSuffix}` : `${edu.shortName} ${dict.cases.eduTitleSuffix}`}
          </h3>
          <p className="mt-4 text-lg font-medium leading-relaxed text-ink">{dict.cases.eduQuestion}</p>
          <p className="mt-4 text-[15px] leading-[1.8] text-muted">{edu.summary}</p>
          <ul className="mt-6 space-y-2.5 text-sm text-ink break-keep">
            {dict.cases.eduBullets.map((bullet) => (
              <li key={bullet} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {bullet}
              </li>
            ))}
          </ul>
          <div className="mt-6"><TechChips items={edu.tags} /></div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={withBasePath(projectPath(locale, edu.slug))} data-magnetic className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent">
              {dict.cases.eduCta}
            </a>
            <a href={withBasePath(projectPath(locale, "academic-ai"))} className="text-sm font-medium text-accent underline-offset-4 hover:underline">
              {dict.cases.eduAiLink}
            </a>
          </div>
        </div>
      </article>

      <article className="spotlight-dark my-16 overflow-hidden rounded-[28px] bg-dark text-on-dark lg:my-24" data-spotlight>
        <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-end lg:p-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-accent-2-on-dark">{harness.categoryLabel}</p>
            <h3 className="mt-3 text-[28px] font-semibold tracking-tight text-on-dark sm:text-[32px]">{harness.shortName}</h3>
            <p className="mt-4 max-w-[30em] text-lg font-medium leading-relaxed text-on-dark">{harness.headline}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.8] text-on-dark-muted">{harness.summary}</p>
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
            <p className="mt-3 text-xs text-on-dark-muted">{dict.cases.harnessCaption}</p>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {dict.cases.harnessMetrics.map((metric, index) => (
                <div key={metric.value} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-accent-on-dark/40">
                  <div className={`font-mono text-2xl font-bold ${index === 1 ? "text-accent-on-dark" : "text-on-dark"}`}>{metric.value}</div>
                  <div className="mt-1 text-xs leading-relaxed text-on-dark-muted">{metric.label}</div>
                </div>
              ))}
            </div>
            <a href={withBasePath(projectPath(locale, harness.slug))} data-magnetic className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-accent-strong">
              {dict.cases.harnessCta}
            </a>
          </div>
        </div>
      </article>

      <article className="border-t border-line py-16 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-accent">{ads.categoryLabel}</p>
            <h3 className="mt-3 text-[28px] font-semibold tracking-tight text-ink sm:text-[32px]">{ads.name}</h3>
            <p className="mt-4 text-[15px] leading-[1.8] text-muted">{ads.summary}</p>
            <p className="mt-3 inline-block rounded-md bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">{copy.adRoleLabel}</p>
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
            label={dict.cases.adsFrameLabel}
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[44em] text-xs leading-relaxed text-muted">{dict.cases.adsCaption}</p>
          <a href={withBasePath(projectPath(locale, ads.slug))} data-magnetic className="inline-flex min-h-11 items-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent">
            {dict.cases.adsCta}
          </a>
        </div>
      </article>
    </section>
  );
}
