"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useSyncExternalStore } from "react";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { journeys } from "@/data/journeys";
import { siteContent } from "@/data/siteContent";

const STORAGE_KEY = "cloudbridge:selected-journey";
const STORAGE_EVENT = "cloudbridge:journey-change";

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
  const reducedMotion = useReducedMotion();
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
      className="relative overflow-hidden bg-[#0d0c0a] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(216,195,165,0.13),transparent_68%)]"
      />
      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-12">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-accent">
            A practical starting point
          </p>
          <HeadingReveal>
            <h2 id="journey-heading" className="mt-5 max-w-xl text-5xl leading-[0.98] text-text sm:text-6xl">
              Where are you on your journey?
            </h2>
          </HeadingReveal>
          <p className="mt-7 max-w-xl text-base leading-8 text-text-soft">
            {siteContent.premise}
          </p>
        </div>

        <div>
          <fieldset>
            <legend className="sr-only">Select your journey</legend>
            <div role="radiogroup" aria-labelledby="journey-heading" className="border-y border-white/10">
              {journeys.map((journey, index) => {
                const isSelected = selectedId === journey.id;
                return (
                  <label key={journey.id} className="group block cursor-pointer border-b border-white/10 last:border-b-0">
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
                    <div
                      className={`flex items-center gap-5 py-6 transition-all peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent ${
                        isSelected ? "text-text" : "text-white/60 hover:text-white/85"
                      }`}
                    >
                      <span className="font-serif text-sm text-accent/80">0{index + 1}</span>
                      <span className="font-serif text-2xl leading-tight sm:text-3xl">{journey.title}</span>
                      <span
                        aria-hidden="true"
                        className={`ml-auto h-2.5 w-2.5 shrink-0 rounded-full border border-accent transition-colors ${
                          isSelected ? "bg-accent" : "bg-transparent"
                        }`}
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedJourney.id}
              className="mt-8 border-l border-accent/50 pl-6 sm:pl-8"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut" }}
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                Recommended services
              </p>
              <ul className="mt-4 space-y-2">
                {selectedJourney.recommendedServices.map((service) => (
                  <li key={service} className="text-sm leading-6 text-white/72">
                    {service}
                  </li>
                ))}
              </ul>

              <p className="mt-6 max-w-xl font-serif text-2xl leading-snug text-text">
                {selectedJourney.firstStep}
              </p>

              <button
                type="button"
                onClick={handleTalkToUs}
                suppressHydrationWarning
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#14110d] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5f4f2]"
              >
                Book a free consultation
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
