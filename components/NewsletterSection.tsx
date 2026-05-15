"use client";

import AnimatedSection from "@/components/AnimatedSection";

export default function NewsletterSection() {
  return (
    <AnimatedSection className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/10" />
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/10" />
      <div className="container-px relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">THE AI TEAM BRIEF</p>
          <h2 className="text-3xl font-bold leading-tight text-black sm:text-5xl">
            Stay ahead of the AI hiring curve
          </h2>
          <p className="section-copy mx-auto max-w-xl">
            Monthly insights on AI hiring, team building and what is actually working.
            Straight to your inbox with no noise.
          </p>
          <form className="mt-9 flex flex-col gap-3 rounded-full border border-black/10 bg-white p-2 shadow-soft sm:flex-row">
            <input
              type="email"
              aria-label="Email address"
              placeholder="Work email"
              className="footer-input min-h-12 flex-1 rounded-full bg-white px-5 text-sm font-medium text-black outline-none placeholder:text-secondary focus:ring-2 focus:ring-brand"
            />
            <button
              type="submit"
              className="button-shimmer min-h-12 rounded-full bg-brand px-7 text-sm font-semibold text-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
