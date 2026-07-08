"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * HeroV2 — "the prism".
 *
 * No background photo: the backdrop is a living aurora built from three
 * slow-drifting gradient fields over the ink surface, with a faint blueprint
 * grid. Floating in front of it, a transparent 3D glass "V" (generated for
 * VIVIA, cut out to a PNG) — purple stroke, cyan stroke, the brand gradient
 * as an object. Three glass chips orbit it: Design / Build / Automate.
 * The prism answers the cursor with a soft parallax; everything else is calm.
 */

const CHIPS = [
  { n: "01", label: "Design", pos: "left-[-8%] top-[16%]" },
  { n: "02", label: "Build", pos: "right-[-10%] top-[40%]" },
  { n: "03", label: "Automate", pos: "left-[2%] bottom-[10%]" },
] as const;

export default function HeroV2() {
  const root = useRef<HTMLElement>(null);
  const prismWrap = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".rise-inner", { y: 0, yPercent: 0, opacity: 1 });
        gsap.set(".h2-fade, .h2-prism, .h2-chip", {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      /* Copy entrance. (fromTo with explicit values — the CSS translateY(110%)
         initial state resolves to a pixel matrix that yPercent can't clear.) */
      gsap.fromTo(
        ".h2-head .rise-inner",
        { y: 0, yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.12,
          delay: 0.2,
        }
      );
      gsap.fromTo(
        ".h2-fade",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.65,
        }
      );

      /* The prism blooms in, then breathes forever. */
      gsap.fromTo(
        ".h2-prism",
        { opacity: 0, y: 60, scale: 0.82, filter: "blur(18px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.6,
          ease: "expo.out",
          delay: 0.45,
        }
      );
      gsap.to(".h2-prism-float", {
        y: -16,
        rotate: 2,
        duration: 4.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2,
      });

      /* Orbit chips: staggered arrival + independent float phases. */
      gsap.fromTo(
        ".h2-chip",
        { opacity: 0, y: 26, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.16,
          delay: 1.15,
        }
      );
      gsap.utils.toArray<HTMLElement>(".h2-chip").forEach((chip, i) => {
        gsap.to(chip, {
          y: i % 2 === 0 ? -12 : 10,
          duration: 3 + i * 0.7,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 2.2,
        });
      });

    }, el);

    /* Cursor parallax — pointer devices only, outside the context so the
       listener's lifecycle is owned by this effect. */
    let onMove: ((e: MouseEvent) => void) | null = null;
    if (
      !reduced &&
      window.matchMedia("(pointer: fine)").matches &&
      prismWrap.current
    ) {
      const xTo = gsap.quickTo(prismWrap.current, "x", {
        duration: 0.9,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(prismWrap.current, "y", {
        duration: 0.9,
        ease: "power3.out",
      });
      onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        xTo(nx * 34);
        yTo(ny * 26);
      };
      el.addEventListener("mousemove", onMove);
    }

    return () => {
      if (onMove) el.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={root}
      aria-label="VIVIA — step inside the build"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-ink"
    >
      {/* ── The living background: three drifting aurora fields ── */}
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div
          className="absolute left-[-20%] top-[-30%] h-[80vh] w-[70vw] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(139,92,246,0.32), rgba(139,92,246,0) 70%)",
            filter: "blur(60px)",
            animation: "v2-aurora 16s ease-in-out infinite",
          }}
        />
        <div
          className="absolute right-[-25%] top-[10%] h-[90vh] w-[65vw] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(34,211,238,0.2), rgba(34,211,238,0) 70%)",
            filter: "blur(70px)",
            animation: "v2-aurora 21s ease-in-out -7s infinite reverse",
          }}
        />
        <div
          className="absolute bottom-[-40%] left-[20%] h-[70vh] w-[60vw] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(95,107,255,0.26), rgba(95,107,255,0) 70%)",
            filter: "blur(80px)",
            animation: "v2-aurora 26s ease-in-out -13s infinite",
          }}
        />

        {/* Blueprint grid, masked to the center. */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "76px 76px",
            maskImage:
              "radial-gradient(85% 75% at 50% 45%, black 25%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(85% 75% at 50% 45%, black 25%, transparent 100%)",
          }}
        />

        {/* Floor fade into the trust bar below. */}
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,5,15,0) 0%, rgba(8,5,15,0.9) 100%)",
          }}
        />
      </div>

      {/* Viewfinder ticks. */}
      <span className="tick left-5 top-[4.75rem] border-l-2 border-t-2 md:left-8 md:top-24" />
      <span className="tick right-5 top-[4.75rem] border-r-2 border-t-2 md:right-8 md:top-24" />
      <span className="tick bottom-16 left-5 border-b-2 border-l-2 md:bottom-20 md:left-8" />
      <span className="tick bottom-16 right-5 border-b-2 border-r-2 md:bottom-20 md:right-8" />

      {/* ── Content grid ── */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-6 pb-24 pt-28 md:grid-cols-12 md:gap-6 md:px-12 md:pb-28 md:pt-24">
        {/* Left: the pitch */}
        <div className="order-2 md:order-1 md:col-span-7">
          <div className="h2-fade mb-7 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/60 opacity-0">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]" />
            <span>South Florida&rsquo;s premier AI agency</span>
            <span className="hidden text-white/30 lg:inline">
              26.1° N · 80.1° W
            </span>
          </div>

          <p className="h2-fade mb-4 font-serif text-[clamp(1.15rem,1.8vw,1.6rem)] italic text-white/75 opacity-0">
            Step inside the build<span className="text-accent"> ↓</span>
          </p>

          <h1 className="h2-head font-display font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-[clamp(1.9rem,4.1vw,3.9rem)]">
            <span className="rise-line">
              <span className="rise-inner text-gradient">We build</span>
            </span>
            <span className="rise-line">
              <span className="rise-inner text-accent shimmer">
                brand worlds
              </span>
            </span>
            <span className="rise-line">
              <span className="rise-inner">
                <span className="text-white">that </span>
                <span className="text-white/40">win.</span>
              </span>
            </span>
          </h1>

          <p className="h2-fade mt-8 max-w-[44ch] font-light leading-[1.65] text-white/70 opacity-0 text-[clamp(0.98rem,1.15vw,1.15rem)]">
            Most agencies hand you a website and disappear. We build your
            brand world — design, social media, and automation engineered to
            grow your business.
          </p>

          <div className="h2-fade mt-10 flex flex-wrap items-center gap-5 opacity-0">
            <a href="#contact" className="grad-cta text-sm">
              Schedule intro call <span aria-hidden>↓</span>
            </a>
            <a href="#services" className="ghost-cta text-sm">
              Explore the services
            </a>
          </div>

          <p className="h2-fade mt-10 font-mono text-[0.58rem] uppercase tracking-[0.28em] text-white/40 opacity-0">
            750M+ views generated · $500M+ closed · 15 years in sales
          </p>
        </div>

        {/* Right: the prism */}
        <div className="order-1 md:order-2 md:col-span-5">
          <div
            ref={prismWrap}
            className="relative mx-auto w-[min(72vw,340px)] md:w-full md:max-w-[460px]"
          >
            {/* Orbit ring + core glow behind the glass */}
            <div
              aria-hidden
              className="v2-spin absolute inset-[-8%] rounded-full border border-dashed border-white/10"
            />
            <div
              aria-hidden
              className="absolute inset-[6%] rounded-full"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(95,107,255,0.3), rgba(95,107,255,0) 72%)",
                filter: "blur(30px)",
              }}
            />

            <div className="h2-prism relative opacity-0 will-change-transform">
              <div className="h2-prism-float">
                <Image
                  src="/v2/vivia-v-glass.png"
                  alt="The VIVIA V — a glass prism glowing purple and cyan"
                  width={1024}
                  height={1024}
                  preload
                  sizes="(max-width: 768px) 72vw, 460px"
                  className="h-auto w-full drop-shadow-[0_30px_80px_rgba(95,107,255,0.35)]"
                />
              </div>
            </div>

            {/* Orbiting glass chips */}
            {CHIPS.map((c) => (
              <span
                key={c.n}
                className={`h2-chip absolute ${c.pos} inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 font-mono text-[0.58rem] uppercase tracking-[0.26em] text-white/80 opacity-0 shadow-[0_12px_40px_rgba(8,5,15,0.6)] backdrop-blur-md will-change-transform`}
              >
                <span className="text-accent">{c.n}</span>
                {c.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom HUD ── */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-5 md:px-12 md:pb-7">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-t border-white/10 pt-4 font-mono text-[0.58rem] uppercase tracking-[0.3em] text-white/45">
          <span>VIVIA — Design · Build · Automate</span>
          <span className="h2-fade opacity-0">Scroll to step inside ↓</span>
        </div>
      </div>
    </section>
  );
}
