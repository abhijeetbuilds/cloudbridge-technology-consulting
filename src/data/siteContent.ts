import content from "../../data/site-content.json";

export const siteContent = content;

export function isPublishable(value: string | undefined) {
  const normalized = value?.trim();
  return Boolean(normalized && normalized.toUpperCase() !== "TODO");
}

export const publicContact = {
  email: isPublishable(content.site.email) ? content.site.email : "",
  phone: isPublishable(content.site.phone) ? content.site.phone : "",
  linkedin: isPublishable(content.site.linkedin) ? content.site.linkedin : "",
  bookingUrl: isPublishable(content.site.bookingUrl) ? content.site.bookingUrl : "",
  address: isPublishable(content.site.location) ? content.site.location : "",
};

export const publishedLeadership = content.leadership.filter(
  (profile) => !profile.hideUntilFilled && isPublishable(profile.name)
);

export const founderProfileIsPublished = publishedLeadership.some(
  (profile) => profile.role.toLowerCase().includes("founder")
);
