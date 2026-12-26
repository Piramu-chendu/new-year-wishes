import type { CSSProperties } from "react";

interface SparkleConfig {
  id: string;
  top: string;
  left: string;
  size: number;
  kind: "star" | "dot";
  color: string;
  opacity: number;
  floatDuration: string;
  twinkleDuration: string;
  delay: string;
  driftX: string;
  driftY: string;
  desktopOnly?: boolean;
}

/**
 * Curated champagne-gold and muted golden-beige sparkles distributed
 * naturally across open background areas. No waves, fireworks, or large shapes.
 */
const SPARKLES: readonly SparkleConfig[] = [
  // Visible across mobile, tablet, and desktop (calm balanced density)
  {
    id: "s01",
    top: "8%",
    left: "30%",
    size: 14,
    kind: "star",
    color: "#B89B62",
    opacity: 0.85,
    floatDuration: "9s",
    twinkleDuration: "3.8s",
    delay: "-1.2s",
    driftX: "6px",
    driftY: "-14px",
  },
  {
    id: "s02",
    top: "14%",
    left: "86%",
    size: 16,
    kind: "star",
    color: "#C5A059",
    opacity: 0.88,
    floatDuration: "11s",
    twinkleDuration: "4.4s",
    delay: "-3.5s",
    driftX: "-8px",
    driftY: "-16px",
  },
  {
    id: "s03",
    top: "21%",
    left: "10%",
    size: 6,
    kind: "dot",
    color: "#C9B28B",
    opacity: 0.82,
    floatDuration: "8.5s",
    twinkleDuration: "3.2s",
    delay: "-2.1s",
    driftX: "5px",
    driftY: "-12px",
  },
  {
    id: "s04",
    top: "30%",
    left: "92%",
    size: 5,
    kind: "dot",
    color: "#B89B62",
    opacity: 0.8,
    floatDuration: "10s",
    twinkleDuration: "3.6s",
    delay: "-5.0s",
    driftX: "-6px",
    driftY: "-14px",
  },
  {
    id: "s05",
    top: "44%",
    left: "6%",
    size: 13,
    kind: "star",
    color: "#C9B28B",
    opacity: 0.78,
    floatDuration: "12s",
    twinkleDuration: "4.8s",
    delay: "-6.3s",
    driftX: "7px",
    driftY: "-15px",
  },
  {
    id: "s06",
    top: "58%",
    left: "94%",
    size: 12,
    kind: "star",
    color: "#B89B62",
    opacity: 0.82,
    floatDuration: "10.5s",
    twinkleDuration: "4.1s",
    delay: "-0.7s",
    driftX: "-6px",
    driftY: "-13px",
  },
  {
    id: "s07",
    top: "76%",
    left: "8%",
    size: 6,
    kind: "dot",
    color: "#C5A059",
    opacity: 0.82,
    floatDuration: "9.5s",
    twinkleDuration: "3.4s",
    delay: "-4.4s",
    driftX: "6px",
    driftY: "-14px",
  },
  {
    id: "s08",
    top: "86%",
    left: "84%",
    size: 15,
    kind: "star",
    color: "#C5A059",
    opacity: 0.8,
    floatDuration: "11.5s",
    twinkleDuration: "4.5s",
    delay: "-7.2s",
    driftX: "-7px",
    driftY: "-16px",
  },
  {
    id: "s09",
    top: "91%",
    left: "36%",
    size: 11,
    kind: "star",
    color: "#B89B62",
    opacity: 0.76,
    floatDuration: "13s",
    twinkleDuration: "4.9s",
    delay: "-2.8s",
    driftX: "5px",
    driftY: "-12px",
  },
  {
    id: "s10",
    top: "18%",
    left: "60%",
    size: 5,
    kind: "dot",
    color: "#D4C19E",
    opacity: 0.88,
    floatDuration: "8.8s",
    twinkleDuration: "3.1s",
    delay: "-1.6s",
    driftX: "4px",
    driftY: "-11px",
  },
  {
    id: "s11",
    top: "68%",
    left: "88%",
    size: 5,
    kind: "dot",
    color: "#C9B28B",
    opacity: 0.78,
    floatDuration: "9.8s",
    twinkleDuration: "3.7s",
    delay: "-5.8s",
    driftX: "-5px",
    driftY: "-12px",
  },
  {
    id: "s12",
    top: "84%",
    left: "18%",
    size: 13,
    kind: "star",
    color: "#D4C19E",
    opacity: 0.84,
    floatDuration: "10.8s",
    twinkleDuration: "4.3s",
    delay: "-3.9s",
    driftX: "6px",
    driftY: "-15px",
  },

  // Additional sparkles filling empty desktop & tablet margins
  {
    id: "s13",
    top: "11%",
    left: "45%",
    size: 18,
    kind: "star",
    color: "#C5A059",
    opacity: 0.86,
    floatDuration: "12.5s",
    twinkleDuration: "4.6s",
    delay: "-0.4s",
    driftX: "7px",
    driftY: "-16px",
    desktopOnly: true,
  },
  {
    id: "s14",
    top: "16%",
    left: "54%",
    size: 6,
    kind: "dot",
    color: "#B89B62",
    opacity: 0.78,
    floatDuration: "9.2s",
    twinkleDuration: "3.5s",
    delay: "-6.1s",
    driftX: "-6px",
    driftY: "-13px",
    desktopOnly: true,
  },
  {
    id: "s15",
    top: "26%",
    left: "49%",
    size: 14,
    kind: "star",
    color: "#B89B62",
    opacity: 0.8,
    floatDuration: "11.2s",
    twinkleDuration: "4.2s",
    delay: "-2.9s",
    driftX: "8px",
    driftY: "-15px",
    desktopOnly: true,
  },
  {
    id: "s16",
    top: "38%",
    left: "52%",
    size: 5,
    kind: "dot",
    color: "#C5A059",
    opacity: 0.84,
    floatDuration: "8.4s",
    twinkleDuration: "3.3s",
    delay: "-4.7s",
    driftX: "-5px",
    driftY: "-12px",
    desktopOnly: true,
  },
  {
    id: "s17",
    top: "52%",
    left: "47%",
    size: 16,
    kind: "star",
    color: "#C9B28B",
    opacity: 0.82,
    floatDuration: "12.8s",
    twinkleDuration: "5.0s",
    delay: "-8.2s",
    driftX: "6px",
    driftY: "-17px",
    desktopOnly: true,
  },
  {
    id: "s18",
    top: "66%",
    left: "51%",
    size: 6,
    kind: "dot",
    color: "#D4C19E",
    opacity: 0.86,
    floatDuration: "10.2s",
    twinkleDuration: "3.9s",
    delay: "-1.9s",
    driftX: "-7px",
    driftY: "-14px",
    desktopOnly: true,
  },
  {
    id: "s19",
    top: "79%",
    left: "46%",
    size: 15,
    kind: "star",
    color: "#B89B62",
    opacity: 0.84,
    floatDuration: "11.6s",
    twinkleDuration: "4.4s",
    delay: "-5.3s",
    driftX: "8px",
    driftY: "-16px",
    desktopOnly: true,
  },
  {
    id: "s20",
    top: "89%",
    left: "58%",
    size: 6,
    kind: "dot",
    color: "#C5A059",
    opacity: 0.82,
    floatDuration: "9.4s",
    twinkleDuration: "3.6s",
    delay: "-3.1s",
    driftX: "-5px",
    driftY: "-12px",
    desktopOnly: true,
  },
  {
    id: "s21",
    top: "13%",
    left: "70%",
    size: 13,
    kind: "star",
    color: "#C9B28B",
    opacity: 0.8,
    floatDuration: "10.6s",
    twinkleDuration: "4.0s",
    delay: "-7.4s",
    driftX: "6px",
    driftY: "-13px",
    desktopOnly: true,
  },
  {
    id: "s22",
    top: "23%",
    left: "21%",
    size: 12,
    kind: "star",
    color: "#C5A059",
    opacity: 0.78,
    floatDuration: "11.8s",
    twinkleDuration: "4.7s",
    delay: "-4.1s",
    driftX: "5px",
    driftY: "-14px",
    desktopOnly: true,
  },
  {
    id: "s23",
    top: "19%",
    left: "39%",
    size: 4,
    kind: "dot",
    color: "#B89B62",
    opacity: 0.78,
    floatDuration: "9.0s",
    twinkleDuration: "3.0s",
    delay: "-2.4s",
    driftX: "-4px",
    driftY: "-11px",
    desktopOnly: true,
  },
  {
    id: "s24",
    top: "39%",
    left: "95%",
    size: 14,
    kind: "star",
    color: "#D4C19E",
    opacity: 0.82,
    floatDuration: "12.2s",
    twinkleDuration: "4.5s",
    delay: "-6.6s",
    driftX: "-7px",
    driftY: "-15px",
    desktopOnly: true,
  },
  {
    id: "s25",
    top: "62%",
    left: "5%",
    size: 15,
    kind: "star",
    color: "#B89B62",
    opacity: 0.8,
    floatDuration: "10.9s",
    twinkleDuration: "4.2s",
    delay: "-1.1s",
    driftX: "7px",
    driftY: "-16px",
    desktopOnly: true,
  },
  {
    id: "s26",
    top: "86%",
    left: "70%",
    size: 12,
    kind: "star",
    color: "#C5A059",
    opacity: 0.8,
    floatDuration: "11.4s",
    twinkleDuration: "4.3s",
    delay: "-8.5s",
    driftX: "-6px",
    driftY: "-13px",
    desktopOnly: true,
  },
  {
    id: "s27",
    top: "92%",
    left: "48%",
    size: 5,
    kind: "dot",
    color: "#C9B28B",
    opacity: 0.78,
    floatDuration: "9.6s",
    twinkleDuration: "3.4s",
    delay: "-3.7s",
    driftX: "5px",
    driftY: "-11px",
    desktopOnly: true,
  },
  {
    id: "s28",
    top: "49%",
    left: "43%",
    size: 4,
    kind: "dot",
    color: "#B89B62",
    opacity: 0.76,
    floatDuration: "8.7s",
    twinkleDuration: "3.2s",
    delay: "-5.5s",
    driftX: "-4px",
    driftY: "-12px",
    desktopOnly: true,
  },
  {
    id: "s29",
    top: "74%",
    left: "41%",
    size: 5,
    kind: "dot",
    color: "#D4C19E",
    opacity: 0.84,
    floatDuration: "10.1s",
    twinkleDuration: "3.8s",
    delay: "-0.9s",
    driftX: "6px",
    driftY: "-13px",
    desktopOnly: true,
  },
  {
    id: "s30",
    top: "30%",
    left: "6%",
    size: 4,
    kind: "dot",
    color: "#C5A059",
    opacity: 0.8,
    floatDuration: "9.3s",
    twinkleDuration: "3.5s",
    delay: "-7.0s",
    driftX: "5px",
    driftY: "-12px",
    desktopOnly: true,
  },
];

