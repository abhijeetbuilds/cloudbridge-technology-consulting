import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { ServicesPanelScene } from "@/components/visuals/ServicesPanelScene";
import { SITE_CONTACT } from "@/config/site";
import { services, getServiceById } from "@/data/services";
import { siteContent } from "@/data/siteContent";

export const instant = false;

type ServicePageProps = {
  params: Promise<{ serviceId: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ serviceId: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceId } = await params;
  const service = getServiceById(serviceId);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.name,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { serviceId } = await params;
  const service = getServiceById(serviceId);

  if (!service) {
    notFound();
  }

  const bookingUrl = SITE_CONTACT.bookingUrl;
  const relatedServices = service.relatedServiceIds
    .map((id) => getServiceById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="theme-light min-h-[calc(100svh-8rem)] bg-[#eceff8] pt-28 text-[#0f1736] sm:pt-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 sm:px-6 lg:px-10">
        <Link
          href="/#services"
          className="inline-flex min-h-11 items-center rounded-sm text-xs font-semibold uppercase tracking-[0.18em] text-[#1e185c] transition-colors hover:text-[#4b6eff]"
        >
          ← Back to services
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
              <Badge variant="indigo">Practice Brief · Service</Badge>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.06] text-[#0f1736] [text-wrap:balance] sm:text-5xl">
                {service.name}
              </h1>
              <p className="mt-5 text-base leading-8 text-[#4a5574] sm:text-lg">
                {service.summary}
              </p>

              {service.executiveBrief.length > 0 ? (
                <div className="mt-8 space-y-4 border-t border-[#e7ebf4] pt-8 text-base leading-8 text-[#4a5574]">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#4b6eff]">
                    Consulting Overview
                  </h2>
                  {service.executiveBrief.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              {service.whenToEngage.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    When Clients Engage Us
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.whenToEngage.map((trigger) => (
                      <li
                        key={trigger}
                        className="flex items-start gap-3 text-sm leading-7 text-[#4a5574]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                        <span>{trigger}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {service.capabilities.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Typical Capability Areas
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-3 rounded-xl border border-[#e7ebf4] bg-[#f8f9fd] p-4 text-sm leading-6 text-[#4a5574]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {service.deliveryApproach.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Delivery Structure
                  </h2>
                  <ol className="mt-5 divide-y divide-[#e7ebf4] border-y border-[#e7ebf4]">
                    {service.deliveryApproach.map((item) => (
                      <li
                        key={item.phase}
                        className="grid gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5"
                      >
                        <span className="font-display text-2xl font-semibold text-[#4b6eff]">
                          {item.phase}
                        </span>
                        <div>
                          <h3 className="text-xl font-semibold text-[#0f1736]">{item.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-[#4a5574]">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div className="mt-9 grid gap-8 border-t border-[#e7ebf4] pt-8 sm:grid-cols-2">
                {service.qualityAndSecurity.length > 0 ? (
                  <div>
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                      Quality &amp; Security Controls
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {service.qualityAndSecurity.map((control) => (
                        <li
                          key={control}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[#4a5574]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                          <span>{control}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {service.deliverablesAndHandover.length > 0 ? (
                  <div>
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                      Handover Deliverables
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {service.deliverablesAndHandover.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[#4a5574]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4b6eff]" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {service.stack.length > 0 ? (
                <div className="mt-9 border-t border-[#e7ebf4] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#0f1736]">
                    Technology Focus
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.stack.map((item) => (
                      <li key={item}>
                        <Badge variant="default">{item}</Badge>
                      </li>
                    ))}
                  </ul>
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
              showScanLine
              active
              frameLabel="3D ARCHITECTURE"
              innerClassName="bg-[#080D18] p-7 text-white sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9fb3ff]">
                Capability preview
              </p>
              <div className="relative mt-5 aspect-square w-full overflow-hidden rounded-xl border border-white/10 bg-[#080D18]">
                <ServicesPanelScene serviceId={service.id} />
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9fb3ff]">
                    Suggested starting point
                  </p>
                  <Badge variant="cobalt">{service.startingDuration}</Badge>
                </div>
                <p className="mt-2 font-display text-2xl font-semibold text-white">
                  {service.startingPoint}
                </p>
                {service.startingSummary ? (
                  <p className="mt-3 text-sm leading-6 text-[#b8c2db]">
                    {service.startingSummary}
                  </p>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={bookingUrl || `/?need=${service.contactNeed}#contact`}
                  target={bookingUrl ? "_blank" : undefined}
                  rel={bookingUrl ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[10px] bg-white px-6 py-2.5 text-sm font-semibold text-[#111318] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eef2ff]"
                >
                  <span>{siteContent.hero.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#b8c2db]">
                  Drag to orbit
                </span>
              </div>
            </MovingFrame>
          </aside>
        </div>

        {relatedServices.length > 0 ? (
          <div className="mt-16 border-t border-[#0f1736]/10 pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1e185c]">
              Related Practices
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.id}
                  href={`/services/${related.id}`}
                  className="group rounded-2xl border border-[#0f1736]/8 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4b6eff]/40"
                >
                  <h2 className="text-xl font-semibold text-[#0f1736] transition-colors group-hover:text-[#4b6eff]">
                    {related.name}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#4a5574]">{related.summary}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1e185c] group-hover:text-[#4b6eff]">
                    <span>Explore practice</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
