import { Feature, features } from "../data/features";

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article className="group rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur transition hover:border-brand-400/60 hover:shadow-[0_20px_45px_-25px_rgba(56,189,248,0.55)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-400/40">
        <feature.icon className="h-6 w-6" />
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white">{feature.title}</h3>
      <p className="mt-4 text-sm leading-6 text-slate-300">{feature.description}</p>
      <ul className="mt-6 space-y-2 text-sm text-slate-400">
        {feature.highlights.map((highlight) => (
          <li key={highlight} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            {highlight}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function FeatureGrid() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
          Core pillars
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          Everything you need to craft a trustworthy AI companion.
        </h2>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  );
}
