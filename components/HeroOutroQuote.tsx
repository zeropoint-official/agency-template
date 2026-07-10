"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * HeroOutroQuote — the hero's pinned outro beat, scrubbed against
 * [data-hero-stage]:
 *   1. the statement assembles from a 3D word-scatter WHILE the hero fades out
 *   2. the page then HOLDS on the black ground and the proof stats appear
 *      bottom-left, ONE PER SCROLL STEP (white figures, mono labels)
 *   3. once all stats are in, the pin releases into the next section
 * Honors reduced-motion (renders everything resolved).
 */

const STATS = [
  { value: "750M+", label: "Views generated" },
  { value: "15", label: "Years in sales experience" },
  { value: "$500M+", label: "Transactions closed" },
] as const;

// normalized beats across the pin (0..1)
const QUOTE_START = 0.18; // hold while the hero zooms/blurs first
const QUOTE_END = 0.5; // quote fully resolved
const STAT_AT = [0.58, 0.72, 0.86]; // one stat per scroll step
const STAT_DUR = 0.1;

export default function HeroOutroQuote({ text }: { text: string }) {
  const root = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = quoteRef.current;
    const wrap = root.current;
    if (!el || !wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let split: SplitType | null = null;
    const ctx = gsap.context(() => {});

    // let fonts/layout settle so word positions measure correctly
    const timer = setTimeout(() => {
      ctx.add(() => {
        const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
        if (!stage) return;

        const stats = gsap.utils.toArray<HTMLElement>("[data-stat]", wrap);

        split = new SplitType(el, { types: "words" });

        if (reduce) {
          if (split.words) gsap.set(split.words, { opacity: 1 });
          gsap.set(stats, { opacity: 1 });
          return;
        }

        gsap.set(stats, { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // 1 — the word-scatter resolves across the first stretch of the pin
        if (split.words && split.words.length) {
          gsap.set(split.words, { opacity: 0 });
          tl.fromTo(
            split.words,
            {
              willChange: "opacity, transform",
              opacity: 0,
              z: () => gsap.utils.random(400, 850),
              xPercent: () => gsap.utils.random(-90, 90),
              yPercent: () => gsap.utils.random(-12, 12),
              rotationX: () => gsap.utils.random(-90, 90),
            },
            {
              opacity: 1,
              z: 0,
              xPercent: 0,
              yPercent: 0,
              rotationX: 0,
              ease: "expo",
              stagger: { each: 0.01, from: "random" },
              duration: QUOTE_END - QUOTE_START,
            },
            QUOTE_START
          );
        }

        // 2 — the stats: one per scroll step, bottom-left
        stats.forEach((stat, i) => {
          tl.fromTo(
            stat,
            { opacity: 0, y: 34, filter: "blur(8px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              ease: "power2.out",
              duration: STAT_DUR,
            },
            STAT_AT[i] ?? 0.85
          );
        });

        // 3 — hold the completed frame until the pin releases
        tl.to({}, { duration: Math.max(0, 1 - (STAT_AT[2] + STAT_DUR)) });
      });
    }, 200);

    return () => {
      clearTimeout(timer);
      ctx.revert();
      split?.revert();
    };
  }, [text]);

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 z-30">
      {/* the quote — centered, resolves first */}
      {/* On mobile the stats stack from the bottom, so lift the quote's
          centering zone above them; on md+ there's room to truly center. */}
      <div
        className="absolute inset-0 flex items-center justify-center px-6 pb-[34vh] md:px-12 md:pb-0"
        style={{ perspective: "1000px" }}
      >
        <p
          ref={quoteRef}
          className="max-w-[24ch] text-center font-display font-semibold leading-[1.08] tracking-[-0.02em] text-white md:max-w-[20ch]"
          style={{ fontSize: "clamp(1.6rem, 3.6vw, 3rem)" }}
        >
          {text}
        </p>
      </div>

      {/* the proof — bottom-left, white figures, one per scroll step */}
      <div className="absolute bottom-8 left-6 flex flex-col gap-4 md:bottom-12 md:left-12 md:gap-7">
        {STATS.map((s) => (
          <div key={s.label} data-stat className="will-change-[opacity,transform,filter]">
            <span className="block font-display font-bold leading-none tracking-[-0.02em] text-white text-[clamp(1.7rem,3.6vw,3.2rem)]">
              {s.value}
            </span>
            <span
              className="mt-1.5 block text-[0.6rem] uppercase tracking-[0.28em] text-white/50"
              style={{ fontFamily: "var(--font-jbmono), monospace" }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
