"use client";

import Link from "next/link";
import { CheckCircle, Globe2, Lock, RadioTower, Settings, ShieldCheck, Zap } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import NewsletterSection from "@/components/NewsletterSection";

const reasons = [
  { icon: Lock, title: "We Only Work With What We Know", body: "AI is not an add on vertical for us. It is the operating center of the company." },
  { icon: Settings, title: "We Think Like Operators", body: "We understand delivery pressure, team dynamics and the reality behind production AI." },
  { icon: Zap, title: "We Move Fast Without Cutting Corners", body: "Speed matters, but every match still earns its place through disciplined evaluation." },
  { icon: CheckCircle, title: "We Stay Accountable", body: "Our work does not end when a profile starts. We manage continuity and performance." }
];

const dna = [
  { icon: ShieldCheck, title: "Born from Enterprise AI", body: "Built by teams that have delivered AI work inside complex organizations." },
  { icon: Globe2, title: "Remote First by Design", body: "Structured for distributed collaboration, timezone coverage and clear communication." },
  { icon: RadioTower, title: "Quality Over Volume", body: "We would rather introduce one serious match than flood you with resumes." }
];

export default function About() {
  return (
    <>
      <AnimatedSection className="bg-white pt-28 pb-20 sm:pt-32 lg:pt-36">
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="section-label">ABOUT US</p>
          <h1 className="section-heading">We exist to close the AI talent gap.</h1>
          <p className="section-copy mx-auto max-w-3xl">
            We have been inside enterprise AI long enough to know that the bottleneck is almost
            never the idea. It is always the people.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-[120px] font-bold leading-none text-brand">“</p>
            <p className="-mt-10 text-2xl font-medium leading-10 text-black">
              TDI Staffs was created for companies that know AI matters, know speed matters and
              know traditional hiring is too slow for the moment they are in. We combine enterprise
              AI experience with a managed staff augmentation model so clients can access serious
              talent without building a recruiting, payroll or management operation around every role.
            </p>
          </div>
          <svg viewBox="0 0 520 420" className="h-auto w-full">
            <rect x="76" y="66" width="368" height="288" rx="36" fill="#F7F8FA" />
            <path d="M145 210H258M258 210L342 138M258 210L360 282M258 210L203 132M258 210L192 292" stroke="#0A1628" strokeWidth="2" strokeLinecap="round" />
            {[145, 258, 342, 360, 203, 192].map((x, index) => {
              const y = [210, 210, 138, 282, 132, 292][index];
              return (
                <circle
                  key={x}
                  cx={x}
                  cy={y}
                  r={index === 1 ? 24 : 16}
                  fill={index === 1 ? "#0A1628" : "#FFFFFF"}
                  stroke="#0A1628"
                  strokeWidth="2"
                />
              );
            })}
          </svg>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-brand p-9 text-white shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Mission</p>
            <p className="mt-8 text-2xl font-semibold leading-10">
              To make elite AI talent as accessible as a SaaS subscription. Fast to activate, easy
              to manage and genuinely impactful from day one.
            </p>
          </div>
          <div className="rounded-2xl border border-brand bg-white p-9 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Vision</p>
            <p className="mt-8 text-2xl font-semibold leading-10 text-black">
              A world where any company with a great product idea has the AI firepower to build it
              without the traditional barriers of geography, hiring timelines or budget bloat.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-subtle">
        <div className="container-px">
          <div className="max-w-3xl">
            <p className="section-label">WHY CLIENTS RELY ON US</p>
            <h2 className="section-heading">We earn it every engagement</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reasons.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm"
              >
                <item.icon className="h-7 w-7 text-brand" />
                <h3 className="mt-6 text-xl font-bold text-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="hero-network section-y bg-white">
        <div className="container-px">
          <div className="max-w-3xl">
            <p className="section-label">FOUNDERS TALK</p>
            <h2 className="section-heading">Built by people who lived the problem</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              ["TA", "TDI Founder", "Founder", "We built TDI Staffs because the best AI work was being delayed by hiring mechanics, not ambition."],
              ["AI", "AI Delivery Lead", "Partner", "Clients need people who can think, build and communicate in production. That is the bar."]
            ].map(([initials, name, title, quote]) => (
              <div
                key={name}
                className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-subtle text-xl font-bold text-brand">
                  {initials}
                </div>
                <h3 className="mt-6 text-xl font-bold text-black">{name}</h3>
                <p className="mt-1 text-sm font-semibold text-secondary">{title}</p>
                <p className="mt-6 text-lg italic leading-8 text-secondary">“{quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-brand text-white">
        <div className="container-px grid gap-6 md:grid-cols-3">
          {dna.map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-8"
            >
              <item.icon className="h-7 w-7 text-white" />
              <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">{item.body}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-white py-20 text-center">
        <div className="container-px">
          <h2 className="text-3xl font-bold leading-tight text-black sm:text-5xl">
            Build with the AI team you should already have
          </h2>
          <Link href="/schedule-a-call" className="button-shimmer mt-8 inline-flex rounded-full bg-brand px-8 py-4 text-sm font-semibold text-white">
            Schedule a Quick Call
          </Link>
        </div>
      </AnimatedSection>

      <NewsletterSection />
    </>
  );
}
