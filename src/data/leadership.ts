import { publishedLeadership } from "@/data/siteContent";

export type LeadershipProfile = {
  name: string;
  role: string;
  photo: string;
  bio: string[];
  mission: string;
  linkedin: string;
};

const profile = publishedLeadership[0];

export const leadership: LeadershipProfile | null = profile
  ? {
      name: profile.name,
      role: profile.role,
      photo: profile.photo && profile.photo !== "TODO" ? profile.photo : "",
      bio: Array.isArray(profile.bio) ? profile.bio : [profile.bio],
      mission: "mission" in profile && typeof profile.mission === "string" ? profile.mission : "",
      linkedin: "",
    }
  : null;
