/**
 * ViviaWordmark — the "VIVIA" wordmark rebuilt as live, animatable SVG instead
 * of a baked image. Monoline letterforms matched to the source art:
 *   V — peak-down chevron
 *   I — single bar
 *   A — peak-up chevron, NO crossbar (the source's stylised "A")
 *
 * Rendered as a horizontal word inside the SVG, then rotated to a vertical spine
 * on the LEFT edge, reading top-to-bottom (V at top). Each letter is its own
 * <g class="vivia-ltr" data-ch> so you can animate them individually (draw-on,
 * stagger, glow, morph, per-letter hover, …).
 *
 * Style hooks: override `--vivia-color`, `--vivia-opacity`, `--vivia-stroke`.
 */

const H_TOP = 15;
const H_BOT = 150;
const HALF = 45; // half glyph width

// even, wide tracking across the 946-wide word (matches the source spacing feel)
const CENTERS = [80, 276.5, 473, 669.5, 866];

// VIVIA: V(peak-down) I(bar) V(peak-down) I(bar) A(peak-up)
const LETTERS = [
  { ch: "V", cx: CENTERS[0], kind: "vee" as const },
  { ch: "I", cx: CENTERS[1], kind: "eye" as const },
  { ch: "V", cx: CENTERS[2], kind: "vee" as const },
  { ch: "I", cx: CENTERS[3], kind: "eye" as const },
  { ch: "A", cx: CENTERS[4], kind: "lambda" as const },
];

function letterPoints(kind: "vee" | "eye" | "lambda", cx: number) {
  if (kind === "eye") return `${cx},${H_TOP} ${cx},${H_BOT}`;
  if (kind === "lambda")
    // peak-up, no crossbar
    return `${cx - HALF},${H_BOT} ${cx},${H_TOP} ${cx + HALF},${H_BOT}`;
  // vee: peak-down
  return `${cx - HALF},${H_TOP} ${cx},${H_BOT} ${cx + HALF},${H_TOP}`;
}

export default function ViviaWordmark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`vivia-spine pointer-events-none absolute left-[6vw] top-1/2 z-10 ${className}`}
      style={{
        // wide word rotated 90° CW → vertical spine, V at top, reading downward
        transform: "translate(-50%, -50%) rotate(90deg)",
        transformOrigin: "center",
        width: "78vh",
      }}
    >
      <svg
        viewBox="0 0 946 165"
        className="vivia-svg block h-auto w-full overflow-visible"
        style={{
          ["--vivia-color" as string]: "#ffffff",
          ["--vivia-opacity" as string]: "0.82",
          ["--vivia-stroke" as string]: "6",
        }}
      >
        <g
          fill="none"
          stroke="var(--vivia-color)"
          strokeOpacity="var(--vivia-opacity)"
          strokeWidth="var(--vivia-stroke)"
          strokeLinecap="round"
          strokeLinejoin="miter"
        >
          {LETTERS.map((l, i) => (
            <g key={i} className="vivia-ltr" data-ch={l.ch} data-i={i}>
              <polyline points={letterPoints(l.kind, l.cx)} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
