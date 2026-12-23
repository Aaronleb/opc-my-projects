import { siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import { ContactSection } from "./ContactSection";

export function SiteFooter() {
  return (
    <footer>
      <ContactSection />
      <div className="border-t border-white/10 bg-ink text-[#8FA6A0]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs sm:px-7 lg:px-12">
          <span>© {new Date().getFullYear()} {siteConfig.name} · 保留所有权利</span>
          <div className="flex items-center gap-6">
            <a href={withBasePath("/#cases")} className="hover:text-white">交付案例</a>
            <a href={withBasePath("/#services")} className="hover:text-white">服务场景</a>
            <span>本页案例中的演示数据均已脱敏或为虚构模拟</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
