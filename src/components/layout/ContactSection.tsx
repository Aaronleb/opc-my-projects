"use client";

import { useState } from "react";
import Image from "next/image";
import { contactConfig, getActiveContactChannels, hasQrCode, siteConfig } from "@/data/site";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";

export function ContactSection() {
  const channels = getActiveContactChannels();
  const qr = hasQrCode();
  const [copied, setCopied] = useState<string | null>(null);

  async function handleCopy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 2200);
    } catch {
      setCopied(null);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 py-20 sm:px-7 lg:grid-cols-12 lg:px-12 lg:py-28">
        <div id="about" className="lg:col-span-7">
          <p className="text-sm font-medium text-[#8DA6FF]">关于我 · 合作方式</p>
          <h2
            id="contact-heading"
            className="mt-4 max-w-[22ch] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px]"
          >
            有老系统想升级，或想给业务接上真正能用的 AI？
          </h2>
          <p className="mt-6 max-w-[34em] text-[16px] leading-[1.85] text-[#BCCBC7]">
            {siteConfig.aboutBio}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[#A8BCB7]">
            <span className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">远程技术合作</span>
            <span className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">项目制独立交付</span>
            <span className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5">长期技术顾问</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">直接聊聊你的业务场景</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A8BCB7]">
              把现在的系统情况或想做的事简单发我几句，我可以先帮你判断改造路径和可行性。
            </p>

            {channels.length === 0 && !qr ? (
              <div
                data-testid="contact-placeholder"
                className="mt-6 rounded-xl border border-dashed border-white/20 bg-black/10 p-5"
              >
                <p className="text-sm font-medium text-[#E5EFEA]">联系方式配置位（暂未填入对外账号）</p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#9EB3AD]">
                  在 <code className="font-mono text-[#8DA6FF]">src/data/site.ts</code> 的{" "}
                  <code className="font-mono text-[#8DA6FF]">contactConfig</code> 填入微信号、个人邮箱与二维码路径后，这里会自动出现一键复制、邮箱直达和二维码。
                </p>
              </div>
            ) : null}

            {channels.length > 0 && (
              <div className="mt-6 flex flex-col gap-3">
                {channels.map((ch) =>
                  ch.type === "wechat" ? (
                    <div
                      key={ch.type}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-ink/50 px-4 py-3.5"
                    >
                      <div>
                        <div className="text-xs text-[#9EB3AD]">{ch.label}</div>
                        <div className="mt-0.5 font-mono text-base text-white">{ch.value}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(ch.value)}
                        className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-[#E6ECFC]"
                      >
                        {copied === ch.value ? <CheckIcon className="h-4 w-4 text-ok" /> : <CopyIcon className="h-4 w-4" />}
                        {copied === ch.value ? "已复制微信号" : "复制微信号"}
                      </button>
                    </div>
                  ) : (
                    <a
                      key={ch.type}
                      href={ch.href}
                      className="flex items-center justify-between rounded-xl border border-white/12 bg-ink/50 px-4 py-3.5 transition-colors hover:border-white/30"
                    >
                      <span>
                        <span className="block text-xs text-[#9EB3AD]">{ch.label}</span>
                        <span className="mt-0.5 block font-mono text-sm text-white sm:text-base">{ch.value}</span>
                      </span>
                      <span className="rounded-lg bg-[#1F49E0] px-3.5 py-2 text-sm font-medium text-white">发邮件</span>
                    </a>
                  ),
                )}
              </div>
            )}

            {qr && (
              <div className="mt-6 flex items-center gap-4 rounded-xl border border-white/12 bg-white p-4">
                <Image
                  src={contactConfig.qrImage}
                  alt="李朝阳微信二维码"
                  width={120}
                  height={120}
                  className="rounded-lg"
                />
                <p className="text-sm leading-relaxed text-ink">微信扫码添加，备注「合作」即可。</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm">
              <span className="text-[#9EB3AD]">GitHub 公开主页</span>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#8DA6FF] underline-offset-4 hover:underline"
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
