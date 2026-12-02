"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon, MailIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

/** 工作室信箱：點連結開啟郵件程式，或一鍵複製 */
export function EmailCard({
  email,
  label,
  copyLabel,
  copiedLabel,
}: {
  email: string;
  label: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 剪貼簿不可用時（非安全來源等），使用者仍可點連結寄信
    }
  };

  return (
    <div data-spotlight className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand-accent">
          <MailIcon className="size-4" strokeWidth={1.8} />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="text-micro text-subtle">{label}</span>
          <a
            href={`mailto:${email}`}
            className="truncate text-body font-medium text-foreground underline-offset-4 transition-colors hover:text-brand-accent hover:underline"
          >
            {email}
          </a>
        </div>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        onClick={copy}
        aria-label={copied ? copiedLabel : copyLabel}
        title={copied ? copiedLabel : copyLabel}
        className="shrink-0"
      >
        {copied ? <CheckIcon className="animate-in text-brand-success zoom-in-50" /> : <CopyIcon />}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}
