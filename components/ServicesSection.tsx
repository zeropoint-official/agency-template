import ServicesExpandable, {
  type ExpandService,
} from "@/components/ui/services-section";

/**
 * ServicesSection — § Our Services: expandable rows (click → 480px hero panel
 * with headline + gradient stat) + floating hover preview with the "Open"
 * cursor bubble on closed rows. Copy/stats from VIVIA_Website_Copy_FINAL.pdf.
 * Images are placeholders — swap for real VIVIA work shots.
 */

const POOL = [
  "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&auto=format&fit=crop",
];

const SERVICES: ExpandService[] = [
  {
    n: "01",
    label: "Website design",
    kicker: "System / Design",
    headlineTop: "Website design",
    headlineBottom: "The obvious choice",
    shortBody:
      "Cinematic, conversion-focused websites that make your business the obvious choice — before a competitor even gets a callback.",
    stat: "$1,797",
    statLabel: "Projects starting at",
    hero: POOL[0],
    color: "#14102a",
    thumbs: POOL,
  },
  {
    n: "02",
    label: "Social media",
    kicker: "System / Content",
    headlineTop: "Social media",
    headlineBottom: "Stop the scroll",
    shortBody:
      "We don’t guess at content — we know exactly what stops the scroll, builds trust, and turns followers into paying customers.",
    stat: "750M+",
    statLabel: "Views generated",
    hero: POOL[1],
    color: "#0d1b2e",
    thumbs: POOL,
  },
  {
    n: "03",
    label: "Branding",
    kicker: "System / Identity",
    headlineTop: "Branding",
    headlineBottom: "Worlds, not logos",
    shortBody:
      "Complete Brand Worlds — colors, fonts, messaging, and every touchpoint designed for total consistency and unforgettable experiences.",
    stat: "$1,497",
    statLabel: "Brand worlds starting at",
    hero: POOL[2],
    color: "#1a1130",
    thumbs: POOL,
  },
  {
    n: "04",
    label: "AI automation",
    kicker: "System / AI",
    headlineTop: "AI automation",
    headlineBottom: "Works while you sleep",
    shortBody:
      "Lead follow-up, appointment booking, and CRM pipelines that run 24/7 — so you never miss another opportunity.",
    stat: "60 sec",
    statLabel: "Lead response time",
    hero: POOL[3],
    color: "#0d2430",
    thumbs: POOL,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-ink py-24 md:py-36">
      {/* header — eyebrow + headline left, doc lead right */}
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-16 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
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
            Four systems, one brand world. Hover a service to preview it — tap
            it to see it open.
          </p>
        </div>
      </div>

      {/* expandable rows + hover preview */}
      <ServicesExpandable items={SERVICES} />

      {/* closing line */}
      <p className="mx-auto mt-20 max-w-[46ch] px-6 text-center font-display font-semibold leading-[1.3] tracking-[-0.01em] text-white text-[clamp(1.2rem,1.8vw,1.7rem)] md:mt-28 md:px-10">
        One team, one brand world, one point of responsibility.{" "}
        <span className="text-white/40">Start to finish.</span>
      </p>
    </section>
  );
}
