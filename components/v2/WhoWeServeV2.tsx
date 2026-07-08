"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * WhoWeServeV2 — § 01 on the paper surface.
 *
 * Signature move: a full-width expanding accordion. The three industries sit
 * side by side; the active panel grows and comes up in full colour while the
 * others recede to muted grayscale. Hover (or tap) chooses the industry.
 * On mobile the panels stack vertically, all in colour.
 */

const INDUSTRIES = [
  {
    n: "01",
    title: "Home service businesses",
    meta: "HVAC · Plumbing · Electric",
    line: "The trucks that keep South Florida running — branded like it.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&q=80&auto=format&fit=crop",
    alt: "HVAC technician on a job site",
  },
  {
    n: "02",
    title: "Real estate agents",
    meta: "Listings · Teams · Brokerages",
    line: "Listings that look as good as the homes they sell.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80&auto=format&fit=crop",
    alt: "Luxury home exterior at dusk",
  },
  {
    n: "03",
    title: "Restaurants & hospitality",
    meta: "Dining · Bars · Venues",
    line: "Rooms people photograph — brands people remember.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80&auto=format&fit=crop",
    alt: "Upscale restaurant interior",
  },
] as const;

export default function WhoWeServeV2() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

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
        ".s2-head .rise-inner",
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
      gsap.from(".s2-fade", {
        opacity: 0,
        y: 22,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
      gsap.from(".s2-deck", {
        opacity: 0,
        y: 40,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".s2-deck", start: "top 80%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="serve" ref={root} className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-40">
        {/* eyebrow */}
        <div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-ink/45">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          <span>§ 01 — Elevating local businesses in South Florida</span>
        </div>

        {/* headline */}
        <h2 className="s2-head font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-[clamp(2rem,6vw,4.6rem)]">
          <span className="rise-line">
            <span className="rise-inner">
              <span className="text-ink">We love </span>
              <span className="text-accent shimmer">serving</span>
            </span>
          </span>
          <span className="rise-line">
            <span className="rise-inner text-ink/35">our clients</span>
          </span>
        </h2>

        {/* offset lead */}
        <p className="s2-fade mt-8 max-w-[52ch] font-light leading-[1.7] text-ink/60 text-[clamp(1rem,1.1vw,1.12rem)] md:ml-[41.66%]">
          Home services, real estate, restaurants — the businesses that keep
          South Florida running deserve brands that look like it. Choose your
          industry; we&rsquo;ll make you the obvious choice.
        </p>

        {/* ── The expanding deck (desktop) ── */}
        <div className="s2-deck mt-16 hidden h-[70vh] min-h-[480px] gap-4 md:flex md:mt-24">
          {INDUSTRIES.map((ind, i) => {
            const isActive = active === i;
            return (
              <article
                key={ind.n}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
                data-active={isActive}
                className="group relative cursor-pointer overflow-hidden rounded-[1.25rem] bg-ink outline-offset-4"
                style={{
                  flexGrow: isActive ? 3 : 1,
                  flexBasis: 0,
                  transition:
                    "flex-grow 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Image
                  src={ind.image}
                  alt={ind.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-[filter,transform] duration-[900ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    filter: isActive
                      ? "grayscale(0) brightness(1)"
                      : "grayscale(0.9) brightness(0.55)",
                    transform: isActive ? "scale(1.04)" : "scale(1)",
                  }}
                />
                {/* legibility scrim */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(8,5,15,0.85) 0%, rgba(8,5,15,0.1) 45%, rgba(8,5,15,0.3) 100%)",
                  }}
                />
                {/* ghost index */}
                <span className="text-ghost-stroke absolute right-5 top-4 font-display text-5xl font-bold md:text-6xl">
                  {ind.n}
                </span>
                {/* label */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p className="mb-2 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-white/60">
                    № {ind.n} · {ind.meta}
                  </p>
                  <h3 className="font-display font-bold uppercase leading-[1.05] text-white text-[clamp(1.1rem,1.8vw,1.7rem)]">
                    {ind.title}
                  </h3>
                  <p
                    className="mt-3 max-w-[38ch] font-light leading-[1.6] text-white/70 text-[0.92rem]"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transition: "opacity 0.6s ease 0.15s",
                    }}
                  >
                    {ind.line}
                  </p>
                  <div
                    className="hairline-accent mt-4"
                    style={{
                      width: isActive ? "66%" : "20%",
                      transition: "width 0.9s cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* ── Mobile stack ── */}
        <div className="mt-14 flex flex-col gap-5 md:hidden">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.n}
              className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-ink"
            >
              <Image
                src={ind.image}
                alt={ind.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(8,5,15,0.85) 0%, rgba(8,5,15,0.1) 50%, rgba(8,5,15,0.3) 100%)",
                }}
              />
              <span className="text-ghost-stroke absolute right-5 top-4 font-display text-5xl font-bold">
                {ind.n}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="mb-2 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-white/60">
                  № {ind.n} · {ind.meta}
                </p>
                <h3 className="font-display font-bold uppercase leading-[1.05] text-white text-[1.3rem]">
                  {ind.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="s2-fade mt-16 flex flex-col items-start gap-6 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[36ch] font-serif text-[clamp(1.3rem,2.4vw,1.9rem)] italic leading-[1.25] text-ink/75">
            Your customers are already looking.{" "}
            <span className="text-ink/40">Give them something to find.</span>
          </p>
          <a href="#contact" className="grad-cta text-sm">
            Schedule your strategy session
          </a>
        </div>
      </div>
    </section>
  );
}
