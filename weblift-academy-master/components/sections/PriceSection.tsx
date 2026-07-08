'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/utils/gsap';

const CARDS = [
  {
    k: 'Why so cheap?',
    v: "I&apos;d rather have a thousand people building genuinely great sites than fifty paying €500 for theory.",
  },
  {
    k: "What's the catch?",
    v: "There isn&apos;t one. It&apos;s an entry into the way I work. If it changes how you ship, you&apos;ll know where to find me.",
  },
  {
    k: 'Why not free?',
    v: 'Free gets downloaded and ignored. €20 is the minimum filter that ensures you actually open the PDF.',
  },
];

export default function PriceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.price-anim',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );

      if (anchorRef.current) {
        const line = anchorRef.current.querySelector('.strike');
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 1.1,
              ease: 'power3.inOut',
              delay: 0.4,
              scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
            }
          );
        }
      }

      gsap.fromTo(
        '.massive-20',
        { scale: 0.75, opacity: 0, filter: 'blur(18px)' },
        {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        }
      );

      gsap.to('.price-bg', {
        yPercent: -6,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="price"
      className="relative w-full overflow-hidden bg-[#050505] px-4 md:px-8 py-24 md:py-32 text-white"
    >
      {/* Ambient floor glow under the floating container */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-[90vw] max-w-[1500px] rounded-[3rem] blur-[120px] opacity-70"
        style={{
          background:
            'radial-gradient(ellipse at 25% 60%, rgba(255,160,90,0.35) 0%, rgba(120,60,30,0.18) 35%, transparent 70%)',
        }}
      />

      <div
        className="price-anim relative mx-auto w-full max-w-[1500px] min-h-[88vh] rounded-[2.25rem] overflow-hidden border border-white/12"
        style={{
          boxShadow:
            '0 60px 140px -40px rgba(0,0,0,0.95), 0 30px 90px -30px rgba(255,140,70,0.25), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
      >
        {/* Background image */}
        <div className="absolute inset-0 price-bg">
          <Image
            src="/Create_a_background_image_like_202605211719.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Legibility tints */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/55" />
        </div>

        <div className="absolute inset-0 noise-overlay pointer-events-none" />

        {/* Corner ticks */}
        <FrameTick className="top-4 left-4" />
        <FrameTick className="top-4 right-4 rotate-90" />
        <FrameTick className="bottom-4 left-4 -rotate-90" />
        <FrameTick className="bottom-4 right-4 rotate-180" />

        {/* ─── CONTENT ─── */}
        <div className="relative z-10 flex flex-col min-h-[88vh] px-6 md:px-16 lg:px-24 py-12 md:py-16">
          {/* TOP BAR */}
          <header className="flex items-start justify-between gap-6">
            <div className="price-anim inline-flex items-center gap-2 py-1.5 px-3 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffb277] shadow-[0_0_12px_#ffb277]" />
              <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/85 font-medium">
                The Price
              </span>
            </div>

            <div className="price-anim hidden md:flex items-center gap-3 py-1.5 px-3 rounded-full border border-white/12 bg-black/35 backdrop-blur-md">
              <span className="font-display text-[0.7rem] tabular-nums tracking-[0.06em] text-white/90">
                One-time · PDF
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#80ffea] shadow-[0_0_12px_#80ffea]" />
            </div>
          </header>

          {/* HERO PRICE — original struck → updated */}
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12 md:py-16">
            <p className="price-anim text-[0.65rem] md:text-[0.72rem] tracking-[0.32em] uppercase text-white/55 font-medium">
              A single project earns
            </p>

            <span
              ref={anchorRef}
              className="price-anim relative inline-block mt-5"
            >
              <span className="font-display font-medium text-[clamp(2.4rem,5.5vw,5rem)] leading-[1] tracking-[-0.045em] text-white/80">
                €2,000 – €5,000
              </span>
              <span
                className="strike absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[4px] md:h-[6px] bg-[#ffb277] rounded-full shadow-[0_0_22px_#ffb277]"
                aria-hidden
              />
            </span>

            <p className="price-anim mt-10 md:mt-12 text-[0.65rem] md:text-[0.72rem] tracking-[0.32em] uppercase text-white/55 font-medium">
              This system costs
            </p>

            <div className="massive-20 mt-4 md:mt-6 flex items-baseline justify-center gap-4">
              <span className="font-display font-medium text-[clamp(8rem,22vw,18rem)] leading-[0.85] tracking-[-0.07em] text-gradient-rainbow shimmer">
                €20
              </span>
              <span className="font-display text-white/45 text-[clamp(1.2rem,1.8vw,1.6rem)] tracking-[-0.02em]">
                one-time
              </span>
            </div>

            <p className="price-anim mt-10 max-w-[48ch] text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.7] text-white/65 font-light">
              One coffee. One PDF. One workflow that pays for itself the first
              time you use it.
            </p>

            <a
              href="#cta"
              className="price-anim group mt-10 inline-flex items-center justify-center gap-3 py-4 px-8 rounded-full bg-white text-black font-medium tracking-[-0.01em] hover:bg-white/90 transition-all duration-300 shadow-[0_20px_60px_-12px_rgba(255,255,255,0.35)]"
            >
              Get the System — €20
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* HAIRLINE DIVIDER */}
          <div className="price-anim hairline" aria-hidden />

          {/* EXPLANATIONS — three columns, no panels, just structured text */}
          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-8 text-left">
            {CARDS.map((c, i) => (
              <div key={c.k} className="price-anim">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/65 font-medium">
                    {c.k}
                  </span>
                  <span className="font-display tabular-nums text-[0.7rem] text-white/30">
                    0{i + 1}
                  </span>
                </div>
                <p
                  className="text-[0.92rem] leading-[1.65] text-white/65 font-light"
                  dangerouslySetInnerHTML={{ __html: c.v }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FrameTick({ className }: { className?: string }) {
  return (
    <span
      className={`absolute h-3 w-3 pointer-events-none ${className ?? ''}`}
      style={{
        borderTop: '1px solid rgba(255,255,255,0.4)',
        borderLeft: '1px solid rgba(255,255,255,0.4)',
      }}
      aria-hidden
    />
  );
}
