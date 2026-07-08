'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';

type Outcome = {
  n: string;
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
  accent: string;
  orb: string;
  span: string;
  glyph: ReactNode;
};

const outcomes: Outcome[] = [
  {
    n: '01',
    eyebrow: 'Land / Agency Rates',
    title: 'Clients who never argue about price.',
    body: 'When your portfolio moves like a film, the conversation flips. You stop selling and start filtering — by fit, by budget, by ambition.',
    meta: 'Inbound · Filtered · Closed',
    accent: 'from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff]',
    orb: 'from-[#ff9ad8] via-[#b388ff] to-[#5ec8ff]',
    span: 'md:col-span-7',
    glyph: <CrosshairGlyph />,
  },
  {
    n: '02',
    eyebrow: 'Price / Studio Tier',
    title: '€2K — €5K per project.',
    body: 'The system positions you as the studio in the room, not a freelancer with a Webflow template.',
    meta: 'Per project · Net new',
    accent: 'from-[#a6c8ff] via-[#80ffea] to-[#ffd28a]',
    orb: 'from-[#80ffea] via-[#a6c8ff] to-[#ffd28a]',
    span: 'md:col-span-5',
    glyph: <CurrencyGlyph />,
  },
  {
    n: '03',
    eyebrow: 'Speed / Ship Cycle',
    title: 'Two weeks, not two months.',
    body: 'AI does the lift. You do the direction. Output that used to take a team now ships from your laptop.',
    meta: '14 days · Avg cycle',
    accent: 'from-[#ff9ad8] via-[#b388ff] to-[#5ec8ff]',
    orb: 'from-[#b388ff] via-[#ff9ad8] to-[#ffd28a]',
    span: 'md:col-span-4',
    glyph: <ClockGlyph />,
  },
  {
    n: '04',
    eyebrow: 'System / Repeatable',
    title: 'Taste, on demand.',
    body: 'Same workflow. Same prompts. Same review beats. Different brief — every time.',
    meta: 'Workflow · Receipts',
    accent: 'from-[#80ffea] via-[#a6c8ff] to-[#b388ff]',
    orb: 'from-[#a6c8ff] via-[#80ffea] to-[#b388ff]',
    span: 'md:col-span-4',
    glyph: <SystemGlyph />,
  },
  {
    n: '05',
    eyebrow: 'Stand / Out',
    title: 'Visibly different.',
    body: 'When everyone ships the same default, the only moat is taste — deployed on purpose.',
    meta: 'Moat · Position',
    accent: 'from-[#b388ff] via-[#5ec8ff] to-[#80ffea]',
    orb: 'from-[#5ec8ff] via-[#b388ff] to-[#ff9ad8]',
    span: 'md:col-span-4',
    glyph: <BurstGlyph />,
  },
  {
    n: '06',
    eyebrow: 'Reputation / Compounds',
    title: 'Each ship raises the next brief.',
    body: 'Studio-grade case studies attract studio-grade work. The work you ship next month is set by the work you ship this month.',
    meta: 'Portfolio · Flywheel',
    accent: 'from-[#ffd28a] via-[#ff9ad8] to-[#b388ff]',
    orb: 'from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff]',
    span: 'md:col-span-7',
    glyph: <WaveGlyph />,
  },
];

export default function OutcomeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.outcome-heading .heading-line > span',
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
        '.outcome-lead, .outcome-eyebrow',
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

      gsap.utils.toArray<HTMLElement>('.bento-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 90%' },
          }
        );

        const orb = card.querySelector<HTMLElement>('.card-orb');
        if (orb) {
          gsap.to(orb, {
            x: 'random(-14, 14)',
            y: 'random(-12, 12)',
            duration: gsap.utils.random(6, 9),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="outcome"
      className="relative w-full overflow-hidden bg-[#050505] px-6 md:px-10 py-28 md:py-40 text-white"
    >

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* HEADER — centered editorial */}
        <div className="text-center mb-20 md:mb-24">
          <div className="outcome-eyebrow inline-flex items-center gap-2 py-1.5 px-3 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff]" />
            <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/85 font-medium">
              What this changes
            </span>
          </div>

          <h2 className="outcome-heading mx-auto max-w-[18ch] font-display font-medium text-[clamp(2.6rem,5.8vw,5.4rem)] leading-[1] tracking-[-0.045em]">
            <span className="heading-line block overflow-hidden">
              <span className="inline-block text-gradient">Stop building pretty pages.</span>
            </span>
            <span className="heading-line block overflow-hidden mt-1">
              <span className="inline-block">
                <span className="text-white/40">Start </span>
                <span className="text-gradient-rainbow shimmer">getting paid</span>
                <span className="text-white/40"> for them.</span>
              </span>
            </span>
          </h2>

          <p className="outcome-lead mt-8 max-w-[58ch] mx-auto text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-white/65 font-light">
            The skill isn&apos;t about being prettier on Dribbble — it&apos;s about
            shipping work that closes. Here are the six things that change the
            moment the system is in your hands.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[minmax(260px,auto)] gap-4 md:gap-5">
          {outcomes.map((o, i) => (
            <BentoCard key={o.n} outcome={o} featured={i === 0 || i === 5} />
          ))}

          {/* CTA CARD — closes the grid */}
          <CtaCard />
        </div>
      </div>
    </section>
  );
}

