import { siteContent } from "@/data/siteContent";

export const processSteps = siteContent.process.map((step) => ({
  title: step.step,
  description: step.text,
}));
