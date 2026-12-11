"use client";

import { useId } from "react";

type MotionDotPatternProps = {
  className?: string;
  dotRadius?: number;
  spacing?: number;
  opacity?: number;
};

// Inspired by motion-primitives DotPattern API and behavior.
export function MotionDotPattern({
  className = "",
  dotRadius = 1,
  spacing = 26,
  opacity = 0.26,
}: MotionDotPatternProps) {
  const patternId = useId().replace(/:/g, "");

  return (
    <div aria-hidden="true" className={`motion-dot-pattern ${className}`}>
      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern
            id={`cloudbridge-dot-${patternId}`}
            width={spacing}
            height={spacing}
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx={spacing / 2}
              cy={spacing / 2}
              r={dotRadius}
              fill="rgba(216,195,165,1)"
              fillOpacity={opacity}
            />
          </pattern>
          <radialGradient id={`cloudbridge-dot-mask-${patternId}`} cx="58%" cy="42%" r="62%">
            <stop offset="0%" stopColor="white" />
            <stop offset="66%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </radialGradient>
          <mask id={`cloudbridge-dot-mask-el-${patternId}`}>
            <rect width="100%" height="100%" fill={`url(#cloudbridge-dot-mask-${patternId})`} />
          </mask>
        </defs>

        <rect
          width="100%"
          height="100%"
          fill={`url(#cloudbridge-dot-${patternId})`}
          mask={`url(#cloudbridge-dot-mask-el-${patternId})`}
        />
      </svg>
    </div>
  );
}

