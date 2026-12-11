"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { services } from "@/data/services";
import {
  AiTrainingVisual,
  AiEngineeringVisual,
  ApiIntegrationVisual,
  CloudMigrationVisual,
  DevOpsVisual,
  ManagedServicesVisual,
  ModernizationVisual,
  QualityEngineeringVisual,
  SecurityIdentityVisual,
} from "@/components/visuals/ServiceVisuals";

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
  const reducedMotion = useReducedMotion();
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

  const ActiveVisual = useMemo(
    () => visualsByServiceId[services[activeIndex]?.id as keyof typeof visualsByServiceId] ?? ModernizationVisual,
    [activeIndex]
  );

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      data-nav-theme="light"
      className="relative scroll-mt-28 overflow-hidden bg-bg py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">Services</p>
          <HeadingReveal>
            <h2 id="services-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">
              What we do
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-16 hidden items-start gap-8 lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
          <ol className="space-y-2">
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={service.id}>
                  <Link
                    id={service.id}
                    href={`/services/${service.id}`}
                    ref={(node) => {
                      rowRefs.current[index] = node;
                    }}
                    data-service-index={index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className={`group block rounded-2xl border px-5 py-5 outline-offset-4 transition-colors ${
                      isActive
                        ? "border-[rgba(20,17,13,0.22)] bg-white"
                        : "border-[rgba(20,17,13,0.10)] bg-transparent hover:border-[rgba(20,17,13,0.18)]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="pt-1 font-serif text-2xl text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3
                          className={`font-serif text-[clamp(1.7rem,2.4vw,2.55rem)] leading-[1.05] transition-colors ${
                            isActive ? "text-text" : "text-text/70"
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
                              <p className="mt-3 text-sm leading-7 text-text-soft">
                                {service.summary}
                              </p>
                              {service.stack.length > 0 ? (
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {service.stack.map((item) => (
                                    <span
                                      key={item}
                                      className="rounded-full border border-[rgba(20,17,13,0.12)] px-2.5 py-1 text-[0.68rem] text-text-soft"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              ) : null}
                              <p className="mt-4 text-sm font-medium text-accent">Learn more →</p>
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
            <div className="relative h-[70vh] min-h-[440px] overflow-hidden rounded-3xl border border-white/10 bg-[#0d0c0a] p-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_55%_48%,rgba(216,195,165,0.14),rgba(216,195,165,0)_65%)]"
              />
              <AnimatePresence initial={false} mode="sync">
                <motion.div
                  key={services[activeIndex]?.id}
                  className="absolute inset-x-0 bottom-16 top-8 flex items-center justify-center"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: "easeInOut" }}
                >
                  <ActiveVisual className="h-auto w-[70%]" />
                </motion.div>
              </AnimatePresence>
              <p
                aria-live="polite"
                className="absolute inset-x-8 bottom-7 text-center text-xs font-medium uppercase tracking-[0.18em] text-white/70"
              >
                {services[activeIndex]?.name}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-3 lg:hidden">
          {services.map((service, index) => {
            const isOpen = openMobileIndex === index;
            const Visual =
              visualsByServiceId[service.id as keyof typeof visualsByServiceId] ?? ModernizationVisual;

            return (
              <RevealOnScroll key={service.id}>
                <article className="overflow-hidden rounded-2xl border border-[rgba(20,17,13,0.10)] bg-surface shadow-[0_10px_40px_rgba(20,17,13,0.06)]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${service.id}-panel`}
                      onClick={() => setOpenMobileIndex((current) => (current === index ? -1 : index))}
                      className="flex w-full items-start gap-3 px-5 py-5 text-left"
                    >
                      <span className="pt-0.5 font-serif text-xl text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[1.55rem] leading-tight text-text">{service.name}</span>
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
                          <p className="text-sm leading-7 text-text-soft">{service.summary}</p>
                          {service.stack.length > 0 ? (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {service.stack.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-[rgba(20,17,13,0.12)] px-2.5 py-1 text-[0.68rem] text-text-soft"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          ) : null}
                          <div className="mt-4 h-48 rounded-2xl border border-white/10 bg-[#0d0c0a] p-4">
                            <Visual className="h-full w-full" />
                          </div>
                          <Link
                            href={`/services/${service.id}`}
                            className="mt-4 inline-flex rounded-sm text-sm font-medium text-accent transition-colors hover:text-text"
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
