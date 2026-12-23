import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { SHOW_INSIGHTS, SITE_CONTACT } from "@/config/site";
import { sectors } from "@/data/sectors";
import { services } from "@/data/services";

export async function Footer() {
  await connection();
  const copyrightYear = new Date().getFullYear();

  const primaryServices = services.slice(0, 5);
  const additionalServices = services.slice(5);

  const companyLinks = [
    ...sectors.map((sector) => ({ label: sector.name, href: `/sectors/${sector.id}` })),
    { label: "Our Approach", href: "/#approach" },
    { label: "About Leadership", href: "/#about" },
    { label: "Engagements", href: "/#engagements" },
    { label: "AI Training", href: "/#training" },
    ...(SHOW_INSIGHTS ? [{ label: "Insights", href: "/#insights" }] : []),
  ];

  const contactItems = [
    SITE_CONTACT.email
      ? {
          key: "email",
          icon: Mail,
          content: (
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="underline decoration-[#0f1736]/25 underline-offset-4 transition-colors hover:text-[#4b6eff]"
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
              className="underline decoration-[#0f1736]/25 underline-offset-4 transition-colors hover:text-[#4b6eff]"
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

  return (
    <footer className="relative z-20 border-t border-[#e2e6f0] bg-white text-[#0f1736]">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-10 pt-16 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <section aria-labelledby="footer-services-col">
            <h2
              id="footer-services-col"
              className="mb-5 font-sans text-base font-semibold text-[#0f1736]"
            >
              Services
            </h2>
            <ul className="space-y-3">
              {primaryServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-sm text-[#4a5574] underline decoration-[#4a5574]/35 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-capabilities-col">
            <h2
              id="footer-capabilities-col"
              className="mb-5 font-sans text-base font-semibold text-[#0f1736]"
            >
              Capabilities
            </h2>
            <ul className="space-y-3">
              {additionalServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-sm text-[#4a5574] underline decoration-[#4a5574]/35 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-company-col">
            <h2
              id="footer-company-col"
              className="mb-5 font-sans text-base font-semibold text-[#0f1736]"
            >
              Company
            </h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#4a5574] underline decoration-[#4a5574]/35 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-support-col">
            <h2
              id="footer-support-col"
              className="mb-5 font-sans text-base font-semibold text-[#0f1736]"
            >
              Support &amp; Legal
            </h2>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/#contact"
                  className="text-sm text-[#4a5574] underline decoration-[#4a5574]/35 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                >
                  Book a consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-[#4a5574] underline decoration-[#4a5574]/35 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                >
                  Privacy Statement
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-[#4a5574] underline decoration-[#4a5574]/35 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>

            {contactItems.length > 0 ? (
              <address className="mt-5 space-y-2.5 text-xs not-italic text-[#4a5574]">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <p key={item.key} className="flex items-start gap-2">
                      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4b6eff]" aria-hidden="true" />
                      {item.content}
                    </p>
                  );
                })}
              </address>
            ) : null}
          </section>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-[#e2e6f0] pt-7 text-xs text-[#4a5574] sm:flex-row sm:items-center sm:justify-between lg:pr-16">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#top"
              className="inline-flex items-center gap-2 rounded-lg border border-[#e2e6f0] bg-[#f8f9fd] px-3.5 py-2 text-xs font-semibold text-[#0f1736] transition-colors hover:border-[#4b6eff]/40"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1e185c] text-[0.55rem] font-bold text-white">
                CB
              </span>
              <span>CloudBridge</span>
              {SITE_CONTACT.address ? (
                <span className="border-l border-[#e2e6f0] pl-2 font-normal text-[#4a5574]">
                  {SITE_CONTACT.address}
                </span>
              ) : null}
            </Link>

            {socialItems.length > 0 ? (
              <div className="flex gap-2" aria-label="Social links">
                {socialItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e6f0] bg-white text-[#4a5574] transition-colors hover:border-[#4b6eff]/45 hover:text-[#4b6eff]"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <p>Copyright © {copyrightYear} CloudBridge Technology Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
