"use client";

import dynamic from "next/dynamic";
import { WebGLGuard } from "@/components/3d/WebGLGuard";

const Journey3DCanvas = dynamic(
  () => import("@/components/3d/Journey3DScene"),
  { ssr: false }
);

type JourneySceneProps = {
  journeyId: string;
};

function JourneyFallbackSvg({ journeyId }: { journeyId: string }) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      stroke="#d8c3a5"
      strokeWidth="1.25"
      className="h-full w-full p-6 opacity-80"
      aria-hidden="true"
    >
      {journeyId === "journey-2" ? (
        <>
          <rect x="40" y="108" width="64" height="38" rx="4" />
          <rect x="216" y="54" width="64" height="38" rx="4" />
          <path d="M104 126C155 126 165 73 216 73" strokeDasharray="4 4" />
          <circle cx="160" cy="100" r="5" fill="#d8c3a5" />
        </>
      ) : journeyId === "journey-3" ? (
        <>
          <polygon points="160,44 208,100 160,156 112,100" />
          <circle cx="160" cy="100" r="54" strokeDasharray="5 5" />
          <path d="M74 58h-14v84h14M246 58h14v84h-14" />
        </>
      ) : (
        <>
          <rect x="52" y="114" width="48" height="32" rx="3" />
          <rect x="136" y="84" width="48" height="32" rx="3" />
          <rect x="220" y="54" width="48" height="32" rx="3" />
          <path d="M100 130L136 100M184 100L220 70" strokeDasharray="3 4" />
        </>
      )}
    </svg>
  );
}

export function JourneyScene({ journeyId }: JourneySceneProps) {
  return (
    <div className="relative h-full w-full">
      <WebGLGuard fallback={<JourneyFallbackSvg journeyId={journeyId} />}>
        <Journey3DCanvas journeyId={journeyId} />
      </WebGLGuard>
    </div>
  );
}
