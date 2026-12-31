import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes } from "lucide-react";
import type { Project } from "@/data/projects";
import { StaggerItem } from "@/components/motion/Stagger";
import { Expandable, ExpandableItem } from "@/components/ui/expandable";
import { InProgressBadge, ProjectHighlights, ProjectLinks, ProjectMetrics } from "@/components/work/ProjectParts";
import { cn } from "@/lib/utils";

// A closed card has a fixed amount of text, so all cards in a row match.
// "Read more" opens the highlights and the link to the project page.
export function ProjectCard({ project }: { project: Project }) {
  const { featured } = project;

  return (
    <StaggerItem className={cn(featured && "sm:col-span-2 lg:col-span-3")}>
      <article
        id={`project-${project.slug}`}
        className={cn(
          "neu-raised group flex scroll-mt-28 flex-col overflow-hidden rounded-2xl",
          featured && "lg:flex-row lg:items-start"
        )}
      >
        <div
          className={cn(
            "relative m-3 aspect-[16/10] overflow-hidden rounded-xl",
            featured && "sm:aspect-[16/9] lg:aspect-[16/10] lg:w-[46%] lg:shrink-0"
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes={featured ? "(min-width: 1024px) 46vw, 90vw" : "(min-width: 1024px) 30vw, 90vw"}
              className={cn(
                "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]",
                project.imagePosition === "left" ? "object-left" : "object-center"
              )}
            />
          ) : (
            // Show a graphic panel for projects without a screenshot.
            <div className="neu-inset flex h-full w-full items-center justify-center">
              <span className="neu-raised-sm flex h-12 w-12 items-center justify-center rounded-full">
                <Boxes className="h-5 w-5 text-primary" aria-hidden />
              </span>
            </div>
          )}
          {project.inProgress && <InProgressBadge className="absolute right-3 top-3" />}
        </div>

        <div className={cn("flex min-w-0 flex-1 flex-col gap-3 px-6 pb-6 pt-1", featured && "lg:gap-4 lg:p-8")}>
          <div className="flex items-center justify-between gap-3 font-mono text-xs">
            <span className="uppercase tracking-wider text-primary">{project.category}</span>
            <span className="shrink-0 text-muted-foreground">{project.period}</span>
          </div>

          <h3 className={cn("text-lg sm:text-lg", featured ? "lg:text-2xl" : "sm:line-clamp-2 sm:min-h-[3.5rem]")}>
            {project.title}
          </h3>
          <p className={cn("text-sm sm:text-sm", featured ? "lg:text-base" : "sm:line-clamp-3 sm:min-h-[4.3rem]")}>
            {project.brief}
          </p>

          {featured && project.metrics && <ProjectMetrics metrics={project.metrics} />}

          <Expandable label={project.title}>
            <ExpandableItem>
              <ProjectHighlights items={project.highlights.slice(0, 3)} />
            </ExpandableItem>
            <ExpandableItem className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
              {project.tech.slice(0, featured ? 8 : 5).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </ExpandableItem>
            <ExpandableItem>
              <ProjectLinks project={project} />
            </ExpandableItem>
            <ExpandableItem>
              <Link
                href={`/projects/${project.slug}`}
                className="group/more inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground dark:text-background"
              >
                More details
                <span className="sr-only"> about {project.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover/more:translate-x-1" aria-hidden />
              </Link>
            </ExpandableItem>
          </Expandable>
        </div>
      </article>
    </StaggerItem>
  );
}
