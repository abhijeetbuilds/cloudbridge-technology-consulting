import { siteContent } from "@/data/siteContent";

export type TrainingTrack = {
  name: string;
  audience: string;
  outcome: string;
};

export type TrainingProgram = {
  name: string;
  format: string;
};

export const trainingContent = {
  heading: siteContent.training.heading,
  intro: siteContent.training.intro,
  tracks: siteContent.training.tracks as TrainingTrack[],
  programs: siteContent.training.programs as TrainingProgram[],
  deliveredAs: siteContent.training.deliveredAs,
  planned: siteContent.training.plannedNotYetAvailable.map((item) => ({
    name: item.item,
    status: item.status,
    target: item.target,
  })),
};
