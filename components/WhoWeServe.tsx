import { CategoryWipeStack } from "@/components/category-wipe-stack";

/**
 * WhoWeServe — § Who we serve as the category wipe stack: each industry is a
 * full-screen beat that wipes away bottom-up to reveal the next as you scroll.
 * Copy from VIVIA_Website_Copy_FINAL.pdf. Images are placeholders — swap for
 * real industry shots when available.
 */

const BEATS = [
  {
    key: "home-services",
    title: "Home service businesses",
    paragraph:
      "HVAC, plumbing, electric — the trades that keep South Florida running deserve brands that look like it. We make the local favorite look like the obvious choice.",
    ctaLabel: "Schedule your strategy session",
    href: "#contact",
    bg: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=2560&q=80&auto=format&fit=crop",
    portrait:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=900&q=80&auto=format&fit=crop",
    portraitAlt: "Technician working on site",
  },
  {
    key: "real-estate",
    title: "Real estate agents",
    paragraph:
      "Listings, teams, and brokerages. Your buyers judge the home by the brand that sells it — we make yours the one they trust before the first showing.",
    ctaLabel: "Schedule your strategy session",
    href: "#contact",
    bg: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2560&q=80&auto=format&fit=crop",
    portrait:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80&auto=format&fit=crop",
    portraitAlt: "Luxury home exterior at dusk",
  },
  {
    key: "restaurants",
    title: "Restaurants & hospitality",
    paragraph:
      "Dining rooms, bars, and venues. People eat with their eyes first — we build the brand and the content that fills the room on a Tuesday.",
    ctaLabel: "Schedule your strategy session",
    href: "#contact",
    bg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2560&q=80&auto=format&fit=crop",
    portrait:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&auto=format&fit=crop",
    portraitAlt: "Upscale restaurant interior",
  },
];

export default function WhoWeServe() {
  return (
    <section
      id="serve"
      className="relative bg-ink"
      style={
        {
          // re-skin the wipe stack with VIVIA tokens
          "--wipe-bg": "#08050f",
          "--wipe-fg": "#f4f2fa",
          "--wipe-font-heading": "var(--font-elms), sans-serif",
          "--wipe-font-body": "var(--font-inter), sans-serif",
          "--wipe-fw-heading": "600",
          "--wipe-track-h": "375svh", // 3 beats × ~125svh
        } as React.CSSProperties
      }
    >
      {/* section header — eyebrow + display headline, then the stack takes over */}
      <div className="mx-auto max-w-[1400px] px-6 pb-14 pt-24 md:px-12 md:pb-20 md:pt-36">
        <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
          <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
          <span>§ 02 — Elevating local businesses in South Florida</span>
        </div>
        <h2 className="max-w-[14ch] font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-white text-[clamp(2rem,5.6vw,4.4rem)]">
          We love <span className="text-accent shimmer">serving</span> our
          clients
        </h2>
      </div>

      {/* the wipe stack — one full-screen beat per industry */}
      <CategoryWipeStack beats={BEATS} />
    </section>
  );
}
