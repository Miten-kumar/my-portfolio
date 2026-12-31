import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/work/ProjectCard";
import { StaggerGroup } from "@/components/motion/Stagger";

export function SelectedWork() {
  return (
    <section id="work" className="section section-y scroll-mt-24">
      <SectionHeading
        index="02"
        eyebrow="Portfolio"
        title="My Portfolio"
        description="Production AI, enterprise SaaS and products I designed and built end to end."
      />

      <StaggerGroup className="mt-16 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </StaggerGroup>
    </section>
  );
}
