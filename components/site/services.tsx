import {
  BarChart3Icon,
  BoxIcon,
  CalendarCheckIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  SearchIcon,
  SparklesIcon,
  WorkflowIcon,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary } from "@/lib/i18n";

const icons: Record<string, LucideIcon> = {
  layout: LayoutDashboardIcon,
  calendar: CalendarCheckIcon,
  workflow: WorkflowIcon,
  chart: BarChart3Icon,
  sparkles: SparklesIcon,
  file: FileTextIcon,
  search: SearchIcon,
  box: BoxIcon,
};

export function Services({ dict }: { dict: Dictionary["services"] }) {
  return (
    <section id="services" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {dict.pillars.map((pillar, pi) => (
            <div key={pillar.id} data-reveal style={{ "--reveal-delay": `${pi * 120}ms` } as React.CSSProperties}>
              <article data-spotlight className="surface group/pillar relative flex h-full flex-col gap-8 overflow-hidden rounded-xl p-6 md:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full opacity-40 transition-opacity duration-700 group-hover/pillar:opacity-70"
                  style={{
                    background: `radial-gradient(circle, ${pillar.id === "system" ? "var(--color-brand)" : "var(--color-brand-accent)"}, transparent 65%)`,
                  }}
                />
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-micro tracking-[0.2em] text-subtle uppercase">{pillar.eyebrow}</span>
                  <h3 className="text-[24px] font-semibold tracking-tight">{pillar.title}</h3>
                  <p className="text-body leading-relaxed text-muted-foreground">{pillar.description}</p>
                </div>

                <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-2 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-lg sm:border sm:border-border sm:bg-border sm:px-0">
                  {pillar.items.map((item) => {
                    const Icon = icons[item.icon] ?? SparklesIcon;
                    return (
                      <li
                        key={item.title}
                        className="group/item flex w-[68%] shrink-0 snap-start flex-col gap-2 rounded-lg border border-border bg-card p-4 transition-colors duration-300 hover:bg-secondary sm:w-auto sm:rounded-none sm:border-0"
                      >
                        <Icon
                          className="size-5 text-brand-accent transition-transform duration-500 ease-token group-hover/item:-translate-y-0.5 group-hover/item:scale-110"
                          strokeWidth={1.6}
                        />
                        <span className="text-body font-medium">{item.title}</span>
                        <span className="text-caption leading-relaxed text-muted-foreground">{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
