"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/testimonials";

const ROTATE_MS = 10 * 1000; // 10 seconds per quote

/**
 * A single clinician quote that starts on a random one each page load and
 * then moves to the next every 10 seconds, forever: after the last quote it
 * wraps back to the first (like a circular list). Nothing pauses it.
 *
 * All quotes are stacked in the same grid cell, so the box is always as tall
 * as the longest quote and the page below never jumps when the quote changes.
 * The random pick happens after mount so server and client markup match.
 */
export default function RotatingTestimonial() {
  const [index, setIndex] = useState<number | null>(null);
  const count = testimonials.length;

  // Random starting quote (deferred a tick so the first paint matches the server).
  useEffect(() => {
    const id = window.setTimeout(() => setIndex(Math.floor(Math.random() * count)), 0);
    return () => window.clearTimeout(id);
  }, [count]);

  // One steady timer: next = (current + 1) mod count, wrapping forever.
  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => ((i ?? 0) + 1) % count);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [count]);

  return (
    <div className="mx-auto mt-6 max-w-3xl border-t border-border pt-6 text-center">
      <div className="grid">
        {testimonials.map((t, i) => {
          const active = i === index;
          return (
            <blockquote
              key={`${t.name}-${i}`}
              aria-hidden={!active}
              // Pure opacity fade, no movement. Every quote is pinned to the top of
              // the (fixed-height) box so the first line never moves; the old quote
              // fully fades out before the new one fades in, so texts never overlap.
              className={`[grid-area:1/1] self-start transition-opacity motion-reduce:transition-none ${
                active
                  ? "opacity-100 duration-700 delay-[450ms] ease-out"
                  : "pointer-events-none opacity-0 duration-[400ms] ease-in"
              }`}
            >
              <p className="text-[17px] font-medium leading-relaxed text-primary">&ldquo;{t.quote}&rdquo;</p>
              <cite className="mt-3 block text-sm not-italic text-muted-foreground">
                {t.name}
                {t.role && <> &middot; {t.role}</>}
              </cite>
            </blockquote>
          );
        })}
      </div>

    </div>
  );
}
