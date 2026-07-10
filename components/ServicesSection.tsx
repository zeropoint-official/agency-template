import ServicesHoverList, {
  type HoverService,
} from "@/components/ui/services-with-animated-hover-modal";

/**
 * ServicesSection — § Our Services as the hover-modal list: minimal rows;
 * hovering one scales in a floating preview that glides after the cursor with
 * a "View" bubble. Copy from VIVIA_Website_Copy_FINAL.pdf. Preview images are
 * placeholders — swap for real VIVIA work shots.
 */

const SERVICES: HoverService[] = [
  {
    title: "Website design",
    tag: "Cinematic · conversion-focused",
    color: "#14102a",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=700&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    title: "Social media",
    tag: "750M+ views generated",
    color: "#0d1b2e",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=700&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    title: "Branding",
    tag: "Complete brand worlds",
    color: "#1a1130",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    title: "AI automation",
    tag: "Working 24/7 while you sleep",
    color: "#0d2430",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=700&q=80&auto=format&fit=crop",
    href: "#contact",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-ink">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-36">
        {/* header — eyebrow + headline left, doc lead right */}
        <div className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
              <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
              <span>§ 03 — Our services</span>
            </div>
            <h2 className="max-w-[16ch] font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-white text-[clamp(2rem,5.6vw,4.4rem)]">
              Build a brand that{" "}
              <span className="text-accent shimmer">commands attention</span>
            </h2>
          </div>
          <p className="max-w-[38ch] font-light leading-[1.7] text-white/55 text-[clamp(0.95rem,1.05vw,1.08rem)]">
            Four systems, one brand world — design, content, identity, and
            automation engineered to grow your business.
          </p>
        </div>

        {/* the rows — hover for the floating preview */}
        <ServicesHoverList items={SERVICES} />
      </div>
    </section>
  );
}
