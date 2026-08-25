import { Hero } from "@/components/hero/Hero";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { SelectedWork } from "@/components/work/SelectedWork";
import { ResumeSection } from "@/components/resume/ResumeSection";
import { StackSection } from "@/components/stack/StackSection";
import { BlogSection } from "@/components/blog/BlogSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturesSection />
      <SelectedWork />
      <ResumeSection />
      <StackSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
