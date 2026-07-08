'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/utils/gsap';

type Pillar = {
  n: string;
  label: string;
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  body: string;
  shortBody: string;
  stat: string;
  statLabel: string;
  hero: string;
  thumbs: string[];
  accent: string;
};

const pillars: Pillar[] = [
  {
    n: '01',
    label: 'Creative Direction',
    kicker: 'Layer / Taste',
    headlineTop: 'VISUAL CULTURE',
    headlineBottom: 'REDEFINE DEFAULT',
    body: 'A model trained on the average internet returns the average internet. Without a stated visual language — references, mood, restraint, hierarchy — the default is a Bootstrap template wearing 2025 clothing. The layer is taste, expressed as a system.',
    shortBody:
      'The model is built from the average internet. With no stated visual language — references, mood, hierarchy — the default ships generic. The layer is taste, expressed as a system.',
    stat: '320K',
    statLabel: 'References curated',
    hero: '/the_realization/Abstract_macro_photography,_a_single_light.jpeg',
    thumbs: [
      '/frames/desktop/frame_0012.jpg',
      '/frames/desktop/frame_0028.jpg',
      '/frames/desktop/frame_0044.jpg',
      '/frames/desktop/frame_0060.jpg',
      '/frames/desktop/frame_0076.jpg',
      '/frames/desktop/frame_0092.jpg',
    ],
    accent: 'from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff]',
  },
  {
    n: '02',
    label: 'Motion Philosophy',
    kicker: 'Layer / Motion',
    headlineTop: 'KINETIC LANGUAGE',
    headlineBottom: 'MOVEMENT WITH INTENT',
    body: 'Premium motion is a thesis: what enters, what exits, what eases, what holds. Defaults give you fade-up-on-scroll on every element and call that animation. It is noise, not language.',
    shortBody:
      'Premium motion is a thesis — what enters, exits, eases, holds. Defaults stamp fade-up on every element and call it animation. That is noise, not language.',
    stat: '12ms',
    statLabel: 'Avg ease window',
    hero: '/the_realization/Cinematic_extreme_close-up_of_a_hand.jpeg',
    thumbs: [
      '/frames/desktop/frame_0102.jpg',
      '/frames/desktop/frame_0114.jpg',
      '/frames/desktop/frame_0126.jpg',
      '/frames/desktop/frame_0138.jpg',
      '/frames/desktop/frame_0150.jpg',
      '/frames/desktop/frame_0162.jpg',
    ],
    accent: 'from-[#a6c8ff] via-[#80ffea] to-[#ffd28a]',
  },
  {
    n: '03',
    label: 'Scrollytelling Craft',
    kicker: 'Layer / Story',
    headlineTop: 'NARRATIVE SCROLL',
    headlineBottom: 'A FILM ON THE PAGE',
    body: 'Great sites are paced like films — pin, scrub, reveal, release. That requires GSAP timelines wired to Lenis, with intent behind every beat. AI will not invent the script. You have to hand it one.',
    shortBody:
      'Great sites are paced like films — pin, scrub, reveal, release. AI will not invent the script. You have to hand it one, beat by beat.',
    stat: '7 acts',
    statLabel: 'Per landing page',
    hero: '/the_realization/Cinematic_wide_shot_of_a_corridor.jpeg',
    thumbs: [
      '/frames/desktop/frame_0006.jpg',
      '/frames/desktop/frame_0022.jpg',
      '/frames/desktop/frame_0038.jpg',
      '/frames/desktop/frame_0054.jpg',
      '/frames/desktop/frame_0070.jpg',
      '/frames/desktop/frame_0086.jpg',
    ],
    accent: 'from-[#ff9ad8] via-[#b388ff] to-[#5ec8ff]',
  },
];

