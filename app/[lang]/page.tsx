import { notFound } from "next/navigation";
import { RevealObserver } from "@/components/interactions/reveal-observer";
import { PricingTeaser } from "@/components/pricing/pricing-teaser";
import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Faq } from "@/components/site/faq";
import { Hero } from "@/components/site/hero";
import { PainPoints } from "@/components/site/pain-points";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Work } from "@/components/site/work";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} nav={dict.nav} />
      <main className="flex-1">
        <Hero dict={dict} />
        {/* 作品緊接在主視覺後：甲方第一個想確認的是「做過什麼」 */}
        <Work dict={dict.work} />
        <PainPoints dict={dict.pain} />
        <Services dict={dict.services} />
        <PricingTeaser locale={lang} dict={dict.pricingTeaser} pricing={dict.pricing} />
        <Process dict={dict.process} />
        <About dict={dict.about} />
        <Faq dict={dict.faq} />
        <Contact
          locale={lang}
          email={dict.brand.email}
          dict={dict.contact}
          planNames={{
            starter: dict.pricing.plans.starter.name,
            booking: dict.pricing.plans.booking.name,
            custom: dict.pricing.plans.custom.name,
          }}
        />
      </main>
      <SiteFooter dict={dict} locale={lang} />
      <RevealObserver />
    </>
  );
}
