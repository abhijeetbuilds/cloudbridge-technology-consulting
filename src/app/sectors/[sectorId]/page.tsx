import type { Metadata } from "next";
import Link from "next/link";
import { Building2, HeartPulse, Landmark } from "lucide-react";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { SITE_CONTACT } from "@/config/site";
import { frameworksWeUse, getSectorById, sectors } from "@/data/sectors";
import { getServiceById } from "@/data/services";
import { siteContent } from "@/data/siteContent";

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
    description:
      sector.description ||
      sector.overview ||
      `${sector.name} technology consulting services`,
  };
}

export default async function SectorDetailPage({ params }: SectorPageProps) {
  const { sectorId } = await params;
  const sector = getSectorById(sectorId);

  if (!sector) {
    notFound();
  }

  const Icon = sectorIcons[sector.icon];
  const bookingUrl = SITE_CONTACT.bookingUrl;

  const recommendedServices = sector.recommendedPractices
    .map((practice) => ({
      service: getServiceById(practice.serviceId),
      rationale: practice.rationale,
    }))
    .filter(
      (item): item is { service: NonNullable<ReturnType<typeof getServiceById>>; rationale: string } =>
        Boolean(item.service)
    );

  return (
    <section className="theme-light min-h-[calc(100svh-8rem)] bg-[#faf9f7] pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 sm:px-6 lg:px-12">
        <Link
          href="/#sectors"
          className="inline-flex min-h-11 items-center rounded-sm text-xs font-medium uppercase tracking-[0.18em] text-[#7a5f2e] transition-colors hover:text-[#14110d]"
        >
          ← Back to sectors
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:items-start">
          <MovingFrame
            tone="light"
            tilt3d={false}
            showBeam={false}
            showBrackets
            spotlight
            innerClassName="bg-white p-7 sm:p-10 lg:p-12"
          >
            <article>
              <div className="flex items-center gap-3 text-[#7a5f2e]">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.2em]">
                  Industry Brief · Sector
                </p>
              </div>
              <h1 className="mt-4 text-4xl leading-[1.02] text-[#14110d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                {sector.name}
              </h1>
              {sector.description ? (
                <p className="mt-4 text-sm font-medium uppercase tracking-[0.12em] text-[#7a5f2e]">
                  {sector.description}
                </p>
              ) : null}
              {sector.overview ? (
                <p className="mt-6 text-lg leading-8 text-[#14110d]/85">{sector.overview}</p>
              ) : null}

              {sector.executiveBrief.length > 0 ? (
                <div className="mt-8 space-y-4 border-t border-[rgba(20,17,13,0.10)] pt-8 text-base leading-8 text-[#5a5249]">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#7a5f2e]">
                    Sector Perspective
                  </h2>
                  {sector.executiveBrief.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              {sector.challenges.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Common Engineering Challenges
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {sector.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="flex items-start gap-3 text-sm leading-7 text-[#5a5249]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]/75" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {sector.focusAreas.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Typical Focus Areas
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {sector.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-3 rounded-xl border border-[rgba(20,17,13,0.08)] bg-[#faf9f7] p-4 text-sm leading-6 text-[#5a5249]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {recommendedServices.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Recommended Practices for {sector.name}
                  </h2>
                  <div className="mt-5 divide-y divide-[rgba(20,17,13,0.10)] border-y border-[rgba(20,17,13,0.10)]">
                    {recommendedServices.map(({ service, rationale }) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="group grid gap-2 py-5 transition-colors sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6"
                      >
                        <h3 className="text-2xl text-[#14110d] transition-colors group-hover:text-[#7a5f2e]">
                          {service.name} →
                        </h3>
                        <p className="text-sm leading-6 text-[#5a5249]">{rationale}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {sector.governanceGuardrails.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Delivery & Governance Guardrails
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {sector.governanceGuardrails.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-6 text-[#5a5249]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]/75" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-[rgba(20,17,13,0.08)] pt-4 text-xs leading-6 text-[#5a5249]">
                    <span className="font-semibold text-[#14110d]">Frameworks we use:</span>{" "}
                    {frameworksWeUse.join(" · ")}
                  </p>
                </div>
              ) : null}
            </article>
          </MovingFrame>

          <aside className="lg:sticky lg:top-28">
            <MovingFrame
              tone="dark"
              tilt3d
              maxTilt={2.6}
              showBeam
              showBrackets
              active
              frameLabel="SECTOR APPROACH"
              innerClassName="bg-[#090a0c] p-8 text-[#f5f3ef]"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                What we help with
              </p>
              <ul className="mt-4 space-y-3">
                {sector.helpWith.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#f5f3ef]/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d8c3a5]/75" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {sector.standards.length > 0 ? (
                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                    Standards
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {sector.standards.map((standard) => (
                      <li
                        key={standard}
                        className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs text-[#f5f3ef]/80"
                      >
                        {standard}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-7 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                    Suggested starting point
                  </p>
                  <Badge variant="champagne">{sector.startingDuration}</Badge>
                </div>
                <p className="mt-2 font-serif text-3xl text-[#f5f3ef]">{sector.startingPoint}</p>
                {sector.startingSummary ? (
                  <p className="mt-3 text-sm leading-6 text-[#a6a6a6]">
                    {sector.startingSummary}
                  </p>
                ) : null}
              </div>

              <Link
                href={bookingUrl || `/?need=${sector.contactNeed}#contact`}
                target={bookingUrl ? "_blank" : undefined}
                rel={bookingUrl ? "noopener noreferrer" : undefined}
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-[#e5d2b5]/65 bg-[#d8c3a5] px-6 py-2.5 text-sm font-semibold text-[#090a0c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e5d2b5]"
              >
                {siteContent.hero.primaryCta}
              </Link>
            </MovingFrame>
          </aside>
        </div>
      </div>
    </section>
  );
}