export default function RealizationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    gsap.fromTo(
      '.realization-heading .heading-line > span',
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

    gsap.fromTo(
      '.realization-eyebrow, .realization-lead',
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );

    gsap.utils.toArray<HTMLElement>('.pillar-row').forEach((row, i) => {
      gsap.fromTo(
        row,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: row, start: 'top 88%' },
        }
      );
    });
  }, { scope: sectionRef });

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.pillar-row').forEach((row, i) => {
        const isActive = i === activeIndex;
        const openPanel = row.querySelector<HTMLElement>('.open-panel');
        const closedPanel = row.querySelector<HTMLElement>('.closed-panel');
        const heroImg = row.querySelector<HTMLElement>('.hero-img');
        const headlineLines = row.querySelectorAll<HTMLElement>('.hero-headline span');
        const statBlock = row.querySelector<HTMLElement>('.hero-stat');

        if (isActive && openPanel && closedPanel) {
          gsap.to(closedPanel, { autoAlpha: 0, duration: 0.35, ease: 'power2.out' });
          gsap.to(openPanel, {
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: 0.15,
          });
          if (heroImg) {
            gsap.fromTo(
              heroImg,
              { scale: 1.12, filter: 'brightness(0.6)' },
              { scale: 1, filter: 'brightness(1)', duration: 1.4, ease: 'expo.out' }
            );
          }
          if (headlineLines.length) {
            gsap.fromTo(
              headlineLines,
              { yPercent: 110, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 1.1,
                ease: 'expo.out',
                stagger: 0.12,
                delay: 0.2,
              }
            );
          }
          if (statBlock) {
            gsap.fromTo(
              statBlock,
              { x: 30, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.35 }
            );
          }
        } else if (openPanel && closedPanel) {
          gsap.to(openPanel, { autoAlpha: 0, duration: 0.3, ease: 'power2.out' });
          gsap.to(closedPanel, {
            autoAlpha: 1,
            duration: 0.4,
            ease: 'power2.out',
            delay: 0.1,
          });
        }
      });
    },
    { dependencies: [activeIndex], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="realization"
      className="relative w-full overflow-hidden bg-[#f5f5f3] py-28 md:py-40 text-[#050505]"
    >

      <div className="relative z-10">
        <div className="px-6 md:px-10 mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-20 md:mb-24">
            <h2 className="realization-heading md:col-span-12 font-display font-medium text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1] tracking-[-0.045em]">
              <span className="heading-line block overflow-hidden">
                <span className="inline-block text-[#050505]">It&apos;s not the AI.</span>
              </span>
              <span className="heading-line block overflow-hidden mt-1">
                <span className="inline-block">
                  <span className="text-black/35">It&apos;s the </span>
                  <span className="text-gradient-rainbow shimmer">missing layer</span>
                  <span className="text-black/35">.</span>
                </span>
              </span>
            </h2>

            <div className="md:col-start-7 md:col-span-6">
              <p className="realization-lead mt-2 max-w-[58ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-black/55 font-light">
                Claude Code is a brilliant engineer with no art director. Strip out
                three things — creative direction, motion, story — and even the best
                model ships generic. Add them back, and the same model ships work that
                looks hand-built by a studio.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-black/10">
          {pillars.map((p, i) => (
            <PillarRow
              key={p.n}
              pillar={p}
              index={i}
              isActive={activeIndex === i}
              onActivate={() => setActiveIndex(i)}
            />
          ))}
        </div>

        <p className="px-6 md:px-10 mt-24 md:mt-32 max-w-[44ch] mx-auto text-center font-display text-[clamp(1.2rem,1.8vw,1.7rem)] leading-[1.3] tracking-[-0.02em] text-[#050505]">
          You weren&apos;t failing.{' '}
          <span className="text-black/35">You were missing the system.</span>
        </p>
      </div>
    </section>
  );
}

