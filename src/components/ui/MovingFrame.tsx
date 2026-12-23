"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MovingFrameProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: "dark" | "light";
  tilt3d?: boolean;
  maxTilt?: number;
  showBeam?: boolean;
  showBrackets?: boolean;
  showScanLine?: boolean;
  active?: boolean;
  frameLabel?: string;
  spotlight?: boolean;
};

export function MovingFrame({
  children,
  className,
  innerClassName,
  tone = "dark",
  tilt3d = true,
  maxTilt = 3.0,
  showBeam = true,
  showBrackets = true,
  showScanLine = false,
  active = false,
  frameLabel,
  spotlight = false,
}: MovingFrameProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [finePointer, setFinePointer] = useState(false);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(0, { stiffness: 190, damping: 24, mass: 0.7 });
  const rotateY = useSpring(0, { stiffness: 190, damping: 24, mass: 0.7 });

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const canTilt = tilt3d && finePointer && !reducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canTilt) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * maxTilt * 2);
    rotateY.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (canTilt) {
      rotateX.set(0);
      rotateY.set(0);
    }
  };

  const isEngaged = active || hovered;
  const bracketColor =
    tone === "dark"
      ? isEngaged
        ? "border-[#7d98ff]/80"
        : "border-[#7d98ff]/35"
      : isEngaged
        ? "border-[#4b6eff]/70"
        : "border-[#0f1736]/20";

  return (
    <div
      className={cn("perspective-stage relative", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        data-spotlight={spotlight ? "" : undefined}
        className={cn(
          "preserve-3d relative h-full w-full overflow-hidden rounded-[1.25rem] border transition-colors duration-300",
          tone === "dark"
            ? "border-white/12 bg-[#07090f] text-white shadow-[0_24px_64px_rgba(6,10,24,0.42)]"
            : "border-[rgba(15,23,54,0.1)] bg-white text-[#0f1736] shadow-[0_18px_46px_rgba(15,23,54,0.08)]",
          isEngaged &&
            (tone === "dark"
              ? "border-[#4b6eff]/45"
              : "border-[#4b6eff]/35"),
          innerClassName
        )}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                willChange: "transform",
              }
            : undefined
        }
      >
        <div
          data-frame-overlay=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        >
          {showBeam ? (
            <div
              className={cn(
                "pointer-events-none absolute inset-0 rounded-[inherit] border",
                tone === "dark"
                  ? isEngaged
                    ? "border-[#7d98ff]/35"
                    : "border-white/10"
                  : isEngaged
                    ? "border-[#4b6eff]/25"
                    : "border-[#0f1736]/8"
              )}
            />
          ) : null}

          {showScanLine && !reducedMotion ? (
            <div className="frame-scan-line absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7d98ff]/65 to-transparent" />
          ) : null}

          {showBrackets ? (
            <div className="absolute inset-3.5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-3 w-3 border-l border-t transition-transform duration-300",
                  bracketColor,
                  isEngaged && "translate-x-0.5 translate-y-0.5"
                )}
              />
              <span
                className={cn(
                  "absolute right-0 top-0 h-3 w-3 border-r border-t transition-transform duration-300",
                  bracketColor,
                  isEngaged && "-translate-x-0.5 translate-y-0.5"
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-3 w-3 border-b border-l transition-transform duration-300",
                  bracketColor,
                  isEngaged && "translate-x-0.5 -translate-y-0.5"
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 right-0 h-3 w-3 border-b border-r transition-transform duration-300",
                  bracketColor,
                  isEngaged && "-translate-x-0.5 -translate-y-0.5"
                )}
              />
            </div>
          ) : null}

          {frameLabel ? (
            <div
              className={cn(
                "absolute right-6 top-5 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em]",
                tone === "dark" ? "text-[#9fb3ff]/75" : "text-[#4a5574]/80"
              )}
            >
              {frameLabel}
            </div>
          ) : null}
        </div>

        {children}
      </motion.div>
    </div>
  );
}
