import Image from "next/image";
import { ArrowUpRight, Boxes } from "lucide-react";
import type { Project } from "@/data/projects";
import { StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <StaggerItem className="neu-raised group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative m-3 aspect-[4/3] overflow-hidden rounded-xl">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className={cn(
              "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]",
              project.imagePosition === "left" ? "object-left" : "object-center"
            )}
          />
        ) : (
          // Show a graphic panel for projects without a screenshot.
          <div className="neu-inset flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="neu-raised-sm flex h-12 w-12 items-center justify-center rounded-full">
              <Boxes className="h-5 w-5 text-primary" aria-hidden />
            </span>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {project.links.length ? project.category : "Private client platform"}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-6 pb-6 pt-1">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">{project.category}</span>
          <span className="font-mono text-[11px] text-muted-foreground">{project.period}</span>
        </div>

        <h4>{project.title}</h4>
        <p className="text-sm">{project.summary}</p>

        <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-2 font-mono text-[11px] text-muted-foreground">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            ))}
          </div>
        )}
      </div>
    </StaggerItem>
  );
}
