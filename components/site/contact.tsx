import { Clock3Icon, MessageSquareTextIcon, ShieldCheckIcon } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { EmailCard } from "@/components/site/email-card";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { PlanId } from "@/lib/pricing";

const promiseIcons = [MessageSquareTextIcon, Clock3Icon, ShieldCheckIcon];

export function Contact({
  locale,
  email,
  dict,
  planNames,
}: {
  locale: Locale;
  email: string;
  dict: Dictionary["contact"];
  planNames: Record<PlanId, string>;
}) {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-border py-24 md:py-32">
      <div
        aria-hidden
        className="absolute bottom-[-30%] left-[-10%] -z-10 size-[640px] rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, var(--color-brand-accent), transparent 65%)" }}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[1fr_1.3fr] md:px-6">
        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />
          <ul data-reveal className="flex flex-col gap-4">
            {dict.promises.map((text, i) => {
              const Icon = promiseIcons[i] ?? MessageSquareTextIcon;
              return (
                <li key={text} className="flex items-center gap-3 text-body text-muted-foreground">
                  <span className="flex size-8 items-center justify-center rounded-md border border-border bg-card">
                    <Icon className="size-4 text-brand-accent" strokeWidth={1.6} />
                  </span>
                  {text}
                </li>
              );
            })}
          </ul>
          <div data-reveal>
            <EmailCard email={email} label={dict.emailLabel} copyLabel={dict.copyEmail} copiedLabel={dict.copied} />
          </div>
        </div>
        <div data-reveal>
          <ContactForm locale={locale} dict={dict.form} planNames={planNames} />
        </div>
      </div>
    </section>
  );
}
