import { siteContent } from "@/data/siteContent";

export type Service = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
};

export const services: Service[] = siteContent.services.map((service) => ({
  id: service.id,
  name: service.name,
  summary: service.summary,
  stack: "stack" in service && Array.isArray(service.stack) ? service.stack : [],
}));

export const serviceNamesById = new Map(
  services.map((service) => [service.id, service.name] as const)
);

export function getServiceById(serviceId: string) {
  return services.find((service) => service.id === serviceId);
}
