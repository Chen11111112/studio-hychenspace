import { ArrowRightIcon, Clock3Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { PlanPrice } from "@/components/pricing/plan-card";
import type { Dictionary, Locale } from "@/lib/i18n";
import { plans } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/** 首頁「方案」預告：三張精簡卡，完整內容在 /pricing */
export function PricingTeaser({ locale, dict, pricing }: { locale: Locale; dict: Dictionary["pricingTeaser"]; pricing: Dictionary["pricing"] }) {
  const href = `/${locale}/pricing`;
  return (
    <section id="plans" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />
          <Button asChild variant="outline" size="lg" className="h-11 self-start px-5 text-body md:self-auto" data-magnetic>
            <a href={href}>
              {dict.more}
              <ArrowRightIcon data-icon="inline-end" />
            </a>
          </Button>
        </div>

        <div
          data-reveal
          className="no-scrollbar -mx-4 mt-14 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
        >
          {plans.map((plan) => {
            const text = pricing.plans[plan.id];
            return (
              <a
                key={plan.id}
                href={`${href}#plan-${plan.id}`}
                data-spotlight
                className={cn(
                  "group flex w-[78%] shrink-0 snap-start flex-col gap-4 rounded-2xl border bg-card p-6 transition-[border-color,transform] duration-(--duration) ease-token hover:-translate-y-0.5 md:w-auto",
                  plan.featured ? "border-brand/70" : "border-border hover:border-subtle/60",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-body-lg font-semibold">{text.name}</span>
                  {plan.featured ? (
                    <span className="rounded-full bg-brand/20 px-2 py-0.5 text-micro text-brand-accent">{pricing.recommended}</span>
                  ) : null}
                </span>
                <span className="text-caption leading-relaxed text-muted-foreground">{text.tagline}</span>
                <PlanPrice plan={plan} dict={pricing} className="mt-auto text-[24px] leading-none" />
                <span className="flex items-center gap-1.5 text-micro text-soft">
                  <Clock3Icon className="size-3.5 text-brand-accent" />
                  {text.timeline}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
