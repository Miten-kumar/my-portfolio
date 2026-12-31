import { tools } from "@/data/tools";
import { SectionHeading } from "@/components/ui/section-heading";
import { ToolTile } from "@/components/stack/ToolTile";
import { StaggerGroup } from "@/components/motion/Stagger";

export function StackSection() {
  return (
    <section id="stack" className="section section-y scroll-mt-24">
      <SectionHeading index="05" eyebrow="Tools & Technologies" title="Tech I Work With" />

      <StaggerGroup className="mt-16 grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6">
        {tools.map((tool) => (
          <ToolTile key={tool.name} tool={tool} />
        ))}
      </StaggerGroup>
    </section>
  );
}
