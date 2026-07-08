"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandWorld, { type BrandWorldHandle } from "@/components/BrandWorld";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hero — "the brand world assembles."
 *
 * The section pins for ~3 viewports while a Three.js particle field builds
 * itself into a glowing globe behind three copy beats (the three hero frames
 * from the site copy): the promise, the three verbs, and the closing
 * statement. One scrubbed timeline drives the type; the same progress value
 * drives the WebGL assembly, so words and world stay locked together.
 */

const PILLARS = [
  ["Design", "Cinematic websites & brand worlds."],
  ["Build", "Content and social systems that grow audiences."],
  ["Automate", "AI that follows up, books, and sells — 24/7."],
] as const;

export default function HeroBrandWorld() {
  const root = useRef<HTMLElement>(null);
  const world = useRef<BrandWorldHandle>(null);
  const meterPct = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        // Static hero: opening beat visible, world already assembled.
        gsap.set(".rise-inner", { yPercent: 0, opacity: 1 });
        return;
      }

      // One-shot entrance for the opening beat (independent of scroll).
      gsap.to(".beat-a .rise-inner", {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.09,
        delay: 0.25,
      });
      gsap.from(".hero-fade", {
        opacity: 0,
        y: 18,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.6,
      });

      /* ── Master timeline: paused, normalised 0–1, scrubbed by scroll ── */
      const master = gsap.timeline({ paused: true });

      const enter = (sel: string, at: number, stagger = 0) =>
        master.fromTo(
          sel,
          { autoAlpha: 0, y: 48, scale: 1.05, filter: "blur(12px)" },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.09,
            ease: "power3.out",
            stagger,
          },
          at
        );

      const exit = (sel: string, at: number) =>
        master.to(
          sel,
          {
            autoAlpha: 0,
            y: -34,
            scale: 1.1,
            filter: "blur(14px)",
            duration: 0.08,
            ease: "power2.in",
          },
          at
        );

      // Beat A — the promise. Visible from the start, exits as we push in.
      exit(".beat-a", 0.12);

      // Beat B — Design / Build / Automate, stacked left, passing like rooms.
      enter(".beat-b", 0.2);
      enter(".pillar", 0.21, 0.045);
      exit(".beat-b", 0.46);

      // Beat C — the statement, centered, landing as the world completes.
      enter(".beat-c", 0.56);

      master.set({}, {}, 1); // pin timeline length to exactly 1 unit

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=280%",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          master.progress(self.progress);
          world.current?.setProgress(self.progress);
          if (meterPct.current)
            meterPct.current.textContent = String(
              Math.round(self.progress * 100)
            ).padStart(3, "0");
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* ── The world, assembling behind everything ── */}
      <BrandWorld ref={world} />

      {/* Scrim: keeps copy legible over the brightest particles. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 40%, rgba(8,5,15,0) 40%, rgba(8,5,15,0.6) 100%), linear-gradient(0deg, rgba(8,5,15,0.65) 0%, rgba(8,5,15,0) 26%)",
        }}
      />

      {/* ── Top bar: wordmark + minimal nav ── */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <span className="font-display text-lg font-bold tracking-[-0.02em] text-white">
          VIVIA<span className="text-accent">.</span>
        </span>
        <nav className="hidden gap-8 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-white/55 sm:flex">
          <a href="#serve" className="transition-colors hover:text-white">
            Who we serve
          </a>
          <a href="#process" className="transition-colors hover:text-white">
            Process
          </a>
          <a href="#services" className="transition-colors hover:text-white">
            Services
          </a>
        </nav>
      </div>

      {/* ── Bottom assembly meter ── */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-6 md:px-12 md:pb-9">
        <div className="mb-3 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/45">
          <span className="hero-fade">Building your brand world</span>
          <span className="hero-fade tabular-nums">
            Assembly <span ref={meterPct}>000</span>%
          </span>
        </div>
        <div className="hero-fade h-px w-full overflow-hidden bg-white/10">
          <div
            className="depth-fill h-full w-full"
            style={{ background: "var(--accent-grad)" }}
          />
        </div>
      </div>

      {/* ───────────────────────── Beat A · The promise ─────────────────── */}
      <div className="beat beat-a">
        <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <div className="rise-line mb-6">
            <span className="rise-inner flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/60">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_12px_var(--color-accent-cyan)]" />
              Design · Social · Automation — South Florida
            </span>
          </div>
          <h1 className="font-display font-bold uppercase leading-[0.96] tracking-[-0.02em] text-[clamp(2.6rem,10vw,7.5rem)]">
            <span className="rise-line">
              <span className="rise-inner text-gradient">Step inside</span>
            </span>
            <span className="rise-line">
              <span className="rise-inner text-accent shimmer">the build.</span>
            </span>
          </h1>
          <p className="hero-fade mt-7 max-w-[44ch] font-light leading-[1.65] text-white/65 text-[clamp(1rem,1.2vw,1.18rem)]">
            Most agencies hand you a website and disappear. We build your brand
            world — design, social media, and automation engineered to grow
            your business.
          </p>
          <div className="hero-fade mt-9">
            <a href="#serve" className="grad-cta pointer-events-auto text-sm">
              Schedule intro call <span aria-hidden>↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* ─────────────────── Beat B · The three verbs ───────────────────── */}
      <div className="beat beat-b beat-later">
        <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <div className="mb-9 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/50">
            <span className="h-px w-8 bg-[var(--color-accent)]" />
            <span>What happens here</span>
          </div>
          <ul className="flex flex-col gap-6 md:gap-8">
            {PILLARS.map(([word, desc]) => (
              <li
                key={word}
                className="pillar flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10"
              >
                <span className="font-display font-bold uppercase leading-none tracking-[-0.02em] text-white text-[clamp(2.2rem,7vw,5.2rem)] md:w-[9ch]">
                  {word}
                </span>
                <span className="max-w-[36ch] font-light leading-snug text-white/55 text-[clamp(0.95rem,1.3vw,1.2rem)]">
                  {desc}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ─────────────────── Beat C · The statement ─────────────────────── */}
      <div className="beat beat-c beat-later justify-center text-center">
        <div className="relative mx-auto w-full max-w-[1100px] px-6 md:px-12">
          <p className="mx-auto max-w-[22ch] font-display font-semibold leading-[1.12] text-white text-[clamp(1.8rem,5.2vw,4rem)]">
            We don&rsquo;t just build websites. We build{" "}
            <em className="font-serif italic font-normal text-accent shimmer text-[1.12em]">
              brand worlds
            </em>{" "}
            that win.
          </p>
        </div>
      </div>
    </section>
  );
}
