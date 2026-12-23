"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import SplitText from "@/components/SplitText";
import { MagneticLink } from "@/components/interactive/Magnetic";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { ServicesPanelScene } from "@/components/visuals/ServicesPanelScene";
import { SITE_CONTACT } from "@/config/site";
import { siteContent } from "@/data/siteContent";

const pillars = [
  {
    id: "application-modernization",
    label: "CORE MODERNIZATION",
    title: "Application Modernization",
    summary:
      "Move Struts/JSP, ASP.NET Web Forms, WCF and iBATIS/ADO.NET platforms to Spring Boot 3/4 or .NET 8 microservices with Angular front ends.",
    href: "/services/application-modernization",
    elevated: false,
  },
  {
    id: "cloud-migration",
    label: "CLOUD & ARCHITECTURE",
    title: "Cloud & Security Foundation",
    summary:
      "Azure and AWS landing zones, containerization (AKS, Fargate, Container Apps), Terraform/Bicep IaC, and OAuth2/Entra ID controls.",
    href: "/services/cloud-migration",
    elevated: true,
  },
  {
    id: "ai-engineering",
    label: "RESPONSIBLE AI",
    title: "AI Engineering & Guardrails",
    summary:
      "RAG knowledge bases, MCP servers for GitHub Copilot, Azure OpenAI and Claude with secret redaction, citations and OWASP/NIST guardrails.",
    href: "/services/ai-engineering",
    elevated: false,
  },
] as const;

export function JourneySelectorSection() {
  return (
    <section
      aria-labelledby="pillars-heading"
      className="bg-white py-24 text-[#0f1736] sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header mirroring Infosys "Crafting Intelligent Experiences" */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="pillars-heading"
            className="text-4xl font-medium leading-[1.12] text-[#0f1736] [text-wrap:balance] sm:text-5xl"
          >
            <SplitText
              tag="span"
              text="Engineering Intelligent Modernization"
              splitType="words"
              effect="rise"
              mask
              delay={45}
              duration={0.68}
              textAlign="center"
            />
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#4a5574] sm:text-base">
            {siteContent.premise}
          </p>
          <div className="mt-7 flex justify-center">
            <MagneticLink
              href={SITE_CONTACT.bookingUrl || "#contact"}
              target={SITE_CONTACT.bookingUrl ? "_blank" : undefined}
              rel={SITE_CONTACT.bookingUrl ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-[#111318] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(15,23,54,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d253b]"
            >
              <span>Book a free consultation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticLink>
          </div>
        </div>

        {/* Staggered 3-Card Overlap Showcase */}
        <div className="mt-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-3 lg:gap-7">
          {pillars.map((pillar) => (
            <div key={pillar.id} className={pillar.elevated ? "lg:-mt-6" : ""}>
              <article className="group relative flex flex-col">
                <MovingFrame
                  tone="dark"
                  tilt3d
                  maxTilt={2.5}
                  showBeam
                  showBrackets
                  active={pillar.elevated}
                  frameLabel={pillar.label}
                  className={
                    pillar.elevated ? "h-[360px] sm:h-[395px]" : "h-[320px] sm:h-[355px]"
                  }
                  innerClassName="bg-[#080D18]"
                >
                  <div className="flex h-full w-full items-center justify-center bg-[#080D18] pb-16 pt-4">
                    <div className="relative aspect-square h-full max-w-full">
                      <ServicesPanelScene
                        serviceId={pillar.id}
                        variant={pillar.id === "ai-engineering" ? "guardrails" : "default"}
                      />
                    </div>
                  </div>
                </MovingFrame>

                {/* Overlapping Elevated White Card tucked over bottom 25% of 3D stage */}
                <div className="relative z-20 mx-4 -mt-16 rounded-xl border border-[#0f1736]/8 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,54,0.12)] transition-transform duration-300 group-hover:-translate-y-1 sm:mx-5">
                  <h3 className="text-2xl font-semibold text-[#0f1736]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#4a5574]">{pillar.summary}</p>
                  <Link
                    href={pillar.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e185c] underline decoration-[#1e185c]/45 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
