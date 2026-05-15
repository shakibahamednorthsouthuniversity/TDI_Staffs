"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart2, Compass, Cpu, GitBranch, Layers, MessageSquare } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import CountUpStat from "@/components/CountUpStat";
import NewsletterSection from "@/components/NewsletterSection";

const disciplines = [
  { icon: Cpu, title: "AI and ML Engineers", body: "Model development, deployment pipelines, evaluation systems and production machine learning." },
  { icon: MessageSquare, title: "LLM and Prompt Engineers", body: "LLM applications, prompt systems, retrieval flows, agents and evaluation loops." },
  { icon: BarChart2, title: "Data Scientists", body: "Forecasting, experimentation, analytics, modeling and decision support built for action." },
  { icon: Layers, title: "AI Solutions Architects", body: "Technical architecture that connects models, data, products and enterprise systems." },
  { icon: GitBranch, title: "Automation and Workflow Specialists", body: "Internal automation, AI assisted operations and workflow redesign for scale." },
  { icon: Compass, title: "AI Product Managers", body: "AI roadmap ownership, discovery, delivery alignment and measurable product outcomes." }
];

const vetting = [
  ["01", "Technical Screen", "We validate core skills, tooling fluency and ability to reason through production tradeoffs."],
  ["02", "Architecture Review", "Candidates walk through systems they have built, operated or meaningfully improved."],
  ["03", "Communication and Collaboration Assessment", "We test clarity, ownership, async habits and ability to work inside client teams."],
  ["04", "Background and Reference Verification", "We confirm work history, delivery reputation and professional reliability."]
];

const staticStats = [
  ["Mid+", "Mid to Senior Level across Every Profile"],
  ["Prod", "Production Experienced Talent Only"],
  ["Global", "Global Timezone Coverage"]
];

export default function TeamCapabilities() {
  return (
    <>
      <AnimatedSection className="bg-white pt-28 pb-20 sm:pt-32 lg:pt-36">
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="section-label">OUR TEAM</p>
          <h1 className="section-heading">Built for one thing: AI</h1>
          <p className="section-copy mx-auto max-w-3xl">
            Every professional in our network has been evaluated on real world production experience.
            Not just credentials.
          </p>
        </div>
      </AnimatedSection>

      <section className="bg-brand py-16 text-white sm:py-20">
        <div className="container-px grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <CountUpStat value={100} suffix="+" label="Active Professionals in Network" />
          <CountUpStat value={12} suffix="+" label="AI Disciplines Covered" delay={0.1} />
          {staticStats.map(([value, label], index) => (
            <motion.div
              key={value}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group text-center"
            >
              <div className="text-4xl font-bold leading-none text-white sm:text-5xl lg:text-[56px]">
                {value}
              </div>
              <p className="mx-auto mt-4 max-w-52 text-sm leading-6 text-white/70 sm:text-base">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px">
          <div className="max-w-3xl">
            <p className="section-label">DISCIPLINES</p>
            <h2 className="section-heading">Deep expertise across every AI layer.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm hover:border-brand hover:shadow-soft"
              >
                <item.icon className="h-8 w-8 text-brand" />
                <h3 className="mt-7 text-xl font-bold text-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-subtle">
        <div className="container-px">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">THE VETTING PROCESS</p>
            <h2 className="section-heading">Every profile is earned not assumed</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {vetting.map(([number, title, body]) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-8 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {number}
                </div>
                <h3 className="mt-7 text-xl font-bold text-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px grid gap-10 lg:grid-cols-2 lg:items-center">
          <h2 className="text-4xl font-bold leading-tight text-black sm:text-5xl">
            When you brief us, we move.
          </h2>
          <p className="text-lg leading-8 text-secondary">
            We keep active visibility into availability, skill depth and engagement timing so the
            right professional can be introduced quickly. Most clients see qualified matches within
            48 hours and can begin onboarding within 5 business days.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-brand py-20 text-center text-white">
        <div className="container-px">
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">Need AI capability now?</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Tell us the role, outcome or bottleneck. We will show you who can help.
          </p>
          <Link href="/schedule-a-call" className="button-shimmer mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand">
            Schedule a Quick Call
          </Link>
        </div>
      </AnimatedSection>

      <NewsletterSection />
    </>
  );
}
