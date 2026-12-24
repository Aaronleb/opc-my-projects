import { deliveryMilestones, deliveryPrinciples } from "@/data/projects";

export function DeliveryProof() {
  return (
    <section id="delivery" aria-labelledby="delivery-heading" className="border-y border-line bg-[#ECEFEE]/60">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-7 lg:px-12 lg:py-24">
        <h2 id="delivery-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          交付保障：敢把项目交过来的理由
        </h2>
        <p className="mt-4 max-w-[38em] text-base leading-relaxed text-muted">
          个人开发合作最大的风险是烂尾和不可交接。我的做法是用文档、测试门禁和分段验收把这些风险前置消掉。
        </p>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {deliveryMilestones.map((m) => (
            <li key={m.step} data-spotlight className="relative rounded-2xl border border-line bg-base p-6 transition-colors duration-200 hover:border-accent/40">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-sm font-semibold text-white">
                {m.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {deliveryPrinciples.map((p) => (
            <div key={p.title} className="border-t-2 border-ink pt-6 transition-colors duration-300 hover:border-accent">
              <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-[1.8] text-muted">{p.description}</p>
              <p className="mt-4 rounded-lg bg-surface px-3.5 py-2.5 font-mono text-xs leading-relaxed text-accent">{p.evidenceLabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
