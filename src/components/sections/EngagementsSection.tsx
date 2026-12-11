import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { engagements } from "@/data/engagements";

export function EngagementsSection() {
  return (
    <section
      id="engagements"
      aria-labelledby="engagements-heading"
      data-nav-theme="light"
      className="bg-bg-alt py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">
            Engagements
          </p>
          <HeadingReveal>
            <h2 id="engagements-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">
              How we engage
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-16 border-t border-[rgba(20,17,13,0.10)]">
          {engagements.map((engagement, index) => (
            <RevealOnScroll key={engagement.name} delayMs={index * 80}>
              <article
                className="group grid grid-cols-1 gap-8 border-b border-[rgba(20,17,13,0.10)] py-10 md:grid-cols-[4rem_minmax(0,0.85fr)_minmax(0,1.15fr)] lg:py-14"
              >
                <span className="font-serif text-3xl text-accent">0{index + 1}</span>
                <div>
                  <h3 className="text-3xl leading-tight text-text sm:text-4xl">{engagement.name}</h3>
                  <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-accent">
                    {engagement.duration}
                  </p>
                </div>
                <div>
                  <ul className="space-y-3">
                    {engagement.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 border-b border-[rgba(20,17,13,0.08)] pb-3 text-sm leading-6 text-text-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex rounded-sm text-sm font-medium text-accent transition-colors hover:text-text"
                  >
                    Talk to us →
                  </a>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
