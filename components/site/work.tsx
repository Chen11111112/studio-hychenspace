"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, LockIcon, ShieldCheckIcon } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import type { Dictionary } from "@/lib/i18n";
import { projects, type Project, type ProjectCategory } from "@/lib/projects";
import { cn } from "@/lib/utils";

type WorkDict = Dictionary["work"];
type Filter = "all" | ProjectCategory;

const AUTOPLAY_MS = 5500;
const FILTERS: Filter[] = ["all", "system", "website"];

/**
 * 作品集「視窗堆疊」展示：
 * - 一次只聚焦一個作品，後面兩個以疊起的瀏覽器視窗露出邊緣，暗示還有更多
 * - 切換時前一張滑出、下一張浮上（像洗牌）
 * - 左側索引、上下一個、左右滑動、方向鍵都能切換；進入畫面且未操作時自動輪播
 * - 舞台會跟著滑鼠輕微 3D 傾斜
 */
export function Work({ dict }: { dict: WorkDict }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const swipeX = useRef<number | null>(null);

  const list = useMemo(() => (filter === "all" ? projects : projects.filter((p) => p.category === filter)), [filter]);
  const n = list.length;
  const current = list[active] ?? list[0];

  const go = useCallback((delta: number) => setActive((i) => (i + delta + n) % n), [n]);
  const userGo = (delta: number) => {
    setTouched(true);
    go(delta);
  };
  const select = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  // 進入畫面才自動輪播
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = inView && !touched && !hovering;
  useEffect(() => {
    if (!autoplay || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, active, n, go]);

  // 舞台 3D 傾斜（直接寫 style，避免每次滑鼠移動都重新渲染）
  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
  };
  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  const onListKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + n) % n;
    select(next);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  const text = dict.projects[current.id];

  return (
    <section ref={sectionRef} id="work" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />

          {/* 類型篩選 */}
          <div data-reveal role="group" aria-label={dict.filterLabel} className="flex shrink-0 gap-1 self-start rounded-full border border-border bg-card p-1 md:self-auto">
            {FILTERS.map((f) => {
              const count = f === "all" ? projects.length : projects.filter((p) => p.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => {
                    setFilter(f);
                    setActive(0);
                    setTouched(true);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-caption font-medium transition-colors duration-300",
                    filter === f ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {dict.filters[f]}
                  <span className="font-mono text-micro text-subtle">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div data-reveal className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          {/* 作品索引（桌機） */}
          <div role="tablist" aria-label={dict.listLabel} aria-orientation="vertical" onKeyDown={onListKey} className="hidden flex-col lg:flex">
            {list.map((p, i) => {
              const t = dict.projects[p.id];
              const isActive = i === active;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="work-stage"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "group relative flex gap-4 border-b border-border py-4 pr-2 pl-4 text-left transition-colors duration-300",
                    isActive ? "bg-card/60" : "hover:bg-card/30",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-0 left-0 w-px transition-colors duration-300",
                      isActive ? "bg-brand-accent" : "bg-transparent",
                    )}
                  />
                  <span className={cn("pt-0.5 font-mono text-micro", isActive ? "text-brand-accent" : "text-subtle")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="truncate text-micro text-subtle">{t.client}</span>
                    <span
                      className={cn(
                        "text-body leading-snug font-medium transition-colors duration-300",
                        isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      {t.title}
                    </span>
                  </span>
                  {/* 自動輪播計時條 */}
                  {isActive && autoplay ? (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
                      <span
                        key={`${current.id}-${active}`}
                        className="block h-full origin-left bg-brand-accent/70"
                        style={{ animation: `hyc-progress ${AUTOPLAY_MS}ms linear both` }}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* 舞台 */}
          <div id="work-stage" role="tabpanel" aria-live="polite" className="flex min-w-0 flex-col gap-8">
            <div
              className="relative pt-12 [perspective:1400px]"
              onPointerEnter={() => setHovering(true)}
              onPointerLeave={() => {
                setHovering(false);
                resetTilt();
              }}
              onPointerMove={onTilt}
              onPointerDown={(e) => {
                swipeX.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (swipeX.current === null) return;
                const dx = e.clientX - swipeX.current;
                swipeX.current = null;
                if (Math.abs(dx) > 48 && e.pointerType !== "mouse") userGo(dx < 0 ? 1 : -1);
              }}
            >
              <div ref={tiltRef} className="relative transition-transform duration-500 ease-token [transform-style:preserve-3d]">
                {/* 撐出高度用的隱形外框 */}
                <div aria-hidden className="invisible">
                  <div className="h-8" />
                  <div className="aspect-[16/10]" />
                </div>
                {list.map((p, i) => (
                  <DeckCard
                    key={p.id}
                    project={p}
                    dict={dict}
                    depth={(i - active + n) % n}
                    total={n}
                    onBringFront={() => select(i)}
                  />
                ))}
              </div>
            </div>

            {/* 作品說明 */}
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div key={current.id} className="flex max-w-xl animate-in flex-col gap-3 duration-500 fade-in slide-in-from-bottom-2">
                <span className="text-micro leading-relaxed text-muted-foreground">{text.client}</span>
                <h3 className="text-heading font-medium tracking-tight text-balance">{text.title}</h3>
                <p className="text-caption leading-relaxed text-muted-foreground">{text.summary}</p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <ul className="flex flex-wrap gap-1.5">
                    {text.tags.map((t) => (
                      <li key={t} className="rounded-full border border-border px-2 py-0.5 text-micro text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {current.url ? (
                    <a
                      href={current.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-1 text-micro text-soft transition-colors hover:text-brand-accent"
                    >
                      {dict.visit}
                      <ArrowUpRightIcon className="size-3.5 transition-transform duration-(--duration) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : current.image ? (
                    <span className="flex items-center gap-1 text-micro text-subtle">
                      <ShieldCheckIcon className="size-3.5" />
                      {dict.internalNote}
                    </span>
                  ) : null}
                </div>
              </div>

              {/* 計數與上下一個 */}
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-micro text-subtle tabular-nums">
                  <span className="text-foreground">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => userGo(-1)}
                  aria-label={dict.prev}
                  className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-subtle hover:text-foreground"
                >
                  <ArrowLeftIcon className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => userGo(1)}
                  aria-label={dict.next}
                  className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-subtle hover:text-foreground"
                >
                  <ArrowRightIcon className="size-4" />
                </button>
              </div>
            </div>

            {/* 行動版進度點 */}
            <div className="flex gap-1.5 lg:hidden" aria-hidden>
              {list.map((p, i) => (
                <span
                  key={p.id}
                  className={cn(
                    "h-1 rounded-full transition-all duration-500 ease-token",
                    i === active ? "w-6 bg-brand-accent" : "w-1.5 bg-border",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 依堆疊深度決定位置：0 = 最前面，1、2 = 後面露出邊緣，最後一張 = 剛被翻走 */
function deckStyle(depth: number, total: number): React.CSSProperties {
  const leaving = total > 2 && depth === total - 1;
  if (depth === 0) return { transform: "translate3d(0,0,0) scale(1)", opacity: 1, zIndex: 30 };
  if (leaving) return { transform: "translate3d(0,56px,40px) scale(1.03) rotateX(-6deg)", opacity: 0, zIndex: 40 };
  if (depth === 1) return { transform: "translate3d(0,-24px,-40px) scale(0.94)", opacity: 0.55, zIndex: 20 };
  if (depth === 2) return { transform: "translate3d(0,-46px,-80px) scale(0.88)", opacity: 0.25, zIndex: 10 };
  return { transform: "translate3d(0,-60px,-120px) scale(0.84)", opacity: 0, zIndex: 0, visibility: "hidden" };
}

function DeckCard({
  project,
  dict,
  depth,
  total,
  onBringFront,
}: {
  project: Project;
  dict: WorkDict;
  depth: number;
  total: number;
  onBringFront: () => void;
}) {
  const text = dict.projects[project.id];
  const front = depth === 0;
  const peeking = depth === 1 || depth === 2;

  const frame = (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card shadow-lg transition-colors duration-500",
        front ? "border-border" : "border-border/60",
      )}
    >
      <div className="flex h-8 items-center gap-3 border-b border-border bg-secondary/60 px-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-subtle/50" />
          <span className="size-2 rounded-full bg-subtle/50" />
          <span className="size-2 rounded-full bg-subtle/50" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
          <LockIcon aria-hidden className="size-2.5 shrink-0" />
          <span className="truncate">{project.host ?? dict.internal}</span>
        </span>
        <span aria-hidden className="w-[42px]" />
      </div>
      {project.image ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-background">
          <Image
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={front ? `${text.title} — ${text.client}` : ""}
            sizes="(min-width: 1024px) 740px, 100vw"
            className="size-full object-cover object-top transition-transform duration-700 ease-token group-hover/deck:scale-[1.02]"
          />
        </div>
      ) : (
        <PlaceholderCover label={dict.offline} />
      )}
    </div>
  );

  return (
    <div
      aria-hidden={!front}
      className={cn(
        "group/deck absolute inset-x-0 top-0 origin-top transition-[transform,opacity] duration-700 ease-token",
        !front && "pointer-events-none",
        peeking && "pointer-events-auto cursor-pointer",
      )}
      style={deckStyle(depth, total)}
      onClick={peeking ? onBringFront : undefined}
    >
      {front && project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="view"
          data-cursor-label={dict.visit}
          className="block rounded-xl"
          aria-label={`${text.title} — ${dict.visit}`}
        >
          {frame}
        </a>
      ) : (
        <div title={peeking ? dict.bringFront : undefined}>{frame}</div>
      )}
    </div>
  );
}

/** 沒有可公開畫面時的封面：抽象的細胞 / 檢體格線 */
function PlaceholderCover({ label }: { label: string }) {
  return (
    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-background">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute inset-x-0 -bottom-1/2 h-full opacity-40" style={{ background: "radial-gradient(ellipse at center, var(--color-brand), transparent 65%)" }} />
      <div aria-hidden className="absolute inset-0 grid grid-cols-8 place-items-center gap-3 p-10 opacity-70">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="rounded-full border"
            style={{
              width: `${12 + ((i * 7) % 16)}px`,
              height: `${12 + ((i * 7) % 16)}px`,
              borderColor: i % 5 === 0 ? "var(--color-brand-accent)" : "var(--color-gray-400)",
              background: i % 5 === 0 ? "color-mix(in oklab, var(--color-brand-accent) 25%, transparent)" : "transparent",
            }}
          />
        ))}
      </div>
      <span className="relative rounded-full border border-border bg-card/80 px-3 py-1 text-micro text-muted-foreground backdrop-blur">
        {label}
      </span>
    </div>
  );
}
