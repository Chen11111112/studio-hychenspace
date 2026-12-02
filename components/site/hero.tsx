import { ArrowRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroCanvas } from "@/components/three/hero-canvas";
import type { Dictionary } from "@/lib/i18n";

// 依類別排序：語言 → 前端 → 後端 → 行動 → 資料庫 → 其他服務
const techStack = [
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Three.js",
  "Spring Boot",
  "Flutter",
  "MySQL",
  "PostgreSQL",
  "LINE API",
  "Stripe / ECPay",
  "Vercel",
  "Figma",
];

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, brand } = dict;
  return (
    <section id="top" className="relative isolate overflow-hidden pt-18">
      <div aria-hidden className="bg-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
      <div
        aria-hidden
        className="absolute top-[-10%] right-[-10%] -z-20 size-[720px] rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-brand) 0%, transparent 65%)" }}
      />

      <HeroCanvas className="absolute inset-0 -z-10 opacity-35 sm:opacity-60 md:opacity-100" />

      <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-center px-4 py-20 md:px-6">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <Badge
            variant="outline"
            className="h-7 gap-2 rounded-full border-border bg-background/60 px-3 text-micro text-muted-foreground backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-brand-success" />
            {brand.tagline}
          </Badge>

          {/* 以 inline-block 片語控制斷行，避免中文詞被拆開 */}
          <h1 className="text-gradient text-[38px] leading-[1.15] font-semibold tracking-tight sm:text-[48px] md:text-display">
            <span className="inline-block">{hero.titleLine1}</span>
            <br />
            {hero.titleBefore ? <span className="inline-block whitespace-pre">{hero.titleBefore}</span> : null}
            <span className="text-gradient-brand inline-block">{hero.titleHighlight}</span>
            {hero.titleAfter ? <span className="inline-block">{hero.titleAfter}</span> : null}
          </h1>

          <p className="max-w-lg text-body-lg leading-relaxed text-pretty text-muted-foreground">{hero.description}</p>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 px-5 text-body" data-magnetic>
              <a href="#contact">
                {hero.primaryCta}
                <ArrowRightIcon data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11 px-5 text-body" data-magnetic>
              <a href="#work">{hero.secondaryCta}</a>
            </Button>
          </div>

        </div>

        <div className="mt-16 flex flex-col gap-3 md:mt-24" data-no-ripple>
          <span className="font-mono text-micro tracking-[0.2em] text-subtle uppercase">{hero.techLabel}</span>
          <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            {/* 每個項目約 3.6 秒，項目增加時捲動速度不變 */}
            <ul
              className="marquee-track flex gap-10 text-caption text-muted-foreground"
              style={{ animationDuration: `${techStack.length * 3.6}s` }}
            >
              {[...techStack, ...techStack].map((t, i) => (
                <li key={i} aria-hidden={i >= techStack.length} className="whitespace-nowrap transition-colors hover:text-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
