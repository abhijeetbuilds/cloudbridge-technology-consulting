"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { ServicesPanelScene } from "@/components/visuals/ServicesPanelScene";
import {
  AiEngineeringVisual,
  AiTrainingVisual,
  ApiIntegrationVisual,
  CloudMigrationVisual,
  DevOpsVisual,
  ManagedServicesVisual,
  ModernizationVisual,
  QualityEngineeringVisual,
  SecurityIdentityVisual,
} from "@/components/visuals/ServiceVisuals";
import { services } from "@/data/services";
import { siteContent } from "@/data/siteContent";

const visualsByServiceId = {
  "application-modernization": ModernizationVisual,
  "cloud-migration": CloudMigrationVisual,
  "api-integration": ApiIntegrationVisual,
  "ai-engineering": AiEngineeringVisual,
  "quality-engineering": QualityEngineeringVisual,
  "devops-cicd": DevOpsVisual,
  "security-identity": SecurityIdentityVisual,
  "managed-services": ManagedServicesVisual,
  "ai-training": AiTrainingVisual,
} as const;

export function ServicesSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [openMobileIndex, setOpenMobileIndex] = useState(0);
  const rowRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observedRows = rowRefs.current.filter((item): item is HTMLElement => Boolean(item));
    if (observedRows.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) {
          return;
        }

        const index = Number((visible[0].target as HTMLElement).dataset.serviceIndex);
        if (Number.isFinite(index)) {
          setActiveIndex(index);
        }
      },
      { root: null, threshold: [0.35, 0.6], rootMargin: "-30% 0px -35% 0px" }
    );

    observedRows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const activeService = services[activeIndex] ?? services[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      data-nav-theme="light"
      className="relative scroll-mt-28 overflow-hidden bg-[#faf9f7] py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]">
              Services
            </p>
            <HeadingReveal>
              <h2 id="services-heading" className="text-4xl text-[#14110d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                What we do
              </h2>
            </HeadingReveal>
          </div>
          <p className="max-w-xl text-base leading-7 text-[#5a5249] lg:pb-1">
            {siteContent.mission}
          </p>
        </div>

        <div className="mt-16 hidden items-start gap-10 lg:grid lg:grid-cols-[minmax(0,1.06fr)_minmax(380px,0.94fr)]">
          <ol className="space-y-2.5">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={service.id} className="relative">
                  <Link
                    id={service.id}
                    href={`/services/${service.id}`}
                    ref={(node) => {
                      rowRefs.current[index] = node;
                    }}
                    data-service-index={index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className={`group relative block rounded-[1.35rem] px-5 py-5 outline-offset-4 transition-colors duration-300 ${
                      isActive
                        ? "text-[#14110d]"
                        : "border border-[rgba(20,17,13,0.09)] bg-transparent text-[#14110d]/70 hover:border-[rgba(20,17,13,0.18)]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId={reducedMotion ? undefined : "service-active-frame"}
                        aria-hidden="true"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 280, damping: 28 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-[1.35rem] border border-[rgba(122,95,46,0.34)] bg-white shadow-[0_14px_38px_rgba(20,17,13,0.08)]"
                      />
                    ) : null}

                    <div className="relative z-10 flex items-start gap-4">
                      <span className="pt-1 font-serif text-2xl text-[#7a5f2e]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3
                          className={`font-serif text-[clamp(1.7rem,2.35vw,2.45rem)] leading-[1.05] transition-colors ${
                            isActive ? "text-[#14110d]" : "text-[#14110d]/70"
                          }`}
                        >
                          {service.name}
                        </h3>
                        <AnimatePresence initial={false}>
                          {isActive ? (
                            <motion.div
                              key={`${service.id}-details`}
                              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                              transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <p className="mt-3 text-sm leading-7 text-[#5a5249]">
                                {service.summary}
                              </p>
                              {service.stack.length > 0 ? (
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {service.stack.map((item) => (
                                    <Badge key={item} variant="default">
                                      {item}
                                    </Badge>
                                  ))}
                                </div>
                              ) : null}
                              <p className="mt-4 text-sm font-medium text-[#7a5f2e]">
                                Learn more →
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>

          <div className="sticky top-24">
            <MovingFrame
              tone="dark"
              tilt3d
              maxTilt={2.8}
              showBeam
              showBrackets
              showScanLine
              active
              frameLabel={`${String(activeIndex + 1).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`}
              className="h-[70vh] min-h-[460px]"
              innerClassName="bg-[#090a0c] p-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_48%,rgba(216,195,165,0.16),rgba(216,195,165,0)_64%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-2xl border border-white/[0.06]"
              />

              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={activeService.id}
                  className="absolute inset-x-4 bottom-16 top-10 flex items-center justify-center"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="h-full w-full">
                    <ServicesPanelScene serviceId={activeService.id} />
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-8 bottom-6 flex items-center justify-between gap-4">
                <p
                  aria-live="polite"
                  className="text-xs font-medium uppercase tracking-[0.18em] text-[#f5f3ef]/80"
                >
                  {activeService.name}
                </p>
                <span className="hidden text-[0.65rem] uppercase tracking-[0.18em] text-[#d8c3a5]/60 xl:inline">
                  Drag to orbit
                </span>
              </div>
            </MovingFrame>
          </div>
        </div>

        <div className="mt-12 space-y-3 lg:hidden">
          {services.map((service, index) => {
            const isOpen = openMobileIndex === index;
            const Visual =
              visualsByServiceId[service.id as keyof typeof visualsByServiceId] ??
              ModernizationVisual;

            return (
              <RevealOnScroll key={service.id}>
                <article className="overflow-hidden rounded-[1.35rem] border border-[rgba(20,17,13,0.10)] bg-white shadow-[0_10px_40px_rgba(20,17,13,0.06)]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${service.id}-panel`}
                      onClick={() => setOpenMobileIndex((current) => (current === index ? -1 : index))}
                      className="flex min-h-14 w-full items-start gap-3 px-5 py-5 text-left"
                    >
                      <span className="pt-0.5 font-serif text-xl text-[#7a5f2e]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[1.55rem] leading-tight text-[#14110d]">
                        {service.name}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`${service.id}-panel`}
                        key={`${service.id}-open`}
                        initial={reducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                        transition={reducedMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">
                          <p className="text-sm leading-7 text-[#5a5249]">{service.summary}</p>
                          {service.stack.length > 0 ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {service.stack.map((item) => (
                                <Badge key={item} variant="default">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          ) : null}
                          <MovingFrame
                            tone="dark"
                            tilt3d={false}
                            showBeam
                            showBrackets
                            active
                            className="mt-4 h-48"
                            innerClassName="bg-[#090a0c] p-4"
                          >
                            <Visual className="h-full w-full" />
                          </MovingFrame>
                          <Link
                            href={`/services/${service.id}`}
                            className="mt-4 inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[#7a5f2e] transition-colors hover:text-[#14110d]"
                          >
                            Learn more →
                          </Link>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
