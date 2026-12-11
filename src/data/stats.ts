import { founderProfileIsPublished, siteContent } from "@/data/siteContent";

export type StatItem = {
  label: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  displayOverride?: string;
  note?: string;
  requiresFounderProfile?: boolean;
};

export const proofHeading = siteContent.proof.heading;

export const stats: StatItem[] = siteContent.proof.items
  .filter((item) => !item.requiresFounderProfile || founderProfileIsPublished)
  .map((item) => ({
    label: item.label,
    displayOverride: item.value,
    requiresFounderProfile: item.requiresFounderProfile,
  }));
