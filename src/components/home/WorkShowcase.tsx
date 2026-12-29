import { getProjectBySlug, type ProjectSlug } from "@/data/projects";
import { getSiteCopy } from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import { getDictionary } from "@/i18n/dictionaries";
import { projectPath, type Locale } from "@/i18n/locale";

const PROJECT_IMAGE_DIMENSIONS: Record<ProjectSlug, { width: number; height: number }> = {
  "brand-mall": { width: 780, height: 1688 },
  "academic-admin": { width: 1600, height: 1000 },
  "academic-ai": { width: 1600, height: 910 },
  "ad-platform": { width: 1600, height: 1000 },
};

const WORK_GALLERY_ORDER: ProjectSlug[] = ["academic-admin", "academic-ai", "ad-platform", "brand-mall"];

export function WorkShowcase({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);
  const projects = WORK_GALLERY_ORDER.flatMap((slug) => {
    const project = getProjectBySlug(slug, locale);
    return project ? [project] : [];
  });

  return (
    <section
      id="cases"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1240px] px-5 pb-4 pt-8 sm:px-7 lg:px-12 lg:pb-8 lg:pt-10"
    >
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="min-w-0">
          <h1
            id="work-heading"
            className="text-[28px] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-4xl lg:text-[42px]"
          >
            {copy.displayName}
          </h1>
          <p className="mt-2 text-sm font-medium text-accent sm:text-[15px]">{dict.workShowcase.role}</p>
        </div>

        <div className="min-w-0 max-w-[34em]">
          <p className="text-[15px] leading-[1.85] text-muted">
            {copy.summary}
            {locale === "en" ? ` ${dict.hero.summarySuffix}` : dict.hero.summarySuffix}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              data-magnetic
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
            >
              {dict.hero.ctaPrimary}
            </a>
            <a
              href="#flagship"
              data-magnetic
              className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
            >
              {dict.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>

      <ul
        aria-label={dict.workShowcase.galleryAria}
        className="mt-9 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:gap-x-5 lg:mt-11 lg:grid-cols-4 lg:gap-x-5 xl:gap-x-6"
      >
        {projects.map((project, index) => {
          const dimensions = PROJECT_IMAGE_DIMENSIONS[project.slug];
          return (
            <li key={project.slug} className={index % 2 === 1 ? "min-w-0 lg:mt-8" : "min-w-0"}>
              <a
                href={withBasePath(projectPath(locale, project.slug))}
                className="work-card group block rounded-[22px] focus-visible:outline-offset-4"
              >
                <div
                  data-spotlight
                  className="work-card-media relative aspect-[4/3] overflow-hidden rounded-[20px] border border-ink/10 bg-surface shadow-[0_22px_45px_-30px_rgba(8,34,38,0.55)]"
                >
                  <img
                    src={withBasePath(project.heroImage)}
                    alt={project.heroImageAlt}
                    width={dimensions.width}
                    height={dimensions.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span className="mt-3 inline-flex rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-accent">
                  {project.cardLabel}
                </span>
                <h2 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-ink sm:text-[17px]">
                  {project.shortName}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">{project.cardSummary}</p>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 flex flex-col gap-5 rounded-[24px] bg-accent px-6 py-7 text-white sm:px-8 sm:py-8 lg:mt-16 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <h2 className="max-w-[24em] text-xl font-semibold leading-snug tracking-tight sm:text-2xl lg:text-[28px]">
          {dict.contact.heading}
        </h2>
        <ul className="flex flex-wrap gap-2 lg:max-w-[42%] lg:justify-end">
          {dict.contact.chips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-white/35 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
