"use client";

import Image from "next/image";
import { useSessionState } from "@/lib/use-session-state";
import { Activity, Share2, TrendingUp, type LucideIcon } from "lucide-react";
import { montserrat } from "@/lib/fonts";

const tabs: { label: string; icon: LucideIcon; copy: string; image: string; alt: string }[] = [
  {
    label: "Daily summary",
    icon: Activity,
    copy: "Your pressure, balance and activity, brought together in a clear daily picture.",
    image: "/app/daily-summary.png",
    alt: "SAARTHI app Daily Summary screen showing 8,732 steps, 52:48 walking balance, 38.2 kPa average foot pressure and today's foot pressure map",
  },
  {
    label: "Balance trends",
    icon: TrendingUp,
    copy: "See how your walking changes over time, rather than relying on a single day's snapshot.",
    image: "/app/balance-trends.png",
    alt: "SAARTHI app Balance Trends screen showing a 7-day walking balance chart and foot pressure and step count trends",
  },
  {
    label: "Share insights",
    icon: Share2,
    copy: "Bring your walking history into the conversation with your clinician.",
    image: "/app/share-insights.png",
    alt: "SAARTHI app Share Insights screen with a walking insights report that can be shared as an image, PDF or link",
  },
];

export default function AppPreview() {
  const [active, setActive] = useSessionState("app-preview-tab", 0);

  return (
    <section id="app" className={`${montserrat.className} lv-theme app-band scroll-mt-24 py-16 lg:py-20`}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <p className="lv-label">The Saarthi app</p>
          <h2 className="lv-title mt-3">
            Your steps.
            <br />
            A clearer picture.
          </h2>
          <p className="lv-copy mt-5 max-w-lg">
            Make sense of your everyday walking, without making your day more complicated.
          </p>

          <div className="mt-8 flex flex-col gap-2" role="tablist" aria-label="App views">
            {tabs.map((tab, i) => {
              const Icon = tab.icon;
              const selected = active === i;
              return (
                <button
                  key={tab.label}
                  id={`app-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="app-panel"
                  onClick={() => setActive(i)}
                  className={`inline-flex h-14 cursor-pointer items-center justify-start gap-4 rounded-lg px-4 text-[17px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                    selected ? "bg-[var(--primary-soft)] text-primary" : ""
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p key={active} className="lv-copy lv-swap mt-6 min-h-[5.25em] max-w-lg lg:min-h-0">
            {tabs[active].copy}
          </p>
        </div>

        <div
          id="app-panel"
          role="tabpanel"
          aria-labelledby={`app-tab-${active}`}
          className="flex min-h-[420px] flex-col items-center justify-center"
        >
          {/* All three screens are stacked and crossfaded, so switching tabs is instant. */}
          <div className="relative aspect-[699/1409] w-full max-w-[260px] drop-shadow-[0_30px_40px_rgb(6_20_15/0.28)] sm:max-w-[285px]">
            {tabs.map((tab, i) => (
              <Image
                key={tab.image}
                src={tab.image}
                alt={tab.alt}
                fill
                sizes="(min-width: 640px) 285px, 260px"
                priority={i === 0}
                aria-hidden={active !== i}
                className={`object-contain transition-opacity duration-500 ease-out ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <p className="mt-5 text-sm">Illustrative app preview</p>
        </div>
      </div>
    </section>
  );
}
