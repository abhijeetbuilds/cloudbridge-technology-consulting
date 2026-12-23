"use client";

import SplitText from "@/components/SplitText";
import CountUp from "@/components/CountUp";
import { Badge } from "@/components/ui/Badge";
import { siteContent } from "@/data/siteContent";
import { proofHeading, stats, type StatItem } from "@/data/stats";

function ProofStat({
  value,
  label,
  prefix = "",
  suffix = "",
  decimals = 0,
  displayOverride,
}: StatItem) {
  return (
    <div className="text-left">
      <p className="font-display text-5xl font-semibold tracking-tight text-[#0f1736] sm:text-6xl">
        {displayOverride || value === undefined ? (
          `${prefix}${displayOverride ?? ""}${suffix}`
        ) : (
          <CountUp
            to={value}
            from={0}
            duration={1.4}
            prefix={prefix}
            suffix={suffix}
            decimals={decimals}
            separator=","
          />
        )}
      </p>
      <p className="mt-2.5 text-xs font-medium uppercase leading-5 tracking-[0.12em] text-[#4a5574]">
        {label}
      </p>
    </div>
  );
}

export function StatsSection() {
  const visibleStats = stats.filter(
    (stat) =>
      !stat.displayOverride?.includes("[X]") &&
      !stat.note?.toUpperCase().includes("TODO")
  );

  return (
    <section className="bg-[#eceff8] py-12 text-[#0f1736] sm:py-16">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-medium text-[#0f1736] [text-wrap:balance] sm:text-5xl">
            <SplitText
              tag="span"
              text={proofHeading}
              splitType="words"
              effect="rise"
              mask
              delay={45}
              duration={0.68}
              textAlign="center"
            />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4a5574] sm:text-base">
            Connecting senior enterprise architecture, quality engineering, and responsible AI controls.
          </p>
        </div>

        {/* Asymmetric Bento Row 1: Proof Counters + Why CloudBridge */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <div
              data-spotlight
              className="flex h-full flex-col justify-between rounded-2xl border border-[#0f1736]/8 bg-white p-7 shadow-[0_14px_38px_rgba(15,23,54,0.06)] sm:p-9"
            >
              <div>
                <Badge variant="indigo">Proof</Badge>
                <div className="mt-7 grid grid-cols-1 gap-7 divide-y divide-[#e7ebf4] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {visibleStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="pt-5 first:pt-0 sm:px-5 sm:pt-0 sm:first:pl-0 sm:last:pr-0"
                    >
                      <ProofStat {...stat} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div
              data-spotlight
              className="h-full rounded-2xl border border-[#0f1736]/8 bg-white p-7 shadow-[0_14px_38px_rgba(15,23,54,0.06)] sm:p-9"
            >
              <Badge variant="indigo">Why CloudBridge</Badge>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {siteContent.whyUs.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-lg font-semibold text-[#0f1736]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#4a5574]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
