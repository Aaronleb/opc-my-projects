import { getDeliveryMilestones, getDeliveryPrinciples } from "@/data/projects";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";

export function DeliveryProof({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const milestones = getDeliveryMilestones(locale);
  const principles = getDeliveryPrinciples(locale);

  return (
    <section id="delivery" aria-labelledby="delivery-heading" className="border-y border-line bg-surface-muted/60">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-7 lg:px-12 lg:py-24">
        <h2 id="delivery-heading" className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {dict.delivery.heading}
        </h2>
        <p className="mt-4 max-w-[38em] text-base leading-relaxed text-muted">{dict.delivery.intro}</p>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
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
          {principles.map((p) => (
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
