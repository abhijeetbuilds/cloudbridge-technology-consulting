import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { SHOW_INSIGHTS, SITE_CONTACT } from "@/config/site";
import { services } from "@/data/services";
import { siteContent } from "@/data/siteContent";

const footerSections = [
  {
    title: "Services",
    links: services.map((service) => ({
      label: service.name,
      href: `/services/${service.id}`,
    })),
  },
  {
    title: "Company",
    links: [
      { label: "Sectors", href: "/#sectors" },
      { label: "About", href: "/#about" },
      { label: "Training", href: "/#training" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export async function Footer() {
  await connection();
  const copyrightYear = new Date().getFullYear();
  const contactItems = [
    SITE_CONTACT.email
      ? {
          key: "email",
          icon: Mail,
          content: (
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="rounded-sm transition-colors hover:text-[#d8c3a5]"
            >
              {SITE_CONTACT.email}
            </a>
          ),
        }
      : null,
    SITE_CONTACT.phone
      ? {
          key: "phone",
          icon: Phone,
          content: (
            <a
              href={`tel:${SITE_CONTACT.phone}`}
              className="rounded-sm transition-colors hover:text-[#d8c3a5]"
            >
              {SITE_CONTACT.phone}
            </a>
          ),
        }
      : null,
    SITE_CONTACT.address
      ? {
          key: "address",
          icon: MapPin,
          content: <span>{SITE_CONTACT.address}</span>,
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    icon: typeof Mail;
    content: ReactNode;
  }>;

  const socialItems = [
    SITE_CONTACT.linkedin
      ? {
          key: "linkedin",
          href: SITE_CONTACT.linkedin,
          label: "CloudBridge on LinkedIn",
          icon: (
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.5 8.25H3.25V21H6.5V8.25ZM4.875 3A1.875 1.875 0 1 0 4.875 6.75 1.875 1.875 0 0 0 4.875 3ZM21 13.687c0-3.833-2.045-5.687-4.773-5.687-2.2 0-3.184 1.212-3.727 2.062V8.25H9.25V21H12.5v-6.31c0-1.664.316-3.273 2.377-3.273 2.035 0 2.06 1.904 2.06 3.38V21H21v-7.313Z" />
            </svg>
          ),
        }
      : null,
    SITE_CONTACT.youtube
      ? {
          key: "youtube",
          href: SITE_CONTACT.youtube,
          label: "CloudBridge on YouTube",
          icon: (
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
            </svg>
          ),
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    href: string;
    label: string;
    icon: ReactNode;
  }>;

  const sections = footerSections.map((section) =>
    section.title !== "Company"
      ? section
      : {
          ...section,
          links: SHOW_INSIGHTS
            ? [
                ...section.links.filter((link) => link.label !== "Contact"),
                { label: "Insights", href: "/#insights" },
                ...section.links.filter((link) => link.label === "Contact"),
              ]
            : section.links,
        }
  );

  return (
    <footer data-nav-theme="dark" className="relative z-20 border-t border-white/10 bg-[#060606]">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-14 pt-14 sm:px-6 lg:px-12 lg:pb-16 lg:pt-16">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <section aria-labelledby="footer-company-heading" className="pt-1">
            <Link
              href="/#top"
              className="inline-flex items-center gap-3 rounded-sm"
              aria-label="CloudBridge home"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d8c3a5]/35 bg-[#14171b] text-[0.65rem] font-semibold text-[#d8c3a5]"
              >
                CB
              </span>
              <span id="footer-company-heading" className="text-lg font-semibold text-[#f5f3ef]">
                CloudBridge
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-[1.6] text-[#a6a6a6]">
              {siteContent.site.description}
            </p>
          </section>

          {sections.map((section) => (
            <section key={section.title} className="pt-1">
              <h2 className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#d8c3a5]">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="rounded-sm text-sm text-[#a6a6a6] transition-colors hover:text-[#d8c3a5]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="footer-contact-heading" className="pt-1">
            <h2
              id="footer-contact-heading"
              className="mb-4 font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-[#d8c3a5]"
            >
              Contact
            </h2>
            {contactItems.length > 0 ? (
              <address className="space-y-3 text-sm not-italic text-[#a6a6a6]">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <p key={item.key} className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#d8c3a5]" aria-hidden="true" />
                      {item.content}
                    </p>
                  );
                })}
              </address>
            ) : (
              <Link href="/#contact" className="rounded-sm text-sm text-[#a6a6a6] transition-colors hover:text-[#d8c3a5]">
                Contact us
              </Link>
            )}

            {socialItems.length > 0 ? (
              <div className="mt-5 flex gap-3" aria-label="Social links">
                {socialItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#a6a6a6] transition-colors hover:border-[#d8c3a5]/50 hover:text-[#d8c3a5]"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            ) : null}
          </section>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#a6a6a6] sm:flex-row sm:items-center sm:justify-between">
          <p>© {copyrightYear} CloudBridge Technology Consulting. All rights reserved.</p>
          <nav aria-label="Legal navigation">
            <ul className="flex gap-5">
              <li>
                <Link
                  href="/privacy"
                  className="rounded-sm transition-colors hover:text-[#d8c3a5]"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="rounded-sm transition-colors hover:text-[#d8c3a5]"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
