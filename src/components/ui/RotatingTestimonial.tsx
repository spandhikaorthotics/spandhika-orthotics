"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/testimonials";

const ROTATE_MS = 5 * 60 * 1000; // 5 minutes

/**
 * A single clinician quote that changes on every page load (random pick)
 * and then advances to the next one every 5 minutes.
 *
 * The pick happens after mount so server and client markup match; the quote
 * stays invisible until then to avoid a flash of the wrong one.
 */
export default function RotatingTestimonial() {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    // Random pick per page load (deferred a tick so the first paint matches the server).
    const first = window.setTimeout(() => {
      setIndex(Math.floor(Math.random() * testimonials.length));
    }, 0);
    const id = window.setInterval(() => {
      setIndex((i) => ((i ?? 0) + 1) % testimonials.length);
    }, ROTATE_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const t = testimonials[index ?? 0];

  return (
    <blockquote
      aria-live="polite"
      className="mx-auto mt-6 min-h-[132px] max-w-3xl border-t border-border pt-6 text-center"
    >
      <div
        key={index ?? "pending"}
        className={`transition-opacity duration-700 ${index === null ? "opacity-0" : "rt-fade-in"}`}
      >
        <p className="text-[17px] font-medium leading-relaxed text-primary">
          &ldquo;{t.quote}&rdquo;
        </p>
        <cite className="mt-3 block text-sm not-italic text-muted-foreground">
          {t.name}
          {t.role && <> &middot; {t.role}</>}
        </cite>
      </div>
    </blockquote>
  );
}
