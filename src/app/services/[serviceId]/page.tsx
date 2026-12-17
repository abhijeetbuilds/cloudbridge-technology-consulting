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
    <section className="theme-light min-h-[calc(100svh-8rem)] bg-[#faf9f7] pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-24 sm:px-6 lg:px-12">
        <Link
          href="/#services"
          className="inline-flex min-h-11 items-center rounded-sm text-xs font-medium uppercase tracking-[0.18em] text-[#7a5f2e] transition-colors hover:text-[#14110d]"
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
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7a5f2e]">
                Practice Brief · Service
              </p>
              <h1 className="mt-4 text-4xl leading-[1.02] text-[#14110d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                {service.name}
              </h1>
              <p className="mt-6 text-lg leading-8 text-[#14110d]/85">{service.summary}</p>

              {service.executiveBrief.length > 0 ? (
                <div className="mt-8 space-y-4 border-t border-[rgba(20,17,13,0.10)] pt-8 text-base leading-8 text-[#5a5249]">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#7a5f2e]">
                    Consulting Overview
                  </h2>
                  {service.executiveBrief.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              {service.whenToEngage.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    When Clients Engage Us
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.whenToEngage.map((trigger) => (
                      <li
                        key={trigger}
                        className="flex items-start gap-3 text-sm leading-7 text-[#5a5249]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]/75" />
                        <span>{trigger}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {service.capabilities.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Typical Capability Areas
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-3 rounded-xl border border-[rgba(20,17,13,0.08)] bg-[#faf9f7] p-4 text-sm leading-6 text-[#5a5249]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {service.deliveryApproach.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Delivery Structure
                  </h2>
                  <ol className="mt-5 divide-y divide-[rgba(20,17,13,0.10)] border-y border-[rgba(20,17,13,0.10)]">
                    {service.deliveryApproach.map((item) => (
                      <li
                        key={item.phase}
                        className="grid gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5"
                      >
                        <span className="font-serif text-2xl text-[#7a5f2e]">{item.phase}</span>
                        <div>
                          <h3 className="text-2xl text-[#14110d]">{item.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-[#5a5249]">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div className="mt-9 grid gap-8 border-t border-[rgba(20,17,13,0.10)] pt-8 sm:grid-cols-2">
                {service.qualityAndSecurity.length > 0 ? (
                  <div>
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                      Quality & Security Controls
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {service.qualityAndSecurity.map((control) => (
                        <li
                          key={control}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[#5a5249]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]/75" />
                          <span>{control}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {service.deliverablesAndHandover.length > 0 ? (
                  <div>
                    <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                      Handover Deliverables
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {service.deliverablesAndHandover.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm leading-6 text-[#5a5249]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a5f2e]/75" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {service.stack.length > 0 ? (
                <div className="mt-9 border-t border-[rgba(20,17,13,0.10)] pt-8">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#14110d]">
                    Technology Focus
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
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
              innerClassName="bg-[#090a0c] p-7 text-[#f5f3ef] sm:p-8"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#d8c3a5]">
                Capability preview
              </p>
              <div className="relative mt-5 h-[290px] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_55%_48%,rgba(216,195,165,0.14),rgba(216,195,165,0)_65%)]">
                <ServicesPanelScene serviceId={service.id} />
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#d8c3a5]">
                    Suggested starting point
                  </p>
                  <Badge variant="champagne">{service.startingDuration}</Badge>
                </div>
                <p className="mt-2 font-serif text-3xl text-[#f5f3ef]">
                  {service.startingPoint}
                </p>
                {service.startingSummary ? (
                  <p className="mt-3 text-sm leading-6 text-[#a6a6a6]">
                    {service.startingSummary}
                  </p>
                ) : null}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={bookingUrl || `/?need=${service.contactNeed}#contact`}
                  target={bookingUrl ? "_blank" : undefined}
                  rel={bookingUrl ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#e5d2b5]/65 bg-[#d8c3a5] px-6 py-2.5 text-sm font-semibold text-[#090a0c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e5d2b5]"
                >
                  {siteContent.hero.primaryCta}
                </Link>
                <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#a6a6a6]">
                  Drag to orbit
                </span>
              </div>
            </MovingFrame>
          </aside>
        </div>

        {relatedServices.length > 0 ? (
          <div className="mt-16 border-t border-[rgba(20,17,13,0.12)] pt-12">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7a5f2e]">
              Related Practices
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.id}
                  href={`/services/${related.id}`}
                  className="group rounded-[1.35rem] border border-[rgba(20,17,13,0.10)] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7a5f2e]/40"
                >
                  <h2 className="text-2xl text-[#14110d] transition-colors group-hover:text-[#7a5f2e]">
                    {related.name}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#5a5249]">{related.summary}</p>
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-[#7a5f2e]">
                    Explore practice →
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
