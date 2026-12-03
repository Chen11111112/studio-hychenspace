"use client";

import { useEffect, useRef, useState } from "react";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HycStudioLogo } from "@/components/site/hyc-logo";
import { LanguageSwitcher } from "@/components/site/language-switcher";
import type { Dictionary, Locale } from "@/lib/i18n";
import { resolveHref } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SiteHeader({
  locale,
  nav,
  onHome = true,
  current,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  /** 是否在首頁（決定區塊連結要不要帶回首頁） */
  onHome?: boolean;
  /** 目前所在的獨立頁面，例如 "/pricing" */
  current?: string;
}) {
  const link = (href: string) => resolveHref(href, locale, onHome);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pendingHref = useRef<string | null>(null);

  // 點選單連結：先關閉對話框，等它完全關閉、解除捲動鎖定後（onCloseAutoFocus）再捲到錨點
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) {
      setMenuOpen(false);
      return;
    }
    e.preventDefault();
    pendingHref.current = href;
    setMenuOpen(false);
  };
  const onMenuClosed = (e: Event) => {
    e.preventDefault();
    const href = pendingHref.current;
    pendingHref.current = null;
    if (!href) return;
    // 用 setTimeout 而非 rAF：分頁在背景時 rAF 可能暫停，導致不會捲動
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    }, 0);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-(--duration) ease-token",
        scrolled && "border-border bg-background/95 md:bg-background/75 md:backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href={onHome ? "#top" : `/${locale}`} aria-label={nav.home} className="shrink-0 py-2">
          <HycStudioLogo />
        </a>

        <nav aria-label={nav.main} className="hidden items-center gap-1 lg:flex">
          {nav.items.map((item) => (
            <a
              key={item.href}
              href={link(item.href)}
              aria-current={current === item.href ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-caption transition-colors duration-(--duration) hover:text-foreground",
                current === item.href ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={nav.language} className="hidden sm:flex" />
          <Button asChild size="lg" className="hidden px-4 lg:inline-flex" data-magnetic>
            <a href={link("#contact")}>{nav.cta}</a>
          </Button>

          {/* 行動版選單：置中彈出視窗 */}
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label={nav.openMenu}>
                <MenuIcon />
              </Button>
            </DialogTrigger>
            <DialogContent
              overlayClassName="bg-black/55 supports-backdrop-filter:backdrop-blur-[2px]"
              onCloseAutoFocus={onMenuClosed}
              className="flex w-[min(88vw,22rem)] max-w-none flex-col items-center gap-6 rounded-2xl border border-white/10 bg-secondary/85 px-6 pt-10 pb-8 text-center shadow-lg ring-0 backdrop-blur-xl duration-200 sm:max-w-none"
            >
              <DialogTitle className="flex justify-center">
                <HycStudioLogo />
              </DialogTitle>
              <DialogDescription className="sr-only">{nav.menuDescription}</DialogDescription>

              <nav aria-label={nav.mobile} className="flex w-full flex-col items-center">
                {nav.items.map((item, i) => (
                  <a
                    key={item.href}
                    href={link(item.href)}
                    onClick={(e) => goTo(e, link(item.href))}
                    className="w-full animate-in rounded-lg py-3 text-[20px] font-medium text-soft fill-mode-both fade-in slide-in-from-bottom-2 transition-colors hover:bg-white/5 hover:text-foreground"
                    style={{ animationDelay: `${60 + i * 50}ms` }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="h-px w-full bg-white/10" />

              <Button asChild size="lg" className="h-11 w-full text-body">
                <a href={link("#contact")} onClick={(e) => goTo(e, link("#contact"))}>
                  {nav.cta}
                </a>
              </Button>
              <LanguageSwitcher locale={locale} label={nav.language} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
