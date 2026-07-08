'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, ScrollTrigger } from '@/utils/gsap';

type Problem = {
  n: string;
  eyebrow: string;
  title: string;
  vertical: string;
  body: string;
  img: string;
  accent: string;
};

const problems: Problem[] = [
  {
    n: '01',
    eyebrow: 'Pattern / Hero Déjà Vu',
    title: 'One Layout — Every Single Tab.',
    vertical: 'Hero Déjà Vu',
    body: 'Same hero, same three columns, same flat gradient. Default Claude Code output ships templates dressed up as websites — and clients can spot it from the first scroll.',
    img: '/generic_websites/generic_ai_1.jpeg',
    accent: 'from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff]',
  },
  {
    n: '02',
    eyebrow: 'Pattern / Static Stack',
    title: 'A Page That Refuses to Move.',
    vertical: 'Static Stack',
    body: 'Premium sites guide your eye like a film. Defaults give you a stack of static cards with a fade-in on scroll — and call it a day. No pacing, no payoff.',
    img: '/generic_websites/generic_website_2.jpeg',
    accent: 'from-[#a6c8ff] via-[#80ffea] to-[#ffd28a]',
  },
  {
    n: '03',
    eyebrow: 'Pattern / Glass Over Glass',
    title: 'Hierarchy Lost in Blur.',
    vertical: 'Glass Over Glass',
    body: 'Random blur, random color, random hierarchy. Headlines fight their backgrounds, contrast fails WCAG, and nothing feels intentional. Just busy.',
    img: '/generic_websites/generic_website_3.jpeg',
    accent: 'from-[#ff9ad8] via-[#b388ff] to-[#5ec8ff]',
  },
  {
    n: '04',
    eyebrow: 'Pattern / Project Not Product',
    title: 'Looks Built — Not Worth Paying For.',
    vertical: 'Project Not Product',
    body: 'Clients can spot generic. The work does not close. You leave money — and creative range — on the table while better-positioned studios eat the brief.',
    img: '/generic_websites/generic_website_4.jpeg',
    accent: 'from-[#b388ff] via-[#5ec8ff] to-[#80ffea]',
  },
];

const total = problems.length;
const ACTIVE_FLEX = 2 * (total - 1);
const INACTIVE_FLEX = 1;

