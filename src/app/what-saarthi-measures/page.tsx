import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site/SiteChrome";
import BackLink from "@/components/site/BackLink";
import TechnologySection from "@/components/ui/TechnologySection";

export const metadata: Metadata = {
  title: "What Saarthi Measures — Pressure, Balance & Gait",
  description:
    "See exactly what SAARTHI reads from every step: foot pressure, cadence, step and stride length, balance, and fall risk — explained in plain language.",
  openGraph: {
    title: "What Saarthi Measures | Spandhika Orthotics",
    description:
      "Foot pressure, cadence, stride, balance and fall risk — measured inside a thin everyday insole and shown in plain language.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

/** Layout and copy follow the Lovable design preview of this page. */
export default function WhatSaarthiMeasuresPage() {
  return (
    <SiteShell>
      <TechnologySection />

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-10 lg:py-16">
        <div
          className="waitlist-gradient flex flex-col items-center justify-center rounded-[2rem] px-8 py-12 text-center text-primary-foreground sm:px-10 sm:py-14"
          style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)" }}
        >
          <h2 className="text-[26px] font-semibold leading-[1.15] tracking-tight sm:text-[32px]">
            Ready to feel the difference?
          </h2>
          <p className="mt-4 max-w-md text-base opacity-90">
            Join the waitlist for early access and launch pricing.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/#waitlist"
              className="rounded-xl bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-[0_10px_20px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.35)]"
            >
              Join the waitlist
            </Link>
            <BackLink
              fallbackHref="/"
              className="rounded-xl border border-white/40 px-7 py-3.5 text-sm font-medium transition-colors duration-200 hover:bg-white/10"
            >
              Back to home
            </BackLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
