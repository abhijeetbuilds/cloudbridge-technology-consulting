import { RevealOnScroll } from "@/components/sections/RevealOnScroll";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { SHOW_PLANNED } from "@/config/site";
import { trainingContent } from "@/data/training";

export function TrainingSection() {
  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      data-nav-theme="light"
      className="scroll-mt-28 border-y border-[rgba(20,17,13,0.10)] bg-bg py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.65fr)] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">
              Capability building
            </p>
            <HeadingReveal>
              <h2 id="training-heading" className="text-4xl text-text sm:text-5xl lg:text-6xl">
                {trainingContent.heading}
              </h2>
            </HeadingReveal>
          </div>
          <p className="max-w-xl text-sm leading-7 text-text-soft lg:pb-1">
            {trainingContent.intro}
          </p>
        </div>

        <div className="mt-16 border-t border-[rgba(20,17,13,0.10)]">
          {trainingContent.tracks.map((track, index) => (
            <RevealOnScroll key={track.name} delayMs={index * 50}>
              <article className="grid grid-cols-1 gap-5 border-b border-[rgba(20,17,13,0.10)] py-8 lg:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1.2fr)] lg:py-10">
                <span className="font-serif text-xl text-accent">0{index + 1}</span>
                <h3 className="text-3xl leading-tight text-text">{track.name}</h3>
                <p className="text-xs leading-6 text-text-soft">
                  <span className="block font-medium uppercase tracking-[0.12em] text-text">
                    Audience
                  </span>
                  {track.audience}
                </p>
                <p className="text-sm leading-7 text-text-soft">{track.outcome}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Programs</p>
            <div className="mt-6 divide-y divide-[rgba(20,17,13,0.10)] border-y border-[rgba(20,17,13,0.10)]">
              {trainingContent.programs.map((program) => (
                <div key={program.name} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <h3 className="font-serif text-2xl text-text">{program.name}</h3>
                  <p className="text-sm text-text-soft sm:text-right">{program.format}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:border-l lg:border-[rgba(20,17,13,0.10)] lg:pl-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Delivered as
            </p>
            <ul className="mt-6 space-y-4">
              {trainingContent.deliveredAs.map((item) => (
                <li key={item} className="border-b border-[rgba(20,17,13,0.10)] pb-4 text-sm leading-7 text-text-soft">
                  {item}
                </li>
              ))}
            </ul>

            {SHOW_PLANNED ? (
              <div className="mt-10">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
                  Planned
                </p>
                <ul className="mt-5 space-y-4">
                  {trainingContent.planned.map((item) => (
                    <li key={item.name} className="text-sm leading-7 text-text-soft">
                      <span className="mr-2 rounded-full border border-accent/30 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-accent">
                        Planned
                      </span>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <a
              href="#contact"
              className="mt-10 inline-flex rounded-sm text-sm font-medium text-accent transition-colors hover:text-text"
            >
              Book a free consultation →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
