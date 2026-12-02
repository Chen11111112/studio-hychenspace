"use client";

import { useEffect, useState } from "react";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HycStudioLogo } from "@/components/site/hyc-logo";
import { LanguageSwitcher } from "@/components/site/language-switcher";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SiteHeader({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const [scrolled, setScrolled] = useState(false);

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
        scrolled && "border-border bg-background/75 backdrop-blur-xl",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#top" aria-label={nav.home} className="shrink-0 py-2">
          <HycStudioLogo />
        </a>

        <nav aria-label={nav.main} className="hidden items-center gap-1 lg:flex">
          {nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-caption text-muted-foreground transition-colors duration-(--duration) hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={nav.language} className="hidden sm:flex" />
          <Button asChild size="lg" className="hidden px-4 lg:inline-flex" data-magnetic>
            <a href="#contact">{nav.cta}</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label={nav.openMenu}>
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>
                  <HycStudioLogo />
                </SheetTitle>
                <SheetDescription className="sr-only">{nav.menuDescription}</SheetDescription>
              </SheetHeader>
              <nav aria-label={nav.mobile} className="flex flex-col gap-1 px-4">
                {nav.items.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a href={item.href} className="rounded-md px-3 py-2.5 text-body text-muted-foreground hover:bg-muted hover:text-foreground">
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild size="lg" className="mt-4">
                    <a href="#contact">{nav.cta}</a>
                  </Button>
                </SheetClose>
                <LanguageSwitcher locale={locale} label={nav.language} className="mt-4 self-start" />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
