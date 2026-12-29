import {
  contactConfig,
  getActiveContactChannels,
  getSiteCopy,
  hasQrCode,
  siteConfig,
} from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";
import { WechatCopyButton } from "./WechatCopyButton";

export function ContactSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);
  const channels = getActiveContactChannels(locale);
  const qr = hasQrCode();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-dark text-on-dark">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 py-20 sm:px-7 lg:grid-cols-12 lg:px-12 lg:py-28">
        <div id="about" className="lg:col-span-7">
          <p className="text-sm font-medium text-accent-on-dark">{dict.contact.eyebrow}</p>
          <h2
            id="contact-heading"
            className="mt-4 max-w-[22ch] text-3xl font-semibold leading-tight tracking-tight text-on-dark sm:text-4xl lg:text-[44px]"
          >
            {dict.contact.heading}
          </h2>
          <p className="mt-6 max-w-[34em] text-[16px] leading-[1.85] text-on-dark-muted">{copy.aboutBio}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-on-dark-muted">
            {dict.contact.chips.map((chip) => (
              <span key={chip} className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-on-dark">{dict.contact.cardTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{dict.contact.cardIntro}</p>

            {channels.length === 0 && !qr ? (
              <div
                data-testid="contact-placeholder"
                className="mt-6 rounded-xl border border-dashed border-white/20 bg-black/10 p-5"
              >
                <p className="text-sm font-medium text-on-dark">{dict.contact.placeholderTitle}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-on-dark-muted">
                  {locale === "en" ? (
                    <>
                      Add a WeChat ID, email, and QR image path in{" "}
                      <code className="font-mono text-accent-on-dark">contactConfig</code> inside{" "}
                      <code className="font-mono text-accent-on-dark">src/data/site.ts</code>. Copy, mailto, and QR
                      actions will appear here automatically.
                    </>
                  ) : (
                    <>
                      在 <code className="font-mono text-accent-on-dark">src/data/site.ts</code> 的{" "}
                      <code className="font-mono text-accent-on-dark">contactConfig</code>{" "}
                      填入微信号、个人邮箱与二维码路径后，这里会自动出现一键复制、邮箱直达和二维码。
                    </>
                  )}
                </p>
              </div>
            ) : null}

            {channels.length > 0 && (
              <div className="mt-6 flex flex-col gap-3">
                {channels.map((ch) =>
                  ch.type === "wechat" ? (
                    <div
                      key={ch.type}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-dark-2/60 px-4 py-3.5"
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
                      className="flex items-center justify-between rounded-xl border border-white/12 bg-dark-2/60 px-4 py-3.5 transition-colors hover:border-white/30"
                    >
                      <span>
                        <span className="block text-xs text-on-dark-muted">{ch.label}</span>
                        <span className="mt-0.5 block font-mono text-sm text-on-dark sm:text-base">{ch.value}</span>
                      </span>
                      <span className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white">
                        {dict.contact.sendEmail}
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

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm">
              <span className="text-on-dark-muted">{dict.contact.githubLabel}</span>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent-on-dark underline-offset-4 hover:underline"
              >
                @Aaronleb
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
