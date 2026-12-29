"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";
import { useDictionary } from "@/i18n/LocaleProvider";

export function WechatCopyButton({ value }: { value: string }) {
  const dict = useDictionary();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
    >
      {copied ? <CheckIcon className="h-4 w-4 text-ok" /> : <CopyIcon className="h-4 w-4" />}
      {copied ? dict.contact.copiedWechat : dict.contact.copyWechat}
    </button>
  );
}
