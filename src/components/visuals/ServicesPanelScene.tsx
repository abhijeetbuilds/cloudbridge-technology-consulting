"use client";

import dynamic from "next/dynamic";
import { WebGLGuard } from "@/components/3d/WebGLGuard";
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

const Service3DCanvas = dynamic(
  () => import("@/components/3d/Service3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center p-6">
        <ModernizationVisual className="h-auto w-[72%]" />
      </div>
    ),
  }
);

type ServicesPanelSceneProps = {
  serviceId: string;
};

export function ServicesPanelScene({ serviceId }: ServicesPanelSceneProps) {
  const FallbackSvg =
    visualsByServiceId[serviceId as keyof typeof visualsByServiceId] ??
    ModernizationVisual;

  return (
    <div className="relative h-full w-full">
      <WebGLGuard
        fallback={
          <div className="flex h-full w-full items-center justify-center p-6">
            <FallbackSvg className="h-auto w-[72%]" />
          </div>
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15"
        >
          <FallbackSvg className="h-auto w-[68%]" />
        </div>
        <div className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing">
          <Service3DCanvas serviceId={serviceId} />
        </div>
      </WebGLGuard>
    </div>
  );
}
