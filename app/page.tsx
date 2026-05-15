"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Clock,
  DollarSign,
  Eye,
  Quote,
  Repeat,
  Search,
  ShieldCheck,
  Star,
  Zap
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import CountUpStat from "@/components/CountUpStat";
import NewsletterSection from "@/components/NewsletterSection";

const companies = ["Syncoria", "Tech Matters", "Bangladesh Army", "Grameenphone", "Unilever", "University of Toronto"];

const problemCards = [
  {
    icon: Search,
    title: "Great AI talent is scarce",
    body: "The best engineers are not on job boards. They are already working somewhere great.",
    detail: "We keep active visibility into vetted AI professionals who are ready for managed client work."
  },
  {
    icon: Clock,
    title: "Hiring takes months you do not have",
    body: "Interviews, offers, contracts, onboarding. The clock keeps ticking while your roadmap waits.",
    detail: "Our matching flow compresses screening, shortlist and kickoff into a practical 48 to 72 hour path."
  },
  {
    icon: DollarSign,
    title: "In house AI teams are expensive",
    body: "Salaries, benefits, equipment, management overhead. It all adds up fast before a single line of code is written.",
    detail: "You get senior capability without adding recruitment, payroll and long term HR overhead."
  }
];

const benefits = [
  { icon: BadgeCheck, title: "No Recruitment Fees", body: "A clean monthly model with no surprise placement costs." },
  { icon: ShieldCheck, title: "No HR Overhead", body: "Contracts, payroll and management stay with TDI Staffs." },
  { icon: Zap, title: "Instant Access", body: "Start with available senior talent while competitors interview." },
  { icon: Star, title: "Senior Only Talent", body: "Profiles are vetted for production judgment and ownership." },
  { icon: Repeat, title: "Flexible Engagement", body: "Scale up, adjust or extend based on the work ahead." },
  { icon: Eye, title: "Total Transparency", body: "Clear reporting, direct collaboration and no black boxes." }
];

const steps = [
  {
    title: "Tell Us What You Need",
    body: "We map the capability, timezone, seniority and delivery rhythm that fits your team."
  },
  {
    title: "We Match Within 48 Hours",
    body: "You review qualified profiles already screened for technical and communication fit."
  },
  {
    title: "They Join Your Team",
    body: "Your specialist starts contributing with TDI managing the operational layer."
  }
];

