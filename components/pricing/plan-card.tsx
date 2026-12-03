import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, Clock3Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/lib/i18n";
import { formatRange, type Plan, type PlanExample } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type PricingDict = Dictionary["pricing"];

/** 詢問方案：回到首頁聯絡表單，並帶上方案讓表單預先填好 */
export const planContactHref = (locale: Locale, plan: Plan) => `/${locale}?plan=${plan.id}#contact`;
export const exampleHref = (locale: Locale, ex: PlanExample) => (ex.kind === "work" ? ex.href : `/${locale}/demo/${ex.id}`);

export function PlanPrice({ plan, dict, className }: { plan: Plan; dict: PricingDict; className?: string }) {
  return (
    <span className={cn("font-semibold tracking-tight tabular-nums", className)}>
      {formatRange(plan.price.min, plan.price.max, dict.from)}
    </span>
  );
}

/** 完整方案卡（方案頁） */
export function PlanCard({ plan, dict, locale }: { plan: Plan; dict: PricingDict; locale: Locale }) {
  const text = dict.plans[plan.id];

  return (
    <article
      data-spotlight
      className={cn(
        "relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border bg-card p-6 md:p-7",
        plan.featured ? "border-brand/70 shadow-[0_0_0_1px_var(--color-brand),0_24px_60px_-30px_var(--color-brand)]" : "border-border",
      )}
    >
      {plan.featured ? (
        <span className="absolute top-0 right-6 rounded-b-md bg-brand px-2.5 py-1 text-micro font-medium text-primary-foreground">
          {dict.recommended}
        </span>
      ) : null}

      <div className="flex flex-col gap-2">
        <h3 className="text-heading font-semibold tracking-tight">{text.name}</h3>
        <p className="text-caption leading-relaxed text-muted-foreground">{text.tagline}</p>
      </div>

      <div className="flex flex-col gap-2">
        <PlanPrice plan={plan} dict={dict} className="text-[24px] leading-none whitespace-nowrap sm:text-[28px]" />
        <span className="flex items-center gap-1.5 text-micro text-soft">
          <Clock3Icon className="size-3.5 text-brand-accent" />
          {dict.timelineLabel}・{text.timeline}
        </span>
      </div>

      <div className="rounded-lg bg-background/60 px-3 py-2.5 text-caption leading-relaxed text-muted-foreground">
        <span className="text-subtle">{dict.fitLabel}：</span>
        {text.fit}
      </div>

      <ul className="flex flex-1 flex-col gap-2.5" aria-label={dict.includesLabel}>
        {text.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-caption leading-relaxed">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-success" />
            {f}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2 pt-2">
        {plan.examples.length ? (
          <div className="mb-2 flex flex-col gap-1.5 border-t border-border pt-4">
            <span className="text-micro text-subtle">{dict.examplesLabel}</span>
            {plan.examples.map((ex) => {
              const isWork = ex.kind === "work";
              return (
                <a
                  key={ex.id}
                  href={exampleHref(locale, ex)}
                  target={isWork ? "_blank" : undefined}
                  rel={isWork ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-background/60"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-caption text-soft group-hover:text-foreground">{dict.demos[ex.id].name}</span>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-1.5 py-0.5 text-[10px]",
                        isWork ? "bg-brand-success/15 text-brand-success" : "bg-secondary text-muted-foreground",
                      )}
                    >
                      {isWork ? dict.realWork : dict.demoBadge}
                    </span>
                  </span>
                  {isWork ? (
                    <ArrowUpRightIcon className="size-3.5 shrink-0 text-subtle group-hover:text-foreground" />
                  ) : (
                    <ArrowRightIcon className="size-3.5 shrink-0 text-subtle group-hover:text-foreground" />
                  )}
                </a>
              );
            })}
          </div>
        ) : null}
        <Button asChild size="lg" variant={plan.featured ? "default" : "outline"} className="h-11 text-body">
          <a href={planContactHref(locale, plan)}>
            {plan.id === "custom" ? dict.customCta : dict.ask}
            <ArrowRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </article>
  );
}
