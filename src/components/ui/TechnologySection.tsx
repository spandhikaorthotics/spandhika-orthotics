"use client";

/**
 * "What Saarthi measures" — ported from the Lovable design preview
 * (src/components/TechnologySection.tsx in the Lovable project).
 *
 * Lovable used framer-motion for the small looping animations; here they are
 * plain CSS keyframes (see the "spx-" block in globals.css) so no extra
 * dependency is needed. Layout, copy and numbers match the preview.
 */

import { type CSSProperties, type ReactNode } from "react";
import { useSessionState } from "@/lib/use-session-state";
import {
  Activity,
  AlertCircle,
  ChevronDown,
  Gauge,
  Ruler,
  ShieldAlert,
  Timer,
  TrendingUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Visuals                                                             */
/* ------------------------------------------------------------------ */

const INSOLE_PATH =
  "M80 6c34 0 58 26 62 62 4 34-8 60-12 92-4 33 6 52 4 88-2 46-24 76-54 76s-52-30-54-76c-2-36 8-55 4-88C26 128 14 102 18 68 22 32 46 6 80 6z";

function InsoleShape({ children }: { children?: ReactNode }) {
  return (
    <svg viewBox="0 0 160 380" className="spx-float h-full w-auto">
      <defs>
        <linearGradient id="spx-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1F7F6" />
          <stop offset="100%" stopColor="#DDE9E7" />
        </linearGradient>
        <clipPath id="spx-clip">
          <path d={INSOLE_PATH} />
        </clipPath>
      </defs>
      <path d={INSOLE_PATH} fill="url(#spx-body)" stroke="rgba(15,107,99,0.35)" strokeWidth="1.2" />
      <g clipPath="url(#spx-clip)">{children}</g>
    </svg>
  );
}

function SensorDots() {
  const dots: { x: number; y: number }[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 4; c++) {
      dots.push({ x: 46 + c * 23, y: 40 + r * 42 });
    }
  }
  return (
    <g>
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r="2.4"
          fill="rgba(15,107,99,0.45)"
          className="spx-pulse"
          style={{ animationDelay: `${(i % 12) * 0.18}s` }}
        />
      ))}
    </g>
  );
}

/** Progress bar that grows from 0 to `pct` once when shown. */
function GrowBar({ pct }: { pct: number }) {
  return (
    <div className="spx-bar mt-2">
      <span className="spx-grow" style={{ width: `${pct}%` }} />
    </div>
  );
}

