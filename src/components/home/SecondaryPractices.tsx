import { secondaryPractices } from "@/data/projects";

export function SecondaryPractices() {
  return (
    <section aria-labelledby="secondary-heading" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-7 lg:px-12 lg:py-14">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="secondary-heading" className="text-lg font-bold text-ink">其他独立实践</h2>
        <span className="text-xs text-muted">工作之外持续打磨的产品与自动化工具</span>
      </div>
      <div className="mt-5 grid gap-6 sm:grid-cols-3">
        {secondaryPractices.map((item) => (
          <div key={item.name} data-spotlight className="rounded-xl border border-line bg-surface px-5 py-4 transition-colors duration-200 hover:border-accent/40">
            <div className="text-sm font-semibold text-ink">{item.name}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.description}</p>
            <div className="mt-2 text-[11px] font-medium text-accent">{item.tags}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
