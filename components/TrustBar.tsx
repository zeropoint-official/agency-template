"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * TrustBar — the single horizontal proof strip under the hero.
 * Gradient figures count up once when the strip enters the viewport;
 * labels stay white, background stays dark (per the brand spec).
 */

const STATS = [
  { value: 750, prefix: "", suffix: "M+", label: "Views generated" },
  { value: 15, prefix: "", suffix: "", label: "Years in sales" },
  { value: 500, prefix: "$", suffix: "M+", label: "Transactions closed" },
] as const;

export default function TrustBar() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray<HTMLElement>(".stat-num");

      if (reduced) return; // figures are server-rendered at their final value

      nums.forEach((num) => {
        const target = Number(num.dataset.value ?? 0);
        const prefix = num.dataset.prefix ?? "";
        const suffix = num.dataset.suffix ?? "";
        const proxy = { v: 0 };
        gsap.to(proxy, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            num.textContent = `${prefix}${Math.round(proxy.v)}${suffix}`;
          },
        });
      });

      gsap.from(".stat-cell", {
        opacity: 0,
        y: 22,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-label="VIVIA track record"
      className="relative border-y border-white/10 bg-ink-2"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 md:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="stat-cell flex flex-col gap-1.5 border-b border-white/10 px-6 py-8 md:border-b-0 md:border-r md:px-10 md:py-10"
          >
            <span
              className="stat-num text-accent font-display text-3xl font-bold tabular-nums md:text-4xl"
              data-value={s.value}
              data-prefix={s.prefix}
              data-suffix={s.suffix}
            >
              {`${s.prefix}${s.value}${s.suffix}`}
            </span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/55">
              {s.label}
            </span>
          </div>
        ))}

        {/* The fourth cell is a claim, not a figure. */}
        <div className="stat-cell col-span-2 flex items-center gap-3 px-6 py-8 md:col-span-1 md:px-10 md:py-10">
          <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_10px_var(--color-accent-cyan)]" />
          <span className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.26em] text-white/80">
            South Florida&rsquo;s premier AI agency
          </span>
        </div>
      </div>
    </section>
  );
}
