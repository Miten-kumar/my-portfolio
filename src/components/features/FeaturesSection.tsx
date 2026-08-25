import { features } from "@/data/features";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureCard } from "@/components/features/FeatureCard";
import { StaggerGroup } from "@/components/motion/Stagger";

export function FeaturesSection() {
  return (
    <section id="features" className="section section-y scroll-mt-24">
      <SectionHeading index="01" eyebrow="Features" title="What I Do" />

      <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </StaggerGroup>
    </section>
  );
}
