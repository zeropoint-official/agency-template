import { HorizontalProcess } from "@/components/horizontal-process";

/**
 * ProcessSection — § Our Process as the horizontal strip: the title pins
 * top-left while the three giant numbered steps slide past in a zig-zag and a
 * gradient progress line fills along the bottom. Vertical scroll maps 1:1 to
 * horizontal travel (CSS-sticky track, Lenis-friendly).
 * Copy from VIVIA_Website_Copy_FINAL.pdf.
 */

const STEPS = [
  {
    label: "01",
    heading: "Book your strategy session",
    body: "Tell us where you are, where you want to go, and what’s getting in the way. We’ll map out exactly what your business needs.",
  },
  {
    label: "02",
    heading: "We build your brand world",
    body: "Our team handles design, copy, automation, and content — all built around your business, your market, and your goals. You stay focused on running your business.",
  },
  {
    label: "03",
    heading: "Launch, grow, and scale",
    body: "We go live and stay with you. Monthly support, ongoing content, and automation that compounds — so your business keeps growing long after launch day.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-ink"
      style={
        {
          // re-skin the strip with VIVIA tokens
          "--proc-bg": "#08050f",
          "--proc-fg": "#f4f2fa",
          "--proc-muted": "rgba(244,242,250,0.55)",
          "--proc-accent": "var(--accent-grad)", // gradient progress fill
          "--proc-border": "rgba(255,255,255,0.12)",
          "--proc-font-heading": "var(--font-elms), sans-serif",
          "--proc-font-body": "var(--font-inter), sans-serif",
          "--proc-fw-heading": "600",
          "--proc-nav-offset": "4rem", // fixed frosted navbar height
        } as React.CSSProperties
      }
    >
      {/* intro — eyebrow + the doc's value line; the strip carries the big title */}
      <div className="mx-auto max-w-[1400px] px-6 pt-24 md:px-12 md:pt-36">
        <div className="mb-6 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
          <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
          <span>§ 04 — Three steps to a brand that works while you sleep</span>
        </div>
        <p className="max-w-[52ch] font-light leading-[1.7] text-white/55 text-[clamp(0.98rem,1.1vw,1.1rem)]">
          We keep it simple. You show up to one call, we handle everything else
          — and you walk away with a business that looks, runs, and converts
          like the best in your industry.
        </p>
      </div>

      {/* the horizontal strip — pinned title, zig-zag steps, gradient progress */}
      <HorizontalProcess heading="Our process" steps={STEPS} />

      {/* CTA — lands right at the unpin */}
      <div className="flex justify-center px-6 pb-24 pt-16 md:pb-36">
        <a href="#contact" className="grad-cta text-sm">
          Book your free strategy call <span aria-hidden>&#9670;</span>
        </a>
      </div>
    </section>
  );
}
