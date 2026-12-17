"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { BorderBeam } from "@/components/effects/BorderBeam";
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
  maxTilt = 3.2,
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
        ? "border-[#d8c3a5]/80"
        : "border-[#d8c3a5]/35"
      : isEngaged
        ? "border-[#7a5f2e]/75"
        : "border-[#7a5f2e]/30";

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
          "preserve-3d relative h-full w-full overflow-hidden rounded-[1.5rem] border transition-colors duration-300",
          tone === "dark"
            ? "border-white/10 bg-[#090a0c] text-[#f5f3ef] shadow-[0_24px_70px_rgba(0,0,0,0.42)]"
            : "border-[rgba(20,17,13,0.11)] bg-[#ffffff] text-[#14110d] shadow-[0_18px_52px_rgba(20,17,13,0.08)]",
          isEngaged &&
            (tone === "dark"
              ? "border-[#d8c3a5]/30"
              : "border-[#7a5f2e]/30"),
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
          {showBeam && !reducedMotion ? (
            <BorderBeam
              duration={isEngaged ? 8 : 13}
              opacity={isEngaged ? 0.85 : 0.45}
              colorFrom={
                tone === "dark"
                  ? "rgba(216, 195, 165, 0.85)"
                  : "rgba(122, 95, 46, 0.65)"
              }
              colorTo={
                tone === "dark"
                  ? "rgba(216, 195, 165, 0.1)"
                  : "rgba(122, 95, 46, 0.08)"
              }
            />
          ) : null}

          {showScanLine && !reducedMotion ? (
            <div className="frame-scan-line absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d8c3a5]/55 to-transparent" />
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
                "absolute right-6 top-5 font-sans text-[0.62rem] font-medium uppercase tracking-[0.22em]",
                tone === "dark" ? "text-[#d8c3a5]/65" : "text-[#7a5f2e]/75"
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
