import { certifications } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup } from "@/components/motion/Stagger";
import { CertificateCard } from "@/components/certificates/CertificateCard";

export function CertificatesSection() {
  return (
    <section id="certificates" className="section section-y scroll-mt-24">
      <SectionHeading
        index="04"
        eyebrow="Certificates"
        title="My Certificates"
        description="Cloud, AI and web security. Select a certificate to see it in full."
      />

      <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certificate) => (
          <CertificateCard key={certificate.name} certificate={certificate} />
        ))}
      </StaggerGroup>
    </section>
  );
}
