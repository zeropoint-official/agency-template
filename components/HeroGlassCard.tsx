/**
 * HeroGlassCard — a frosted glassmorphism card for the hero (reference-style:
 * rounded translucent glass, inner top highlight, a violet edge glow, an icon
 * top-left, a chevron top-right, and a dotted mono label at the foot).
 * Holds the VIVIA signature line pulled from the website copy.
 */

// ← content from VIVIA_Website_Copy_FINAL.pdf
const CONTENT = {
  quote: "South Florida’s Premier AI Agency",
  label: "VIVIA",
  index: "01",
};

export default function HeroGlassCard() {
  return (
    <div
      className="group pointer-events-auto relative w-[clamp(260px,24vw,340px)] overflow-hidden rounded-[22px]"
      style={{
        background:
          "linear-gradient(150deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0.02) 100%)",
        backdropFilter: "blur(22px) saturate(130%)",
        WebkitBackdropFilter: "blur(22px) saturate(130%)",
        border: "1px solid rgba(255,255,255,0.16)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.30), inset 0 -1px 0 rgba(255,255,255,0.05), 0 24px 70px rgba(8,5,15,0.45)",
        transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1), box-shadow 0.5s ease",
      }}
    >
      {/* violet edge glow on the right (reference detail) */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-4 right-0 w-px"
        style={{
          background:
            "linear-gradient(180deg, rgba(139,92,246,0) 0%, rgba(139,92,246,0.9) 50%, rgba(34,211,238,0) 100%)",
          boxShadow: "0 0 24px 2px rgba(139,92,246,0.5)",
        }}
      />
      {/* soft diagonal sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-60"
        style={{
          background:
            "radial-gradient(120% 80% at 15% 0%, rgba(255,255,255,0.14), rgba(255,255,255,0) 55%)",
        }}
      />

      <div className="relative flex flex-col gap-6 p-6">
        {/* top row — burst icon + chevron */}
        <div className="flex items-start justify-between">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
            <g stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" strokeLinecap="round">
              <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
              <path d="M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
            </g>
          </svg>

          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors duration-300 group-hover:text-white"
            style={{ border: "1px solid rgba(255,255,255,0.18)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {/* the quote — brand display type (Quadrillion) */}
        <p className="font-display text-[1.12rem] font-semibold leading-[1.28] tracking-[-0.01em] text-white">
          {CONTENT.quote}
        </p>

        {/* foot — accent dot + mono label */}
        <div className="mt-1 flex items-center justify-between">
          <span
            className="flex items-center gap-2.5 text-[0.62rem] uppercase tracking-[0.22em] text-white/60"
            style={{ fontFamily: "var(--font-jbmono), monospace" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_10px_var(--color-accent-cyan)]" />
            {CONTENT.label}
          </span>
          <span
            className="text-[0.62rem] tracking-[0.22em] text-white/35"
            style={{ fontFamily: "var(--font-jbmono), monospace" }}
          >
            {CONTENT.index} / 03
          </span>
        </div>
      </div>
    </div>
  );
}
