import { ApproachSection } from "@/components/sections/ApproachSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EngagementsSection } from "@/components/sections/EngagementsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { LandingHero } from "@/components/sections/LandingHero";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { JourneySelectorSection } from "@/components/sections/JourneySelectorSection";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { SectorsStrip } from "@/components/sections/SectorsStrip";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { TrainingSection } from "@/components/sections/TrainingSection";
import { SHOW_CASE_STUDIES, SHOW_INSIGHTS } from "@/config/site";

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CloudBridge Technology Consulting",
    employee: {
      "@type": "Person",
      name: "Nikki Majernik",
      jobTitle: "CEO, CloudBridge Technology Consulting",
      worksFor: {
        "@type": "Organization",
        name: "CloudBridge Technology Consulting",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LandingHero />
      <SectorsStrip />
      <JourneySelectorSection />
      <TechMarquee />
      <div className="theme-light">
        <ServicesSection />
        <SectorsSection />
      </div>
      <StatsSection />
      <div className="theme-light">
        <ApproachSection />
        <AboutSection />
        {SHOW_CASE_STUDIES ? <CaseStudiesSection /> : null}
        <EngagementsSection />
        <TrainingSection />
        {SHOW_INSIGHTS ? <InsightsSection /> : null}
      </div>
      <FinalCtaSection />
      <div className="theme-light">
        <ContactSection />
      </div>
    </>
  );
}
