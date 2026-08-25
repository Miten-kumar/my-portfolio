import { SectionHeading } from "@/components/ui/section-heading";
import { ResumeTabs } from "@/components/resume/ResumeTabs";

export function ResumeSection() {
  return (
    <section id="resume" className="section section-y scroll-mt-24">
      <SectionHeading
        index="03"
        eyebrow="Building software since Feb 2023"
        title="My Resume"
      />

      <div className="mt-16">
        <ResumeTabs />
      </div>
    </section>
  );
}
