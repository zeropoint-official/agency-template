"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * PricingSection — § Pricing. Five minimal glass cards in the doc's layout
 * (3 on top, 2 centered below), gradient prices, hover lift. Cards cascade
 * in with a stagger. Copy from VIVIA_Website_Copy_FINAL.pdf.
 */

const TIERS = [
  {
    n: "01",
    name: "Website design",
    desc: "A cinematic, conversion-focused website that makes your business the obvious choice before a competitor gets a callback.",
    price: "$1,797",
    pre: "Starting at",
    note: "+ $197/mo hosting & support",
  },
  {
    n: "02",
    name: "Social media",
    desc: "750M+ views generated. Full profile buildouts to ongoing content that grows your audience.",
    price: "$497",
    pre: "Starting at",
    note: "Custom quote based on scope",
  },
  {
    n: "03",
    name: "Branding",
    desc: "A complete Brand World — logo, colors, fonts, messaging, and print assets built to make your business unforgettable.",
    price: "$1,497",
    pre: "Starting at",
    note: "Custom quote based on scope",
  },
  {
    n: "04",
    name: "AI automation",
    desc: "Lead follow-up, appointment booking, email automation, and CRM pipelines that run 24/7 — never miss another opportunity.",
    price: "Call for pricing",
    pre: "",
    note: "Schedule a strategy call for your custom package",
  },
  {
    n: "05",
    name: "Full brand package",
    desc: "All four services working together. The complete VIVIA experience — design, content, brand, and automation as one cohesive system.",
    price: "Custom quote",
    pre: "Let’s build a",
    note: "Schedule a strategy call",
  },
];

export default function PricingSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(".price-head", {
        opacity: 0,
        y: 36,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".price-card").forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 56,
          duration: 1,
          ease: "power3.out",
          delay: (i % 3) * 0.09,
          scrollTrigger: { trigger: card, start: "top 94%", once: true },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const card = (t: (typeof TIERS)[number]) => (
    <article
      key={t.n}
      className="price-card group relative flex flex-col gap-6 overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[rgba(139,92,246,0.45)] md:p-10"
      style={{ backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
    >
      {/* sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(90% 60% at 20% 0%, rgba(139,92,246,0.12), rgba(139,92,246,0) 60%)",
        }}
      />
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/40">
        <span className="text-accent">{t.n}</span> · {t.name}
      </span>
      <p className="min-h-[4.5rem] max-w-[38ch] font-light leading-[1.65] text-white/60 text-[0.95rem]">
        {t.desc}
      </p>
      <div className="mt-auto">
        {t.pre && (
          <p className="mb-1 font-mono text-[0.58rem] uppercase tracking-[0.26em] text-white/40">
            {t.pre}
          </p>
        )}
        <p className="text-accent font-display font-bold leading-none tracking-[-0.02em] text-[clamp(1.9rem,3vw,2.6rem)]">
          {t.price}
        </p>
        <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-white/40">
          {t.note}
        </p>
      </div>
    </article>
  );

  return (
    <section id="pricing" ref={root} className="relative overflow-hidden bg-ink">
      <div className="cyan-blur pointer-events-none absolute -right-40 top-24 h-[420px] w-[420px] rounded-full" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-40">
        <div className="price-head">
          <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
            <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
            <span>§ 06 — Pricing</span>
          </div>
          <h2 className="max-w-[24ch] font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-white text-[clamp(1.9rem,4.8vw,3.8rem)]">
            Built for local businesses{" "}
            <span className="text-accent shimmer">serious about growth</span>
          </h2>
          <p className="mt-6 max-w-[44ch] font-light leading-[1.7] text-white/55 text-[clamp(0.98rem,1.1vw,1.1rem)]">
            No hidden fees. No long-term contracts. Just a brand that works.
          </p>
        </div>

        {/* 3 top + 2 centered below */}
        <div className="price-grid mt-16 grid gap-6 md:mt-20 md:grid-cols-6 md:gap-8">
          <div className="contents">
            {TIERS.slice(0, 3).map((t) => (
              <div key={t.n} className="md:col-span-2">
                {card(t)}
              </div>
            ))}
          </div>
          <div className="contents">
            <div className="md:col-span-2 md:col-start-2">{card(TIERS[3])}</div>
            <div className="md:col-span-2">{card(TIERS[4])}</div>
          </div>
        </div>

        {/* bottom CTA */}
        <div className="mt-16 flex flex-col items-center gap-5 md:mt-20">
          <p className="font-serif text-[clamp(1.15rem,1.8vw,1.5rem)] italic text-white/70">
            Not sure which tier is right?
          </p>
          <a href="#contact" className="grad-cta text-sm">
            Let&rsquo;s talk
          </a>
        </div>
      </div>
    </section>
  );
}
