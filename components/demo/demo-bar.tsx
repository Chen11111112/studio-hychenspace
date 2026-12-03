import { ArrowLeftIcon, FlaskConicalIcon } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n";

/** 示範網站頂部提示：清楚標示「虛構店家」並提供回到方案頁的連結 */
export function DemoBar({ locale, dict }: { locale: Locale; dict: Dictionary["demo"] }) {
  return (
    <div className="flex items-center justify-between gap-3 bg-[#1b1c1f] px-4 py-2 text-[12px] text-white/80">
      <span className="flex items-center gap-1.5">
        <FlaskConicalIcon className="size-3.5 text-[#f0bf00]" />
        {dict.badge}
      </span>
      <a href={`/${locale}/pricing#demos`} target="_top" className="flex items-center gap-1 text-white/70 underline-offset-4 hover:text-white hover:underline">
        <ArrowLeftIcon className="size-3.5" />
        {dict.back}
      </a>
    </div>
  );
}
