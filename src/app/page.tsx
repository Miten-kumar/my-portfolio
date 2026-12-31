import { Hero } from "@/components/hero/Hero";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { SelectedWork } from "@/components/work/SelectedWork";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { CertificatesSection } from "@/components/certificates/CertificatesSection";
import { StackSection } from "@/components/stack/StackSection";
import { BlogSection } from "@/components/blog/BlogSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

// Tells search engines who this page is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: "Aspire SoftServ" },
  sameAs: Object.values(site.social),
};

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Hero />
      <FeaturesSection />
      <SelectedWork />
      <ResumeSection />
      <CertificatesSection />
      <StackSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
