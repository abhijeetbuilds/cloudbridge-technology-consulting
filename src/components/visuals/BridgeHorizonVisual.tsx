"use client";

export function BridgeHorizonVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-65"
    >
      <svg
        viewBox="0 0 800 320"
        fill="none"
        stroke="rgba(125,152,255,0.34)"
        strokeWidth="1.2"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect x="80" y="56" width="640" height="208" rx="18" />
        <rect x="140" y="88" width="520" height="144" rx="14" />
        <rect x="205" y="120" width="390" height="80" rx="10" />
        <line x1="80" y1="224" x2="720" y2="224" strokeDasharray="4 6" />
        <circle cx="400" cy="160" r="4" fill="#7d98ff" stroke="none" />
      </svg>
    </div>
  );
}
