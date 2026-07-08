"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * WhoWeServe — daylight section on the paper surface.
 *
 * Three industry cards open like apertures (clip-path reveal) as they enter,
 * with the photo drifting on its own axis inside the frame. Cards cascade
 * diagonally on desktop; on mobile they stack and reveal one by one.
 */

const INDUSTRIES = [
  {
    n: "01",
    title: "Home service businesses",
    meta: "HVAC · Plumbing · Electric",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80&auto=format&fit=crop",
    alt: "Technician working on site",
  },
  {
    n: "02",
    title: "Real estate agents",
    meta: "Listings · Teams · Brokerages",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop",
    alt: "Luxury home exterior at dusk",
  },
  {
    n: "03",
    title: "Restaurants & hospitality",
    meta: "Dining · Bars · Venues",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&auto=format&fit=crop",
    alt: "Upscale restaurant interior",
  },
] as const;

export default function WhoWeServe() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".rise-inner", { yPercent: 0, opacity: 1 });
        return;
      }

      // Masked headline rise on arrival.
      gsap.to(".serve-head .rise-inner", {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
      gsap.from(".serve-lead", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });

      // Aperture reveal per card + inner image parallax.
      gsap.utils.toArray<HTMLElement>(".serve-card").forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: "inset(16% 10% 16% 10% round 1.25rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
            duration: 1.3,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 78%", once: true },
          }
        );
        const img = card.querySelector("img");
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      });

      gsap.from(".serve-cta", {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".serve-cta", start: "top 88%", once: true },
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
          <span>§ 02 — Elevating local businesses in South Florida</span>
          <span className="hidden text-ink/30 md:inline">
            26.1° N · 80.1° W
          </span>
        </div>

        {/* headline */}
        <h2 className="serve-head font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-[clamp(2rem,6vw,4.6rem)]">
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
        <p className="serve-lead mt-8 max-w-[52ch] font-light leading-[1.7] text-ink/60 text-[clamp(1rem,1.1vw,1.12rem)] md:ml-[41.66%]">
          Home services, real estate, restaurants — the businesses that keep
          South Florida running deserve brands that look like it. We make the
          local favorite look like the obvious choice.
        </p>

        {/* industry cards — diagonal cascade on desktop, stack on mobile */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-3 md:gap-8">
          {INDUSTRIES.map((ind, i) => (
            <article
              key={ind.n}
              className={`serve-card group relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-ink ${
                i === 1 ? "md:mt-16" : i === 2 ? "md:mt-32" : ""
              }`}
            >
              <Image
                src={ind.image}
                alt={ind.alt}
                fill
                className="object-cover transition-transform duration-[1800ms] [transition-timing-function:cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* legibility scrim */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(8,5,15,0.82) 0%, rgba(8,5,15,0.12) 45%, rgba(8,5,15,0.25) 100%)",
                }}
              />
              {/* index — top right */}
              <span className="absolute right-5 top-4 font-display text-5xl font-bold text-ghost-stroke md:text-6xl">
                {ind.n}
              </span>
              {/* label — bottom */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="mb-2 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-white/60">
                  № {ind.n} · {ind.meta}
                </p>
                <h3 className="max-w-[14ch] font-display font-bold uppercase leading-[1.05] text-white text-[clamp(1.25rem,2vw,1.7rem)]">
                  {ind.title}
                </h3>
                <div className="hairline-accent mt-4 w-2/3" />
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="serve-cta mt-16 flex flex-col items-start gap-6 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[36ch] font-serif text-[clamp(1.3rem,2.4vw,1.9rem)] italic leading-[1.25] text-ink/75">
            Your customers are already looking.{" "}
            <span className="text-ink/40">Give them something to find.</span>
          </p>
          <a href="#services" className="grad-cta text-sm">
            Schedule your strategy session
          </a>
        </div>
      </div>
    </section>
  );
}
