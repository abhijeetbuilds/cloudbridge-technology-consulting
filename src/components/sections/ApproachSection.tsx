"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { MotionValue } from "framer-motion";
import SplitText from "@/components/SplitText";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { processSteps } from "@/data/process";

const steps = processSteps;
const thresholds = steps.map((_, index) => 0.16 + (index * 0.68) / (steps.length - 1));

type StepItemProps = {
  index: number;
  title: string;
  description: string;
  progress: MotionValue<number>;
  reducedMotion: boolean;
};

function StepItem({ index, title, description, progress, reducedMotion }: StepItemProps) {
  const threshold = thresholds[index];
  const circleFillOpacity = useTransform(progress, (value) => (value >= threshold ? 1 : 0.2));
  const textOpacity = useTransform(progress, (value) => (value >= threshold ? 1 : 0.45));
  const cardLift = useTransform(progress, (value) => (value >= threshold ? -4 : 0));

  return (
    <li className="relative grid grid-cols-[3rem_1fr] gap-4 md:block">
      <motion.span
        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#4b6eff]/35 bg-[#4b6eff] font-display text-sm font-semibold text-white shadow-[0_6px_20px_rgba(75,110,255,0.28)] md:mx-auto"
        style={
          reducedMotion
            ? { opacity: 1 }
            : { opacity: circleFillOpacity }
        }
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <motion.div
        style={
          reducedMotion
            ? { opacity: 1 }
            : { opacity: textOpacity, y: cardLift }
        }
        className="md:mt-6"
      >
        <MovingFrame
          tone="light"
          tilt3d
          maxTilt={2.2}
          showBeam={false}
          showBrackets
          spotlight
          innerClassName="bg-white p-5"
        >
          <article>
            <h3 className="text-xl font-semibold text-[#0f1736]">{title}</h3>
            <p className="mt-2.5 text-sm leading-6 text-[#4a5574]">{description}</p>
          </article>
        </MovingFrame>
      </motion.div>
    </li>
  );
}

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 48%"],
  });
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-24 bg-[#eceff8] py-12 text-[#0f1736] sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-2xl border border-[#0f1736]/8 bg-white p-7 shadow-[0_14px_38px_rgba(15,23,54,0.06)] sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge variant="indigo">Delivery Process</Badge>
              <h2 id="approach-heading" className="mt-4 text-3xl font-medium text-[#0f1736] sm:text-4xl">
                <SplitText
                  tag="span"
                  text="How we work"
                  splitType="words"
                  effect="rise"
                  mask
                  delay={45}
                  duration={0.68}
                />
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#4a5574]">
              Two-week Agile sprints, at least 80% automated test coverage, CI/CD from sprint one,
              and complete documentation handover.
            </p>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute bottom-[-8px] left-6 top-6 w-px bg-[#0f1736]/12 md:bottom-auto md:left-[10%] md:right-[10%] md:top-6 md:h-px md:w-auto"
            />
            <motion.div
              aria-hidden="true"
              className="absolute bottom-[-8px] left-6 top-6 w-px bg-[#4b6eff] md:hidden"
              style={
                reducedMotion
                  ? { scaleY: 1, transformOrigin: "top" }
                  : { scaleY: lineProgress, transformOrigin: "top" }
              }
            />
            <motion.div
              aria-hidden="true"
              className="absolute bottom-auto left-[10%] right-[10%] top-6 hidden h-px bg-[#4b6eff] md:block"
              style={
                reducedMotion
                  ? { scaleX: 1, transformOrigin: "left" }
                  : { scaleX: lineProgress, transformOrigin: "left" }
              }
            />

            <ol className="grid grid-cols-1 gap-5 md:grid-cols-5 md:gap-4">
              {steps.map((step, index) => (
                <StepItem
                  key={step.title}
                  index={index}
                  title={step.title}
                  description={step.description}
                  progress={lineProgress}
                  reducedMotion={reducedMotion}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
