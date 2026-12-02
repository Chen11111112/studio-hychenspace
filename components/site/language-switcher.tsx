"use client";

import { usePathname } from "next/navigation";
import { localeCookie, localeLabel, locales, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/** 中 / EN 分段切換。保留目前路徑與錨點，並記住使用者的選擇。 */
export function LanguageSwitcher({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname();

  const hrefFor = (target: Locale) => {
    const rest = pathname.replace(/^\/(zh|en)(?=\/|$)/, "");
    return `/${target}${rest}`;
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("relative flex items-center rounded-full border border-border bg-background/60 p-0.5 text-micro backdrop-blur", className)}
    >
      {/* 滑動指示塊 */}
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-secondary transition-transform duration-(--duration) ease-token"
        style={{ transform: locale === "en" ? "translateX(100%)" : "translateX(0)" }}
      />
      {locales.map((l) => (
        <a
          key={l}
          href={hrefFor(l)}
          hrefLang={l === "zh" ? "zh-Hant-TW" : "en"}
          aria-current={l === locale ? "true" : undefined}
          onClick={(e) => {
            document.cookie = `${localeCookie}=${l}; path=/; max-age=31536000; samesite=lax`;
            // 保留目前所在的區塊
            if (window.location.hash) {
              e.preventDefault();
              window.location.assign(hrefFor(l) + window.location.hash);
            }
          }}
          className={cn(
            "relative z-10 w-10 rounded-full py-1 text-center font-medium transition-colors duration-(--duration)",
            l === locale ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {localeLabel[l]}
        </a>
      ))}
    </div>
  );
}
