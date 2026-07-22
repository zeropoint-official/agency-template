"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, CustomEase);
}

/**
 * SiteIntro — the load entrance, rebuilt from eleos.la's pattern:
 *   1. a full-screen preloader made of N vertical PANELS covering the page,
 *      a centre logo, and faint column grid-lines
 *   2. the panels slide away ONE AFTER ANOTHER (staggered) to reveal the hero
 *   3. the nav ([data-nav]) fades in as the panels clear
 *   4. hero copy ([data-split]) is SplitText-masked into lines that rise, staggered
 *
 * Extracted motion/system only; copy/branding below is placeholder. Honors reduced-motion.
 */

const PANELS = 5; // Eleos uses 5 full-height columns

export default function SiteIntro() {
  const overlay = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const showEndState = () => {
      gsap.set("[data-nav]", { opacity: 1, y: 0 });
      gsap.set("[data-hero]", { opacity: 1 });
      gsap.set("[data-split]", { opacity: 1 });
    };

    if (reduce) {
      if (overlay.current) overlay.current.style.display = "none";
      showEndState();
      return;
    }

    const ctx = gsap.context(async () => {
      // ease-out (fast commit, soft landing) reads more clearly as sequential blocks
      const easeOut = CustomEase.create("panelOut", "0.16, 1, 0.3, 1");

      // pre-set: hero + nav hidden behind the panels
      gsap.set("[data-nav]", { opacity: 0, y: -10 });
      gsap.set("[data-hero]", { opacity: 0 });

      // build masked hero copy lines once fonts are ready
      await (document as Document).fonts?.ready;
      const splits: SplitText[] = [];
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        try {
          const s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "intro-line" });
          splits.push(s);
          gsap.set(s.lines, { yPercent: 115, opacity: 0 });
        } catch {
          gsap.set(el, { opacity: 0, y: 24 });
        }
      });

      const counter = { v: 0 };
      const tl = gsap.timeline();

      // 1 — logo in + counter runs while the panels hold
      tl.fromTo(
        logo.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        0
      );
      tl.to(
        counter,
        {
          v: 100,
          duration: 1.1,
          ease: "power1.inOut",
          onUpdate: () => {
            if (count.current)
              count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        },
        0
      );

      // 2 — logo out just before the panels leave
      tl.to(logo.current, { opacity: 0, y: -14, duration: 0.5, ease: "power2.in" }, 1.05);

      // 3 — PANELS slide up one after another (the staggered block reveal).
      // Bigger stagger + ease-out so each block clearly commits before the next.
      tl.to(
        ".intro-panel",
        {
          yPercent: -100,
          duration: 0.85,
          ease: easeOut,
          stagger: { each: 0.15, from: "start" },
        },
        1.1
      );

      // grid lines lift with the last panels
      tl.to(".intro-gridline", { scaleY: 0, transformOrigin: "top", duration: 0.6, ease: "power2.in", stagger: 0.04 }, 1.3);

      // 4 — hero fades in as the panels clear (opacity only — keeps sticky intact)
      tl.to("[data-hero]", { opacity: 1, duration: 1.0, ease: "power2.out" }, 1.55);

      // 5 — nav fades/slides in
      tl.to("[data-nav]", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 1.8);

      // 6 — hero copy lines rise, staggered
      for (const s of splits) {
        tl.to(
          s.lines,
          { yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.09 },
          1.85
        );
      }

      tl.set(overlay.current, { display: "none" });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={overlay} className="fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* the panels — cover the page, then slide away one after another */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }).map((_, i) => (
          <div
            key={i}
            className="intro-panel h-full flex-1 will-change-transform"
            style={{ background: "var(--color-ink, #08050f)" }}
          />
        ))}
      </div>

      {/* faint column grid-lines */}
      <div className="pointer-events-none absolute inset-0 flex">
        {Array.from({ length: PANELS - 1 }).map((_, i) => (
          <div key={i} className="relative h-full flex-1">
            <span
              className="intro-gridline absolute right-0 top-0 h-full w-px will-change-transform"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
          </div>
        ))}
      </div>

      {/* centre logo + counter, over the panels */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={logo} className="font-display text-[clamp(2.5rem,9vw,6rem)] font-bold uppercase tracking-[-0.03em] text-white">
          STUDIO<span className="text-accent">.</span>
        </div>
      </div>
      <span
        ref={count}
        className="absolute bottom-6 right-6 text-xs tabular-nums tracking-[0.25em] text-white/45 md:bottom-8 md:right-10"
        style={{ fontFamily: "var(--font-jbmono), monospace" }}
      >
        000
      </span>
    </div>
  );
}
