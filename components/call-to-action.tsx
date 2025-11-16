export function CallToAction() {
  return (
    <section
      id="get-started"
      className="relative mx-auto mb-24 max-w-6xl overflow-hidden rounded-4xl border border-slate-800 bg-gradient-to-r from-brand-500/10 via-brand-500/20 to-brand-500/10 px-6 py-16 text-center text-slate-100 shadow-[0_40px_80px_-60px_rgba(37,99,235,0.8)] lg:px-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,253,255,0.25),transparent_65%)]" />
      <div className="relative mx-auto max-w-3xl space-y-6">
        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Bring your agentic ideas to life today.
        </h2>
        <p className="text-pretty text-base text-slate-200 sm:text-lg">
          Join teams crafting responsible, resilient AI copilots. Ship faster, stay compliant, and
          keep humans in the loop with confidence.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Book a demo
          </a>
          <a
            href="#"
            className="rounded-full border border-slate-200/60 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Start free trial
          </a>
        </div>
      </div>
    </section>
  );
}