function BentoCard({ outcome, featured }: { outcome: Outcome; featured: boolean }) {
  return (
    <article
      className={`bento-card relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-md group transition-all duration-500 hover:border-white/25 hover:-translate-y-1 ${outcome.span} ${
        featured ? 'min-h-[360px] md:min-h-[400px]' : 'min-h-[260px] md:min-h-[280px]'
      }`}
    >
      {/* Soft orb */}
      <div
        className={`card-orb pointer-events-none absolute -top-16 -right-16 h-56 w-56 md:h-64 md:w-64 rounded-full bg-gradient-to-br ${outcome.orb} opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-55`}
      />
      {/* Rainbow ring on hover */}
      <div className="rainbow-ring opacity-0 group-hover:opacity-60 transition-opacity duration-500" aria-hidden />
      {/* Top hairline accent */}
      <span
        className={`pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${outcome.accent} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}
      />

      <div className="relative h-full flex flex-col p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`font-display text-[clamp(1.3rem,1.6vw,1.6rem)] leading-none font-medium bg-clip-text text-transparent bg-gradient-to-br ${outcome.accent}`}
            >
              {outcome.n}
            </span>
            <span className="text-[0.58rem] tracking-[0.28em] uppercase text-white/55 font-medium">
              {outcome.eyebrow}
            </span>
          </div>

          <span
            className={`relative h-10 w-10 rounded-xl border border-white/12 bg-black/30 flex items-center justify-center text-white/75 transition-all duration-500 group-hover:border-white/30 group-hover:text-white group-hover:scale-110`}
          >
            <span
              className={`absolute inset-0 rounded-xl bg-gradient-to-br ${outcome.orb} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
            />
            <span className="relative">{outcome.glyph}</span>
          </span>
        </div>

        <div className="mt-auto pt-12">
          <h3
            className={`font-display font-medium leading-[1.05] tracking-[-0.028em] text-gradient max-w-[18ch] ${
              featured
                ? 'text-[clamp(1.6rem,2.4vw,2.4rem)]'
                : 'text-[clamp(1.25rem,1.6vw,1.7rem)]'
            }`}
          >
            {outcome.title}
          </h3>
          <p
            className={`mt-3 leading-[1.6] text-white/55 font-light max-w-[44ch] ${
              featured ? 'text-[0.98rem]' : 'text-[0.9rem]'
            }`}
          >
            {outcome.body}
          </p>
        </div>

        <div className="mt-6 pt-5 flex items-center justify-between text-[0.62rem] tracking-[0.22em] uppercase text-white/45 border-t border-white/8">
          <span>{outcome.meta}</span>
          <span className="inline-flex items-center gap-1.5 transition-all duration-500 group-hover:text-white/85 group-hover:gap-2.5">
            <span className={`h-px w-6 bg-gradient-to-r ${outcome.accent}`} />
            <ArrowGlyph />
          </span>
        </div>
      </div>
    </article>
  );
}

function CtaCard() {
  return (
    <article className="bento-card relative md:col-span-5 min-h-[260px] md:min-h-[280px] overflow-hidden rounded-[1.5rem] border border-white/15 bg-gradient-to-br from-white/[0.07] via-white/[0.03] to-white/[0.01] backdrop-blur-md group transition-all duration-500 hover:border-white/30 hover:-translate-y-1 cursor-pointer">
      <div className="card-orb pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gradient-to-br from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff] opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70" />
      <div className="rainbow-ring opacity-50 group-hover:opacity-90 transition-opacity duration-500" aria-hidden />

      <div className="relative h-full flex flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between">
          <span className="text-[0.58rem] tracking-[0.3em] uppercase text-white/65 font-medium">
            The math
          </span>
          <span className="font-display text-[0.78rem] tabular-nums tracking-[0.04em] text-white/55">
            → 07
          </span>
        </div>

        <div>
          <p className="font-display font-medium text-[clamp(1.5rem,2.2vw,2.2rem)] leading-[1.15] tracking-[-0.028em] text-gradient max-w-[18ch]">
            One project pays for this system{' '}
            <span className="text-gradient-rainbow shimmer">a hundred times over.</span>
          </p>

          <div className="mt-6 inline-flex items-center gap-2 py-2.5 px-4 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:border-white">
            <span className="text-[0.7rem] tracking-[0.22em] uppercase font-medium">
              Run the numbers
            </span>
            <ArrowGlyph />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ──────── ICON GLYPHS ──────── */

function CrosshairGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
      <path d="M8 0v3M8 13v3M0 8h3M13 8h3" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function CurrencyGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M11 3.5C10 2.5 8.5 2 7 2C4.5 2 3 3.5 3 5C3 8 11 7 11 10C11 11.5 9.5 13 7 13C5.5 13 4 12.5 3 11.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
      <path d="M7 0v2M7 13v3" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function ClockGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1" />
      <path d="M8 4v4.5L11 10" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

function SystemGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="1" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1" />
      <rect x="9" y="1" width="6" height="6" stroke="currentColor" strokeWidth="1" />
      <rect x="1" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1" />
      <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}

function BurstGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 1v4M8 11v4M1 8h4M11 8h4M3 3l2.5 2.5M10.5 10.5L13 13M3 13l2.5-2.5M10.5 5.5L13 3"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" />
    </svg>
  );
}

function WaveGlyph() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
      <path
        d="M1 8C2.5 8 2.5 4 4 4S5.5 10 7 10 8.5 2 10 2 11.5 11 13 11 14.5 6 17 6"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowGlyph() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
      <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}
