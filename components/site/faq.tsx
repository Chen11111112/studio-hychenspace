import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary } from "@/lib/i18n";

export function Faq({ dict }: { dict: Dictionary["faq"] }) {
  return (
    <section id="faq" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[1fr_1.4fr] md:px-6">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />
        <div data-reveal>
          <Accordion type="single" collapsible className="w-full">
            {dict.items.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="py-5 text-body-lg font-medium hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-body leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
