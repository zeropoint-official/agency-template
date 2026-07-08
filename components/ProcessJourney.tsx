"use client";

import { useCallback, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import ScrollVideo from "@/components/ScrollVideo";

/**
 * ProcessJourney — the scroll-driven camera push into the VIVIA studio,
 * recast as "Our process."
 *
 * The footage walks you from the building exterior, through the lobby, up to
 * the video wall — and the copy walks you through the three steps of working
 * with VIVIA at the same time: one beat per room. ScrollVideo reports scroll
 * progress (0–1); we scrub a single paused master timeline with it, so the
 * type stays locked to the footage with zero React re-renders.
 */

const STEPS = [
  {
    n: "01",
    title: "Book your strategy session",
    body: "Tell us where you are, where you want to go, and what's getting in the way. We'll map out exactly what your business needs.",
  },
  {
    n: "02",
    title: "We build your brand world",
    body: "Our team handles design, copy, automation, and content — all built around your business, your market, and your goals. You stay focused on running your business.",
  },
  {
    n: "03",
    title: "Launch, grow, and scale",
    body: "We go live and stay with you. Monthly support, ongoing content, and automation that compounds — so your business keeps growing long after launch day.",
  },
] as const;

/** Which step the HUD reports at a given scroll progress. */
function stepAt(p: number): string {
  if (p < 0.18) return "00";
  if (p < 0.42) return "01";
  if (p < 0.64) return "02";
  return "03";
}

export default function ProcessJourney() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const stepReadout = useRef<HTMLSpanElement>(null);

  // Scrub the paused timeline + update the step readout on every scroll frame.
  const handleProgress = useCallback((p: number) => {
    tl.current?.progress(p);
    if (stepReadout.current) stepReadout.current.textContent = stepAt(p);
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Reduced motion: no scrubbing happens, so present the opening beat as
      // a static header and leave the rest offstage.
      if (reduced) {
        gsap.set(".p-item", { opacity: 1, y: 0 });
        return;
      }

      // One-shot entrance for the opening beat when the section arrives.
      gsap.from(".p-item", {
        opacity: 0,
        y: 26,
        filter: "blur(8px)",
        duration: 1,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: "top 60%", once: true },
      });

      /* ── Master timeline: paused, normalised to 0–1, scrubbed by scroll ── */
      const master = gsap.timeline({ paused: true });

      // A beat exits as if the camera pushed straight through it.
      const enter = (sel: string, at: number) =>
        master.fromTo(
          sel,
          { autoAlpha: 0, y: 48, scale: 1.06, filter: "blur(14px)" },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.09,
            ease: "power3.out",
          },
          at
        );

      const exit = (sel: string, at: number) =>
        master.to(
          sel,
          {
            autoAlpha: 0,
            y: -34,
            scale: 1.14,
            filter: "blur(16px)",
            duration: 0.08,
            ease: "power2.in",
          },
          at
        );

      // Intro beat is visible from the start, so it only needs an exit.
      exit(".pbeat-intro", 0.1);

      // One step per stretch of the descent.
      enter(".pbeat-1", 0.18);
      exit(".pbeat-1", 0.36);

      enter(".pbeat-2", 0.42);
      exit(".pbeat-2", 0.58);

      enter(".pbeat-3", 0.64);
      exit(".pbeat-3", 0.78);

      // Final beat — the CTA at the video-wall reveal.
      enter(".pbeat-cta", 0.86);

      // Persistent progress fill across the whole journey.
      master.fromTo(
        ".depth-fill",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", duration: 1 },
        0
      );

      master.set({}, {}, 1); // pin the timeline length to exactly 1 unit

      tl.current = master;
    }, el);

    return () => {
      ctx.revert();
      tl.current = null;
    };
  }, []);

  return (
    <div id="process" ref={root}>
      <ScrollVideo
        desktop={{ dir: "/frames/desktop", count: 267 }}
        scrollLength={4}
        onProgress={handleProgress}
      >
        {/* Footage-unifying scrim: vignette + denser floor for legibility. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 30%, rgba(8,5,15,0) 38%, rgba(8,5,15,0.55) 100%), linear-gradient(0deg, rgba(8,5,15,0.72) 0%, rgba(8,5,15,0) 32%), linear-gradient(180deg, rgba(8,5,15,0.5) 0%, rgba(8,5,15,0) 22%)",
          }}
        />

        {/* Viewfinder corner ticks — you are entering the studio. */}
        <span className="tick left-5 top-5 border-l-2 border-t-2 md:left-8 md:top-8" />
        <span className="tick right-5 top-5 border-r-2 border-t-2 md:right-8 md:top-8" />
        <span className="tick bottom-20 left-5 border-b-2 border-l-2 md:bottom-24 md:left-8" />
        <span className="tick bottom-20 right-5 border-b-2 border-r-2 md:bottom-24 md:right-8" />

        {/* Bottom HUD — journey progress + live step counter. */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-6 md:px-12 md:pb-9">
          <div className="mb-3 flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/45">
            <span>Our process — inside the build</span>
            <span className="tabular-nums">
              Step <span ref={stepReadout}>00</span> / 03
            </span>
          </div>
          <div className="h-px w-full overflow-hidden bg-white/10">
            <div
              className="depth-fill h-full w-full"
              style={{ background: "var(--accent-grad)" }}
            />
          </div>
        </div>

        {/* ───────────────────── Intro beat · the threshold ─────────────── */}
        <div className="beat pbeat-intro">
          <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
            <div className="p-item mb-7 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/60">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]" />
              <span>§ 03 — Our process</span>
            </div>
            <h2 className="font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-[clamp(2rem,7vw,5.2rem)]">
              <span className="p-item block text-gradient">
                Three steps to a brand
              </span>
              <span className="p-item block">
                <span className="text-white/35">that works </span>
                <em className="font-serif italic font-normal normal-case text-accent shimmer">
                  while you sleep.
                </em>
              </span>
            </h2>
            <p className="p-item mt-8 max-w-[46ch] font-light leading-[1.65] text-white/65 text-[clamp(1rem,1.2vw,1.18rem)]">
              We keep it simple. You show up to one call, we handle everything
              else — and you walk away with a business that looks, runs, and
              converts like the best in your industry.
            </p>
            <p className="p-item mt-7 font-mono text-[0.62rem] uppercase tracking-[0.3em] text-white/45">
              Scroll to step inside ↓
            </p>
          </div>
        </div>

        {/* ───────────────────── Step beats · one per room ──────────────── */}
        {STEPS.map((step, i) => (
          <div key={step.n} className={`beat pbeat-${i + 1} beat-later`}>
            <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
              {/* Ghost gradient numeral behind the copy (brand spec: gradient numbers). */}
              <span
                aria-hidden
                className="text-accent pointer-events-none absolute -top-[0.55em] left-2 select-none font-display font-bold leading-none opacity-25 text-[clamp(9rem,26vw,20rem)] md:left-6"
              >
                {step.n}
              </span>
              <div className="relative max-w-[46ch] md:ml-[16%]">
                <p className="mb-4 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/50">
                  Step {step.n} / 03
                </p>
                <h3 className="font-display font-bold uppercase leading-[1.05] text-white text-[clamp(1.7rem,4.6vw,3.4rem)]">
                  {step.title}
                </h3>
                <p className="mt-6 font-light leading-[1.7] text-white/65 text-[clamp(0.98rem,1.2vw,1.15rem)]">
                  {step.body}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* ───────────────────── Final beat · the video wall ────────────── */}
        <div className="beat pbeat-cta beat-later justify-center text-center">
          <div className="relative mx-auto w-full max-w-[1000px] px-6 md:px-12">
            <p className="mx-auto max-w-[24ch] font-display font-semibold leading-[1.15] text-white text-[clamp(1.6rem,4.6vw,3.4rem)]">
              You show up to one call.{" "}
              <span className="text-white/40">We handle everything else.</span>
            </p>
            <div className="pointer-events-auto mt-10">
              <a href="#services" className="grad-cta text-sm">
                Book your free strategy call
              </a>
            </div>
          </div>
        </div>
      </ScrollVideo>
    </div>
  );
}
