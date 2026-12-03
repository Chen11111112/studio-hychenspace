import { HycStudioLogo } from "@/components/site/hyc-logo";
import type { Dictionary, Locale } from "@/lib/i18n";
import { resolveHref } from "@/lib/nav";

export function SiteFooter({ dict, locale, onHome = true }: { dict: Dictionary; locale: Locale; onHome?: boolean }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex max-w-xs flex-col gap-4">
          <HycStudioLogo className="self-start" />
          <p className="text-caption leading-relaxed text-muted-foreground">{dict.footer.tagline}</p>
          <a
            href={`mailto:${dict.brand.email}`}
            className="self-start text-caption text-soft underline-offset-4 transition-colors hover:text-brand-accent hover:underline"
          >
            {dict.brand.email}
          </a>
        </div>
        <nav aria-label={dict.nav.footer} className="flex flex-wrap gap-x-6 gap-y-2">
          {dict.nav.items.map((item) => (
            <a key={item.href} href={resolveHref(item.href, locale, onHome)} className="text-caption text-muted-foreground hover:text-foreground">
              {item.label}
            </a>
          ))}
          <a href={resolveHref("#contact", locale, onHome)} className="text-caption text-muted-foreground hover:text-foreground">
            {dict.nav.contact}
          </a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-10 text-micro text-subtle md:px-6">{dict.footer.rights}</div>
    </footer>
  );
}