function PillarRow({
  pillar,
  index,
  isActive,
  onActivate,
}: {
  pillar: Pillar;
  index: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  return (
    <div
      className="pillar-row group relative border-b border-black/10 overflow-hidden"
      data-active={isActive}
    >
      <button
        type="button"
        onClick={onActivate}
        aria-expanded={isActive}
        className="block w-full text-left cursor-pointer focus:outline-none focus-visible:bg-white/[0.02]"
      >
          <div
            className={`relative w-full transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? 'h-[440px] md:h-[clamp(440px,62vh,720px)]'
                : 'h-[85px] md:h-[clamp(140px,17vh,200px)]'
            }`}
          >
            {/* OPEN PANEL — hero treatment */}
            <div
              className="open-panel absolute inset-0"
              style={{ opacity: isActive ? 1 : 0, visibility: isActive ? 'visible' : 'hidden' }}
            >
              <div className="absolute inset-0">
                <Image
                  src={pillar.hero}
                  alt=""
                  fill
                  className="hero-img object-cover"
                  sizes="100vw"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-black/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
                <div className="noise-overlay absolute inset-0" />
              </div>
  
              <div className="relative h-full px-6 md:px-10 mx-auto max-w-[1400px] flex flex-col justify-between py-6 md:py-10">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <span className={`font-display text-[1.4rem] leading-none font-medium bg-clip-text text-transparent bg-gradient-to-br ${pillar.accent}`}>
                      {pillar.n}
                    </span>
                    <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/70 font-medium">
                      {pillar.kicker}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[0.62rem] tracking-[0.28em] uppercase text-white/55">
                    <span className={`hidden md:block h-px w-10 bg-gradient-to-r ${pillar.accent}`} />
                    Now showing
                  </div>
                </div>
  
                <div className="flex items-end justify-between gap-10">
                  <h3 className="hero-headline font-display font-medium leading-[0.92] tracking-[-0.04em] text-white text-[clamp(2.4rem,6.5vw,6rem)] max-w-[16ch]">
                    <span className="block overflow-hidden">
                      <span className="block">{pillar.headlineTop}</span>
                    </span>
                    <span className="block overflow-hidden text-white/70">
                      <span className="block">{pillar.headlineBottom}</span>
                    </span>
                  </h3>
  
                  <div className="hero-stat hidden md:flex flex-col items-end gap-1 text-right shrink-0">
                    <span className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none font-medium text-gradient">
                      {pillar.stat}
                    </span>
                    <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/55">
                      {pillar.statLabel}
                    </span>
                    <span className={`mt-2 h-px w-16 bg-gradient-to-r ${pillar.accent}`} />
                  </div>
                </div>
              </div>
            </div>
  
            {/* CLOSED PANEL — row treatment */}
            <div
              className="closed-panel absolute inset-0 flex items-center"
              style={{ opacity: isActive ? 0 : 1, visibility: isActive ? 'hidden' : 'visible' }}
            >
              <div className="relative w-full px-6 md:px-10 mx-auto max-w-[1400px]">
                <div className="flex md:grid md:grid-cols-12 gap-4 md:gap-6 items-center justify-between md:justify-start">
                  
                  {/* MOBILE: Icon + Title (Left side) */}
                  <div className="flex md:hidden items-center gap-4">
                    <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-colors duration-300 group-hover:border-black/35">
                      <span className={`absolute inset-0 rounded-full bg-gradient-to-br ${pillar.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-25`} />
                      <PlusIcon />
                    </span>
                    <h3 className="font-display font-medium text-[1.5rem] leading-[1.05] tracking-[-0.03em] text-[#050505]">
                      {pillar.label}
                    </h3>
                  </div>
                  
                  {/* DESKTOP: Icon (Col 1) */}
                  <div className="hidden md:flex col-span-1 items-center gap-3">
                    <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/15 transition-colors duration-300 group-hover:border-black/35">
                      <span className={`absolute inset-0 rounded-full bg-gradient-to-br ${pillar.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-25`} />
                      <PlusIcon />
                    </span>
                  </div>
  
                  {/* DESKTOP: Title (Col 4) */}
                  <div className="hidden md:block col-span-4">
                    <h3 className="font-display font-medium text-[clamp(1.4rem,2vw,2rem)] leading-[1.05] tracking-[-0.03em] text-[#050505] transition-colors duration-500">
                      {pillar.label}
                    </h3>
                    <span className="mt-2 block text-[0.6rem] tracking-[0.32em] uppercase text-black/35">
                      {pillar.n} — {pillar.kicker}
                    </span>
                  </div>
  
                  {/* DESKTOP: Body (Col 4) */}
                  <div className="hidden md:block col-span-4">
                    <p className="text-[0.92rem] leading-[1.6] text-black/55 font-light max-w-[44ch]">
                      {pillar.shortBody}
                    </p>
                  </div>
  
                  {/* DESKTOP: Thumbs (Col 3) */}
                  <div className="hidden md:block col-span-3">
                    <ThumbStrip thumbs={pillar.thumbs} accent={pillar.accent} />
                  </div>
                </div>
  
                <div
                  className={`pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r ${pillar.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-60`}
                />
              </div>
            </div>
          </div>
      </button>
    </div>
  );
}

function ThumbStrip({ thumbs, accent }: { thumbs: string[]; accent: string }) {
  return (
    <div className="flex items-center justify-end gap-1.5">
      {thumbs.slice(0, 6).map((src, i) => (
        <div
          key={i}
          className="relative h-12 w-12 md:h-14 md:w-14 overflow-hidden rounded-md border border-black/10 transition-all duration-500"
          style={{
            transform: `translateY(0)`,
            transitionDelay: `${i * 30}ms`,
          }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="56px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <span className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent} opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-40`} />
        </div>
      ))}
    </div>
  );
}

function PlusIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      className="text-black/50 transition-transform duration-500 group-hover:rotate-90 group-hover:text-black"
    >
      <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
