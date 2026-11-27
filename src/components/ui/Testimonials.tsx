import type { CSSProperties } from "react";
import { Quote } from "lucide-react";
import { montserrat } from "@/lib/fonts";
import { testimonials, type Testimonial } from "@/lib/testimonials";


function initials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.)\s*/, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function Card({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col rounded-2xl bg-background p-6 ring-1 ring-border/60 transition-shadow duration-300 hover:shadow-lg sm:w-[380px]">
      <Quote className="h-7 w-7 text-primary/25" aria-hidden="true" />
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
          {initials(t.name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-primary">{t.name}</span>
          {t.role && (
            <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{t.role}</span>
          )}
        </span>
        <a
          href={t.linkedin}
          target="_blank"
          rel="noreferrer"
          tabIndex={hidden ? -1 : undefined}
          aria-label={`${t.name} on LinkedIn`}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-primary ring-1 ring-border/60 transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <LinkedInIcon className="h-[18px] w-[18px]" />
        </a>
      </div>
    </article>
  );
}

/**
 * One infinitely scrolling row. The list is rendered twice and the track is
 * translated by -50%, so the loop is seamless. The copy is hidden from
 * assistive tech and from the keyboard.
 */
function MarqueeRow({
  items,
  reverse = false,
  duration,
}: {
  items: Testimonial[];
  reverse?: boolean;
  duration: string;
}) {
  return (
    <div className="tm-marquee">
      <div
        className="tm-marquee-track"
        data-reverse={reverse || undefined}
        style={{ "--tm-dur": duration } as CSSProperties}
      >
        <ul className="tm-marquee-group">
          {items.map((t, i) => (
            <li key={`${t.name}-${i}`} className="flex">
              <Card t={t} />
            </li>
          ))}
        </ul>
        <ul className="tm-marquee-group tm-marquee-copy" aria-hidden="true">
          {items.map((t, i) => (
            <li key={`${t.name}-${i}-copy`} className="flex">
              <Card t={t} hidden />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-label="Clinician testimonials"
      className={`${montserrat.className} lv-theme scroll-mt-24 py-16 lg:py-20`}
      style={{ backgroundColor: "var(--secondary)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="lv-label">From the clinic</p>
        <h2 className="lv-title mt-3">What clinicians are saying</h2>
        <p className="lv-copy mt-4 max-w-3xl">
          Real responses from clinicians who see the value of continuous, everyday gait data.
        </p>
      </div>

      <div className="mt-10">
        <MarqueeRow items={testimonials} duration="140s" />
      </div>
    </section>
  );
}
