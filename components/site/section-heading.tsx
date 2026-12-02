import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn("flex max-w-2xl flex-col gap-4", align === "center" && "mx-auto items-center text-center", className)}
    >
      <span className="font-mono text-micro tracking-[0.2em] text-brand-accent uppercase">{eyebrow}</span>
      <h2 className="text-gradient text-title leading-tight font-semibold tracking-tight text-balance md:text-[40px]">
        {title}
      </h2>
      {description ? (
        <p className="text-body-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
