"use client";

import { FormEvent, useMemo, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Calendar from "@/components/Calendar";
import NewsletterSection from "@/components/NewsletterSection";

const options = [
  "Hire an Individual AI Specialist",
  "Build a Dedicated AI Squad",
  "Deliver a Time Bound AI Project",
  "Automate Internal Workflows",
  "Scale an Existing AI Team",
  "Not Sure Yet Need Guidance"
];

const countries = [
  { name: "United States", code: "+1" },
  { name: "United Kingdom", code: "+44" },
  { name: "Bangladesh", code: "+880" },
  { name: "United Arab Emirates", code: "+971" },
  { name: "Australia", code: "+61" },
  { name: "Canada", code: "+1" },
  { name: "Germany", code: "+49" },
  { name: "Netherlands", code: "+31" }
];

export default function ScheduleCall() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);
  const [countryName, setCountryName] = useState(countries[0].name);

  const selectedCountry = countries.find((country) => country.name === countryName) ?? countries[0];

  const emailValid = useMemo(() => {
    if (!email) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }, [email]);

  const showError = touched && email.length > 0 && !emailValid;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    if (!emailValid) return;
    setSubmitted(true);
  };

  return (
    <>
      <AnimatedSection className="bg-white pt-28 pb-20 sm:pt-32 lg:pt-36">
        <div className="container-px grid items-start gap-10 lg:grid-cols-[0.9fr_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <p className="section-label">SCHEDULE A CALL</p>
            <h1 className="text-4xl font-bold leading-tight tracking-normal text-black sm:text-5xl lg:text-6xl">
              Let&apos;s find your AI specialist
            </h1>
            <p className="section-copy max-w-xl">
              No sales pitch, no pressure. Just a direct conversation about your team, your goals
              and whether we can actually help.
            </p>
            <div className="mt-8 rounded-2xl border border-brand-accent/20 bg-subtle p-5">
              <p className="text-sm font-semibold text-brand">What happens next</p>
              <p className="mt-2 text-sm leading-7 text-secondary">
                Share your details, choose a preferred slot and we will respond within 8 hours.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl rounded-2xl border border-black/10 bg-white p-5 shadow-premium sm:p-7">
            {submitted ? (
              <div className="py-14 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="h-10 w-10" />
                </div>
                <h2 className="mt-8 text-4xl font-bold text-black">You are all set</h2>
                <p className="mt-4 text-secondary">We will be in touch within 8 hours.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-semibold text-black" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="mt-2 min-h-11 w-full rounded-lg border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-black" htmlFor="email">
                    Work Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onBlur={() => setTouched(true)}
                    required
                    className={`mt-2 min-h-11 w-full rounded-lg border bg-white px-4 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 ${
                      showError ? "border-brand" : "border-black/10"
                    }`}
                  />
                  {showError && (
                    <p className="mt-2 text-sm font-medium text-brand">Enter a valid work email address.</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold text-black" htmlFor="country">
                    Country
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="country"
                      value={countryName}
                      onChange={(event) => setCountryName(event.target.value)}
                      className="min-h-11 w-full appearance-none rounded-lg border border-black/10 bg-white px-4 pr-12 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"
                    >
                      {countries.map((country) => (
                        <option key={country.name} value={country.name}>
                          {country.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-black" htmlFor="phone">
                    Contact Number
                  </label>
                  <div className="mt-2 grid grid-cols-[86px_1fr] overflow-hidden rounded-lg border border-black/10 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10">
                    <span className="flex min-h-11 items-center justify-center border-r border-black/10 bg-subtle text-sm font-semibold text-brand">
                      {selectedCountry.code}
                    </span>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="min-h-11 bg-white px-4 text-sm text-black outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-black" htmlFor="goal">
                    What are you looking to build or scale?
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="goal"
                      required
                      className="min-h-11 w-full appearance-none rounded-lg border border-black/10 bg-white px-4 pr-12 text-sm text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"
                    >
                      <option value="">Select one</option>
                      {options.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-black">Preferred Time Slot</p>
                  <div className="mt-3 rounded-2xl border border-black/10 p-3">
                    <Calendar />
                  </div>
                </div>

                <button
                  type="submit"
                  className="button-shimmer w-full rounded-full bg-brand py-3 text-base font-semibold text-white shadow-lg"
                >
                  Confirm My Slot
                </button>
                <p className="text-center text-xs font-light leading-6 text-secondary">
                  We respond to every booking within 8 hours during business hours. Your information
                  stays with us and is never shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </AnimatedSection>

      <NewsletterSection />
    </>
  );
}
