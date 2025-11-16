"use client";

import { SparklesIcon } from "../components/icons";
import { FeatureGrid } from "../components/feature-grid";
import { Testimonials } from "../components/testimonials";
import { CallToAction } from "../components/call-to-action";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.35),transparent_55%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pb-24 pt-32 text-center lg:px-8">
          <div className="mb-6 flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-5 py-2 text-sm text-slate-200 backdrop-blur-md">
            <SparklesIcon className="h-4 w-4 text-brand-400" />
            Experience the future of personal agents
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Build your own agentic companion in minutes.
          </h1>
          <p className="mt-6 max-w-3xl text-balance text-lg text-slate-300 sm:text-xl">
            Agentic helps you craft personalized AI copilots that stay aligned with your goals,
            integrate with your workflows, and adapt alongside you—no complex setup required.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#get-started"
              className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Start building now
            </a>
            <a
              href="#features"
              className="rounded-full border border-transparent bg-slate-800/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-brand-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Explore capabilities
            </a>
          </div>
        </div>
      </header>

        <FeatureGrid />
        <Testimonials />
        <CallToAction />
    </main>
  );
}
