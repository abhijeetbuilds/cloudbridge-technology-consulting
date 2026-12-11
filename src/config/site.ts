import { publicContact } from "@/data/siteContent";

export const SHOW_CASE_STUDIES = false;
export const SHOW_INSIGHTS = false;
export const SHOW_PLANNED = false;

export const SITE_CONTACT = {
  email: publicContact.email,
  phone: publicContact.phone,
  address: publicContact.address,
  linkedin: publicContact.linkedin,
  youtube: "",
  bookingUrl: publicContact.bookingUrl,
} as const;
