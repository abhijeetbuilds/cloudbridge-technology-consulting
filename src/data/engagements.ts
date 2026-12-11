import { siteContent } from "@/data/siteContent";

export type Engagement = {
  name: string;
  duration: string;
  deliverables: string[];
};

export const engagements: Engagement[] = siteContent.engagements.map((engagement) => ({
  name: engagement.name,
  duration: engagement.duration,
  deliverables: engagement.deliverables,
}));
