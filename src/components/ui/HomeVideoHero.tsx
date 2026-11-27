"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { montserrat } from "@/lib/fonts";

/**
 * Full-screen background video hero.
 *
 * - On load only the video is visible. The visitor's first scroll does not
 *   move the page: it is caught and used to fade the heading and buttons in.
 *   After that the page scrolls normally.
 * - Clicking anywhere on the hero (outside the buttons) pauses / resumes the
 *   video. There is no visible play/pause control.
 */
export default function HomeVideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [revealed, setRevealed] = useState(false);
  const revealedRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Reduced motion: no autoplay, no scroll capture; CSS shows the heading straight away.
    if (reducedMotion) return;
    videoRef.current?.play().catch(() => {});

    const GESTURE_GAP_MS = 250; // a pause this long ends one wheel/trackpad gesture
    const MIN_LOCK_MS = 600; // keep the page still at least this long after the reveal
    let lockUntil = 0;
    let wheelIdle = 0;
    let touching = false;
    let touchLocked = false;
    let touchY = 0;

    const reveal = () => {
      if (revealedRef.current) return;
      revealedRef.current = true;
      setRevealed(true);
    };

    // Should this scroll attempt be swallowed (it is the first scroll)?
    const shouldCapture = () => !revealedRef.current && window.scrollY <= 0;

    const onWheel = (e: WheelEvent) => {
      const locked = performance.now() < lockUntil;
      if (e.deltaY > 0 && shouldCapture()) {
        reveal();
        lockUntil = performance.now() + MIN_LOCK_MS;
      } else if (!locked) {
        return;
      }
      // Swallow this event and the rest of the same gesture (trackpad momentum).
      e.preventDefault();
      window.clearTimeout(wheelIdle);
      wheelIdle = window.setTimeout(() => {
        lockUntil = 0;
      }, GESTURE_GAP_MS);
      lockUntil = Math.max(lockUntil, performance.now() + GESTURE_GAP_MS);
    };

    const onTouchStart = (e: TouchEvent) => {
      touching = true;
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touching) return;
      const swipingUp = (e.touches[0]?.clientY ?? 0) < touchY; // finger up = page down
      if (swipingUp && shouldCapture()) {
        reveal();
        touchLocked = true;
      }
      if (touchLocked) e.preventDefault(); // keep still until this touch ends
    };
    const onTouchEnd = () => {
      touching = false;
      touchLocked = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      const scrollKeys = ["ArrowDown", "PageDown", " ", "Spacebar"];
      if (scrollKeys.includes(e.key) && shouldCapture()) {
        e.preventDefault();
        reveal();
      }
    };

    // Anything else that moves the page (scrollbar drag, nav links, reload
    // mid-page) just reveals the heading without blocking.
    const onScroll = () => {
      if (window.scrollY > 0) reveal();
    };
    onScroll();

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(wheelIdle);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <section
      id="top"
      className={`${montserrat.className} home-hero relative isolate cursor-pointer`}
      onClick={togglePlayback}
      // Keyboard users tabbing into the buttons should see them.
      onFocus={() => {
        revealedRef.current = true;
        setRevealed(true);
      }}
      data-revealed={revealed || undefined}
    >
      <div className="home-hero-stage flex items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src="/hero.mp4"
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="hero-shade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

        {/* Content: the wrapper ignores clicks so they reach the section; interactive children opt back in once visible. */}
        <div className="hero-content pointer-events-none mx-auto flex w-full max-w-4xl flex-col items-center px-6 pb-20 pt-28 text-center text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-xs">
            Spandhika Orthotics &middot; Saarthi
          </p>

          <h1 className="mt-5 text-[38px] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[64px]">
            Smart Insights.
            <br />
            From Every Step.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.65] text-white/85 sm:text-[18px]">
            Smart insoles that monitor your feet. Understand your pressure,
            balance and walking in one simple app.
          </p>

          <div className="hero-actions mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#waitlist"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-secondary-container"
            >
              Join the waitlist <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#how"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              See how it works <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
