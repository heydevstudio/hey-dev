import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { getOrganizationSchema, serializeJsonLd } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(getOrganizationSchema()),
        }}
      />
      <main id="main">
        <HeroSection />
        <WhyChooseUsSection />
        <ServicesSection />
        <ProjectsSection />
        <VideoSection />
        <ProcessSection />
        <FaqSection />
        <ClosingSection />
        <ContactSection />
      </main>
      <WhatsAppFloatingButton />
      <ScrollReveal />
    </>
  );
}
