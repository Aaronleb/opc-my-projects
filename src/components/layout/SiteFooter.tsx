import { getSiteCopy } from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath, type Locale } from "@/i18n/locale";
import { ContactSection } from "./ContactSection";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const copy = getSiteCopy(locale);

  return (
    <footer>
      <ContactSection locale={locale} />
      <div className="border-t border-white/10 bg-dark text-on-dark-muted">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-7 lg:px-12">
          <span>
            © {new Date().getFullYear()} {copy.displayName} · {dict.footer.rights}
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={withBasePath(localizePath(locale, "/#cases"))} className="hover:text-on-dark">
              {dict.footer.cases}
            </a>
            <a href={withBasePath(localizePath(locale, "/#services"))} className="hover:text-on-dark">
              {dict.footer.services}
            </a>
            <span>{dict.footer.disclaimer}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
