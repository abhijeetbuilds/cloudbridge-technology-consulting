"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import SplitText from "@/components/SplitText";
import { Badge } from "@/components/ui/Badge";
import {
  CircularCarousel,
  type CircularCarouselHandle,
  type CircularCarouselItem,
} from "@/components/ui/CircularCarousel";
import { frameworksWeUse, sectors } from "@/data/sectors";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const directoryLinks = [
  ...sectors.map((sector) => ({ label: sector.name, href: `/sectors/${sector.id}` })),
  ...services.map((service) => ({ label: service.name, href: `/services/${service.id}` })),
];

type SectorCarouselSlide = CircularCarouselItem & {
  sectorId: string;
  focusLabel: string;
};

const sectorCarouselSlides: readonly SectorCarouselSlide[] = [
  {
    src: "/images/sectors/financial-services-card.jpg",
    alt: "Frosted architectural glass pillars and copper wave representing Financial Services modernization",
    title: "Financial Services",
    subtitle: "Wealth & Banking Core Modernization",
    sectorId: "financial-services",
    focusLabel: "Wealth management and banking platforms",
  },
  {
    src: "/images/sectors/insurance-card.jpg",
    alt: "Frosted translucent glass dome enclosing curved layered panels with warm amber illumination representing Insurance modernization",
    title: "Insurance",
    subtitle: "Policy, Claims & Legacy Transformation",
    sectorId: "insurance",
    focusLabel: "Struts/JSP, Web Forms & WCF modernization",
  },
  {
    src: "/images/sectors/healthcare-card.jpg",
    alt: "Frosted translucent glass pulse wave ribbon with warm amber highlights representing Healthcare application reliability",
    title: "Healthcare",
    subtitle: "Business-Critical App Reliability",
    sectorId: "healthcare",
    focusLabel: "Critical operations & data protection",
  },
  {
    src: "/images/sectors/financial-apis-card.jpg",
    alt: "Concentric frosted glass rings and illuminated copper pathways representing Financial API and identity architecture",
    title: "Financial Services",
    subtitle: "OpenAPI, OAuth2 & Entra ID",
    sectorId: "financial-services",
    focusLabel: "Secure APIs and enterprise identity controls",
  },
  {
    src: "/images/sectors/insurance-card.jpg",
    alt: "Frosted glass protective dome with warm amber center glow representing Insurance AI governance and API integration",
    title: "Insurance",
    subtitle: "SOAP Bridges & Guardrailed AI",
    sectorId: "insurance",
    focusLabel: "API-first integration & OWASP LLM guardrails",
  },
  {
    src: "/images/sectors/healthcare-card.jpg",
    alt: "Frosted translucent glass wave ribbon with warm champagne edge highlights representing Healthcare interoperability",
    title: "Healthcare",
    subtitle: "Secure Interoperability & Cloud",
    sectorId: "healthcare",
    focusLabel: "Azure/AWS cloud & cross-system integration",
  },
];

