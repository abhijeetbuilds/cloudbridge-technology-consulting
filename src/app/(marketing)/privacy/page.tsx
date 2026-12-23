import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { MovingFrame } from "@/components/ui/MovingFrame";

export default function PrivacyPage() {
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
          <Badge variant="indigo">Privacy</Badge>
          <h1 className="mt-4 text-4xl font-semibold text-[#0f1736] sm:text-5xl">Privacy Policy</h1>
          <p className="mt-5 rounded-xl border border-[#4b6eff]/25 bg-[#eef2ff] px-4 py-3 text-sm font-medium text-[#1e185c]">
            Draft: to be reviewed by legal counsel before launch.
          </p>

          <div className="mt-8 space-y-6 text-sm leading-7 text-[#4a5574]">
            <div>
              <h2 className="text-xl font-semibold text-[#0f1736]">Information we collect</h2>
              <p className="mt-2">
                This draft policy describes how CloudBridge may collect contact and inquiry information
                submitted through this website.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#0f1736]">How information may be used</h2>
              <p className="mt-2">
                Information may be used to respond to requests, assess project fit, and provide
                service-related communication.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#0f1736]">Retention and security</h2>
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