function PressureVisual() {
  return (
    <div className="flex h-full items-center justify-center gap-8 px-6 py-8">
      <div className="relative h-[320px]">
        <InsoleShape>
          <g className="spx-breathe">
            <ellipse cx="80" cy="318" rx="58" ry="52" fill="rgba(232,90,60,0.55)" />
            <ellipse cx="80" cy="318" rx="34" ry="30" fill="rgba(240,140,60,0.6)" />
            <ellipse cx="76" cy="185" rx="52" ry="60" fill="rgba(95,184,172,0.4)" />
            <ellipse cx="82" cy="80" rx="58" ry="46" fill="rgba(226,190,70,0.5)" />
            <ellipse cx="96" cy="72" rx="26" ry="24" fill="rgba(240,150,60,0.55)" />
          </g>
          <SensorDots />
        </InsoleShape>
        <span className="spx-tag absolute -left-2 top-2">PRESSURE MAP</span>
        <span className="spx-tag absolute -right-4 bottom-10">32 SENSOR ARRAY</span>
      </div>

      <div className="spx-card w-[170px]">
        <p className="spx-mono mb-3 text-[10px]">PRESSURE LOAD</p>
        {(
          [
            ["Heel", "42%", 42],
            ["Midfoot", "21%", 21],
            ["Forefoot", "37%", 37],
          ] as const
        ).map(([label, val, pct]) => (
          <div key={label} className="mb-3">
            <div className="flex justify-between text-[11px]">
              <span className="spx-dim">{label}</span>
              <span className="spx-accent font-medium">{val}</span>
            </div>
            <div className="spx-bar mt-1.5">
              <span style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CadenceVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6 py-8">
      <div className="spx-card w-full max-w-[440px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="spx-mono text-[10px]">CADENCE</p>
            <p className="mt-2 text-4xl font-light leading-none text-foreground">
              112
              <span className="spx-dim ml-2 text-sm">steps / min</span>
            </p>
          </div>
          <span className="spx-pill">STEADY</span>
        </div>

        <div className="mt-5 flex h-16 items-end gap-1.5">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="spx-cadence flex-1 rounded-sm"
              style={{
                background: i % 2 ? "rgba(15,107,99,0.35)" : "#0F6B63",
                animationDelay: `${i * 0.075}s`,
              }}
            />
          ))}
        </div>
        <div className="spx-mono mt-2 flex justify-between text-[10px]">
          <span>LEFT</span>
          <span>RHYTHM CONSISTENCY 96%</span>
          <span>RIGHT</span>
        </div>
      </div>

      <div className="grid w-full max-w-[440px] grid-cols-3 gap-3">
        {[
          ["Step time", "0.54 s"],
          ["Swing", "38%"],
          ["Stance", "62%"],
        ].map(([l, v]) => (
          <div key={l} className="spx-card">
            <p className="spx-dim text-[10px]">{l}</p>
            <p className="spx-accent mt-1 text-lg font-light">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepStrideVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6 py-8">
      <div className="spx-card w-full max-w-[460px]">
        <p className="spx-mono mb-4 text-[10px]">STEP &amp; STRIDE LENGTH</p>
        <svg viewBox="0 0 320 120" className="w-full">
          <line x1="0" y1="100" x2="320" y2="100" stroke="rgba(15,107,99,0.25)" strokeWidth="1" />
          {[30, 110, 190, 270].map((x, i) => (
            <g key={x} className="spx-footstep" style={{ animationDelay: `${i * 0.45}s` }}>
              <ellipse
                cx={x}
                cy={i % 2 ? 82 : 100}
                rx="13"
                ry="19"
                fill={i % 2 ? "rgba(15,107,99,0.35)" : "#0F6B63"}
              />
            </g>
          ))}
          <line
            x1="30"
            y1="30"
            x2="110"
            y2="30"
            stroke="#0F6B63"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            className="spx-blink"
          />
          <line
            x1="30"
            y1="14"
            x2="190"
            y2="14"
            stroke="rgba(15,107,99,0.6)"
            strokeWidth="1.4"
            className="spx-blink"
            style={{ animationDelay: "0.5s" }}
          />
          <text x="60" y="26" fontSize="9" fill="#0F6B63">
            STEP
          </text>
          <text x="98" y="10" fontSize="9" fill="#0F6B63">
            STRIDE
          </text>
        </svg>
      </div>

      <div className="grid w-full max-w-[460px] grid-cols-2 gap-3">
        {(
          [
            ["Step length", "0.61 m", 61],
            ["Stride length", "1.22 m", 88],
          ] as const
        ).map(([l, v, p]) => (
          <div key={l} className="spx-card">
            <p className="spx-dim text-[10px]">{l}</p>
            <p className="spx-accent mt-1 text-xl font-light">{v}</p>
            <GrowBar pct={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

function BalanceVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6 py-8">
      <div className="spx-card w-full max-w-[440px]">
        <div className="mb-4 flex items-center justify-between">
          <p className="spx-mono text-[10px]">CENTRE OF PRESSURE SWAY</p>
          <span className="spx-pill">BALANCED</span>
        </div>
        <div className="relative mx-auto h-[170px] w-[170px]">
          {[1, 0.68, 0.36].map((s, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 rounded-full border"
              style={{
                width: `${s * 100}%`,
                height: `${s * 100}%`,
                transform: "translate(-50%,-50%)",
                borderColor: "rgba(15,107,99,0.28)",
              }}
            />
          ))}
          <span
            className="spx-sway absolute left-1/2 top-1/2 h-3 w-3 rounded-full"
            style={{ background: "#0F6B63", marginLeft: -6, marginTop: -6 }}
          />
        </div>
      </div>

      <div className="grid w-full max-w-[440px] grid-cols-2 gap-3">
        {(
          [
            ["Left load", "49%", 49],
            ["Right load", "51%", 51],
          ] as const
        ).map(([l, v, p]) => (
          <div key={l} className="spx-card">
            <p className="spx-dim text-[10px]">{l}</p>
            <p className="spx-accent mt-1 text-xl font-light">{v}</p>
            <GrowBar pct={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

function FallRiskVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 px-6 py-8">
      <div className="spx-card w-full max-w-[440px]">
        <p className="spx-mono text-[10px]">FALL RISK INDEX</p>
        <div className="mt-3 flex items-end gap-4">
          <p className="text-6xl font-light leading-none text-foreground">24</p>
          <span className="spx-pill mb-2">LOW RISK</span>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[rgba(15,107,99,0.12)]">
          <div
            className="spx-grow h-full rounded-full"
            style={{ width: "24%", background: "linear-gradient(90deg,#3EA69A,#E2BE46,#E05C4B)" }}
          />
        </div>
        <div className="spx-mono mt-2 flex justify-between text-[10px]">
          <span>LOW</span>
          <span>MODERATE</span>
          <span>HIGH</span>
        </div>
      </div>

      <div className="grid w-full max-w-[440px] grid-cols-3 gap-3">
        {(
          [
            ["Stability", "87%", 87],
            ["Symmetry", "91%", 91],
            ["Variability", "12%", 12],
          ] as const
        ).map(([l, v, p]) => (
          <div key={l} className="spx-card">
            <p className="spx-dim text-[10px]">{l}</p>
            <p className="spx-accent mt-1 text-lg font-light">{v}</p>
            <GrowBar pct={p} />
          </div>
        ))}
      </div>

      <div className="spx-card flex w-full max-w-[440px] items-center gap-3">
        <AlertCircle className="h-4 w-4 shrink-0" style={{ color: "#B08A12" }} aria-hidden="true" />
        <div>
          <p className="text-[12px] text-foreground">Early warning alerts</p>
          <p className="spx-mono text-[10px]">FLAGGED BEFORE A FALL HAPPENS</p>
        </div>
      </div>
    </div>
  );
}

function InsightsVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-6 py-8">
      <div className="spx-card">
        <div className="flex items-end justify-between">
          <div>
            <p className="spx-mono text-[10px]">GAIT INSIGHTS</p>
            <p className="mt-2 text-5xl font-light leading-none text-foreground">68</p>
          </div>
          <span className="spx-pill">MODERATE</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {(
          [
            ["Pressure Balance", "82%", 82],
            ["Gait Symmetry", "91%", 91],
            ["Walking Stability", "87%", 87],
          ] as const
        ).map(([l, v, p]) => (
          <div key={l} className="spx-card">
            <p className="spx-dim text-[10px]">{l}</p>
            <p className="spx-accent mt-1 text-xl font-light">{v}</p>
            <div className="spx-bar mt-2">
              <span style={{ width: `${p}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="spx-card">
        <p className="spx-mono mb-1 text-[10px]">7-DAY TREND</p>
        <svg viewBox="0 0 320 70" className="w-full">
          <path
            d="M0 52 L53 44 L106 48 L159 30 L212 36 L265 20 L320 26"
            fill="none"
            stroke="#0F6B63"
            strokeWidth="1.8"
            className="spx-draw"
          />
        </svg>
      </div>

      <div className="spx-card flex items-center gap-3">
        <AlertCircle className="h-4 w-4 shrink-0" style={{ color: "#B08A12" }} aria-hidden="true" />
        <div>
          <p className="text-[12px] text-foreground">Pressure asymmetry detected</p>
          <p className="spx-mono text-[10px]">REVIEW RECOMMENDED</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const FEATURES = [
  {
    id: "pressure",
    n: "01",
    Icon: Activity,
    title: "Pressure Sensing",
    desc: "32 embedded pressure sensors map how your foot loads the ground — from heel strike to toe-off — revealing pressure distribution with every step.",
    Visual: PressureVisual,
  },
  {
    id: "cadence",
    n: "02",
    Icon: Timer,
    title: "Cadence",
    desc: "Steps per minute, measured continuously — showing how steady and rhythmic your walking pace stays through the day.",
    Visual: CadenceVisual,
  },
  {
    id: "stride",
    n: "03",
    Icon: Ruler,
    title: "Step & Stride Length",
    desc: "How far each foot travels with every step and full stride — a clear signal of confidence, mobility and recovery progress.",
    Visual: StepStrideVisual,
  },
  {
    id: "balance",
    n: "04",
    Icon: Gauge,
    title: "Balance",
    desc: "Left-to-right load sharing and centre-of-pressure sway, revealing how evenly and steadily you stand and move.",
    Visual: BalanceVisual,
  },
  {
    id: "fall-risk",
    n: "05",
    Icon: ShieldAlert,
    title: "Fall Risk",
    desc: "Stability, symmetry and step variability combine into a single fall-risk index, flagging changes early.",
    Visual: FallRiskVisual,
  },
  {
    id: "insights",
    n: "06",
    Icon: TrendingUp,
    title: "Gait Insights",
    desc: "Raw pressure and movement data becomes a readable picture of gait — helping identify unusual patterns and changes over time.",
    Visual: InsightsVisual,
  },
];

export default function TechnologySection() {
  const [active, setActive] = useSessionState("measures-item", 0);
  const Visual = FEATURES[active].Visual;

  return (
    <section id="tech" className="spx-tech">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-10 lg:py-20">
        <p className="spx-mono text-[11px]" style={{ letterSpacing: "0.28em" } as CSSProperties}>
          WHAT SAARTHI MEASURES
        </p>
        <h1 className="spx-display mt-4 text-[32px] leading-[1.12] tracking-tight sm:text-[40px] lg:text-[46px]">
          Data from every step, <span style={{ color: "#0F6B63" }}>made simple.</span>
        </h1>
        <p className="spx-dim mt-4 max-w-[560px] text-[15px] leading-relaxed sm:text-base">
          SAARTHI reads pressure, motion, balance, and rhythm inside a thin everyday insole — turning real-world
          walking into clear insights anyone can understand.
        </p>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Visual */}
          <div className="spx-stage order-1 lg:order-2">
            <span className="spx-glow" aria-hidden="true" />
            <div className="spx-panel">
              <div className="spx-head">
                <span className="flex items-center gap-1.5">
                  <i style={{ background: "#E05C4B" }} />
                  <i style={{ background: "#E2BE46" }} />
                  <i style={{ background: "#0F6B63" }} />
                </span>
                <span className="spx-mono text-[10px]">SPANDHIKA / GAIT MONITOR</span>
                <span className="ml-auto flex items-center gap-2">
                  <em className="spx-dot" />
                  <span className="spx-mono text-[10px]">CONNECTED</span>
                </span>
              </div>
              <div key={active} className="spx-swap h-[calc(100%-46px)]">
                <Visual />
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div className="order-2 lg:order-1">
            {FEATURES.map((f, i) => {
              const isOpen = i === active;
              return (
                <div key={f.id} className={`spx-item ${isOpen ? "is-active" : ""}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`spx-panel-${f.id}`}
                    onClick={() => setActive(i)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center gap-4 py-4 text-left"
                  >
                    <span className="spx-mono text-[11px]">{f.n}</span>
                    <span className="spx-ico">
                      <f.Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="spx-title flex-1 text-[16px] font-medium md:text-[17px]">{f.title}</span>
                    <ChevronDown className="spx-chev h-4 w-4" aria-hidden="true" />
                  </button>
                  <div id={`spx-panel-${f.id}`} className="spx-collapse" role="region">
                    <div className="overflow-hidden">
                      <p className="spx-dim max-w-[460px] pb-5 pl-[62px] text-[14px] leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
