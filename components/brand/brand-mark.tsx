import { useId } from "react";

/*
 * Pulso's logo, ported from the app (src/components/brand-mark.tsx).
 * Same geometry as the iOS icon (public/brand/pulse.svg), on a 1024 canvas.
 */

/** The pulse line, on the 1024 canvas. */
export const PULSE_POINTS =
  "120,600 232,600 280,530 328,600 364,600 432,300 512,760 572,522 616,600 846,600";
/** Center of the dot at the end of the pulse. */
export const PULSE_DOT = { cx: 846, cy: 600 } as const;
/** Length of the pulse line, for stroke-dasharray drawing animations. */
export const PULSE_LENGTH = (() => {
  const pts = PULSE_POINTS.split(" ").map((p) => p.split(",").map(Number));
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  }
  return total;
})();
/** Corner radius of the icon tile (~22% of the side, like iOS icons). */
export const TILE_RADIUS = 228;

/** Bounding box of the pulse on the 1024 canvas, including stroke width and dot halo. */
const GLYPH_BOX = { x: 90, y: 270, width: 836, height: 520 } as const;

function Pulse({ color }: { color: string }) {
  return (
    <>
      <polyline
        points={PULSE_POINTS}
        fill="none"
        stroke={color}
        strokeWidth={60}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={PULSE_DOT.cx} cy={PULSE_DOT.cy} r={80} fill={color} fillOpacity={0.3} />
      <circle cx={PULSE_DOT.cx} cy={PULSE_DOT.cy} r={50} fill={color} />
    </>
  );
}

type BrandMarkProps = {
  /** Side length in px. */
  size: number;
  className?: string;
  /** Accessible name. Pass an empty string when the mark is decorative. */
  label?: string;
};

/** The app icon: white pulse on a purple gradient tile. */
export function BrandMark({ size, className, label = "Pulso" }: BrandMarkProps) {
  const gradientId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-brand-400)" />
          <stop offset="1" stopColor="var(--color-brand-800)" />
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" rx={TILE_RADIUS} fill={`url(#${gradientId})`} />
      <Pulse color="#ffffff" />
    </svg>
  );
}

type PulseGlyphProps = {
  /** Height in px; width follows the glyph's aspect ratio. */
  height: number;
  className?: string;
};

/** The pulse alone, without the tile. Uses the current text color. */
export function PulseGlyph({ height, className }: PulseGlyphProps) {
  const { x, y, width, height: h } = GLYPH_BOX;
  return (
    <svg
      width={(height * width) / h}
      height={height}
      viewBox={`${x} ${y} ${width} ${h}`}
      className={className}
      aria-hidden
    >
      <Pulse color="currentColor" />
    </svg>
  );
}

type BrandLockupProps = {
  /** Height of the pulse in px; the wordmark scales with it. */
  height?: number;
  className?: string;
};

/**
 * The logo: pulse plus the "PULSO" wordmark. Uses the current text color,
 * so set it with a class (the app uses text-primary).
 * The wordmark is italic black (900) by brand design: it is a logo, not UI text.
 */
export function BrandLockup({ height = 24, className }: BrandLockupProps) {
  const k = height / 24;
  return (
    <span
      className={`inline-flex items-center ${className ?? ""}`}
      style={{ gap: 10 * k }}
    >
      <PulseGlyph height={height} />
      <span
        className="font-black italic leading-none"
        style={{ fontSize: 34 * k, letterSpacing: 3.6 * k }}
      >
        PULSO
      </span>
    </span>
  );
}
