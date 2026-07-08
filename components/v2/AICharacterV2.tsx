"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * AICharacterV2 — § 06, the "coming soon" teaser.
 *
 * Left: the early-access pitch. Right: a holographic character panel built
 * entirely in CSS — silhouette, scanline sweep, voice waveform — standing in
 * for the AI character footage described in the builder note.
 */

const FEATURES = [
  "Custom AI character built from your likeness",
  "Voice cloning technology",
  "Lip-sync video generation at scale",
  "Content that sounds and looks like you — every single time",
] as const;

/** Deterministic waveform heights/delays so SSR and client markup match. */
const BARS = Array.from({ length: 22 }, (_, i) => ({
  height: 18 + ((i * 37) % 42),
  delay: (i % 7) * 0.18,
  duration: 1.6 + ((i * 13) % 10) / 10,
}));

export default function AICharacterV2() {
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
        ".ai2-head .rise-inner",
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
      gsap.from(".ai2-fade", {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });
      gsap.from(".ai2-panel", {
        opacity: 0,
        y: 40,
        scale: 0.97,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 65%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="ai-character" ref={root} className="relative overflow-hidden bg-ink-2 text-white">
      {/* holographic atmosphere */}
      <div className="accent-blur pointer-events-none absolute right-[10%] top-[-10%] h-[36rem] w-[36rem]" />
      <div className="cyan-blur pointer-events-none absolute bottom-[-20%] right-[-10%] h-[32rem] w-[32rem]" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-40">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-10">
          {/* ── Left: the pitch ── */}
          <div className="md:col-span-7">
            <div className="ai2-fade mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-cyan)] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent-cyan)]" />
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/80">
                § 06 — Coming soon
              </span>
            </div>

            <h2 className="ai2-head font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-[clamp(2rem,5.6vw,4.4rem)]">
              <span className="rise-line">
                <span className="rise-inner text-gradient">
                  Your business. Your voice.
                </span>
              </span>
              <span className="rise-line">
                <span className="rise-inner">
                  <span className="text-white/35">Your </span>
                  <span className="text-accent shimmer">AI character.</span>
                </span>
              </span>
            </h2>

            <p className="ai2-fade mt-8 max-w-[56ch] font-light leading-[1.7] text-white/65 text-[clamp(0.98rem,1.1vw,1.12rem)]">
              Imagine a version of you that posts content, answers questions,
              and builds your brand 24/7 — without you ever stepping in front
              of a camera. We&rsquo;re building AI character technology for
              local business owners that clones your voice, your face, and
              your story. This is the future of content — and we&rsquo;re
              bringing it to South Florida first.
            </p>

            <ul className="ai2-fade mt-9 flex flex-col gap-3.5">
              {FEATURES.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 font-light text-white/75 text-[0.95rem]"
                >
                  <span
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: "var(--accent-grad)" }}
                  />
                  {f}
                </li>
              ))}
            </ul>

            <p className="ai2-fade mt-9 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-white/50">
              We&rsquo;re accepting a limited number of founding members before
              public launch.
            </p>

            <div className="ai2-fade mt-8 flex flex-wrap items-center gap-5">
              <a href="#contact" className="grad-cta text-sm">
                Apply for early access
              </a>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.24em] text-white/40">
                No commitment required · Founding members receive priority
                pricing
              </span>
            </div>
          </div>

          {/* ── Right: the hologram panel ── */}
          <div className="md:col-span-5">
            <div className="ai2-panel relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[1.5rem] border border-white/12 bg-ink">
              {/* inner atmosphere */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 55% at 50% 42%, rgba(139,92,246,0.22) 0%, rgba(34,211,238,0.08) 45%, rgba(8,5,15,0) 75%)",
                }}
              />
              {/* concentric rings */}
              <div aria-hidden className="absolute left-1/2 top-[42%] h-[62%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
              <div aria-hidden className="absolute left-1/2 top-[42%] h-[46%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.09]" />

              {/* silhouette — head + shoulders */}
              <div aria-hidden className="absolute inset-x-0 top-[16%] flex flex-col items-center">
                <div
                  className="h-24 w-24 rounded-full md:h-28 md:w-28"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(139,92,246,0.75), rgba(34,211,238,0.55))",
                    filter: "blur(2px)",
                    boxShadow:
                      "0 0 60px rgba(139,92,246,0.45), 0 0 120px rgba(34,211,238,0.25)",
                  }}
                />
                <div
                  className="mt-3 h-24 w-52 rounded-t-[4rem] md:w-60"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(139,92,246,0.55), rgba(34,211,238,0.12))",
                    filter: "blur(3px)",
                  }}
                />
              </div>

              {/* scanline sweep */}
              <div
                aria-hidden
                className="absolute inset-x-4 h-10"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(34,211,238,0) 0%, rgba(34,211,238,0.14) 50%, rgba(34,211,238,0) 100%)",
                  animation: "v2-scan 6s linear infinite",
                }}
              />

              {/* voice waveform */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-16 flex items-end justify-center gap-1.5 px-10"
              >
                {BARS.map((b, i) => (
                  <span
                    key={i}
                    className="w-1 origin-bottom rounded-full"
                    style={{
                      height: `${b.height}px`,
                      background: "var(--accent-grad)",
                      opacity: 0.75,
                      animation: `v2-bar ${b.duration}s ease-in-out ${b.delay}s infinite`,
                    }}
                  />
                ))}
              </div>

              {/* mono chips */}
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.26em] text-white/70 backdrop-blur-md">
                AI-01 · Voice clone
              </span>
              <span className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-ink/60 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.26em] text-white/70 backdrop-blur-md">
                Lip-sync · Ready
              </span>

              {/* corner ticks */}
              <span className="tick left-3 top-3 border-l-2 border-t-2" />
              <span className="tick right-3 top-3 border-r-2 border-t-2" />
              <span className="tick bottom-3 left-3 border-b-2 border-l-2" />
              <span className="tick bottom-3 right-3 border-b-2 border-r-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
