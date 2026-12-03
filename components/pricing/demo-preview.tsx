import { ExternalLinkIcon } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { DemoId } from "@/lib/pricing";

// 手機框內嵌示範網站：框內 280px 寬，等比例縮小 375px 的手機畫面
const SCREEN_W = 280;
const SCREEN_H = 580;
const DEVICE_W = 375;
const SCALE = SCREEN_W / DEVICE_W;

export function DemoPreview({ id, locale, dict }: { id: DemoId; locale: Locale; dict: Dictionary["pricing"]["demos"] }) {
  const text = dict[id];
  const href = `/${locale}/demo/${id}`;

  return (
    <div data-reveal className="flex flex-col items-center gap-5 md:flex-row md:items-center md:gap-8">
      {/* 手機框（平板以上才嵌入，手機直接開連結） */}
      <div
        className="relative hidden shrink-0 overflow-hidden rounded-[42px] border-[10px] border-[#1b1c1f] bg-black shadow-lg ring-1 ring-white/10 md:block"
        style={{ width: SCREEN_W + 20, height: SCREEN_H + 20 }}
      >
        <span aria-hidden className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
        <iframe
          src={href}
          title={`${text.name} — ${text.plan}`}
          loading="lazy"
          className="origin-top-left border-0"
          style={{ width: DEVICE_W, height: SCREEN_H / SCALE, transform: `scale(${SCALE})` }}
        />
      </div>

      <div className="flex max-w-xs flex-col gap-3 text-center md:text-left">
        <span className="text-micro text-brand-accent">{text.plan}</span>
        <h3 className="text-heading font-semibold tracking-tight">{text.name}</h3>
        <p className="text-caption leading-relaxed text-muted-foreground">{text.text}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-1.5 self-center rounded-full border border-border bg-card px-4 py-2 text-caption text-soft transition-colors hover:border-subtle hover:text-foreground md:self-start"
        >
          {dict.openFull}
          <ExternalLinkIcon className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
