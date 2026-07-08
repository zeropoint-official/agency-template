"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * PricingV2 — § 05. Five tiers laid out per the copy doc: three on the top
 * row, two centered below, with the Full Brand Package carrying the gradient
 * frame as the flagship. Every card routes to the same call — no checkout,
 * this page books conversations.
 */

type Tier = {
  n: string;
  name: string;
  desc: string;
  price: string;
  priceNote: string;
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    n: "01",
    name: "Website design",
    desc: "A cinematic, conversion-focused website that makes your business the obvious choice before a competitor gets a callback.",
    price: "Starting at $1,797",
    priceNote: "+ $197/mo hosting & support",
  },
  {
    n: "02",
    name: "Social media",
    desc: "750M+ views generated. We bring that same content system to your local business — from full profile buildouts to ongoing content that grows your audience.",
    price: "Starting at $497",
    priceNote: "Custom quote based on scope",
  },
  {
    n: "03",
    name: "Branding",
    desc: "A complete Brand World — logo, colors, fonts, messaging, and print assets built to make your business unforgettable.",
    price: "Starting at $1,497",
    priceNote: "Custom quote based on scope",
  },
  {
    n: "04",
    name: "AI automation",
    desc: "Lead follow-up, appointment booking, email automation, and CRM pipelines that run 24/7 — so you never miss another opportunity.",
    price: "Call for pricing",
    priceNote: "Schedule a strategy call to build your custom package",
  },
  {
    n: "05",
    name: "Full brand package",
    desc: "All four services working together. The complete VIVIA experience — design, content, brand, and automation built as one cohesive system.",
    price: "Let's build a custom quote",
    priceNote: "Schedule a strategy call",
    featured: true,
  },
];

function TierCard({ tier }: { tier: Tier }) {
  const inner = (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[1.2rem] border border-white/10 bg-ink-2 p-7 transition-colors duration-500 hover:border-white/25 md:p-9">
      {/* ghost index */}
      <span
        aria-hidden
        className="text-ghost-stroke pointer-events-none absolute -right-2 -top-5 select-none font-display text-7xl font-bold leading-none"
      >
        {tier.n}
      </span>

      <p className="mb-3 font-mono text-[0.58rem] uppercase tracking-[0.3em] text-white/45">
        {tier.n} / 05
        {tier.featured && (
          <span className="text-accent ml-3">· The complete experience</span>
        )}
      </p>
      <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-bold uppercase leading-[1.1]">
        {tier.name}
      </h3>
      <p className="mt-4 flex-1 font-light leading-[1.65] text-white/60 text-[0.93rem]">
        {tier.desc}
      </p>

      <div className="hairline mt-7" />
      <p className="text-accent mt-5 font-display text-[clamp(1.2rem,1.7vw,1.5rem)] font-bold tabular-nums">
        {tier.price}
      </p>
      <p className="mt-1.5 font-mono text-[0.56rem] uppercase tracking-[0.24em] text-white/40">
        {tier.priceNote}
      </p>

      <span className="group mt-6 inline-flex items-center gap-3 font-mono text-[0.64rem] uppercase tracking-[0.26em] text-white/80">
        <span className="text-accent">→</span>
        <span className="border-b border-white/25 pb-1">
          Schedule a strategy call
        </span>
      </span>
    </article>
  );

  // The flagship gets the 1px gradient frame.
  return (
    <a href="#contact" className="block h-full">
      {tier.featured ? (
        <div
          className="h-full rounded-[1.25rem] p-px"
          style={{ background: "var(--accent-grad)" }}
        >
          {inner}
        </div>
      ) : (
        inner
      )}
    </a>
  );
}

export default function PricingV2() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".rise-inner", { y: 0, yPercent: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        ".pc2-head .rise-inner",
        { y: 0, yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 72%", once: true },
        }
      );
      gsap.from(".pc2-fade", {
        opacity: 0,
        y: 26,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });
      gsap.from(".pc2-card", {
        opacity: 0,
        y: 36,
        duration: 1,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: ".pc2-grid", start: "top 78%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" ref={root} className="relative bg-ink text-white">
      <div className="cyan-blur pointer-events-none absolute -left-52 top-40 h-[30rem] w-[30rem] opacity-50" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-40">
        {/* eyebrow */}
        <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]" />
          <span>§ 05 — Pricing · No hidden fees, no long-term contracts</span>
        </div>

        {/* headline */}
        <h2 className="pc2-head font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-[clamp(1.9rem,5.4vw,4.2rem)]">
          <span className="rise-line">
            <span className="rise-inner text-gradient">
              Pricing built for local businesses
            </span>
          </span>
          <span className="rise-line">
            <span className="rise-inner">
              <span className="text-white/35">that are serious about </span>
              <span className="text-accent shimmer">growth</span>
            </span>
          </span>
        </h2>

        {/* offset lead */}
        <p className="pc2-fade mt-8 max-w-[52ch] font-light leading-[1.7] text-white/60 text-[clamp(1rem,1.1vw,1.12rem)] md:ml-[41.66%]">
          No hidden fees. No long-term contracts. Just a brand that works.
        </p>

        {/* ── 3 + 2 grid ── */}
        <div className="pc2-grid mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-6">
          {TIERS.slice(0, 3).map((t) => (
            <div key={t.n} className="pc2-card md:col-span-2">
              <TierCard tier={t} />
            </div>
          ))}
          <div className="pc2-card md:col-span-3">
            <TierCard tier={TIERS[3]} />
          </div>
          <div className="pc2-card md:col-span-3">
            <TierCard tier={TIERS[4]} />
          </div>
        </div>

        {/* closing CTA */}
        <div className="pc2-fade mt-16 flex flex-col items-center gap-8 text-center md:mt-24">
          <p className="max-w-[30ch] font-serif text-[clamp(1.4rem,2.8vw,2.2rem)] italic leading-[1.25] text-white/80">
            Not sure which tier is right?{" "}
            <span className="text-white/40">Let&rsquo;s talk.</span>
          </p>
          <a href="#contact" className="grad-cta text-sm">
            Schedule a strategy call
          </a>
        </div>
      </div>
    </section>
  );
}
