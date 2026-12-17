"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type BorderBeamProps = {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  opacity?: number;
};

export function BorderBeam({
  className,
  duration = 12,
  colorFrom = "rgba(216, 195, 165, 0.85)",
  colorTo = "rgba(122, 95, 46, 0.15)",
  opacity = 0.65,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-[1px]",
        className
      )}
      style={
        {
          "--beam-duration": `${duration}s`,
          opacity,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        } as CSSProperties
      }
    >
      <div
        className="border-beam-rotator absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, ${colorTo} 25deg, ${colorFrom} 55deg, ${colorTo} 85deg, transparent 115deg, transparent 360deg)`,
        }}
      />
    </div>
  );
}
