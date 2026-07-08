"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * PromiseV2 — § 04, the founders' letter on the paper surface.
 *
 * A quiet section: editorial header + a dark letter card carrying the promise
 * in the serif voice, signed by both founders. The rotating "VIVIA guarantee"
 * stamp is the one piece of motion.
 */

export default function PromiseV2() {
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
        ".pr2-head .rise-inner",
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
      gsap.from(".pr2-fade", {
        opacity: 0,
        y: 26,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="promise" ref={root} className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-40">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          {/* ── Left: header + stamp ── */}
          <div className="md:col-span-5">
            <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-ink/45">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              <span>§ 04 — Our promise to you</span>
            </div>

            <h2 className="pr2-head font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-[clamp(1.9rem,4.6vw,3.6rem)]">
              <span className="rise-line">
                <span className="rise-inner text-ink">
                  Partner with an agency
                </span>
              </span>
              <span className="rise-line">
                <span className="rise-inner text-ink/35">
                  that treats your business
                </span>
              </span>
              <span className="rise-line">
                <span className="rise-inner">
                  <span className="text-accent shimmer">like our own</span>
                </span>
              </span>
            </h2>

            {/* Rotating guarantee stamp */}
            <div className="pr2-fade relative mt-14 h-36 w-36 md:mt-20">
              <svg
                viewBox="0 0 144 144"
                className="v2-spin absolute inset-0 h-full w-full"
                aria-hidden
              >
                <defs>
                  <path
                    id="pr2-circle"
                    d="M72,72 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0"
                  />
                </defs>
                <text className="fill-ink/60 font-mono text-[0.58rem] uppercase tracking-[0.32em]">
                  <textPath href="#pr2-circle">
                    VIVIA guarantee · built like our name is on it ·
                  </textPath>
                </text>
              </svg>
              <span className="text-accent absolute inset-0 grid place-items-center font-display text-4xl font-bold">
                V
              </span>
            </div>
          </div>

          {/* ── Right: the letter ── */}
          <div className="md:col-span-7">
            <figure className="pr2-fade relative overflow-hidden rounded-[1.25rem] bg-ink p-8 text-white shadow-[0_24px_80px_rgba(8,5,15,0.35)] md:p-14">
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "var(--accent-grad)" }}
              />
              <span
                aria-hidden
                className="text-ghost-stroke pointer-events-none absolute -right-4 -top-10 select-none font-display text-[10rem] font-bold leading-none"
              >
                ”
              </span>

              <blockquote className="relative font-serif italic leading-[1.55] text-white/85 text-[clamp(1.15rem,1.8vw,1.55rem)]">
                &ldquo;We know what it feels like to bet on yourself. Every
                dollar you invest in your brand matters — and we don&rsquo;t
                take that lightly. We&rsquo;re selective about who we work with
                because when we say yes, we go all in. You won&rsquo;t get
                handed off to a junior team or lost in a ticket queue. You get
                us, our full attention, and a brand built like our name is on
                it too.&rdquo;
              </blockquote>

              <div className="hairline mt-10" />

              <figcaption className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-display text-lg font-bold uppercase tracking-wide">
                    Teran Gilmette &amp; Laura Krecic
                  </p>
                  <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/45">
                    Founders · VIVIA · South Florida
                  </p>
                </div>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-white/80 transition-colors hover:text-white"
                >
                  <span className="text-accent">→</span>
                  <span className="border-b border-white/25 pb-1 transition-colors group-hover:border-[var(--color-accent)]">
                    Meet the team
                  </span>
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
