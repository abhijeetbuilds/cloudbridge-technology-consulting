"use client";

import { ChevronsUp } from "lucide-react";
import { useEffect, useState } from "react";

export function GoToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Go to top"
      className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-[#5674ff] text-white shadow-[0_10px_28px_rgba(75,110,255,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3e5ef5] ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ChevronsUp className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
