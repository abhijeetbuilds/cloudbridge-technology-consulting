import { siteContent } from "@/data/siteContent";

export type Sector = {
  id: string;
  name: string;
  icon: "landmark" | "building" | "heart-pulse";
  href: string;
  description: string;
  helpWith: string[];
  standards: string[];
};

const icons: Record<string, Sector["icon"]> = {
  "financial-services": "landmark",
  insurance: "building",
  healthcare: "heart-pulse",
};

export const sectors: Sector[] = siteContent.sectors.map((sector) => ({
  id: sector.id,
  name: sector.name,
  icon: icons[sector.id],
  href: `/sectors/${sector.id}`,
  description: "includes" in sector && typeof sector.includes === "string" ? sector.includes : "",
  helpWith: sector.helpWith,
  standards: sector.standards,
}));

export const frameworksWeUse = siteContent.frameworksWeUse;

export function getSectorById(sectorId: string) {
  return sectors.find((sector) => sector.id === sectorId);
}
