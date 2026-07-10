"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * PromiseSection — § Our Promise on the ink surface.
 * Left: founder photo (placeholder) drifting in its frame, with a slowly
 * rotating "VIVIA guarantee" stamp pinned to its corner. Right: the letter
 * on a lifted dark card, serif-accented. Copy from VIVIA_Website_Copy_FINAL.pdf.
 */

export default function PromiseSection() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;

      const img = el.querySelector(".prom-img img");
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -9, scale: 1.15 },
          {
            yPercent: 9,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from(".prom-rise", {
        opacity: 0,
        y: 44,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 68%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="promise" ref={root} className="relative overflow-hidden bg-ink">
      {/* atmosphere */}
      <div className="accent-blur pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-40">
        <div className="prom-rise mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
          <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
          <span>§ 05 — Our promise to you</span>
        </div>

        <h2 className="prom-rise max-w-[22ch] font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-white text-[clamp(1.9rem,4.8vw,3.8rem)]">
          Partner with an agency that treats your business{" "}
          <span className="text-accent shimmer">like our own</span>
        </h2>

        <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-14">
          {/* photo + rotating stamp */}
          <div className="prom-rise relative md:col-span-5">
            <div className="prom-img relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-ink-2">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop"
                alt="The VIVIA founding team at work"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 42vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(8,5,15,0.6) 0%, rgba(8,5,15,0.05) 45%)",
                }}
              />
              <span className="absolute bottom-5 left-5 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/70">
                Teran & Laura · Founders
              </span>
            </div>

            {/* guarantee stamp — slow rotation (v2-spin) */}
            <div className="absolute -bottom-8 -right-4 h-28 w-28 md:-right-8 md:h-32 md:w-32">
              <svg viewBox="0 0 100 100" className="v2-spin h-full w-full" aria-hidden>
                <defs>
                  <path id="stampCircle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                </defs>
                <circle cx="50" cy="50" r="49" fill="#08050f" stroke="rgba(255,255,255,0.16)" />
                <text
                  fill="rgba(255,255,255,0.75)"
                  fontSize="8.4"
                  letterSpacing="2.6"
                  style={{ fontFamily: "var(--font-jbmono), monospace", textTransform: "uppercase" }}
                >
                  <textPath href="#stampCircle">The VIVIA guarantee · all in ·</textPath>
                </text>
                <text
                  x="50"
                  y="55"
                  textAnchor="middle"
                  fill="url(#stampGrad)"
                  fontSize="15"
                  fontWeight="700"
                  style={{ fontFamily: "var(--font-elms), sans-serif" }}
                >
                  V.
                </text>
                <linearGradient id="stampGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </svg>
            </div>
          </div>

          {/* the letter */}
          <div className="prom-rise md:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-8 md:p-14">
              <p className="font-serif italic leading-[1.5] text-white/85 text-[clamp(1.2rem,1.9vw,1.7rem)]">
                &ldquo;We know what it feels like to bet on yourself. Every
                dollar you invest in your brand matters — and we don&rsquo;t
                take that lightly. We&rsquo;re selective about who we work with
                because when we say yes, we go all in. You won&rsquo;t get
                handed off to a junior team or lost in a ticket queue. You get
                us, our full attention, and a brand built like our name is on
                it too.&rdquo;
              </p>
              <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-display text-lg font-bold text-white">
                    Teran Gilmette &amp; Laura Krecic
                  </p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/45">
                    Co-founders, VIVIA
                  </p>
                </div>
                <a href="#contact" className="ghost-cta text-sm">
                  Meet the team <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
