import { serviceNamesById } from "@/data/services";
import { siteContent } from "@/data/siteContent";

export type JourneyNeed =
  | "modernization-assessment"
  | "cloud-migration"
  | "ai-adoption"
  | "training"
  | "other";

export type Journey = {
  id: string;
  title: string;
  recommendedServices: string[];
  firstStep: string;
  need: JourneyNeed;
  messageHint: string;
};

const needsByFirstService: Record<string, JourneyNeed> = {
  "application-modernization": "modernization-assessment",
  "cloud-migration": "cloud-migration",
  "ai-engineering": "ai-adoption",
  "ai-training": "training",
};

export const journeys: Journey[] = siteContent.journeys.map((journey, index) => ({
  id: `journey-${index + 1}`,
  title: journey.label,
  recommendedServices: journey.recommended
    .map((serviceId) => serviceNamesById.get(serviceId))
    .filter((service): service is string => Boolean(service)),
  firstStep: journey.firstStep,
  need: needsByFirstService[journey.recommended[0]] ?? "other",
  messageHint: `${journey.firstStep}: ${journey.label}.`,
}));