export default function Home() {
  return (
    <>
      <section className="hero-network relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-white">
        <div className="absolute inset-0 animate-gridDrift opacity-100" />
        <div className="container-px relative py-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-5xl text-[40px] font-bold leading-[1.05] tracking-normal text-black sm:text-6xl lg:text-[72px]"
          >
            Your AI team ready in <span className="text-brand">days</span> not months
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-7 max-w-2xl text-lg font-normal leading-8 text-secondary sm:text-xl"
          >
            We embed battle tested AI professionals directly into your team so you can ship
            faster, scale smarter and never get slowed down by hiring timelines again
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <Link
              href="/schedule-a-call"
              className="button-shimmer inline-flex animate-pulseRing items-center justify-center rounded-full bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg"
            >
              Schedule a Quick Call
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-black/10 bg-white py-12">
        <div className="container-px">
          <h1 className="mx-auto max-w-4xl text-center text-3xl font-bold leading-tight text-black sm:text-4xl">
            Trusted By
          </h1>
        </div>
        <div className="mt-8 flex w-max animate-logoScroll items-center gap-16">
          {[...companies, ...companies].map((company, index) => (
            <span key={`${company}-${index}`} className="text-xl font-semibold text-black/20 sm:text-2xl">
              {company}
            </span>
          ))}
        </div>
      </section>

      <AnimatedSection className="section-y bg-subtle">
        <div className="container-px">
          <div className="max-w-3xl">
            <p className="section-label">THE PROBLEM WE SOLVE</p>
            <h2 className="section-heading">Most companies are losing the AI race before it starts</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {problemCards.map((card) => (
              <div
                key={card.title}
                className="group relative min-h-[370px] overflow-hidden rounded-2xl border border-black/10 bg-white p-8 shadow-soft hover:border-brand-accent hover:shadow-premium"
              >
                <div className="relative z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white group-hover:bg-brand-accent">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-8 text-2xl font-bold text-black">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-secondary">{card.body}</p>
                  <div className="mt-6 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
                    <p className="text-sm font-semibold text-brand">More detail</p>
                    <p className="mt-2 text-sm leading-7 text-secondary">{card.detail}</p>
                  </div>
                </div>
                <div className="absolute inset-x-8 bottom-8 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
                  <div className="flex h-24 items-center justify-center rounded-2xl border border-dashed border-brand-accent/40 bg-[linear-gradient(135deg,#f5f9ff,#eaf2ff)] p-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                    Use relevant image here
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="section-label">THE SMARTER WAY TO BUILD</p>
            <h2 className="text-4xl font-bold leading-tight tracking-normal text-black sm:text-5xl lg:text-6xl">
              We do not recruit for you
              <span className="mt-3 block text-3xl text-brand-accent sm:text-4xl lg:text-5xl">
                We become part of your team
              </span>
            </h2>
            <p className="section-copy">
              TDI Staffs places pre vetted senior AI professionals inside your organisation on a full
              time or flexible basis. You get the talent and we handle everything else.
            </p>
          </div>
          <div className="flex min-h-[360px] items-center justify-center rounded-2xl border border-dashed border-brand-accent/40 bg-[linear-gradient(135deg,#f5f9ff,#ffffff)] p-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Use relevant image here
            </p>
          </div>
        </div>
      </AnimatedSection>

      <section className="bg-brand py-16 text-white sm:py-20">
        <div className="container-px grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <CountUpStat value={100} suffix="+" label="AI Professionals Ready to Deploy" />
          <CountUpStat value={72} suffix=" hrs" label="Average Onboarding Time" delay={0.1} />
          <CountUpStat value={5} suffix="+" label="Industries Served" delay={0.2} />
          <CountUpStat value={100} suffix="%" label="Retained Management from Our Side" delay={0.3} />
        </div>
      </section>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px">
          <div className="max-w-3xl">
            <p className="section-label">WHAT YOU GET</p>
            <h2 className="section-heading">Everything you need. Nothing you do not.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/10 border-t-brand bg-white p-8 shadow-sm hover:shadow-premium"
              >
                <item.icon className="h-7 w-7 text-brand" />
                <h3 className="mt-6 text-xl font-bold text-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-subtle">
        <div className="container-px">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">HOW IT WORKS</p>
            <h2 className="section-heading">From conversation to contribution in 72 hours</h2>
          </div>
          <div className="relative mt-16 grid gap-10 md:grid-cols-3">
            <motion.div
              className="absolute left-[16.6%] right-[16.6%] top-8 hidden origin-left border-t border-dashed border-brand md:block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand text-xl font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-7 text-xl font-bold text-black">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-secondary">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="section-label">CLIENT STORIES</p>
            <h2 className="section-heading">What Clients Talk About Us</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
          {[
            {
              text: "TDI Staffs helped us move from roadmap anxiety to shipped AI features in a single quarter. The specialist felt embedded from week one.",
              name: "VP Product, Enterprise SaaS"
            },
            {
              text: "The speed was impressive, but the management layer was the real difference. We got senior capability without building a recruiting machine.",
              name: "Founder, Automation Platform"
            }
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm"
            >
              <Quote className="h-9 w-9 text-brand" />
              <p className="mt-7 text-xl leading-9 text-black">{item.text}</p>
              <p className="mt-7 text-sm font-semibold text-secondary">{item.name}</p>
            </div>
          ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-brand py-20 text-white sm:py-24">
        <div className="container-px text-center">
          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Your next AI hire should not take three months
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/70">
            Start with a focused conversation and see who could be contributing this week.
          </p>
          <Link
            href="/schedule-a-call"
            className="button-shimmer mt-9 inline-flex animate-pulseRing rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand"
          >
            Schedule a Quick Call
          </Link>
        </div>
      </AnimatedSection>

      <NewsletterSection />
    </>
  );
}
