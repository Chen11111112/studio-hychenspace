"use client";

import { useState } from "react";
import { CheckIcon, XIcon } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** 痛點：可切換「現在 / 導入系統後」對照 */
export function PainPoints({ dict }: { dict: Dictionary["pain"] }) {
  const [after, setAfter] = useState(false);

  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />

          <div
            data-reveal
            role="group"
            aria-label={dict.toggleLabel}
            className="relative flex shrink-0 self-start rounded-full border border-border bg-card p-1 md:self-auto"
          >
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-[transform,background-color] duration-500 ease-token",
                after ? "translate-x-full bg-brand" : "bg-secondary",
              )}
            />
            {[dict.before, dict.after].map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={after === (i === 1)}
                onClick={() => setAfter(i === 1)}
                className={cn(
                  "relative z-10 min-w-28 rounded-full px-4 py-1.5 text-caption font-medium transition-colors duration-300",
                  after === (i === 1) ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 整組一起進場：避免單張卡片透明時露出 gap 的底色 */}
        <div
          data-reveal
          className="no-scrollbar -mx-4 mt-14 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-px md:overflow-hidden md:rounded-xl md:border md:border-border md:bg-border md:px-0"
        >
          {dict.items.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setAfter((v) => !v)}
              data-spotlight
              className="flex min-h-56 w-[82%] shrink-0 snap-start flex-col items-start gap-3 rounded-xl border border-border bg-background p-6 text-left md:w-auto md:rounded-none md:border-0 md:p-8"
            >
              <span className="flex w-full items-center justify-between">
                <span className="font-mono text-micro text-subtle">0{i + 1}</span>
                <span
                  className={cn(
                    "flex size-6 items-center justify-center rounded-md border transition-colors duration-500",
                    after ? "border-brand-success/40 bg-brand-success/10 text-brand-success" : "border-destructive/30 bg-destructive/10 text-destructive",
                  )}
                >
                  {after ? <CheckIcon className="size-3.5" /> : <XIcon className="size-3.5" />}
                </span>
              </span>
              {/* key 改變時重新播放進場動畫 */}
              <span key={after ? "after" : "before"} className="flex animate-in flex-col gap-3 duration-500 fade-in slide-in-from-bottom-2">
                <span className="text-heading font-medium tracking-tight">{after ? p.afterTitle : p.title}</span>
                <span className="text-body leading-relaxed text-muted-foreground">{after ? p.afterDescription : p.description}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
