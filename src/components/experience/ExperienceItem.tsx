import { ArrowUpRight } from "lucide-react";
import type { ExperienceEntry } from "@/data/experience";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  return (
    <Reveal className="relative grid grid-cols-1 gap-6 border-l border-border pl-8 sm:grid-cols-[160px_1fr] sm:gap-10 sm:pl-0">
      <span
        className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full sm:left-[154px]"
        style={{ background: entry.current ? "hsl(var(--success))" : "hsl(var(--border))" }}
        aria-hidden
      />

      <div className="pl-6 sm:border-l sm:border-border sm:pl-8">
        <p className="font-mono text-xs text-muted-foreground">{entry.period}</p>
        {entry.current && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-success">Current</p>
        )}
      </div>

      <div className="flex flex-col gap-4 pb-16 pl-6 sm:border-l sm:border-border sm:pb-24 sm:pl-8">
        <div>
          <h3 className="text-xl">{entry.role}</h3>
          <p className="mt-1 text-sm text-foreground/80">
            {entry.company}
            {entry.project ? ` · ${entry.project}` : ""}
          </p>
        </div>

        <p className="text-base">{entry.summary}</p>

        <ul className="flex flex-col gap-2">
          {entry.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-foreground/80">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-1">
          {entry.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        {entry.writing && entry.writing.length > 0 && (
          <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Writing</p>
            {entry.writing.map((post) => (
              <a
                key={post.href}
                href={post.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-3 text-sm"
              >
                <span>
                  <span className="text-foreground group-hover:text-primary">{post.title}</span>
                  <span className="block text-xs text-muted-foreground">{post.description}</span>
                </span>
                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
              </a>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}
