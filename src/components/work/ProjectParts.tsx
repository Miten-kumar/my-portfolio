import { ArrowUpRight, Check, Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

// Small pieces shared by the project cards and the project pages.

export function InProgressBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground shadow-sm",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
      In progress
    </span>
  );
}

export function ProjectMetrics({ metrics }: { metrics: NonNullable<Project["metrics"]> }) {
  return (
    <dl className="grid grid-cols-3 gap-4 py-2">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-xs text-muted-foreground">{metric.label}</dt>
          <dd className="text-lg font-semibold text-foreground sm:text-xl">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectHighlights({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((text) => (
        <li key={text} className="flex gap-2.5 text-sm leading-relaxed text-foreground/80">
          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
          {text}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const linkClass =
    "inline-flex min-h-6 w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary";

  if (project.links.length === 0 && !project.privateSource) return null;

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {project.links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
          {link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      ))}
      {project.privateSource && (
        <a href="/#contact" className={linkClass}>
          <Lock className="h-3.5 w-3.5" aria-hidden /> Private code · Contact for source
        </a>
      )}
    </div>
  );
}
