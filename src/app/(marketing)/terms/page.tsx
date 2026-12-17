import Link from "next/link";
import { MovingFrame } from "@/components/ui/MovingFrame";

export default function TermsPage() {
  return (
    <section className="min-h-[calc(100svh-8rem)] bg-[#090a0c] py-28 text-[#f5f3ef] sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex min-h-11 items-center text-xs font-medium uppercase tracking-[0.18em] text-[#d8c3a5] transition-colors hover:text-[#f5f3ef]"
        >
          ← Back to home
        </Link>

        <MovingFrame
          tone="dark"
          tilt3d={false}
          showBeam={false}
          showBrackets
          innerClassName="bg-[#14171b]/70 p-7 sm:p-10"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-[#d8c3a5]">
            Terms
          </p>
          <h1 className="text-4xl text-[#f5f3ef] sm:text-5xl">Terms of Use</h1>
          <p className="mt-5 rounded-xl border border-[#d8c3a5]/30 bg-[#d8c3a5]/10 px-4 py-3 text-sm text-[#d8c3a5]">
            Draft: to be reviewed by legal counsel before launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-[#a6a6a6]">
            <div>
              <h2 className="text-2xl text-[#f5f3ef]">Use of this website</h2>
              <p className="mt-2">
                This draft sets out expected acceptable use of CloudBridge website content and contact
                channels.
              </p>
            </div>
            <div>
              <h2 className="text-2xl text-[#f5f3ef]">Intellectual property</h2>
              <p className="mt-2">
                All text, design, and materials are provided for informational purposes and remain
                subject to applicable intellectual property protections.
              </p>
            </div>
            <div>
              <h2 className="text-2xl text-[#f5f3ef]">Limitation and changes</h2>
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
