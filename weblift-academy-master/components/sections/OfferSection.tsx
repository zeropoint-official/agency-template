'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/utils/gsap';

export default function OfferSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Heading lines mask-reveal
      gsap.fromTo(
        '.offer-line > span',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );

      // Generic fade-up for chips, body, cards
      gsap.fromTo(
        '.offer-fade',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );

      // Stat counter
      const statEl = sectionRef.current?.querySelector<HTMLElement>('.stat-number');
      if (statEl) {
        const target = Number(statEl.dataset.value ?? '120');
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: statEl, start: 'top 85%' },
          onUpdate: () => {
            statEl.textContent = Math.round(obj.v).toString();
          },
        });
      }

      // Subtle parallax on the woman + shader
      gsap.to('.woman-layer', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
      gsap.to('.shader-layer', {
        yPercent: 6,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // Slow shimmer-drift on the woman tint
      gsap.to('.woman-tint', {
        backgroundPosition: '200% 50%',
        duration: 18,
        ease: 'none',
        repeat: -1,
      });

      // Floating chip on right
      gsap.to('.float-chip', {
        y: -10,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="offer"
      className="relative w-full min-h-[clamp(900px,118vh,1240px)] overflow-hidden bg-black text-white"
    >
      {/* ─── SHADER BACKGROUND ─── */}
      <div className="absolute inset-0 shader-layer">
        <Image
          src="/shader-background.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Brand tint over shader */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0030]/55 via-[#001425]/35 to-[#002820]/45 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/65" />
      </div>

      {/* ─── WOMAN WITH VISOR (screen-blend hides black bg) ─── */}
      <div className="absolute inset-0 pointer-events-none woman-layer">
        <Image
          src="/futuristic woman with a visor.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden md:block object-cover object-[78%_center] mix-blend-screen"
          style={{ filter: 'brightness(1.1) contrast(1.1) saturate(1.15)' }}
        />
        <Image
          src="/futuristic woman with a visor mobile.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="md:hidden block object-cover mix-blend-screen"
          style={{ filter: 'brightness(1.1) contrast(1.1) saturate(1.15)' }}
        />
        {/* Color grade over the woman — pulls visor toward brand */}
        <div
          className="woman-tint absolute inset-0 mix-blend-overlay opacity-60"
          style={{
            background:
              'linear-gradient(110deg, transparent 35%, rgba(179,136,255,0.35) 55%, rgba(94,200,255,0.30) 75%, rgba(255,154,216,0.25) 100%)',
            backgroundSize: '220% 100%',
            backgroundPosition: '0% 50%',
          }}
        />
      </div>

      {/* ─── LEFT VIGNETTE (so content stays legible) ─── */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/80 via-black/35 to-transparent" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/65 via-transparent to-black/35" />

      {/* ─── NOISE ─── */}
      <div className="absolute inset-0 pointer-events-none noise-overlay" />

      {/* ─── CONTENT ─── */}
      <div className="relative z-10 min-h-[inherit] mx-auto max-w-[1500px] px-6 md:px-10 flex flex-col">


        {/* MIDDLE — big title */}
        <div className="flex-1 flex items-center md:items-end py-12 md:py-16">
          <div className="w-full md:max-w-[64%] lg:max-w-[58%]">
            <h2 className="font-display font-medium leading-[0.86] tracking-[-0.05em] text-white text-[clamp(3.4rem,8.6vw,8rem)]">
              <span className="offer-line block overflow-hidden">
                <span className="inline-block text-white/95">THE SCROLL</span>
              </span>
              <span className="offer-line block overflow-hidden">
                <span className="inline-block text-gradient-rainbow shimmer">ARCHITECT</span>
              </span>
              <span className="offer-line block overflow-hidden">
                <span className="inline-block text-white/55">SYSTEM</span>
                <span className="inline-block text-white/30">.</span>
              </span>
            </h2>

            <p className="offer-fade mt-7 max-w-[48ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-white/70 font-light">
              The exact workflow, prompts, references, and review checkpoints I use to
              ship cinematic, scrollytelling client sites with Claude Code — packaged as
              one ruthlessly practical PDF.
            </p>
          </div>
        </div>

        {/* BOTTOM — stat + CTA */}
        <footer className="flex flex-col md:flex-row items-stretch md:items-end justify-between gap-6 pb-10 md:pb-14">
          {/* Stat card */}
          <div className="offer-fade relative max-w-[280px] rounded-[1.25rem] border border-white/12 bg-black/40 backdrop-blur-md p-5 overflow-hidden">
            <span className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <div className="flex items-baseline gap-1">
              <span
                className="stat-number font-display text-[clamp(3rem,5vw,4.4rem)] leading-none font-medium text-gradient tabular-nums"
                data-value="120"
              >
                0
              </span>
              <span className="font-display text-[1.4rem] leading-none text-white/45">pgs</span>
            </div>
            <div className="hairline mt-4 mb-3" aria-hidden />
            <p className="text-[0.72rem] tracking-[0.22em] uppercase text-white/65 font-medium">
              Workflow · Prompts · Receipts
            </p>
            <p className="mt-1 text-[0.7rem] leading-[1.5] text-white/45 font-light">
              No fluff, no theory, no two-hour intros. Just the working system.
            </p>
          </div>

          {/* CTA card */}
          <div className="offer-fade relative md:max-w-[340px] w-full md:w-auto rounded-[1.25rem] border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-md p-5 overflow-hidden group cursor-pointer transition-all duration-500 hover:border-white/30">
            <div className="rainbow-ring opacity-0 group-hover:opacity-60 transition-opacity duration-500" aria-hidden />

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="block text-[0.6rem] tracking-[0.3em] uppercase text-white/55 mb-2">
                  Reveal the system
                </span>
                <h3 className="font-display font-medium text-[clamp(1.05rem,1.4vw,1.3rem)] leading-[1.15] tracking-[-0.02em] text-gradient">
                  Get the playbook the studio runs on.
                </h3>
              </div>

              <span className="shrink-0 h-10 w-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:rotate-[-45deg]">
                <ArrowGlyph />
              </span>
            </div>

            <div className="hairline my-4" aria-hidden />

            <div className="flex items-center justify-between text-[0.62rem] tracking-[0.24em] uppercase text-white/60">
              <span>One PDF · No login</span>
              <span className="font-display text-white/85 tabular-nums">→ 02</span>
            </div>
          </div>

          {/* Right-side meta column (lives over the woman) */}
          <div className="offer-fade hidden lg:flex flex-col items-end gap-2 self-end pb-1 max-w-[180px] text-right">
            <span className="text-[0.6rem] tracking-[0.3em] uppercase text-white/45">
              Yours forever
            </span>
            <p className="text-[0.72rem] leading-[1.55] text-white/55 font-light">
              Built on live client projects. Not a theory. Not a course.
            </p>
            <span className="mt-2 h-px w-12 bg-gradient-to-r from-transparent via-white/45 to-white/85 self-end" />
          </div>
        </footer>
      </div>

      {/* Edge frame ticks */}
      <div className="absolute top-4 left-4 right-4 bottom-4 pointer-events-none">
        <FrameTick className="top-0 left-0" />
        <FrameTick className="top-0 right-0 rotate-90" />
        <FrameTick className="bottom-0 left-0 -rotate-90" />
        <FrameTick className="bottom-0 right-0 rotate-180" />
      </div>
    </section>
  );
}

function ArrowGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M3 11L11 3M11 3H5M11 3V9"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function FrameTick({ className }: { className?: string }) {
  return (
    <span
      className={`absolute h-3 w-3 ${className ?? ''}`}
      style={{
        borderTop: '1px solid rgba(255,255,255,0.35)',
        borderLeft: '1px solid rgba(255,255,255,0.35)',
      }}
      aria-hidden
    />
  );
}
