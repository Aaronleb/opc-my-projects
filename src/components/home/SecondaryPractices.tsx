import { secondaryPractices } from "@/data/projects";

export function SecondaryPractices() {
  return (
    <section aria-labelledby="secondary-heading" className="mx-auto max-w-[1240px] px-5 py-14 sm:px-7 lg:px-12 lg:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="secondary-heading" className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">其他独立实践</h2>
        <span className="text-sm text-muted">工作之外持续打磨的产品与自动化工具</span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {secondaryPractices.map((item) => (
          <article key={item.name} data-spotlight className="flex h-full flex-col rounded-xl border border-line bg-surface px-5 py-5 transition-colors duration-200 hover:border-accent/40">
            <div className="text-sm font-semibold text-ink">{item.name}</div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
            <div className="mt-3 text-xs font-medium text-accent">{item.tags}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
