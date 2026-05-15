"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/how-we-work", label: "How We Work" },
  { href: "/team-capabilities", label: "Team Capabilities" },
  { href: "/about", label: "About Us" },
  { href: "/blogs", label: "Insights" }
];

const mobileLinks = [{ href: "/", label: "Home" }, ...navLinks, { href: "/schedule-a-call", label: "Schedule a Call" }];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="TDI Staffs home">
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="34" height="34" rx="10" fill="#061634" />
        <path d="M11.4 8.8 23 11.7 20.1 23.2 8.5 20.3z" fill="white" />
        <path d="M8 9.8c.7-2.8 4.7-3 5.7-.3l-1.9 7.8c-.7 2.8-4.7 3-5.7.3z" fill="#1769FF" />
        <path d="M12.9 10.8 22 13.1 19.7 22.2 10.6 19.9z" fill="#061634" />
      </svg>
      <span className="text-lg font-bold tracking-normal text-brand sm:text-xl">
        TDI<span className="text-brand-accent">Staffs</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const isScrolledRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const nextIsScrolled = window.scrollY > 8;
      if (nextIsScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 ${
        isScrolled
          ? "border-b border-black/10 bg-white/95 shadow-sm"
          : "border-b border-transparent bg-white"
      }`}
    >
      <div className="container-px flex h-20 items-center justify-between">
        <Logo />

        <div className="ml-auto hidden items-center gap-9 lg:flex">
          <nav className="relative z-10 flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${pathname === link.href ? "nav-link-active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/schedule-a-call"
            className={`button-shimmer rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg ${
              pathname === "/schedule-a-call" ? "ring-2 ring-brand/20" : ""
            }`}
          >
            Schedule a Quick Call
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-brand lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-x-0 top-20 z-40 min-h-[calc(100vh-5rem)] bg-white/98 lg:hidden">
          <nav className="container-px flex flex-col py-10">
            {mobileLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className={`block border-b border-black/10 py-5 text-3xl font-semibold ${
                    pathname === link.href ? "text-brand" : "text-black"
                  }`}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
