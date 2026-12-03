import Image from "next/image";
import { ArrowUpRightIcon, BadgeCheckIcon, LockIcon } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { RealWorkId } from "@/lib/pricing";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** 方案頁「實際作品」：用瀏覽器外框呈現已上線的客戶網站截圖（圖片與網址取自作品集資料） */
export function RealWorkPreview({
  id,
  dict,
  realWorkLabel,
  reverse = false,
}: {
  id: RealWorkId;
  dict: Dictionary["pricing"]["demos"];
  realWorkLabel: string;
  /** 交錯排列：圖片放右邊 */
  reverse?: boolean;
}) {
  const text = dict[id];
  const project = projects.find((p) => p.id === id);
  if (!project?.url || !project.image) return null;
  const href = project.url;

  return (
    <a
      data-reveal
      data-cursor="view"
      data-cursor-label={text.visit}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group grid grid-cols-[minmax(0,1fr)] items-center gap-8 rounded-3xl border border-border bg-card p-4 transition-colors hover:border-subtle/60 md:p-6",
        reverse ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" : "md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]",
      )}
    >
      <div className={cn("overflow-hidden rounded-xl border border-border shadow-lg", reverse && "md:order-2")}>
        <div className="flex h-8 items-center gap-3 border-b border-border bg-secondary/60 px-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2 rounded-full bg-subtle/50" />
            <span className="size-2 rounded-full bg-subtle/50" />
            <span className="size-2 rounded-full bg-subtle/50" />
          </span>
          <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            <LockIcon aria-hidden className="size-2.5 shrink-0" />
            {project.host}
          </span>
          <span aria-hidden className="w-[42px]" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image.src}
            alt={`${text.name} — ${text.plan}`}
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-token group-hover:scale-[1.02]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 px-2 pb-2 md:px-0">
        <span className="flex w-fit items-center gap-1.5 rounded-full bg-brand-success/15 px-2.5 py-1 text-micro text-brand-success">
          <BadgeCheckIcon className="size-3.5" />
          {realWorkLabel}
        </span>
        <span className="text-micro text-brand-accent">{text.plan}</span>
        <h3 className="text-heading font-semibold tracking-tight">{text.name}</h3>
        <p className="text-caption leading-relaxed text-muted-foreground">{text.text}</p>
        <span className="mt-1 flex items-center gap-1 text-caption text-soft transition-colors group-hover:text-brand-accent">
          {text.visit}
          <ArrowUpRightIcon className="size-4 transition-transform duration-(--duration) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
