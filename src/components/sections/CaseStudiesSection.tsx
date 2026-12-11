import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { caseStudies } from "@/data/caseStudies";

export function CaseStudiesSection() {
  if (caseStudies.length === 0) {
    return null;
  }

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      data-nav-theme="light"
      className="bg-bg py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
        <div className="text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">
            Case studies
          </p>
          <HeadingReveal>
            <h2 id="case-studies-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">
              Results that matter
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((caseStudy, index) => (
            <RevealOnScroll key={`${caseStudy.industry}-${caseStudy.title}`} delayMs={index * 80}>
              <article
                data-spotlight
                className="glass-card-dark group flex h-full flex-col rounded-2xl border border-white/[0.08] p-6 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/20"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-accent/25 bg-accent/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-accent">
                    {caseStudy.industry}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl text-text">{caseStudy.title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-soft">{caseStudy.challenge}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-text-soft">{caseStudy.outcome}</p>
                <a
                  href={caseStudy.link}
                  className="mt-6 inline-flex w-fit items-center rounded-sm text-sm font-medium text-accent transition-colors hover:text-text"
                  aria-label={`Read case study: ${caseStudy.title}`}
                >
                  Read case study <span aria-hidden="true">→</span>
                </a>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
