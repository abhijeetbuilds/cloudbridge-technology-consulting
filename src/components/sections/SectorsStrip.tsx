import { Building2, HeartPulse, Landmark } from "lucide-react";
import Link from "next/link";
import { BlurFade } from "@/components/effects/BlurFade";
import { sectors } from "@/data/sectors";

const sectorIcons = {
  landmark: Landmark,
  building: Building2,
  "heart-pulse": HeartPulse,
};

export function SectorsStrip() {
  return (
    <section
      aria-labelledby="sectors-strip-heading"
      data-nav-theme="light"
      className="relative z-10 border-b border-[rgba(20,17,13,0.10)] bg-[#faf9f7] py-10 sm:py-12"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
        <BlurFade yOffset={12}>
          <p
            id="sectors-strip-heading"
            className="text-center font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]"
          >
            SECTORS WE SERVE
          </p>

          <div className="mt-7 grid grid-cols-1 gap-0 divide-y divide-[rgba(20,17,13,0.10)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {sectors.map((sector) => {
              const Icon = sectorIcons[sector.icon];

              return (
                <Link
                  key={sector.name}
                  href="#sectors"
                  className="group relative flex min-h-12 items-center justify-center gap-3 px-4 py-3 text-center transition-colors hover:text-[#7a5f2e] md:min-h-16"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#7a5f2e] transition-transform duration-300 group-hover:scale-105 group-hover:text-[#14110d]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-serif text-[clamp(1.25rem,2vw,1.5rem)] text-[#14110d] underline decoration-transparent decoration-1 underline-offset-4 transition-[text-decoration-color,color] duration-300 group-hover:text-[#14110d] group-hover:decoration-[#7a5f2e]/60">
                    {sector.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
