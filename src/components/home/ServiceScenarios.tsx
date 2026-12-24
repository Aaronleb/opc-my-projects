import { serviceScenarios } from "@/data/projects";
import { withBasePath } from "@/lib/base-path";

export function ServiceScenarios() {
  return (
    <section id="services" aria-labelledby="services-heading" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-7 lg:px-12 lg:py-24">
      <div className="max-w-2xl">
        <h2 id="services-heading" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">我能帮你解决哪类问题</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          不按技术名词卖关子，按你业务里正卡着的事来匹配方案。
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {serviceScenarios.map((s) => (
          <div key={s.title} data-spotlight className="spotlight-lift flex flex-col justify-between rounded-2xl border border-line bg-surface p-7 lg:p-8 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_44px_-26px_rgba(31,73,224,0.28)]">
            <div>
              <h3 className="text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-4 border-l-2 border-line pl-4 text-sm leading-relaxed text-muted">{s.symptom}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink">{s.approach}</p>
            </div>
            <div className="mt-6 pt-2">
              <a href={withBasePath(`/projects/${s.projectSlug}/`)} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
                {s.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
