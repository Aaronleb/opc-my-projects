import {
  contactConfig,
  getActiveContactChannels,
  getSiteCopy,
  hasQrCode,
  siteConfig,
} from "@/data/site";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { withBasePath } from "@/lib/base-path";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";
import { WechatCopyButton } from "./WechatCopyButton";

export function ContactSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);
  const channels = getActiveContactChannels(locale);
  const qr = hasQrCode();
  const hasDirectContact = channels.length > 0 || qr;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-dark text-on-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent-on-dark/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 sm:px-7 sm:py-20 md:grid-cols-[minmax(0,1.3fr)_minmax(310px,0.85fr)] md:gap-8 lg:gap-14 lg:px-12 lg:py-28">
        <div id="about">
          <p className="flex items-center gap-2.5 text-sm font-medium text-accent-on-dark">
            <span aria-hidden="true" className="h-px w-6 bg-accent-on-dark/60" />
            {dict.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-5 max-w-[20ch] text-balance text-3xl font-semibold leading-[1.16] tracking-tight text-on-dark sm:text-4xl lg:text-[44px]"
          >
            {dict.contact.heading}
          </h2>
          <p className="mt-6 max-w-[35em] text-[15px] leading-[1.9] text-on-dark-muted sm:text-base">
            {copy.aboutBio}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[13px] text-on-dark/90">
            {dict.contact.chips.map((chip) => (
              <span key={chip} className="rounded-full border border-white/12 bg-white/[0.045] px-3.5 py-1.5">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full md:justify-self-end">
          <div className="relative w-full max-w-[460px] overflow-hidden rounded-[24px] border border-white/12 bg-dark-2/80 p-6 shadow-[0_30px_80px_-48px_rgba(0,0,0,0.9)] sm:p-7 md:max-w-none lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent-on-dark/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-accent-on-dark/10 blur-2xl"
            />

            <div className="relative">
              <p className="flex items-center gap-2 text-xs font-semibold text-accent-on-dark">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-on-dark" />
                {dict.contact.cardEyebrow}
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-on-dark sm:text-[22px]">
                {dict.contact.cardTitle}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-on-dark-muted">{dict.contact.cardIntro}</p>

              {!hasDirectContact ? (
                <div
                  data-testid="contact-placeholder"
                  className="mt-6 rounded-2xl border border-white/12 bg-dark/35 p-4 sm:p-5"
                >
                  <p className="text-sm font-medium text-on-dark">{dict.contact.placeholderTitle}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-on-dark-muted">
                    {dict.contact.placeholderBody}
                  </p>
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-4 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
                  >
                    {dict.contact.githubLabel}
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              ) : null}

              {channels.length > 0 && (
                <div className="mt-6 flex flex-col gap-3">
                  {channels.map((ch) =>
                    ch.type === "wechat" ? (
                      <div
                        key={ch.type}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5"
                      >
                        <div>
                          <div className="text-xs text-on-dark-muted">{ch.label}</div>
                          <div className="mt-0.5 font-mono text-base text-on-dark">{ch.value}</div>
                        </div>
                        <WechatCopyButton value={ch.value} />
                      </div>
                    ) : (
                      <a
                        key={ch.type}
                        href={ch.href}
                        className="group block rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition-colors hover:border-accent-on-dark/45 hover:bg-white/[0.07]"
                      >
                        <span className="block text-xs text-on-dark-muted">{ch.label}</span>
                        <span className="mt-1 block break-all font-mono text-[13px] text-on-dark underline-offset-4 transition-colors group-hover:text-accent-on-dark group-hover:underline sm:text-sm">
                          {ch.value}
                        </span>
                      </a>
                    ),
                  )}
                </div>
              )}

              {qr && (
                <div className="mt-6 flex items-center gap-4 rounded-xl border border-white/12 bg-white p-4">
                  <img
                    src={withBasePath(contactConfig.qrImage)}
                    alt={dict.contact.qrAlt}
                    width={120}
                    height={120}
                    className="rounded-lg"
                  />
                  <p className="text-sm leading-relaxed text-ink">{dict.contact.qrHint}</p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
