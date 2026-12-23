import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

const sectorImages: Record<string, { src: string; alt: string }> = {
  "financial-services": {
    src: "/images/sectors/financial-services-card.jpg",
    alt: "Architectural frosted glass pillars and copper wave for Financial Services",
  },
  insurance: {
    src: "/images/sectors/insurance-card.jpg",
    alt: "Frosted glass dome enclosing suspended translucent planes with warm amber glow for Insurance",
  },
  healthcare: {
    src: "/images/sectors/healthcare-card.jpg",
    alt: "Frosted translucent glass wave ribbon with amber edge highlights for Healthcare",
  },
};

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

  const sectorVisual = sectorImages[sector.id];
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
    <section className="theme-light min-h-[calc(100svh-8rem)] bg-[#eceff8] pt-28 text-[#0f1736] sm:pt-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 sm:px-6 lg:px-10">
        <Link
          href="/#sectors"
          className="inline-flex min-h-11 items-center rounded-sm text-xs font-semibold uppercase tracking-[0.18em] text-[#1e185c] transition-colors hover:text-[#4b6eff]"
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
              <Badge variant="indigo">Industry Brief · Sector</Badge>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.06] text-[#0f1736] [text-wrap:balance] sm:text-5xl">
                {sector.name}
              </h1>
              {sector.description ? (
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#4b6eff]">
                  {sector.description}
                </p>
              ) : null}
              {sector.overview ? (
                <p className="mt-5 text-base leading-8 text-[#4a5574] sm:text-lg">
                  {sector.overview}
                </p>
              ) : null}

              {sector.executiveBrief.length > 0 ? (
                <div className="mt-8 space-y-4 border-t border-[#e7ebf4] pt-8 text-base leading-8 text-[#4a5574]">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#4b6eff]">
                    Sector Perspective
                  </h2>
                  {sector.executiveBrief.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              {sector.challenges.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Common Engineering Challenges
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {sector.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="flex items-start gap-3 text-sm leading-7 text-[#4a5574]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {sector.focusAreas.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Typical Focus Areas
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {sector.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-3 rounded-xl border border-[#e7ebf4] bg-[#f8f9fd] p-4 text-sm leading-6 text-[#4a5574]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {recommendedServices.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Recommended Practices for {sector.name}
                  </h2>
                  <div className="mt-5 divide-y divide-[#e7ebf4] border-y border-[#e7ebf4]">
                    {recommendedServices.map(({ service, rationale }) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="group grid gap-2 py-5 transition-colors sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-6"
                      >
                        <h3 className="text-xl font-semibold text-[#0f1736] transition-colors group-hover:text-[#4b6eff]">
                          {service.name} ↗
                        </h3>
                        <p className="text-sm leading-6 text-[#4a5574]">{rationale}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {sector.governanceGuardrails.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Delivery &amp; Governance Guardrails
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {sector.governanceGuardrails.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-6 text-[#4a5574]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-[#e7ebf4] pt-4 text-xs leading-6 text-[#4a5574]">
                    <span className="font-semibold text-[#0f1736]">Frameworks we use:</span>{" "}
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
              innerClassName="bg-[#080D18] p-8 text-white"
            >
              {sectorVisual ? (
                <div className="relative mb-6 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#080D18]">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={sectorVisual.src}
                      alt={sectorVisual.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-contain object-center [mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)]"
                    />
                  </div>
                </div>
              ) : null}
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9fb3ff]">
                What we help with
              </p>
              <ul className="mt-4 space-y-3">
                {sector.helpWith.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-white/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7d98ff]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {sector.standards.length > 0 ? (
                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9fb3ff]">
                    Standards
                  </p>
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

              <div className="mt-7 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9fb3ff]">
                    Suggested starting point
                  </p>
                  <Badge variant="cobalt">{sector.startingDuration}</Badge>
                </div>
                <p className="mt-2 font-display text-2xl font-semibold text-white">
                  {sector.startingPoint}
                </p>
                {sector.startingSummary ? (
                  <p className="mt-3 text-sm leading-6 text-[#b8c2db]">
                    {sector.startingSummary}
                  </p>
                ) : null}
              </div>

              <Link
                href={bookingUrl || `/?need=${sector.contactNeed}#contact`}
                target={bookingUrl ? "_blank" : undefined}
                rel={bookingUrl ? "noopener noreferrer" : undefined}
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[10px] bg-white px-6 py-2.5 text-sm font-semibold text-[#111318] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2ff]"
              >
                <span>{siteContent.hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MovingFrame>
          </aside>
        </div>
      </div>
    </section>
  );
}
