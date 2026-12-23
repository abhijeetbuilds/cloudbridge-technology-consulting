"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import SplitText from "@/components/SplitText";
import { Badge } from "@/components/ui/Badge";
import {
  LiquidDrag,
  type LiquidDragHandle,
  type LiquidDragItem,
} from "@/components/ui/LiquidDrag";
import { services } from "@/data/services";
import { siteContent } from "@/data/siteContent";
import { cn } from "@/lib/utils";

const slideThemes: Record<
  string,
  { title: string; background: string; color: string; imageScale: number; image?: string }
> = {
  "application-modernization": {
    title: "App Modernization",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/application-modernization.jpg",
    imageScale: 0.96,
  },
  "cloud-migration": {
    title: "Cloud Migration",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/cloud-migration.jpg",
    imageScale: 0.96,
  },
  "api-integration": {
    title: "API & Integration",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/api-integration.jpg",
    imageScale: 0.96,
  },
  "ai-engineering": {
    title: "AI Engineering",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/ai-engineering.jpg",
    imageScale: 0.96,
  },
  "quality-engineering": {
    title: "Quality Engineering",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/quality-engineering.jpg",
    imageScale: 0.96,
  },
  "devops-cicd": {
    title: "DevOps & CI/CD",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/devops-cicd.jpg",
    imageScale: 0.96,
  },
  "security-identity": {
    title: "Security & Identity",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/security-identity.jpg",
    imageScale: 0.96,
  },
  "managed-services": {
    title: "Managed Services",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/managed-services.jpg",
    imageScale: 0.96,
  },
  "ai-training": {
    title: "IT Training on AI",
    background: "#080D18",
    color: "#f5f7ff",
    image: "/images/services/ai-training.jpg",
    imageScale: 0.96,
  },
};

const serviceSlides: LiquidDragItem[] = services.map((service) => {
  const theme = slideThemes[service.id];
  return {
    title: theme?.title ?? service.name,
    image: theme?.image ?? `/images/services/${service.id}.svg`,
    background: theme?.background ?? "#dce4f5",
    color: theme?.color ?? "#0f1736",
    imageScale: theme?.imageScale ?? 1.05,
    alt: service.summary,
  };
});

export function ServicesSection() {
  const liquidRef = useRef<LiquidDragHandle | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services[activeIndex] ?? services[0];
  const practiceNumber = String(activeIndex + 1).padStart(2, "0");

  const handleSelectService = (index: number) => {
    setActiveIndex(index);
    liquidRef.current?.goTo(index);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 overflow-hidden bg-[#07090f] py-24 text-white sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="services-heading"
            className="text-4xl font-medium text-white [text-wrap:balance] sm:text-5xl"
          >
            <SplitText
              tag="span"
              text="Engineering Services in Action"
              splitType="words"
              effect="rise"
              mask
              delay={45}
              duration={0.68}
              textAlign="center"
            />
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#b8c2db] sm:text-base">
            {siteContent.mission}
          </p>
        </div>

        {/* Direct Practice Selector Pills across all 9 Services */}
        <div
          role="tablist"
          aria-label="Choose an engineering practice"
          className="mt-9 flex flex-wrap justify-center gap-2"
        >
          {services.map((service, idx) => {
            const isSelected = idx === activeIndex;
            const label = slideThemes[service.id]?.title ?? service.name;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectService(idx)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                  isSelected
                    ? "border-[#7d98ff] bg-[#4b6eff] text-white shadow-[0_6px_20px_rgba(75,110,255,0.35)]"
                    : "border-white/15 bg-white/5 text-[#b8c2db] hover:border-white/35 hover:text-white"
                )}
              >
                <span className="opacity-70">{String(idx + 1).padStart(2, "0")}</span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive LiquidDrag Surface */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/12 bg-[#0c1222] shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
          <div className="relative h-[320px] w-full sm:h-[430px] lg:h-[520px]">
            <LiquidDrag
              ref={liquidRef}
              items={serviceSlides}
              initialIndex={0}
              onIndexChange={setActiveIndex}
              titleSize={0.9}
              imageSize={0.92}
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight={600}
              ariaLabel="CloudBridge interactive services showcase"
            />
          </div>

          {/* Synced Practice Details & Detail-Route CTA */}
          <div
            id={activeService.id}
            className="grid grid-cols-1 items-center gap-6 border-t border-white/10 bg-[#0b101e] p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="indigo">Practice {practiceNumber} / 09</Badge>
                <span className="text-xs font-medium text-[#b8c2db]">
                  Starting point: {activeService.startingPoint} ({activeService.startingDuration})
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                {activeService.name}
              </h3>

              <p className="mt-2.5 max-w-3xl text-sm leading-7 text-[#b8c2db] sm:text-base">
                {activeService.summary}
              </p>

              {activeService.stack.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeService.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/12 bg-white/6 px-2.5 py-1 text-xs font-medium text-[#d5e0ff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 lg:justify-end">
              <Link
                href={`/services/${activeService.id}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f1736] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2ff]"
              >
                <span>Explore {slideThemes[activeService.id]?.title ?? activeService.name}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
