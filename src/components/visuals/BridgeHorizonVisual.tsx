"use client";

import dynamic from "next/dynamic";
import { WebGLGuard } from "@/components/3d/WebGLGuard";

const BridgeHorizonCanvas = dynamic(
  () => import("@/components/3d/BridgeHorizonScene"),
  { ssr: false }
);

function BridgeHorizonFallbackSvg() {
  return (
    <svg
      viewBox="0 0 800 320"
      fill="none"
      stroke="rgba(216,195,165,0.2)"
      strokeWidth="1"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect x="80" y="60" width="640" height="200" rx="16" />
      <rect x="140" y="90" width="520" height="140" rx="12" />
      <rect x="200" y="120" width="400" height="80" rx="8" />
    </svg>
  );
}

export function BridgeHorizonVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-45"
    >
      <WebGLGuard fallback={<BridgeHorizonFallbackSvg />}>
        <BridgeHorizonCanvas />
      </WebGLGuard>
    </div>
  );
}
