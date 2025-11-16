import { testimonials } from "../data/testimonials";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
            Loved by builders
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Teams use Agentic to accelerate shipping without losing control.
          </h2>
        </div>
        <div className="text-sm text-slate-400">
          <span className="text-2xl font-semibold text-white">
            {testimonials.reduce((sum, testimonial) => sum + testimonial.teams, 0)}+
          </span>{" "}
          teams onboarded this quarter
        </div>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="flex h-full flex-col rounded-3xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur transition hover:border-brand-400/60"
          >
            <blockquote className="flex-1 text-base text-slate-200">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-between text-sm text-slate-400">
              <div>
                <p className="font-medium text-white">{testimonial.name}</p>
                <p>{testimonial.role}</p>
              </div>
              <span className="rounded-full border border-slate-700 px-4 py-1 text-xs uppercase tracking-[0.2em] text-brand-200">
                {testimonial.company}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
