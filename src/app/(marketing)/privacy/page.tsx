import Link from "next/link";
import { MovingFrame } from "@/components/ui/MovingFrame";

export default function PrivacyPage() {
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
            Privacy
          </p>
          <h1 className="text-4xl text-[#f5f3ef] sm:text-5xl">Privacy Policy</h1>
          <p className="mt-5 rounded-xl border border-[#d8c3a5]/30 bg-[#d8c3a5]/10 px-4 py-3 text-sm text-[#d8c3a5]">
            Draft: to be reviewed by legal counsel before launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-[#a6a6a6]">
            <div>
              <h2 className="text-2xl text-[#f5f3ef]">Information we collect</h2>
              <p className="mt-2">
                This draft policy describes how CloudBridge may collect contact and inquiry information
                submitted through this website.
              </p>
            </div>
            <div>
              <h2 className="text-2xl text-[#f5f3ef]">How information may be used</h2>
              <p className="mt-2">
                Information may be used to respond to requests, assess project fit, and provide
                service-related communication.
              </p>
            </div>
            <div>
              <h2 className="text-2xl text-[#f5f3ef]">Retention and security</h2>
              <p className="mt-2">
                Data retention periods and security controls are under legal and operational review and
                will be finalized before launch.
              </p>
            </div>
          </div>
        </MovingFrame>
      </div>
    </section>
  );
}