function CornerMark({ className }: { className: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M1 19V1H19" stroke="currentColor" strokeWidth="0.95" />
      <path
        d="M5 5H8.5M5 5V8.5"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

function SparkleStar({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="block"
    >
      <path
        d="M10 0.8L11.8 8.2L19.2 10L11.8 11.8L10 19.2L8.2 11.8L0.8 10L8.2 8.2L10 0.8Z"
        fill={color}
        fillOpacity="0.92"
      />
    </svg>
  );
}

/**
 * Refined stationery backdrop with subtle vignette, outer decorative border,
 * and floating/twinkling champagne-gold sparkles only.
 */
export function NewYearBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Very soft warm vignette keeping the ivory paper luminous */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(241, 237, 229, 0.52) 0%, rgba(236, 233, 223, 0) 68%, rgba(48, 42, 38, 0.035) 100%)",
        }}
      />

      {/* Decorative outer stationery frame */}
      <div className="absolute inset-3 border border-border/90 sm:inset-5 md:inset-6 lg:inset-7">
        <CornerMark className="absolute -left-px -top-px text-accent/70" />
        <CornerMark className="absolute -right-px -top-px rotate-90 text-accent/70" />
        <CornerMark className="absolute -bottom-px -right-px rotate-180 text-accent/70" />
        <CornerMark className="absolute -bottom-px -left-px -rotate-90 text-accent/70" />
      </div>

      {/* Floating & twinkling golden sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {SPARKLES.map((s) => {
          const floatStyle = {
            top: s.top,
            left: s.left,
            "--drift-x": s.driftX,
            "--drift-y": s.driftY,
            "--float-duration": s.floatDuration,
            "--float-delay": s.delay,
          } as CSSProperties;

          const twinkleStyle = {
            "--sparkle-opacity": String(s.opacity),
            "--twinkle-duration": s.twinkleDuration,
            "--twinkle-delay": s.delay,
          } as CSSProperties;

          return (
            <span
              key={s.id}
              style={floatStyle}
              className={`ny-sparkle-float absolute ${
                s.desktopOnly ? "hidden md:block" : "block"
              }`}
            >
              <span
                style={twinkleStyle}
                className="ny-sparkle-twinkle block"
              >
                {s.kind === "star" ? (
                  <span
                    className="block"
                    style={{
                      filter: "drop-shadow(0 0 6px rgba(197, 160, 89, 0.58))",
                    }}
                  >
                    <SparkleStar size={s.size} color={s.color} />
                  </span>
                ) : (
                  <span
                    className="block rounded-full"
                    style={{
                      width: `${s.size}px`,
                      height: `${s.size}px`,
                      backgroundColor: s.color,
                      boxShadow: "0 0 8px rgba(197, 160, 89, 0.72)",
                    }}
                  />
                )}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