export function SectorsSection() {
  const carouselRef = useRef<CircularCarouselHandle | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const activeSlide = sectorCarouselSlides[activeSlideIndex] ?? sectorCarouselSlides[0];
  const activeSectorIndex = useMemo(() => {
    const idx = sectors.findIndex((s) => s.id === activeSlide.sectorId);
    return idx >= 0 ? idx : 0;
  }, [activeSlide.sectorId]);

  const activeSector = sectors[activeSectorIndex] ?? sectors[0];

  const handleSelectSector = (sectorId: string) => {
    const slideIdx = sectorCarouselSlides.findIndex((slide) => slide.sectorId === sectorId);
    if (slideIdx >= 0) {
      setActiveSlideIndex(slideIdx);
      carouselRef.current?.focusIndex(slideIdx);
    }
  };

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      className="scroll-mt-24 bg-[#eceff8] pb-16 pt-24 text-[#0f1736] sm:pt-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Clean Underlined 4-Column Link Matrix */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="sectors-heading"
            className="text-4xl font-medium text-[#0f1736] [text-wrap:balance] sm:text-5xl"
          >
            <SplitText
              tag="span"
              text="Industries and Capabilities"
              splitType="words"
              effect="rise"
              mask
              delay={45}
              duration={0.68}
              textAlign="center"
            />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4a5574] sm:text-base">
            As hands-on technical advisors, we modernize core systems across regulated industries
            and deliver disciplined engineering across every layer of your stack.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {directoryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center text-base font-medium text-[#0f1736] underline decoration-[#0f1736]/35 underline-offset-[6px] transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Interactive 3D Circular Sector Showcase + Synced Active Sector Details */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)] lg:items-stretch">
          {/* Dark 3D Circular Carousel Stage */}
          <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-[#0f1736]/12 bg-[#080D18] text-white shadow-[0_24px_64px_rgba(6,10,24,0.24)] sm:min-h-[470px]">
            <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#b4c5ff]">
                Regulated Sectors · 3D View
              </p>
              <div className="flex items-center gap-2">
                <span className="hidden text-xs text-white/55 sm:inline">
                  Drag, click, or use arrows
                </span>
                <button
                  type="button"
                  onClick={() => carouselRef.current?.stepBy(-1)}
                  aria-label="Previous sector card"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition-colors hover:border-white/35 hover:bg-white/15"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => carouselRef.current?.stepBy(1)}
                  aria-label="Next sector card"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition-colors hover:border-white/35 hover:bg-white/15"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative min-h-[360px] flex-1 sm:min-h-[420px]">
              <div className="absolute inset-0">
                <CircularCarousel
                  ref={carouselRef}
                  items={sectorCarouselSlides}
                  preset="cylinder"
                  intro="rise"
                  cardWidth={280}
                  aspectRatio={16 / 9}
                  gap={30}
                  autoplay="drift"
                  speed={10}
                  pauseOnHover={true}
                  focusOnClick={true}
                  depthFade={0.62}
                  fadeColor="#080D18"
                  innerShade={0.68}
                  cornerRadius={14}
                  captions={true}
                  onChange={setActiveSlideIndex}
                  className="text-white"
                />
              </div>
            </div>
          </div>

          {/* Synced Sector Editorial Detail Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#0f1736]/10 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,54,0.07)] sm:p-8">
            <div>
              {/* Quick Sector Switcher Pills */}
              <div
                role="tablist"
                aria-label="Select sector focus"
                className="flex flex-wrap gap-2 border-b border-[#e7ebf4] pb-5"
              >
                {sectors.map((sector, idx) => {
                  const selected = sector.id === activeSector.id;
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectSector(sector.id)}
                      className={cn(
                        "inline-flex min-h-10 items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                        selected
                          ? "border-[#1e185c] bg-[#1e185c] text-white"
                          : "border-[#0f1736]/12 bg-[#f5f7fc] text-[#0f1736] hover:border-[#4b6eff]/45 hover:text-[#4b6eff]"
                      )}
                    >
                      0{idx + 1} · {sector.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <Badge variant="indigo">Sector 0{activeSectorIndex + 1}</Badge>
              </div>

              <h3 className="mt-4 text-3xl font-semibold text-[#0f1736]">
                {activeSector.name}
              </h3>

              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4b6eff]">
                {activeSlide.focusLabel}
              </p>

              <p className="mt-3 text-sm leading-7 text-[#4a5574]">
                {activeSector.overview}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeSector.helpWith.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#0f1736]/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#e7ebf4] pt-5">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#4a5574]">
                  Suggested Starting Point
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0f1736]">
                  {activeSector.startingPoint} ({activeSector.startingDuration})
                </p>
              </div>

              <Link
                href={`/sectors/${activeSector.id}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#111318] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e185c]"
              >
                <span>Explore approach</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-[#0f1736]/10 pt-5 text-sm leading-7 text-[#4a5574]">
          <span className="font-semibold text-[#0f1736]">Frameworks we use:</span>{" "}
          {frameworksWeUse.join(" · ")}
        </p>
      </div>
    </section>
  );
}
