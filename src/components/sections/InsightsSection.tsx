import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { insights } from "@/data/insights";

export function InsightsSection() {
  if (insights.length === 0) {
    return null;
  }

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      data-nav-theme="light"
      className="border-y border-[rgba(20,17,13,0.10)] bg-bg-alt py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-12">
        <div className="text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">Insights</p>
          <HeadingReveal>
            <h2 id="insights-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">Insights</h2>
          </HeadingReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight, index) => (
            <RevealOnScroll key={insight.title} delayMs={index * 80}>
              <article
                data-spotlight
                className="glass-card-light group flex h-full flex-col rounded-2xl border border-[rgba(20,17,13,0.10)] p-6 shadow-[0_10px_40px_rgba(20,17,13,0.06)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:border-[rgba(20,17,13,0.20)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                    {insight.type}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl text-text">{insight.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-text-soft">
                  {insight.excerpt}
                </p>
                <p className="mt-6 border-t border-[rgba(20,17,13,0.10)] pt-4 text-xs font-medium uppercase tracking-[0.14em] text-text-soft">
                  {insight.readTime}
                </p>
                <a
                  href={insight.href}
                  className="mt-4 inline-flex w-fit rounded-sm text-sm font-medium text-accent transition-colors hover:text-text"
                >
                  Read insight →
                </a>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
