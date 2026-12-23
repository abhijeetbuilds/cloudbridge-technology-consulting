import { Marquee } from "@/components/effects/Marquee";

const techLabels = [
  "Azure",
  "AWS",
  "Java",
  ".NET",
  "OpenAPI",
  "OAuth2",
  "Kubernetes",
  "Terraform",
  "GitHub Copilot",
];

const marqueeItems = [...techLabels, ...techLabels];

export function TechMarquee() {
  return (
    <section
      aria-label="Technology capabilities"
      className="border-y border-[#0f1736]/10 bg-white py-3.5"
    >
      <Marquee
        pauseOnHover
        pauseOnFocus
        trackClassName="gap-8 whitespace-nowrap px-4 py-2 text-base font-medium text-[#0f1736]/55 sm:text-lg"
      >
        {marqueeItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            tabIndex={index < techLabels.length ? 0 : -1}
            aria-hidden={index >= techLabels.length ? true : undefined}
            className="inline-flex items-center gap-8 rounded-sm tracking-[0.02em] transition-colors focus-visible:text-[#4b6eff] hover:text-[#0f1736]"
          >
            <span>{item}</span>
            <span aria-hidden="true" className="h-3 w-px bg-[#4b6eff]/35" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
