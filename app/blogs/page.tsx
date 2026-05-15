"use client";

import AnimatedSection from "@/components/AnimatedSection";
import BlogCard from "@/components/BlogCard";
import NewsletterSection from "@/components/NewsletterSection";

const posts = [
  {
    category: "AI Hiring",
    title: "Why Your AI Hire Is Taking So Long and What to Do About It",
    description: "The hidden bottlenecks behind senior AI hiring and how managed augmentation compresses the path to contribution."
  },
  {
    category: "Team Strategy",
    title: "Staff Augmentation vs Full Time Hiring: The Real Tradeoffs in 2025",
    description: "A practical look at cost, speed, ownership and when each model makes sense for AI teams."
  },
  {
    category: "AI Hiring",
    title: "What Makes an LLM Engineer Actually Senior Level",
    description: "Beyond prompts and demos, senior LLM engineers understand evaluation, architecture, reliability and product constraints."
  },
  {
    category: "Operations",
    title: "How to Onboard a Remote AI Professional Without Losing Three Weeks",
    description: "The rituals, access patterns and working agreements that make remote AI talent productive quickly."
  },
  {
    category: "Finance",
    title: "The Hidden Cost of In House AI Teams Most CFOs Miss",
    description: "Salaries are only the opening line. Management, tooling, attrition and time to value shape the real cost."
  },
  {
    category: "Product",
    title: "Building With AI vs Building AI: Why the Distinction Matters for Your Hiring",
    description: "Different goals require different profiles. The wrong distinction can slow hiring and weaken delivery."
  }
];

export default function Blogs() {
  return (
    <>
      <AnimatedSection className="bg-white pt-28 pb-20 sm:pt-32 lg:pt-36">
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="section-label">INSIGHTS</p>
          <h1 className="section-heading">
            Thinking out loud on AI teams and what is actually working
          </h1>
          <p className="section-copy mx-auto max-w-3xl">
            No listicles, no fluff. Just real perspective from people who build and place AI
            talent every day.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-y bg-white">
        <div className="container-px grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <BlogCard key={post.title} {...post} delay={index * 0.08} />
          ))}
        </div>
      </AnimatedSection>

      <NewsletterSection />
    </>
  );
}
