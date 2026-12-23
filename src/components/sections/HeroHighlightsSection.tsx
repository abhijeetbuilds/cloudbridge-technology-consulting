import Image from "next/image";
import Link from "next/link";

const highlightCards = [
  {
    title: "Financial Services",
    subtitle: "Modernizing legacy Java and .NET platforms with secure APIs.",
    href: "/sectors/financial-services",
    backgroundImage: "/images/sectors/financial-services-card.jpg",
  },
  {
    title: "Insurance",
    subtitle: "Moving off Struts/JSP, Web Forms & WCF to cloud-ready services.",
    href: "/sectors/insurance",
    backgroundImage: "/images/sectors/insurance-card.jpg",
  },
  {
    title: "Healthcare",
    subtitle: "Improving reliability & interoperability with data protection.",
    href: "/sectors/healthcare",
    backgroundImage: "/images/sectors/healthcare-card.jpg",
  },
  {
    title: "AI with Guardrails",
    subtitle: "RAG knowledge bases & MCP pilots built under OWASP & NIST.",
    href: "/services/ai-engineering",
    backgroundImage: "/images/sectors/ai-guardrails-card.jpg",
  },
] as const;

export function HeroHighlightsSection() {
  return (
    <section
      aria-labelledby="hero-highlights-heading"
      className="relative z-10 border-t border-white/10 bg-[#060914] py-10 sm:py-12"
    >
      <h2 id="hero-highlights-heading" className="sr-only">
        Industries and AI Focus Areas
      </h2>
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {highlightCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-xl border border-white/20 bg-[#080D18] p-5 text-white shadow-[0_14px_38px_rgba(4,9,24,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-white/35"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#080D18]"
              >
                <div className="relative aspect-video w-full">
                  <Image
                    src={card.backgroundImage}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain object-center [mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_closest-side_at_center,black_65%,transparent_100%)]"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,13,24,0.12)_0%,rgba(8,13,24,0.58)_58%,rgba(8,13,24,0.92)_100%)] transition-opacity duration-300 group-hover:opacity-90"
              />

              <div className="relative z-10">
                <h3 className="text-lg font-semibold leading-snug text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-white/85">
                  {card.subtitle}
                </p>
              </div>

              <span className="relative z-10 mt-4 inline-flex w-fit text-xs font-semibold text-white underline decoration-white/55 underline-offset-4 transition-colors group-hover:text-[#d5e0ff] group-hover:decoration-[#d5e0ff]">
                Know More
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
