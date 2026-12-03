import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckCircle2Icon, InfoIcon, MessageCircleIcon, ShieldCheckIcon } from "lucide-react";
import { RevealObserver } from "@/components/interactions/reveal-observer";
import { DemoPreview } from "@/components/pricing/demo-preview";
import { PlanCard } from "@/components/pricing/plan-card";
import { RealWorkPreview } from "@/components/pricing/real-work-preview";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { addonPrices, annualCosts, formatRange, formatTWD, LINE_URL, plans, PRICING_DRAFT } from "@/lib/pricing";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { pricing } = getDictionary(lang);
  return {
    title: pricing.metaTitle,
    description: pricing.metaDescription,
    alternates: { canonical: `/${lang}/pricing`, languages: { "zh-Hant-TW": "/zh/pricing", en: "/en/pricing" } },
  };
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const p = dict.pricing;
  const a = p.annual;

  const annualRows = [
    { key: "domain", ...a.items.domain, value: `${formatRange(annualCosts.domain.min, annualCosts.domain.max, p.from)}${p.perYear}` },
    { key: "hostingStarter", ...a.items.hostingStarter, value: `${formatRange(annualCosts.hostingStarter.min, annualCosts.hostingStarter.max, p.from)}${p.perYear}` },
    { key: "hostingBooking", ...a.items.hostingBooking, value: `${formatRange(annualCosts.hostingBooking.min, annualCosts.hostingBooking.max, p.from)}${p.perYear}` },
    { key: "maintenance", ...a.items.maintenance, value: `${formatTWD(annualCosts.maintenanceMonthly)}${p.perMonth}` },
  ];
  const nextYear = formatRange(
    annualCosts.domain.min + annualCosts.hostingStarter.min,
    annualCosts.domain.max + annualCosts.hostingStarter.max,
    p.from,
  );

  return (
    <>
      <SiteHeader locale={lang} nav={dict.nav} onHome={false} current="/pricing" />
      <main className="flex-1">
        {/* 開頭 */}
        <section className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40">
          <div aria-hidden className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
          <div
            aria-hidden
            className="absolute top-[-30%] left-1/2 -z-10 size-[720px] -translate-x-1/2 rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, var(--color-brand), transparent 60%)" }}
          />
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center md:px-6">
            {PRICING_DRAFT ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--color-warning)]/40 bg-[color:var(--color-warning)]/10 px-3 py-1 text-micro text-[color:var(--color-warning)]">
                <InfoIcon className="size-3.5" />
                {p.draftNotice}
              </span>
            ) : null}
            <span className="font-mono text-micro tracking-[0.2em] text-brand-accent uppercase">{p.eyebrow}</span>
            <h1 className="text-gradient max-w-3xl text-[34px] leading-tight font-semibold tracking-tight break-keep text-balance md:text-[48px]">
              {p.title}
            </h1>
            <p className="max-w-2xl text-body-lg leading-relaxed text-pretty text-muted-foreground">{p.description}</p>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {p.assurances.map((t) => (
                <li key={t} className="flex items-center gap-1.5 text-caption text-soft">
                  <CheckCircle2Icon className="size-4 text-brand-success" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 方案 */}
        <section className="pb-24">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div
              data-reveal
              className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-2 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
            >
              {plans.map((plan) => (
                <div key={plan.id} id={`plan-${plan.id}`} className="w-[86%] shrink-0 snap-start scroll-mt-28 md:w-auto">
                  <PlanCard plan={plan} dict={p} locale={lang} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 每年費用 */}
        <section className="border-t border-border py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:px-6">
            <div className="flex flex-col gap-8">
              <SectionHeading eyebrow={a.eyebrow} title={a.title} description={a.description} />
              <div data-reveal className="flex flex-col gap-4 rounded-2xl border border-brand/40 bg-brand/10 p-6">
                <span className="text-micro text-brand-accent">{a.exampleTitle}</span>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-body text-soft">{a.exampleFirst}</span>
                  <span className="text-right">
                    <span className="block text-body-lg font-semibold">{a.exampleFirstValue}</span>
                    <span className="text-micro text-muted-foreground">{a.exampleFirstNote}</span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-body text-soft">{a.exampleNext}</span>
                  <span className="text-right">
                    <span className="block text-body-lg font-semibold tabular-nums">
                      {nextYear}
                      {p.perYear}
                    </span>
                    <span className="text-micro text-muted-foreground">{a.exampleNextNote}</span>
                  </span>
                </div>
              </div>
              <p data-reveal className="flex items-start gap-2 text-caption leading-relaxed text-soft">
                <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-brand-success" />
                {a.ownership}
              </p>
            </div>

            <dl data-reveal className="flex flex-col self-start overflow-hidden rounded-2xl border border-border bg-card">
              {annualRows.map((row) => (
                <div key={row.key} className="flex flex-col gap-1 border-b border-border p-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div className="flex flex-col gap-1">
                    <dt className="text-body font-medium">{row.name}</dt>
                    <span className="text-caption leading-relaxed text-muted-foreground">{row.note}</span>
                  </div>
                  <dd className="shrink-0 font-mono text-body text-foreground tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 加購與付款 */}
        <section className="border-t border-border py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-4 md:grid-cols-2 md:px-6">
            <div data-reveal className="flex flex-col gap-6">
              <h2 className="text-heading font-semibold tracking-tight">{p.addons.title}</h2>
              <ul className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                {(Object.keys(addonPrices) as (keyof typeof addonPrices)[]).map((key) => (
                  <li key={key} className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 last:border-b-0">
                    <span className="text-body">{p.addons.items[key]}</span>
                    <span className="font-mono text-caption text-soft tabular-nums">
                      {formatTWD(addonPrices[key])} {p.from}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="flex flex-col gap-6">
              <h2 className="text-heading font-semibold tracking-tight">{p.terms.title}</h2>
              <ol className="flex flex-col gap-3">
                {p.terms.items.map((t, i) => (
                  <li key={t.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/15 font-mono text-micro text-brand-accent">
                      0{i + 1}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="text-body font-medium">{t.title}</span>
                      <span className="text-caption leading-relaxed text-muted-foreground">{t.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 示範網站 */}
        <section id="demos" className="border-t border-border py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <SectionHeading eyebrow={p.demos.eyebrow} title={p.demos.title} description={p.demos.description} />
            <div className="mt-14 flex flex-col gap-6">
              <RealWorkPreview id="eshachem" dict={p.demos} realWorkLabel={p.realWork} />
              <RealWorkPreview id="amechen" dict={p.demos} realWorkLabel={p.realWork} reverse />
            </div>
            <div className="mt-16 flex justify-center">
              <DemoPreview id="salon" locale={lang} dict={p.demos} />
            </div>
          </div>
        </section>

        {/* 收費 FAQ */}
        <section className="border-t border-border py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[1fr_1.4fr] md:px-6">
            <h2 data-reveal className="text-gradient text-title leading-tight font-semibold tracking-tight">
              {p.faq.title}
            </h2>
            <div data-reveal>
              <Accordion type="single" collapsible className="w-full">
                {p.faq.items.map((f, i) => (
                  <AccordionItem key={f.q} value={`pricing-faq-${i}`}>
                    <AccordionTrigger className="py-5 text-body-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-body leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* 結尾 CTA */}
        <section className="border-t border-border py-24">
          <div
            data-reveal
            className="relative mx-4 flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center md:mx-auto md:px-12"
          >
            <div
              aria-hidden
              className="absolute inset-x-0 -bottom-1/2 -z-0 h-full opacity-40"
              style={{ background: "radial-gradient(ellipse at center, var(--color-brand), transparent 65%)" }}
            />
            <h2 className="relative text-title leading-tight font-semibold tracking-tight break-keep text-balance">{p.cta.title}</h2>
            <p className="relative max-w-xl text-body-lg leading-relaxed text-muted-foreground">{p.cta.description}</p>
            <div className="relative flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="h-11 px-5 text-body" data-magnetic>
                <a href={`/${lang}#contact`}>
                  {p.customCta}
                  <ArrowRightIcon data-icon="inline-end" />
                </a>
              </Button>
              {LINE_URL ? (
                <Button asChild size="lg" variant="outline" className="h-11 px-5 text-body">
                  <a href={LINE_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircleIcon />
                    {p.lineCta}
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter dict={dict} locale={lang} onHome={false} />
      <RevealObserver />
    </>
  );
}
