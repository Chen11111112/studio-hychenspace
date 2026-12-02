import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { HycIcon } from "@/components/site/hyc-logo";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary } from "@/lib/i18n";

const PERSONAL_SITE = "https://hychen.space/";

/** 關於：負責人形象照 + 工作理念 */
export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="relative isolate overflow-hidden border-t border-border py-24 md:py-32">
      <div
        aria-hidden
        className="absolute top-1/4 left-[-15%] -z-10 size-[560px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, var(--color-brand), transparent 65%)" }}
      />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] items-start gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* 形象照 */}
          <figure data-reveal className="relative mx-auto w-full max-w-sm md:mx-0 md:max-w-none">
            <div
              data-spotlight
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border shadow-lg"
            >
              {/* 預設正式形象照；滑過 / 聚焦名牌（個人網站連結）時淡入生活照 */}
              <Image
                src="/about/founder-formal.webp"
                alt={dict.photoAlt}
                fill
                sizes="(min-width: 1024px) 440px, (min-width: 768px) 40vw, 384px"
                className="object-cover object-top transition-transform duration-1000 ease-token group-hover:scale-[1.03]"
              />
              <Image
                src="/about/founder-casual.webp"
                alt=""
                aria-hidden
                fill
                sizes="(min-width: 1024px) 440px, (min-width: 768px) 40vw, 384px"
                className="object-cover object-top opacity-0 transition-[opacity,transform] duration-700 ease-token group-hover:scale-[1.03] group-has-[a:hover]:opacity-100 group-has-[a:focus-visible]:opacity-100"
              />
              {/* 底部漸層讓名牌清楚 */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/2"
                style={{ background: "linear-gradient(to top, color-mix(in oklab, var(--color-background) 92%, transparent), transparent)" }}
              />
              {/* 名牌本身就是個人網站連結 */}
              <figcaption className="absolute inset-x-4 bottom-4">
                <a
                  href={PERSONAL_SITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${dict.name} — ${dict.personalSite}`}
                  className="group/plate flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-background/55 px-4 py-3 backdrop-blur-md transition-colors duration-300 hover:border-brand-accent/60 hover:bg-background/70"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="flex items-center gap-1 text-body-lg font-semibold tracking-tight transition-colors group-hover/plate:text-brand-accent">
                      {dict.name}
                      <ArrowUpRightIcon className="size-4 text-subtle transition-transform duration-(--duration) group-hover/plate:translate-x-0.5 group-hover/plate:-translate-y-0.5 group-hover/plate:text-brand-accent" />
                    </span>
                    <span className="truncate text-micro text-muted-foreground">{dict.role}</span>
                  </span>
                  <HycIcon className="size-7 shrink-0" />
                </a>
              </figcaption>
            </div>
          </figure>

          {/* 理念 */}
          <div className="flex flex-col gap-10">
            <blockquote data-reveal className="relative pl-6">
              <span aria-hidden className="absolute inset-y-1 left-0 w-px" style={{ background: "linear-gradient(var(--color-brand), var(--color-brand-accent), transparent)" }} />
              <p className="text-gradient text-[22px] leading-snug font-semibold tracking-tight break-keep text-balance [overflow-wrap:anywhere] sm:text-[24px] md:text-[28px]">
                {dict.quote}
              </p>
            </blockquote>

            <p data-reveal className="text-body-lg leading-relaxed text-pretty text-muted-foreground">
              {dict.bio}
            </p>

            <div data-reveal className="flex flex-col gap-4">
              <span className="font-mono text-micro tracking-[0.2em] text-subtle uppercase">{dict.principlesTitle}</span>
              <ol className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0">
                {dict.principles.map((p, i) => (
                  <li
                    key={p.title}
                    className="group grid w-[78%] shrink-0 snap-start grid-cols-[auto_1fr] gap-x-4 rounded-xl border border-border bg-card p-5 md:w-auto md:gap-x-5 md:rounded-none md:border-0 md:border-t md:bg-transparent md:px-0 md:py-5 md:last:border-b"
                  >
                    <span className="pt-0.5 font-mono text-micro text-brand-accent">0{i + 1}</span>
                    <span className="flex flex-col gap-1.5">
                      <span className="text-body-lg font-medium transition-colors duration-300 group-hover:text-brand-accent">{p.title}</span>
                      <span className="text-caption leading-relaxed text-muted-foreground">{p.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
