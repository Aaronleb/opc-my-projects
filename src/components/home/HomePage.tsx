import { DeliveryBus } from "@/components/hero/DeliveryBus";
import { getPipelines } from "@/components/hero/pipelines";
import { FlagshipGallery } from "@/components/home/FlagshipGallery";
import { ServiceScenarios } from "@/components/home/ServiceScenarios";
import { DeliveryProof } from "@/components/home/DeliveryProof";
import { SecondaryPractices } from "@/components/home/SecondaryPractices";
import { WorkShowcase } from "@/components/home/WorkShowcase";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <main id="main-content">
      <WorkShowcase locale={locale} />

      <section
        id="demo"
        aria-labelledby="demo-heading"
        className="mx-auto max-w-[1240px] px-5 pb-14 sm:px-7 lg:px-12 lg:pb-20"
      >
        <div className="border-t border-line pt-10 lg:pt-14">
          <div className="max-w-2xl">
            <h2 id="demo-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {dict.workShowcase.demoHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{dict.workShowcase.demoIntro}</p>
          </div>
          <div className="bus-stage-enter mt-8">
            <DeliveryBus pipelines={getPipelines(locale)} />
          </div>
        </div>
      </section>

      <FlagshipGallery locale={locale} />
      <ServiceScenarios locale={locale} />
      <DeliveryProof locale={locale} />
      <SecondaryPractices locale={locale} />
    </main>
  );
}
