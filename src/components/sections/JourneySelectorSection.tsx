"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useSyncExternalStore } from "react";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { JourneyScene } from "@/components/visuals/JourneyScene";
import { journeys } from "@/data/journeys";
import { siteContent } from "@/data/siteContent";

const STORAGE_KEY = "cloudbridge:selected-journey";
const STORAGE_EVENT = "cloudbridge:journey-change";

const stageLabels: Record<string, string> = {
  "journey-1": "STAGE 01 // MODERNIZATION",
  "journey-2": "STAGE 02 // CLOUD",
  "journey-3": "STAGE 03 // AI GUARDRAILS",
};

function subscribeToJourney(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getJourneySnapshot() {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return journeys.some((journey) => journey.id === stored)
    ? (stored as (typeof journeys)[number]["id"])
    : journeys[0].id;
}

function getServerJourneySnapshot() {
  return journeys[0].id;
}

export function JourneySelectorSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const selectedId = useSyncExternalStore(
    subscribeToJourney,
    getJourneySnapshot,
    getServerJourneySnapshot
  );

  const selectedJourney = useMemo(
    () => journeys.find((journey) => journey.id === selectedId) ?? journeys[0],
    [selectedId]
  );

  const handleTalkToUs = () => {
    window.dispatchEvent(
      new CustomEvent("contact:prefill-context", {
        detail: {
          need: selectedJourney.need,
          messageHint: selectedJourney.messageHint,
        },
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      data-nav-theme="dark"
      aria-labelledby="journey-heading"
      className="relative overflow-hidden bg-[#090a0c] py-24 text-[#f5f3ef] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(216,195,165,0.12),transparent_68%)]"
      />
      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(18rem,0.86fr)_minmax(0,1.14fr)] lg:gap-16 lg:px-12">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#d8c3a5]">
              A practical starting point
            </p>
            <HeadingReveal>
              <h2 id="journey-heading" className="mt-5 max-w-xl text-5xl leading-[0.98] text-[#f5f3ef] [text-wrap:balance] sm:text-6xl">
                Where are you on your journey?
              </h2>
            </HeadingReveal>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#a6a6a6]">
              {siteContent.premise}
            </p>
          </div>

          <MovingFrame
            tone="dark"
            tilt3d
            showBeam
            showBrackets
            showScanLine
            active
            frameLabel={stageLabels[selectedJourney.id] ?? "ARCHITECTURE STAGE"}
            className="h-[230px] w-full sm:h-[260px]"
            innerClassName="bg-[#0d0f12]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(216,195,165,0.14),transparent_66%)]"
            />
            <JourneyScene journeyId={selectedJourney.id} />
            <p className="pointer-events-none absolute bottom-4 left-6 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#a6a6a6]">
              {selectedJourney.firstStep}
            </p>
          </MovingFrame>
        </div>

        <div>
          <fieldset>
            <legend className="sr-only">Select your journey</legend>
            <div role="radiogroup" aria-labelledby="journey-heading" className="border-y border-white/10">
              {journeys.map((journey, index) => {
                const isSelected = selectedId === journey.id;
                return (
                  <label key={journey.id} className="group relative block cursor-pointer border-b border-white/10 last:border-b-0">
                    <input
                      type="radio"
                      name="journey"
                      value={journey.id}
                      checked={isSelected}
                      onChange={() => {
                        window.localStorage.setItem(STORAGE_KEY, journey.id);
                        window.dispatchEvent(new Event(STORAGE_EVENT));
                      }}
                      className="peer sr-only"
                    />
                    {isSelected ? (
                      <motion.span
                        layoutId={reducedMotion ? undefined : "journey-active-rail"}
                        aria-hidden="true"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 300, damping: 28 }
                        }
                        className="pointer-events-none absolute inset-y-2 left-0 w-[2px] rounded-full bg-[#d8c3a5]"
                      />
                    ) : null}
                    <div
                      className={`flex min-h-14 items-center gap-5 px-4 py-6 transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#d8c3a5] ${
                        isSelected
                          ? "bg-white/[0.03] text-[#f5f3ef]"
                          : "text-[#f5f3ef]/60 hover:text-[#f5f3ef]/90"
                      }`}
                    >
                      <span className="font-serif text-sm text-[#d8c3a5]/85">0{index + 1}</span>
                      <span className="font-serif text-2xl leading-tight sm:text-3xl">{journey.title}</span>
                      <span
                        aria-hidden="true"
                        className={`ml-auto h-2.5 w-2.5 shrink-0 rounded-full border border-[#d8c3a5] transition-colors ${
                          isSelected ? "bg-[#d8c3a5]" : "bg-transparent"
                        }`}
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <MovingFrame
            tone="dark"
            tilt3d={false}
            showBeam
            showBrackets
            active
            className="mt-8"
            innerClassName="bg-[#14171b]/70 p-6 sm:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedJourney.id}
                className="border-l border-[#d8c3a5]/55 pl-5 sm:pl-6"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" }}
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                  Recommended services
                </p>
                <ul className="mt-4 space-y-2">
                  {selectedJourney.recommendedServices.map((service) => (
                    <li key={service} className="text-sm leading-6 text-[#f5f3ef]/80">
                      {service}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 max-w-xl font-serif text-2xl leading-snug text-[#f5f3ef]">
                  {selectedJourney.firstStep}
                </p>

                <button
                  type="button"
                  onClick={handleTalkToUs}
                  suppressHydrationWarning
                  className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-[#e5d2b5]/65 bg-[#d8c3a5] px-6 py-3 text-sm font-semibold text-[#090a0c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e5d2b5]"
                >
                  Book a free consultation
                </button>
              </motion.div>
            </AnimatePresence>
          </MovingFrame>
        </div>
      </div>
    </section>
  );
}
