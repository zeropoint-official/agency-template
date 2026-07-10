import { CategoryWipeStack } from "@/components/category-wipe-stack";

/**
 * WhoWeServe — § Who we serve as the category wipe stack: each industry is a
 * full-screen beat that wipes away bottom-up to reveal the next as you scroll.
 * Copy from VIVIA_Website_Copy_FINAL.pdf.
 */

const BEATS = [
  {
    key: "home-services",
    title: "Home service businesses",
    paragraph:
      "HVAC, plumbing, electric — the trades that keep South Florida running deserve brands that look like it. We make the local favorite look like the obvious choice.",
    ctaLabel: "Schedule your strategy session",
    href: "#contact",
    bg: "/assets/serve-home-services.png",
    portrait: "/assets/serve-home-services.png",
    portraitAlt: "Technician installing a ceiling light in a modern home",
  },
  {
    key: "real-estate",
    title: "Real estate agents",
    paragraph:
      "Listings, teams, and brokerages. Your buyers judge the home by the brand that sells it — we make yours the one they trust before the first showing.",
    ctaLabel: "Schedule your strategy session",
    href: "#contact",
    bg: "/assets/serve-real-estate.png",
    portrait: "/assets/serve-real-estate.png",
    portraitAlt: "Agent showing a couple a luxury home at golden hour",
  },
  {
    key: "restaurants",
    title: "Restaurants & hospitality",
    paragraph:
      "Dining rooms, bars, and venues. People eat with their eyes first — we build the brand and the content that fills the room on a Tuesday.",
    ctaLabel: "Schedule your strategy session",
    href: "#contact",
    bg: "/assets/serve-hospitality.png",
    portrait: "/assets/serve-hospitality.png",
    portraitAlt: "Upscale restaurant interior at evening service",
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
