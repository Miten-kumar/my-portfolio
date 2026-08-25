import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
        <span className="text-copper">{index}</span>
        <span className="h-px w-8 bg-border" aria-hidden />
        <span>{eyebrow}</span>
      </div>
      <h2 className={cn("max-w-2xl", align === "center" && "mx-auto")}>{title}</h2>
      {description ? (
        <p className={cn("max-w-xl text-base", align === "center" && "mx-auto")}>{description}</p>
      ) : null}
    </Reveal>
  );
}
