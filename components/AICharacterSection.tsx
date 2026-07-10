"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * AICharacterSection — § AI Character (coming soon). A centered, holographic
 * teaser: glow fields drift on parallax, a scanline sweeps the panel, and the
 * early-access CTA closes it. Copy from VIVIA_Website_Copy_FINAL.pdf.
 */

export default function AICharacterSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.from(".ai-rise", {
        opacity: 0,
        y: 44,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 68%", once: true },
      });

      // glow fields drift on parallax
      gsap.utils.toArray<HTMLElement>(".ai-glow").forEach((g, i) => {
        gsap.fromTo(
          g,
          { yPercent: i % 2 ? 22 : -22 },
          {
            yPercent: i % 2 ? -22 : 22,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="ai" ref={root} className="relative overflow-hidden bg-ink">
      {/* holographic atmosphere */}
      <div className="ai-glow accent-blur pointer-events-none absolute -left-24 top-1/3 h-[520px] w-[520px] rounded-full" />
      <div className="ai-glow cyan-blur pointer-events-none absolute -right-24 top-1/4 h-[480px] w-[480px] rounded-full" />

      <div className="relative mx-auto max-w-[1100px] px-6 py-28 text-center md:px-12 md:py-44">
        {/* coming soon badge */}
        <div className="ai-rise mx-auto mb-10 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/70 backdrop-blur-md">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_10px_var(--color-accent-cyan)]" />
          Coming soon
        </div>

        <h2 className="ai-rise mx-auto max-w-[16ch] font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-white text-[clamp(2rem,5.4vw,4.2rem)]">
          Your business. Your voice.{" "}
          <span className="text-accent shimmer">Your AI character.</span>
        </h2>

        <p className="ai-rise mx-auto mt-8 max-w-[58ch] font-light leading-[1.75] text-white/60 text-[clamp(0.98rem,1.15vw,1.14rem)]">
          Imagine a version of you that posts content, answers questions, and
          builds your brand 24/7 — without you ever stepping in front of a
          camera. We&rsquo;re building AI character technology for local
          business owners that clones your voice, your face, and your story.
          This is the future of content — and we&rsquo;re bringing it to South
          Florida first.
        </p>

        {/* scanline panel — the hologram hint */}
        <div className="ai-rise relative mx-auto mt-14 h-px w-full max-w-md overflow-visible">
          <span className="block h-px w-full" style={{ background: "var(--accent-grad)", opacity: 0.6 }} />
        </div>

        <p className="ai-rise mx-auto mt-14 max-w-[44ch] font-mono text-[0.62rem] uppercase leading-[2.1] tracking-[0.26em] text-white/40">
          Limited founding-member seats before public launch
        </p>

        <div className="ai-rise mt-8 flex flex-col items-center gap-5">
          <a href="#contact" className="grad-cta text-sm">
            Apply for early access
          </a>
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.22em] text-white/35">
            No commitment required · founding members receive priority pricing
          </p>
        </div>
      </div>
    </section>
  );
}
