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
      data-nav-theme="light"
      aria-label="Technology capabilities"
      className="border-y border-[rgba(20,17,13,0.10)] bg-[#faf9f7] py-4"
    >
      <Marquee
        pauseOnHover
        pauseOnFocus
        trackClassName="gap-8 whitespace-nowrap px-4 py-2 text-[1.15rem] text-[#14110d]/45 sm:text-[1.3rem]"
      >
        {marqueeItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            tabIndex={index < techLabels.length ? 0 : -1}
            aria-hidden={index >= techLabels.length ? true : undefined}
            className="inline-flex items-center gap-8 rounded-sm font-serif tracking-[0.02em] transition-colors focus-visible:text-[#14110d] hover:text-[#14110d]/75"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-3 w-px bg-[rgba(122,95,46,0.28)]"
            />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
