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

function parseNumericStat(rawValue: string): { value?: number; suffix?: string } {
  const match = rawValue.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return {};
  }
  const parsed = Number(match[1]);
  if (!Number.isFinite(parsed)) {
    return {};
  }
  return { value: parsed, suffix: match[2] || "" };
}

export const stats: StatItem[] = siteContent.proof.items
  .filter((item) => !item.requiresFounderProfile || founderProfileIsPublished)
  .map((item) => {
    const parsed = parseNumericStat(item.value);
    return {
      label: item.label,
      value: parsed.value,
      suffix: parsed.suffix,
      displayOverride: parsed.value === undefined ? item.value : undefined,
      requiresFounderProfile: item.requiresFounderProfile,
    };
  });
