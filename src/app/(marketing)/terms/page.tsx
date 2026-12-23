import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";

export default function TermsPage() {
  return (
    <section className="min-h-[calc(100svh-8rem)] bg-[#eceff8] py-28 text-[#0f1736] sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.18em] text-[#1e185c] transition-colors hover:text-[#4b6eff]"
        >
          ← Back to home
        </Link>

        <MovingFrame
          tone="light"
          tilt3d={false}
          showBeam={false}
          showBrackets
          innerClassName="bg-white p-7 sm:p-10"
        >
          <Badge variant="indigo">Terms</Badge>
          <h1 className="mt-4 text-4xl font-semibold text-[#0f1736] sm:text-5xl">Terms of Use</h1>
          <p className="mt-5 rounded-xl border border-[#4b6eff]/25 bg-[#eef2ff] px-4 py-3 text-sm font-medium text-[#1e185c]">
            Draft: to be reviewed by legal counsel before launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-[#4a5574]">
            <div>
              <h2 className="text-xl font-semibold text-[#0f1736]">Use of this website</h2>
              <p className="mt-2">
                This draft sets out expected acceptable use of CloudBridge website content and contact
                channels.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#0f1736]">Intellectual property</h2>
              <p className="mt-2">
                All text, design, and materials are provided for informational purposes and remain
                subject to applicable intellectual property protections.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#0f1736]">Limitation and changes</h2>
              <p className="mt-2">
                Final legal terms, liability limits, and governing law clauses will be confirmed during
                counsel review before public launch.
              </p>
            </div>
          </div>
        </MovingFrame>
      </div>
    </section>
  );
}
