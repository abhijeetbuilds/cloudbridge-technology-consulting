import fs from "node:fs";
import path from "node:path";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import SplitText from "@/components/SplitText";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";
import { leadership } from "@/data/leadership";
import { siteContent } from "@/data/siteContent";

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
      className="scroll-mt-24 bg-[#eceff8] pb-24 pt-6 text-[#0f1736] sm:pb-28 sm:pt-8"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Split Banner Card */}
        <div>
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#0f1736]/8 bg-white shadow-[0_14px_38px_rgba(15,23,54,0.06)] lg:grid-cols-2 lg:divide-x lg:divide-[#e7ebf4]">
            {/* Left Split: Portrait + Leadership Header + Pull Quote */}
            <div className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <Badge variant="indigo">Leadership</Badge>
                <div className="mt-6 grid grid-cols-1 items-start gap-7 sm:grid-cols-[190px_minmax(0,1fr)]">
                  <MovingFrame
                    tone="light"
                    tilt3d
                    maxTilt={3.2}
                    showBeam={false}
                    showBrackets
                    spotlight
                    className="aspect-[4/5] w-full max-w-[220px]"
                    innerClassName="bg-[#f4f7fc]"
                  >
                    {hasPhoto ? (
                      <div className="relative h-full w-full">
                        <Image
                          src={leadership.photo}
                          alt="Portrait of Nikki Majernik, CEO of CloudBridge Technology Consulting"
                          fill
                          sizes="(max-width: 639px) 220px, 190px"
                          loading="lazy"
                          priority={false}
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        role="img"
                        aria-label="Portrait placeholder for Nikki Majernik"
                        className="flex h-full w-full items-center justify-center font-display text-4xl font-semibold text-[#1e185c]"
                      >
                        NM
                      </div>
                    )}
                  </MovingFrame>

                  <div>
                    <h2 id="about-heading" className="text-3xl font-semibold text-[#0f1736] sm:text-4xl">
                      <SplitText
                        tag="span"
                        text={leadership.name}
                        splitType="words"
                        effect="rise"
                        mask
                        delay={45}
                        duration={0.68}
                      />
                    </h2>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4b6eff]">
                      {leadership.role}
                    </p>
                    <blockquote className="mt-5 border-l-2 border-[#4b6eff] pl-4 text-base font-medium leading-7 text-[#0f1736]">
                      &ldquo;{leadership.mission}&rdquo;
                    </blockquote>
                  </div>
                </div>
              </div>

              {leadership.linkedin ? (
                <div className="mt-6">
                  <a
                    href={leadership.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${leadership.name} on LinkedIn`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e185c] underline underline-offset-4 hover:text-[#4b6eff]"
                  >
                    LinkedIn Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </div>

            {/* Right Split: Bio + CloudBridge Values */}
            <div className="flex flex-col justify-between border-t border-[#e7ebf4] p-7 sm:p-10 lg:border-t-0">
              <div>
                <h3 className="text-xl font-semibold text-[#0f1736]">
                  Turnkey Delivery &amp; Senior Accountability
                </h3>
                <div className="mt-4 space-y-4 text-sm leading-7 text-[#4a5574]">
                  {leadership.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#e7ebf4] pt-6 sm:grid-cols-2">
                  {siteContent.values.map((val) => (
                    <div key={val.title}>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1e185c]">
                        {val.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#4a5574]">{val.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex justify-end">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e185c] underline decoration-[#1e185c]/40 underline-offset-4 transition-colors hover:text-[#4b6eff] hover:decoration-[#4b6eff]"
                >
                  <span>Connect with CloudBridge</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
