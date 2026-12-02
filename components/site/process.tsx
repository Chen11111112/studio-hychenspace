"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const AUTO_ADVANCE_MS = 3800;

/** 互動流程：滑過 / 點選階段查看產出；未操作時在可見範圍內自動輪播 */
export function Process({ dict }: { dict: Dictionary["process"] }) {
  const steps = dict.steps;
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // 手機橫滑列：目前步驟自動捲到可見位置（只捲水平方向，不影響頁面）
  useEffect(() => {
    const row = tabsRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const tab = row.querySelectorAll<HTMLElement>('[role="tab"]')[active];
    if (tab) row.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (touched || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % steps.length), AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [touched, inView, steps.length]);

  const select = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const step = steps[active];
  const progress = steps.length > 1 ? active / (steps.length - 1) : 1;

  return (
    <section id="process" className="border-t border-border py-24 md:py-32">
      <div ref={ref} className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />

        <div data-reveal className="relative mt-14">
          {/* 軌道 + 進度 */}
          <div aria-hidden className="absolute top-[15px] right-[10%] left-[10%] hidden h-px bg-border md:block">
            <div
              className="h-full origin-left transition-transform duration-700 ease-token"
              style={{
                transform: `scaleX(${progress})`,
                background: "linear-gradient(90deg, var(--color-brand), var(--color-brand-accent))",
              }}
            />
          </div>

          <div
            ref={tabsRef}
            role="tablist"
            aria-label={dict.title}
            className="no-scrollbar relative -mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0"
          >
            {steps.map((s, i) => {
              const isActive = i === active;
              const done = i < active;
              return (
                <button
                  key={s.no}
                  type="button"
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="process-panel"
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                  className={cn(
                    "group flex shrink-0 snap-start items-center gap-3 rounded-lg border border-border p-3 pr-4 text-left transition-colors duration-300 md:flex-col md:items-center md:gap-4 md:border-0 md:pr-3 md:text-center",
                    isActive ? "bg-card" : "hover:bg-card/60",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-micro transition-all duration-500 ease-token",
                      isActive && "scale-110 border-brand-accent bg-brand text-primary-foreground shadow-[0_0_24px_-4px_var(--color-brand)]",
                      done && "border-brand/60 bg-background text-brand-accent",
                      !isActive && !done && "border-border bg-background text-subtle",
                    )}
                  >
                    {done ? <CheckIcon className="size-3.5" /> : s.no}
                  </span>
                  <span
                    className={cn(
                      "text-body font-medium transition-colors duration-300",
                      isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 詳細內容 */}
          <div
            id="process-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${active}`}
            className="surface mt-6 overflow-hidden rounded-xl"
          >
            <div key={active} className="grid animate-in gap-8 p-6 duration-500 fade-in slide-in-from-bottom-2 md:grid-cols-[1.2fr_1fr] md:p-8">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-micro text-brand-accent">
                  {step.no} / 0{steps.length}
                </span>
                <h3 className="text-[24px] font-semibold tracking-tight">{step.title}</h3>
                <p className="text-body leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-micro text-subtle">{dict.deliverablesLabel}</span>
                <ul className="flex flex-col gap-2">
                  {step.deliverables.map((d, i) => (
                    <li
                      key={d}
                      className="flex animate-in items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5 text-caption fill-mode-both fade-in slide-in-from-left-2"
                      style={{ animationDelay: `${120 + i * 80}ms` }}
                    >
                      <span className="size-1.5 shrink-0 bg-brand-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* 自動輪播的計時條 */}
            {!touched && inView ? (
              <div aria-hidden className="h-0.5 bg-border">
                <div key={active} className="h-full origin-left bg-brand-accent/60" style={{ animation: `hyc-progress ${AUTO_ADVANCE_MS}ms linear both` }} />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