export default function HorizontalAccordion() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const heading = sectionRef.current?.querySelector('.problem-heading');
      if (heading) {
        gsap.fromTo(
          heading.querySelectorAll('.heading-line > span'),
          { yPercent: 110, rotate: 4, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.08,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
          }
        );
      }

      gsap.fromTo(
        '.problem-eyebrow, .problem-intro',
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

      gsap.fromTo(
        '.stage-frame',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: stageRef.current, start: 'top 85%' },
        }
      );

      // Scroll-driven accordion: pin stage and advance active index by scroll.
      let lastIdx = -1;
      const st = ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'center center',
        end: `+=${total * 70}%`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(total - 1, Math.floor(self.progress * total * 0.9999));
          if (idx !== lastIdx) {
            lastIdx = idx;
            setActiveIndex(idx);
          }
        },
      });

      return () => {
        st.kill();
      };
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.accordion-card').forEach((card, i) => {
        const isActive = i === activeIndex;
        const openContent = card.querySelector<HTMLElement>('.open-content');
        const closedContent = card.querySelector<HTMLElement>('.closed-content');
        const heroImg = card.querySelector<HTMLElement>('.card-img');
        const titleLines = card.querySelectorAll<HTMLElement>('.open-title span');
        const meta = card.querySelectorAll<HTMLElement>('.open-meta');

        if (isActive && openContent && closedContent) {
          gsap.to(closedContent, { autoAlpha: 0, duration: 0.3, ease: 'power2.out' });
          gsap.to(openContent, {
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: 0.2,
          });
          if (heroImg) {
            gsap.fromTo(
              heroImg,
              { scale: 1.18, filter: 'brightness(0.55) saturate(1.2)' },
              { scale: 1.02, filter: 'brightness(1) saturate(1)', duration: 1.4, ease: 'expo.out' }
            );
          }
          if (titleLines.length) {
            gsap.fromTo(
              titleLines,
              { yPercent: 110, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 1,
                ease: 'expo.out',
                stagger: 0.1,
                delay: 0.25,
              }
            );
          }
          if (meta.length) {
            gsap.fromTo(
              meta,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.08,
                delay: 0.35,
              }
            );
          }
        } else if (openContent && closedContent) {
          gsap.to(openContent, { autoAlpha: 0, duration: 0.25, ease: 'power2.out' });
          gsap.to(closedContent, {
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

  const activeAccent = problems[activeIndex].accent;

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative w-full overflow-hidden bg-[#050505] py-28 md:py-40 text-white"
    >

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-20 md:mb-24">
          <h2 className="problem-heading md:col-span-12 font-display font-medium text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] tracking-[-0.045em]">
            <span className="heading-line block overflow-hidden">
              <span className="inline-block text-gradient">AI builds you a website.</span>
            </span>
            <span className="heading-line block overflow-hidden mt-1">
              <span className="inline-block">
                <span className="text-white/40">Nobody scrolls </span>
                <span className="text-gradient-rainbow shimmer">past the hero.</span>
              </span>
            </span>
          </h2>

          <div className="md:col-start-7 md:col-span-6">
            <p className="problem-intro mt-2 max-w-[58ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-white/65 font-light">
              You can prompt your way to a layout in twenty minutes. The result will
              be functional, technically correct — and completely forgettable. Scroll
              through the four patterns that define the AI-default web.
            </p>
          </div>
        </div>
      </div>

      {/* PINNED STAGE */}
      <div ref={stageRef} className="relative w-full">
        <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
          {/* Stage chrome — eyebrow + counter */}
          <div className="stage-frame relative">
            <div className="flex items-end justify-between mb-5 md:mb-7">
              <div className="flex items-center gap-3 text-[0.62rem] tracking-[0.28em] uppercase text-white/55">
                <span className={`h-px w-10 bg-gradient-to-r ${activeAccent} transition-colors duration-500`} />
                Four failures that define the AI-default web
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden md:inline-flex items-center gap-2 text-[0.62rem] tracking-[0.28em] uppercase text-white/45">
                  <ScrollGlyph />
                  Scroll to advance
                </span>
                <span className="font-display text-[0.85rem] tabular-nums tracking-[0.04em] text-white/70">
                  <span className="text-gradient">{String(activeIndex + 1).padStart(2, '0')}</span>
                  <span className="text-white/30"> / {String(total).padStart(2, '0')}</span>
                </span>
              </div>
            </div>

            {/* Accordion */}
            <div className="flex h-[clamp(440px,68vh,720px)] w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40 backdrop-blur-md">
              {problems.map((p, i) => (
                <AccordionCard
                  key={p.n}
                  problem={p}
                  index={i}
                  total={total}
                  isActive={i === activeIndex}
                  onActivate={() => setActiveIndex(i)}
                />
              ))}
            </div>

            {/* Progress dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {problems.map((p, i) => (
                <button
                  key={p.n}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show problem ${i + 1}`}
                  className="group/dot relative h-2 w-8 overflow-hidden rounded-full bg-white/10"
                >
                  <span
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${p.accent} transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                    style={{ width: i === activeIndex ? '100%' : i < activeIndex ? '100%' : '0%' }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="mt-28 md:mt-40 max-w-[44ch] mx-auto text-center">
          <div className="hairline mb-10" aria-hidden />
          <p className="font-display text-[clamp(1.3rem,2vw,1.9rem)] leading-[1.25] tracking-[-0.02em] text-gradient">
            The AI didn&apos;t fail.{' '}
            <span className="text-white/40">It was never given a direction.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function AccordionCard({
  problem,
  index,
  total,
  isActive,
  onActivate,
}: {
  problem: Problem;
  index: number;
  total: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  const grow = isActive ? ACTIVE_FLEX : INACTIVE_FLEX;

  return (
    <button
      type="button"
      onClick={onActivate}
      aria-expanded={isActive}
      aria-label={problem.title}
      className="accordion-card relative h-full overflow-hidden border-r border-white/10 last:border-r-0 transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none"
      style={{ flexGrow: grow, flexBasis: 0, flexShrink: 1 }}
    >
      <div className="absolute inset-0">
        <Image
          src={problem.img}
          alt=""
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="card-img object-cover"
          priority={index === 0}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: isActive
            ? 'linear-gradient(115deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.55) 100%)'
            : 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.85) 100%)',
        }}
      />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <span
        className={`pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${problem.accent} transition-opacity duration-700`}
        style={{ opacity: isActive ? 0.9 : 0 }}
      />
      <span
        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${problem.accent} transition-opacity duration-700`}
        style={{ opacity: isActive ? 0.5 : 0 }}
      />

      {/* CLOSED — vertical strip */}
      <div
        className="closed-content absolute inset-0 flex flex-col items-center justify-between py-6 md:py-8 px-2 md:px-3"
        style={{ opacity: isActive ? 0 : 1, visibility: isActive ? 'hidden' : 'visible' }}
      >
        <span className="font-display text-[0.85rem] leading-none font-medium text-white/80 tabular-nums">
          {problem.n}
        </span>

        <span
          className="font-display text-[clamp(0.78rem,1.1vw,0.95rem)] tracking-[0.32em] uppercase text-white/85 whitespace-nowrap font-medium"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {problem.vertical}
        </span>

        <span
          className={`h-8 w-px bg-gradient-to-b ${problem.accent} opacity-60`}
          aria-hidden
        />
      </div>

      {/* OPEN — full card */}
      <div
        className="open-content absolute inset-0 flex flex-col justify-between p-6 md:p-10"
        style={{ opacity: isActive ? 1 : 0, visibility: isActive ? 'visible' : 'hidden' }}
      >
        <div className="flex items-start justify-between gap-6">
          <div className="open-meta flex items-center gap-3">
            <span className={`font-display text-[1.4rem] leading-none font-medium bg-clip-text text-transparent bg-gradient-to-br ${problem.accent}`}>
              {problem.n}
            </span>
            <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/70 font-medium">
              {problem.eyebrow}
            </span>
          </div>
          <div className="open-meta hidden md:flex items-center gap-2 text-[0.62rem] tracking-[0.28em] uppercase text-white/55">
            <span className="h-1 w-1 rounded-full bg-white/70" />
            In the wild
          </div>
        </div>

        <div className="max-w-[560px]">
          <h3 className="open-title font-display font-medium leading-[0.96] tracking-[-0.035em] text-white text-[clamp(2rem,4.6vw,4rem)]">
            <span className="block overflow-hidden">
              <span className="block">{problem.title}</span>
            </span>
          </h3>

          <p className="open-meta mt-5 max-w-[44ch] text-[0.95rem] leading-[1.65] text-white/65 font-light">
            {problem.body}
          </p>

          <div className="open-meta mt-7 inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md text-[0.72rem] tracking-[0.22em] uppercase text-white/90 transition-colors duration-300 hover:bg-white/[0.08] hover:border-white/30">
              <span className={`h-1 w-1 rounded-full bg-gradient-to-r ${problem.accent}`} />
              Inspect {problem.n}
              <ArrowGlyph />
            </span>
            <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/35">
              {index + 1} of {total}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

function ScrollGlyph() {
  return (
    <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden>
      <rect x="0.5" y="0.5" width="9" height="13" rx="4.5" stroke="currentColor" />
      <rect x="4.5" y="3" width="1" height="3" rx="0.5" fill="currentColor">
        <animate attributeName="y" values="3;6;3" dur="1.6s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

function ArrowGlyph() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
