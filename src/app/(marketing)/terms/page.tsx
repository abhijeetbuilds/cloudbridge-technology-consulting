export default function TermsPage() {
  return (
    <section className="bg-bg py-28 sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-accent">Terms</p>
        <h1 className="text-4xl text-text sm:text-5xl">Terms of Use</h1>
        <p className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
          Draft: to be reviewed by legal counsel before launch.
        </p>

        <div className="prose prose-invert mt-8 max-w-none text-text-soft">
          <h2 className="text-2xl text-text">Use of this website</h2>
          <p>
            This draft sets out expected acceptable use of CloudBridge website content and contact channels.
          </p>
          <h2 className="text-2xl text-text">Intellectual property</h2>
          <p>
            All text, design, and materials are provided for informational purposes and remain subject to
            applicable intellectual property protections.
          </p>
          <h2 className="text-2xl text-text">Limitation and changes</h2>
          <p>
            Final legal terms, liability limits, and governing law clauses will be confirmed during counsel
            review before public launch.
          </p>
        </div>
      </div>
    </section>
  );
}
