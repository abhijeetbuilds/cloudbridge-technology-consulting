import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { BlurFade } from "@/components/effects/BlurFade";
import { HeadingReveal } from "@/components/sections/HeadingReveal";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { leadership } from "@/data/leadership";

export function AboutSection() {
  if (!leadership) {
    return null;
  }

  const photoPath = path.join(process.cwd(), "public", leadership.photo.replace(/^\/+/, ""));
  const hasPhoto = Boolean(leadership.photo) && fs.existsSync(photoPath);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-nav-theme="light"
      className="scroll-mt-28 bg-[#faf9f7] py-28 sm:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7a5f2e]">
            About
          </p>
          <HeadingReveal>
            <h2 id="about-heading" className="text-5xl leading-[0.98] text-[#14110d] [text-wrap:balance] sm:text-6xl lg:text-7xl">
              The people behind CloudBridge
            </h2>
          </HeadingReveal>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(20rem,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
          <BlurFade className="mx-auto w-full max-w-[340px] lg:max-w-none">
            <div className="relative p-3 sm:p-4">
              {/* Offset architectural depth frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-[1.5rem] border border-[#7a5f2e]/25 bg-[#f2efe9]"
              />
              <MovingFrame
                tone="light"
                tilt3d
                maxTilt={3.5}
                showBeam={false}
                showBrackets
                spotlight
                frameLabel="LEADERSHIP"
                className="relative aspect-[4/5] w-full"
                innerClassName="bg-white"
              >
                {hasPhoto ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={leadership.photo}
                      alt="Portrait of Nikki Majernik, CEO of CloudBridge Technology Consulting"
                      fill
                      sizes="(max-width: 1023px) 320px, (max-width: 1280px) 38vw, 480px"
                      loading="lazy"
                      priority={false}
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label="Portrait placeholder for Nikki Majernik"
                    className="flex h-full w-full items-center justify-center font-serif text-6xl text-[#7a5f2e]"
                  >
                    NM
                  </div>
                )}
              </MovingFrame>
            </div>
          </BlurFade>

          <BlurFade delay={0.08}>
            <div className="flex items-start justify-between gap-5 border-t border-[rgba(20,17,13,0.12)] pt-7">
              <div>
                <h3 className="text-5xl text-[#14110d] sm:text-6xl">{leadership.name}</h3>
                <p className="mt-3 text-xs font-medium uppercase leading-6 tracking-[0.18em] text-[#7a5f2e]">
                  {leadership.role}
                </p>
              </div>

              {leadership.linkedin ? (
                <a
                  href={leadership.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${leadership.name} on LinkedIn`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(20,17,13,0.14)] bg-white text-[#7a5f2e] transition-colors hover:border-[#7a5f2e]/60"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.5 8.25H3.25V21H6.5V8.25ZM4.875 3A1.875 1.875 0 1 0 4.875 6.75 1.875 1.875 0 0 0 4.875 3ZM21 13.687c0-3.833-2.045-5.687-4.773-5.687-2.2 0-3.184 1.212-3.727 2.062V8.25H9.25V21H12.5v-6.31c0-1.664.316-3.273 2.377-3.273 2.035 0 2.06 1.904 2.06 3.38V21H21v-7.313Z" />
                  </svg>
                </a>
              ) : null}
            </div>

            <div className="mt-9 max-w-[60ch] space-y-6 text-base leading-[1.8] text-[#5a5249]">
              {leadership.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-10 border-l-2 border-[#7a5f2e] pl-6 font-serif text-3xl leading-[1.15] text-[#14110d] sm:text-4xl">
              {leadership.mission}
            </blockquote>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
