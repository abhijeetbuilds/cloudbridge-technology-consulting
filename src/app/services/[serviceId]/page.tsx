import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getServiceById } from "@/data/services";
import {
  AiTrainingVisual,
  AiEngineeringVisual,
  ApiIntegrationVisual,
  CloudMigrationVisual,
  DevOpsVisual,
  ManagedServicesVisual,
  ModernizationVisual,
  QualityEngineeringVisual,
  SecurityIdentityVisual,
} from "@/components/visuals/ServiceVisuals";

export const instant = false;

type ServicePageProps = {
  params: Promise<{ serviceId: string }>;
};

const visualsByServiceId = {
  "application-modernization": ModernizationVisual,
  "cloud-migration": CloudMigrationVisual,
  "api-integration": ApiIntegrationVisual,
  "ai-engineering": AiEngineeringVisual,
  "quality-engineering": QualityEngineeringVisual,
  "devops-cicd": DevOpsVisual,
  "security-identity": SecurityIdentityVisual,
  "managed-services": ManagedServicesVisual,
  "ai-training": AiTrainingVisual,
} as const;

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

  const Visual = visualsByServiceId[service.id as keyof typeof visualsByServiceId] ?? ModernizationVisual;

  return (
    <section className="theme-light min-h-[calc(100svh-8rem)] bg-bg pt-28 sm:pt-32">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-12">
        <Link
          href="/#services"
          className="inline-flex rounded-sm text-xs font-medium uppercase tracking-[0.18em] text-accent transition-colors hover:text-text"
        >
          ← Back to services
        </Link>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:items-start">
          <article className="rounded-3xl border border-[rgba(20,17,13,0.1)] bg-white p-7 shadow-[0_16px_50px_rgba(20,17,13,0.08)] sm:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">Service</p>
            <h1 className="mt-4 text-4xl leading-[1.02] text-text sm:text-5xl lg:text-6xl">{service.name}</h1>
            <p className="mt-6 text-base leading-8 text-text-soft">{service.summary}</p>

            {service.stack.length > 0 ? (
              <div className="mt-7">
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-text">Technology focus</h2>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {service.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[rgba(20,17,13,0.12)] bg-white px-3 py-1.5 text-xs font-medium text-text-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>

          <aside className="rounded-3xl border border-white/10 bg-[#0d0c0a] p-8 text-white">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/70">Capability preview</p>
            <div className="mt-6 h-[280px] rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_55%_48%,rgba(216,195,165,0.14),rgba(216,195,165,0)_65%)] p-6">
              <Visual className="h-full w-full" />
            </div>
            <Link
              href="/#contact"
              className="mt-6 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/40 hover:text-accent"
            >
              Talk to CloudBridge
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

