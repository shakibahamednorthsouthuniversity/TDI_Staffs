"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart3, CalendarDays, Clock3, MessagesSquare } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import NewsletterSection from "@/components/NewsletterSection";

const process = [
  ["01", "Discovery Call", "We clarify your roadmap, technical gaps, delivery cadence and the exact level of ownership you need."],
  ["02", "Talent Matching", "We shortlist available professionals already vetted for your capability, seniority and timezone requirements."],
  ["03", "Intro and Technical Interview", "You meet the strongest match, validate fit and get direct answers from the person who will do the work."],
  ["04", "Onboarding and Integration", "We handle contracting, kickoff structure and working agreements so the specialist can join cleanly."],
  ["05", "Delivery and Reporting", "You get direct collaboration plus structured visibility into progress, blockers and outcomes."],
  ["06", "Scale or Transition", "Increase capacity, extend the engagement or transition knowledge when the business need changes."]
];

const engageWays = [
  ["01", "Individual Specialist", "A dedicated AI professional joins your team to own a defined capability or workstream."],
  ["02", "Squad Augmentation", "A coordinated group of AI, data and product specialists plugs into a broader delivery mission."],
  ["03", "Project Sprint", "A focused team moves a time bound build, prototype or automation initiative from brief to delivery."]
];

const transparency = [
  { icon: MessagesSquare, title: "Daily", body: "Direct working communication with the specialist embedded in your team rhythm." },
  { icon: CalendarDays, title: "Weekly", body: "Clear delivery check-ins covering progress, blockers and priorities." },
  { icon: BarChart3, title: "Bi weekly", body: "Management visibility into performance, fit and operational health." },
  { icon: Clock3, title: "Monthly", body: "Engagement review with scaling, continuity and roadmap recommendations." }
];

export default function HowWeWork() {
  return (
    <>
      <AnimatedSection className="bg-white pt-28 pb-20 sm:pt-32 lg:pt-36">
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="section-label">HOW WE WORK</p>
          <h1 className="section-heading">Less process. More progress.</h1>
          <p className="section-copy mx-auto max-w-3xl">
            Everything from the first call to daily delivery is designed to feel invisible to you.
            Smooth, structured and completely managed from our side.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px grid gap-6 md:grid-cols-2">
          {[ 
            ["Full Time Dedicated", "A senior AI professional works with your team full time, joins your rituals and takes ownership of an ongoing product or engineering track."],
            ["Flexible Engagement", "A calibrated engagement for focused initiatives, changing workloads or teams that need proven AI capability without a permanent hire."]
          ].map(([title, body]) => (
            <div
              key={title}
              className="rounded-2xl border border-black/10 border-t-brand bg-white p-8 shadow-soft"
            >
              <h2 className="text-2xl font-bold text-black">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-secondary">{body}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-subtle">
        <div className="container-px">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-label">THE PROCESS</p>
            <h2 className="section-heading">Six steps from hello to hands on</h2>
          </div>
          <div className="relative mx-auto mt-16 max-w-5xl">
            <motion.div
              className="absolute left-6 top-0 h-full w-px origin-top bg-brand md:left-1/2"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
            <div className="space-y-10">
              {process.map(([number, title, body], index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative grid gap-6 pl-20 md:grid-cols-2 md:pl-0 ${
                    index % 2 === 0 ? "" : "md:[&>div:first-child]:col-start-2"
                  }`}
                >
                  <div className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm">
                    <span className="absolute left-0 top-7 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-white md:left-1/2 md:-translate-x-1/2">
                      {number}
                    </span>
                    <h3 className="text-xl font-bold text-black">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-secondary">{body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px">
          <div className="max-w-3xl">
            <p className="section-label">THREE WAYS TO ENGAGE</p>
            <h2 className="section-heading">Built around how you actually work</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engageWays.map(([number, title, body]) => (
              <div
                key={title}
                className="rounded-2xl border border-black/10 bg-white p-8 shadow-sm"
              >
                <p className="text-4xl font-bold text-brand">{number}</p>
                <h3 className="mt-8 text-xl font-bold text-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-brand">
        <div className="container-px">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-white/60">TRANSPARENCY</p>
          <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            You are always in the loop
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {transparency.map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl p-7"
              >
                <item.icon className="h-7 w-7 text-white" />
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-white py-20 text-center">
        <div className="container-px">
          <h2 className="text-3xl font-bold leading-tight text-black sm:text-5xl">
            Ready to see how fast this actually moves?
          </h2>
          <Link
            href="/schedule-a-call"
            className="button-shimmer mt-8 inline-flex rounded-full bg-brand px-8 py-4 text-sm font-semibold text-white shadow-lg"
          >
            Schedule a Quick Call
          </Link>
        </div>
      </AnimatedSection>

      <NewsletterSection />
    </>
  );
}
