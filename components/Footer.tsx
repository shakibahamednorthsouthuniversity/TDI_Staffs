"use client";

import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/team-capabilities", label: "Team Capabilities" },
  { href: "/about", label: "About Us" },
  { href: "/blogs", label: "Insights" },
  { href: "/schedule-a-call", label: "Schedule a Call" }
];

function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <svg width="32" height="32" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect width="34" height="34" rx="10" fill="#061634" />
        <path d="M11.4 8.8 23 11.7 20.1 23.2 8.5 20.3z" fill="white" />
        <path d="M8 9.8c.7-2.8 4.7-3 5.7-.3l-1.9 7.8c-.7 2.8-4.7 3-5.7.3z" fill="#1769FF" />
        <path d="M12.9 10.8 22 13.1 19.7 22.2 10.6 19.9z" fill="#061634" />
      </svg>
      <span className="text-xl font-bold text-brand">
        TDI<span className="text-brand-accent">Staffs</span>
      </span>
    </div>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14.2 8.2h2.5V4.4c-.43-.06-1.9-.18-3.62-.18-3.58 0-6.03 2.25-6.03 6.38v3.57H3v4.24h4.05V24h4.97v-5.59h4.12l.65-4.24h-4.77v-3.15c0-1.22.33-2.82 2.18-2.82Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="container-px py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.75fr_1fr]">
          <div>
            <LogoMark />
            <p className="mt-5 text-lg font-semibold text-black">Your AI Team with Zero HR Burden.</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-secondary">
              We connect companies with vetted AI professionals who can join fast, work inside your
              rhythm and help move production work forward without recruitment, payroll or HR overhead.
            </p>
            <div className="mt-7 flex items-center gap-4">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: XIcon, label: "X" },
                { icon: FacebookIcon, label: "Facebook" },
                { icon: Instagram, label: "Instagram" }
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-secondary hover:border-brand-accent hover:text-brand-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Navigation</p>
            <nav className="mt-6 flex flex-col items-start gap-4">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Start a Conversation</p>
            <p className="mt-6 max-w-md text-sm leading-7 text-secondary">
              Tell us the role, capability or delivery gap. We will show you who can help and how fast they can start.
            </p>
            <div className="mt-6 space-y-3 text-sm text-secondary">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-accent" />
                hello@tdistaffs.com
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-brand-accent" />
                Serving North America, UK, Europe and beyond
              </p>
            </div>
            <Link
              href="/schedule-a-call"
              className="button-shimmer mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white"
            >
              Schedule a Quick Call
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-black/10 pt-8 text-sm text-secondary md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 TDI Staffs All rights reserved. A Concern of The Data Island.</p>
          <div className="flex gap-6">
            <a href="#" className="nav-link">
              Privacy Policy
            </a>
            <a href="#" className="nav-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
