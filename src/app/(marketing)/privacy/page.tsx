export default function PrivacyPage() {
  return (
    <section className="bg-bg py-28 sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">Privacy</p>
        <h1 className="text-4xl text-text sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
          Draft: to be reviewed by legal counsel before launch.
        </p>

        <div className="prose prose-invert mt-8 max-w-none text-text-soft">
          <h2 className="text-2xl text-text">Information we collect</h2>
          <p>
            This draft policy describes how CloudBridge may collect contact and inquiry information
            submitted through this website.
          </p>
          <h2 className="text-2xl text-text">How information may be used</h2>
          <p>
            Information may be used to respond to requests, assess project fit, and provide service-related
            communication.
          </p>
          <h2 className="text-2xl text-text">Retention and security</h2>
          <p>
            Data retention periods and security controls are under legal and operational review and will be
            finalized before launch.
          </p>
        </div>
      </div>
    </section>
  );
}
