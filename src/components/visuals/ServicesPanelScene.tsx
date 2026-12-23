"use client";

import Image from "next/image";
import {
  AiEngineeringVisual,
  AiTrainingVisual,
  ApiIntegrationVisual,
  CloudMigrationVisual,
  DevOpsVisual,
  ManagedServicesVisual,
  ModernizationVisual,
  QualityEngineeringVisual,
  SecurityIdentityVisual,
} from "@/components/visuals/ServiceVisuals";

const imageByServiceId: Record<string, { src: string; alt: string }> = {
  "application-modernization": {
    src: "/images/services/application-modernization.jpg",
    alt: "Cracked stone monolith transforming into connected translucent glass microservice nodes for Application Modernization",
  },
  "cloud-migration": {
    src: "/images/services/cloud-migration.jpg",
    alt: "Frosted container capsules linked by copper conduits on a stone base beneath a glass security dome for Cloud & Security Foundation",
  },
  "api-integration": {
    src: "/images/services/api-integration.jpg",
    alt: "Carved stone block linked by a glowing amber conduit pipe to a frosted glass cube for API & Integration Engineering",
  },
  "ai-engineering": {
    src: "/images/services/ai-engineering.jpg",
    alt: "Parallel frosted glass neural layers wired with glowing copper threads converging on an amber node for AI Engineering",
  },
  "quality-engineering": {
    src: "/images/services/quality-engineering.jpg",
    alt: "Copper-rimmed magnifying lens inspecting a precision matrix grid over a glowing amber node for Quality Engineering",
  },
  "devops-cicd": {
    src: "/images/services/devops-cicd.jpg",
    alt: "Continuous frosted glass and copper-rimmed infinity loop representing DevOps & CI/CD",
  },
  "security-identity": {
    src: "/images/services/security-identity.jpg",
    alt: "Carved dark stone block with an amber-lit keyhole and frosted glass key representing Security & Identity",
  },
  "managed-services": {
    src: "/images/services/managed-services.jpg",
    alt: "Frosted glass gyroscope stabilizer rings surrounding a brushed bronze core on a stone pedestal for Managed Services & Support",
  },
  "ai-training": {
    src: "/images/services/ai-training.jpg",
    alt: "Ascending frosted glass spiral staircase illuminated by a glowing amber core representing IT Training on AI",
  },
  "ai-guardrails": {
    src: "/images/sectors/ai-guardrails-card.jpg",
    alt: "Geodesic wireframe guardrails enclosing frosted translucent panels and glowing amber core for AI Engineering & Guardrails",
  },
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

type ServicesPanelSceneProps = {
  serviceId: string;
  variant?: "default" | "guardrails";
};

export function ServicesPanelScene({
  serviceId,
  variant = "default",
}: ServicesPanelSceneProps) {
  const key =
    variant === "guardrails" && serviceId === "ai-engineering" ? "ai-guardrails" : serviceId;
  const serviceImage = imageByServiceId[key];
  if (serviceImage) {
    const isWidescreen = key === "ai-guardrails";
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080D18]">
        <div
          className={
            isWidescreen
              ? "relative aspect-video w-full max-h-full"
              : "relative aspect-square h-full max-w-full"
          }
        >
          <Image
            src={serviceImage.src}
            alt={serviceImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-contain object-center [mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)]"
          />
        </div>
      </div>
    );
  }

  const Visual =
    visualsByServiceId[serviceId as keyof typeof visualsByServiceId] ??
    ModernizationVisual;

  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <Visual className="h-auto w-[72%]" />
    </div>
  );
}
