import type { Metadata } from "next";
import Link from "next/link";
import { Building2, HeartPulse, Landmark } from "lucide-react";
import { notFound } from "next/navigation";
import { getSectorById, sectors } from "@/data/sectors";

export const instant = false;

type SectorPageProps = {
  params: Promise<{ sectorId: string }>;
};

const sectorIcons = {
  landmark: Landmark,
  building: Building2,
  "heart-pulse": HeartPulse,
} as const;

export async function generateStaticParams() {
  return sectors.map((sector) => ({ sectorId: sector.id }));
}

export async function generateMetadata({ params }: SectorPageProps): Promise<Metadata> {
  const { sectorId } = await params;
  const sector = getSectorById(sectorId);

  if (!sector) {
    return { title: "Sector not found" };
  }

  return {
    title: `${sector.name} Sector`,
    description: sector.description || `${sector.name} technology consulting services`,
  };
}

export default async function SectorDetailPage({ params }: SectorPageProps) {
  const { sectorId } = await params;
  const sector = getSectorById(sectorId);

  if (!sector) {
    notFound();
  }

  const Icon = sectorIcons[sector.icon];

  return (
    <section className="theme-light min-h-[calc(100svh-8rem)] bg-bg pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-12">
        <Link
          href="/#sectors"
          className="inline-flex rounded-sm text-xs font-medium uppercase tracking-[0.18em] text-accent transition-colors hover:text-text"
        >
          ← Back to sectors
        </Link>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(300px,0.92fr)] lg:items-start">
          <article className="rounded-3xl border border-[rgba(20,17,13,0.1)] bg-white p-7 shadow-[0_16px_50px_rgba(20,17,13,0.08)] sm:p-10">
            <div className="flex items-center gap-3 text-accent">
              <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em]">Sector</p>
            </div>
            <h1 className="mt-4 text-4xl leading-[1.02] text-text sm:text-5xl lg:text-6xl">{sector.name}</h1>
            {sector.description ? (
              <p className="mt-6 text-base leading-8 text-text-soft">{sector.description}</p>
            ) : null}
          </article>

          <aside className="rounded-3xl border border-white/10 bg-[#0d0c0a] p-8 text-white">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent/95">What we help with</p>
            <ul className="mt-4 space-y-3">
              {sector.helpWith.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-white/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {sector.standards.length > 0 ? (
              <div className="mt-7">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent/95">Standards</p>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {sector.standards.map((standard) => (
                    <li
                      key={standard}
                      className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs text-white/80"
                    >
                      {standard}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              href="/#contact"
              className="mt-7 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/40 hover:text-accent"
            >
              Talk to CloudBridge
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

