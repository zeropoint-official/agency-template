'use client';

import { useRef, useMemo } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/utils/gsap';

type Item = {
  n: string;
  kicker: string;
  title: string;
  desc: string;
  bullets: string[];
  value: number;
  visual: 'workflow' | 'prompts' | 'examples' | 'stack' | 'direction';
};

const items: Item[] = [
  {
    n: '01',
    kicker: 'The Process',
    title: 'The Workflow That Kills Guesswork',
    desc: 'The exact process that turns a blank brief into a cinematic, scrollytelling site — without revisions, chaos, or wasted weeks.',
    bullets: [
      'End-to-end · brief → ship',
      'Removes decision paralysis',
      'Compresses weeks into days',
      'Battle-tested on live work',
    ],
    value: 490,
    visual: 'workflow',
  },
  {
    n: '02',
    kicker: 'The Library',
    title: 'The Vocabulary AI Actually Listens To',
    desc: 'A complete way of speaking to Claude so it ships like a senior — not like a beginner playing with a chatbot.',
    bullets: [
      'Stop wrestling with output',
      'Pull studio-level results',
      'Skip months of trial-and-error',
      'Tested in real client builds',
    ],
    value: 390,
    visual: 'prompts',
  },
  {
    n: '03',
    kicker: 'The Receipts',
    title: 'Live Client Sites, Pulled Apart',
    desc: 'See exactly what made the work close. The decisions, the tradeoffs, and the parts most builders skip without realizing.',
    bullets: [
      'Real paying client work',
      'What the brief asked for',
      'What actually shipped',
      'What you can lift directly',
    ],
    value: 590,
    visual: 'examples',
  },
  {
    n: '04',
    kicker: 'The Stack',
    title: 'The Toolkit Studios Don\'t Talk About',
    desc: 'The exact setup that turns AI output from "fine" into "premium" — and the reason most builders never cross that line.',
    bullets: [
      'Inside the studio kit',
      'Why each piece is there',
      'Configured for speed',
      'Production-grade out the box',
    ],
    value: 290,
    visual: 'stack',
  },
  {
    n: '05',
    kicker: 'The Taste',
    title: 'The Layer Between Generic and Studio',
    desc: 'The judgment most builders never install. The lens that makes AI output look hand-crafted instead of templated.',
    bullets: [
      'Install studio judgment',
      'Direct AI like an art director',
      'Train your eye for premium',
      'Ship with intent, not noise',
    ],
    value: 390,
    visual: 'direction',
  },
];

const TOTAL = items.reduce((s, i) => s + i.value, 0);
const PRICE = 20;

export default function ValueStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const totalRef = useRef<HTMLSpanElement>(null);
  const phaseLabelRef = useRef<HTMLSpanElement>(null);
  const ledgerValueRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const spotlightValueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const wordsFor = useMemo(
    () => items.map((it) => it.title.split(' ')),
    []
  );

  useGSAP(() => {
    // ── Intro header (normal scroll) ──────────────────────────────────
    gsap.fromTo(
      '.vs-heading .heading-line > span',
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
      '.vs-lead',
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );

    if (!pinRef.current) return;

    // Skip pinned choreography on mobile (the static fallback shows everything)
    const mql = window.matchMedia('(min-width: 768px)');
    if (!mql.matches) return;

    // ── Initial state ────────────────────────────────────────────────
    gsap.set('.spotlight-card', { autoAlpha: 0, scale: 0.96 });
    gsap.set('.transform-panel', { autoAlpha: 0 });
    gsap.set('.ledger-entry', { autoAlpha: 0, x: -24 });
    gsap.set('.ledger-divider', { autoAlpha: 0, scaleX: 0, transformOrigin: 'left center' });
    gsap.set('.ledger-total-line', { autoAlpha: 0 });

    // ── Master timeline (pinned + scrubbed) ──────────────────────────
    const PHASES = items.length + 1; // 5 reveals + 1 transformation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinRef.current,
        start: 'top top',
        end: () => `+=${PHASES * 110}%`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(items.length, Math.floor(self.progress * PHASES) + 1);
          if (phaseLabelRef.current) {
            phaseLabelRef.current.textContent =
              idx > items.length
                ? 'Reveal'
                : `${String(idx).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
          }
        },
      },
    });

    items.forEach((item, i) => {
      const phase = i * 1.0;
      const card = `.spotlight-card[data-i="${i}"]`;
      const prevTotal = items.slice(0, i).reduce((s, x) => s + x.value, 0);
      const newTotal = prevTotal + item.value;

      // ── Spotlight in ──────────────────────────────────────────────
      tl.to(card, { autoAlpha: 1, scale: 1, duration: 0.28, ease: 'power3.out' }, phase);

      // Kicker
      tl.fromTo(
        `${card} .sc-kicker`,
        { y: 20, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.25, ease: 'power3.out' },
        phase + 0.04
      );

      // Title word stagger
      tl.fromTo(
        `${card} .sc-word`,
        { yPercent: 110, opacity: 0, filter: 'blur(10px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.45,
          stagger: 0.05,
          ease: 'expo.out',
        },
        phase + 0.08
      );

      // Description + bullets
      tl.fromTo(
        `${card} .sc-desc`,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' },
        phase + 0.22
      );
      tl.fromTo(
        `${card} .sc-bullet`,
        { x: -12, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power3.out' },
        phase + 0.28
      );

      // Visual reveal
      tl.fromTo(
        `${card} .sc-visual`,
        { y: 30, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'expo.out' },
        phase + 0.18
      );

      // Spotlight value count-up (badge on the right of the card)
      const sProxy = { v: 0 };
      tl.to(
        sProxy,
        {
          v: item.value,
          duration: 0.45,
          ease: 'power2.out',
          onUpdate: () => {
            const el = spotlightValueRefs.current[i];
            if (el) el.textContent = `€${Math.round(sProxy.v).toLocaleString('en-IE')}`;
          },
        },
        phase + 0.2
      );

      // ── Ledger entry slide-in ─────────────────────────────────────
      const entry = `.ledger-entry[data-i="${i}"]`;
      tl.to(entry, { autoAlpha: 1, x: 0, duration: 0.35, ease: 'power3.out' }, phase + 0.18);
      tl.to(`${entry} .ledger-divider`, { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power3.out' }, phase + 0.2);

      // Ledger value count
      const lProxy = { v: 0 };
      tl.to(
        lProxy,
        {
          v: item.value,
          duration: 0.4,
          ease: 'power2.out',
          onUpdate: () => {
            const el = ledgerValueRefs.current[i];
            if (el) el.textContent = `€${Math.round(lProxy.v).toLocaleString('en-IE')}`;
          },
        },
        phase + 0.22
      );

      // ── Cumulative total ──────────────────────────────────────────
      if (i === 0) {
        tl.to('.ledger-total-line', { autoAlpha: 1, duration: 0.3 }, phase + 0.15);
      }
      const tProxy = { v: prevTotal };
      tl.to(
        tProxy,
        {
          v: newTotal,
          duration: 0.55,
          ease: 'power2.out',
          onUpdate: () => {
            if (totalRef.current) {
              totalRef.current.textContent = `€${Math.round(tProxy.v).toLocaleString('en-IE')}`;
            }
          },
        },
        phase + 0.25
      );

      // ── Spotlight exit (next phase) ──────────────────────────────
      if (i < items.length - 1) {
        tl.to(card, { autoAlpha: 0, scale: 0.97, duration: 0.25, ease: 'power2.in' }, phase + 0.85);
      }
    });

    // ── Transformation phase ─────────────────────────────────────────
    const tStart = items.length * 1.0;

    tl.to(`.spotlight-card[data-i="${items.length - 1}"]`, { autoAlpha: 0, scale: 0.97, duration: 0.25 }, tStart);

    // Bring the panel in
    tl.to('.transform-panel', { autoAlpha: 1, duration: 0.35, ease: 'power3.out' }, tStart + 0.05);

    // Big total bloom in
    tl.fromTo(
      '.transform-total',
      { scale: 0.6, opacity: 0, filter: 'blur(20px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' },
      tStart + 0.1
    );
    tl.fromTo(
      '.transform-total-label',
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' },
      tStart + 0.18
    );

    // Pulse the ledger total in sync
    tl.to(
      '.ledger-total-value',
      { scale: 1.08, color: '#ffffff', duration: 0.4, ease: 'power2.inOut', yoyo: true, repeat: 1 },
      tStart + 0.2
    );

    // Strike draws diagonal across the total
    tl.fromTo(
      '.transform-strike',
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.55, ease: 'power3.inOut' },
      tStart + 0.42
    );

    // Total falls + fades
    tl.to(
      '.transform-total',
      { y: 40, opacity: 0.35, scale: 0.85, duration: 0.5, ease: 'power3.in' },
      tStart + 0.6
    );
    tl.to(
      '.transform-strike',
      { opacity: 0.25, duration: 0.4 },
      tStart + 0.62
    );

    // Particle burst
    tl.fromTo(
      '.transform-spark',
      { scale: 0, opacity: 0 },
      {
        scale: 1.6,
        opacity: 1,
        duration: 0.55,
        ease: 'expo.out',
        stagger: { amount: 0.18, from: 'center' },
      },
      tStart + 0.55
    );
    tl.to(
      '.transform-spark',
      { opacity: 0, duration: 0.45, ease: 'power2.in' },
      tStart + 0.95
    );

    // Radial glow pulse
    tl.fromTo(
      '.transform-glow',
      { scale: 0.4, opacity: 0 },
      { scale: 1, opacity: 0.9, duration: 0.55, ease: 'expo.out' },
      tStart + 0.55
    );
    tl.to(
      '.transform-glow',
      { opacity: 0.4, duration: 0.4 },
      tStart + 1.0
    );

    // €20 emerges
    tl.fromTo(
      '.transform-twenty',
      { scale: 0.3, opacity: 0, filter: 'blur(24px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'expo.out' },
      tStart + 0.7
    );

    // €20 label + CTA
    tl.fromTo(
      '.transform-twenty-label',
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' },
      tStart + 0.95
    );
    tl.fromTo(
      '.transform-cta',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
      tStart + 1.05
    );

    // Refresh after layout settles
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="value-stack"
      className="relative w-full bg-[#050505] text-white"
    >
      {/* Intro */}
      <div className="relative px-6 md:px-10 pt-28 md:pt-40 pb-16 md:pb-20 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1400px]">
          <h2 className="vs-heading md:col-span-12 md:col-start-1 font-display font-medium text-[clamp(2.4rem,5.6vw,5rem)] leading-[1] tracking-[-0.045em]">
            <span className="heading-line block overflow-hidden">
              <span className="inline-block text-gradient">Everything I&apos;ve learned,</span>
            </span>
            <span className="heading-line block overflow-hidden mt-1">
              <span className="inline-block">
                <span className="text-white/40">distilled into a </span>
                <span className="text-gradient-rainbow shimmer">single system</span>
                <span className="text-white/40">.</span>
              </span>
            </span>
          </h2>

          <p className="vs-lead mt-8 max-w-[58ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-white/65 font-light">
            Five components. Each one valuable on its own. Watch them stack —
            then watch what happens to the price.
          </p>
        </div>
      </div>

      {/* ── Pinned stage ─────────────────────────────────────────────── */}
      <div
        ref={pinRef}
        className="relative w-full h-screen overflow-hidden hidden md:block"
      >
        {/* Ambient halos */}

        {/* HUD */}
        <div className="absolute top-0 left-0 right-0 z-30 px-8 lg:px-14 py-6 flex items-center justify-between text-[0.6rem] tracking-[0.32em] uppercase text-white/55 font-medium pointer-events-none">
          <span className="inline-flex items-center gap-3">
            <span className="relative flex h-[6px] w-[6px]">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-white" />
            </span>
            The Stack
          </span>
          <span className="flex items-center gap-3">
            <span>Component</span>
            <span ref={phaseLabelRef} className="text-white font-display text-[0.95rem] tracking-[-0.01em] tabular-nums">
              01 / 05
            </span>
          </span>
        </div>

        {/* Stage grid */}
        <div className="relative z-10 h-full grid grid-cols-12 gap-8 lg:gap-12 px-8 lg:px-14 pt-20 pb-12">
          {/* ── Ledger ────────────────────────────────────────────── */}
          <aside className="col-span-4 lg:col-span-4 flex flex-col">
            <span className="block text-[0.6rem] tracking-[0.32em] uppercase text-white/45 font-medium mb-6">
              The Ledger
            </span>

            <ol className="flex flex-col">
              {items.map((it, i) => (
                <li
                  key={it.n}
                  data-i={i}
                  className="ledger-entry py-3 lg:py-3.5 group"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-white/45 tabular-nums">
                      {it.n}
                    </span>
                    <span className="font-display font-medium text-[0.85rem] lg:text-[0.95rem] tracking-[-0.01em] text-white/85 flex-1 truncate">
                      {it.kicker}
                    </span>
                    <span
                      ref={(el) => { ledgerValueRefs.current[i] = el; }}
                      className="font-display font-medium text-[0.95rem] lg:text-[1.05rem] tabular-nums text-gradient-rainbow shimmer"
                    >
                      €0
                    </span>
                  </div>
                  <span className="ledger-divider block mt-2 h-px bg-gradient-to-r from-white/30 via-white/10 to-transparent" />
                </li>
              ))}
            </ol>

            <div className="ledger-total-line mt-auto pt-8">
              <div className="h-px bg-white/15 mb-5" />
              <span className="block text-[0.6rem] tracking-[0.32em] uppercase text-white/55 font-medium mb-2">
                Stack Value
              </span>
              <span
                ref={totalRef}
                className="ledger-total-value font-display font-medium text-[clamp(2.4rem,3.6vw,3.4rem)] leading-none tracking-[-0.04em] text-gradient-rainbow shimmer tabular-nums block transition-colors"
              >
                €0
              </span>
            </div>
          </aside>

          {/* ── Spotlight deck ──────────────────────────────────────── */}
          <div className="col-span-8 lg:col-span-8 relative">
            {items.map((it, i) => (
              <article
                key={it.n}
                data-i={i}
                className="spotlight-card absolute inset-0 flex flex-col justify-center"
              >
                <div className="relative glass-panel-strong p-7 lg:p-10 overflow-hidden">
                  <div className="rainbow-ring" aria-hidden />

                  <div className="grid grid-cols-12 gap-6 lg:gap-10 items-start">
                    <div className="col-span-7 flex flex-col gap-5">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-[1.4rem] font-medium tracking-[-0.02em] text-transparent bg-clip-text bg-gradient-to-b from-white/60 to-white/15 tabular-nums">
                          {it.n}
                        </span>
                        <span className="sc-kicker text-[0.62rem] tracking-[0.28em] uppercase text-white/55 font-medium">
                          {it.kicker}
                        </span>
                      </div>

                      <h3 className="font-display font-medium text-[clamp(1.8rem,2.4vw,2.4rem)] leading-[1.05] tracking-[-0.03em] text-gradient">
                        {wordsFor[i].map((w, wi) => (
                          <span key={wi} className="inline-block overflow-hidden align-bottom">
                            <span className="sc-word inline-block">{w}{wi < wordsFor[i].length - 1 ? ' ' : ''}</span>
                          </span>
                        ))}
                      </h3>

                      <p className="sc-desc text-[0.95rem] leading-[1.65] text-white/65 font-light max-w-[44ch]">
                        {it.desc}
                      </p>

                      <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.85rem] text-white/65">
                        {it.bullets.map((b) => (
                          <li key={b} className="sc-bullet flex items-center gap-2.5">
                            <span className="h-1 w-3 bg-gradient-to-r from-white/80 to-transparent rounded-full" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-5">
                      <div className="sc-visual relative aspect-[5/6] w-full rounded-[1.25rem] overflow-hidden bg-gradient-to-br from-[#0e0e14] via-[#0a0a0e] to-[#0a0a10] border border-white/10">
                        <VisualForVariant variant={it.visual} />
                      </div>

                      <div className="mt-5 flex items-baseline justify-between">
                        <span className="text-[0.6rem] tracking-[0.28em] uppercase text-white/45 font-medium">
                          Value
                        </span>
                        <span
                          ref={(el) => { spotlightValueRefs.current[i] = el; }}
                          className="font-display font-medium text-[1.8rem] leading-none tracking-[-0.025em] text-gradient-rainbow shimmer tabular-nums"
                        >
                          €0
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* ── Transformation panel ─────────────────────────── */}
            <div className="transform-panel absolute inset-0 flex items-center justify-center">
              <div className="relative w-full glass-panel-strong p-10 lg:p-14 overflow-hidden">
                <div className="rainbow-ring" aria-hidden />

                {/* Sparkles */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {Array.from({ length: 14 }).map((_, i) => {
                    const angle = (i / 14) * Math.PI * 2;
                    const r = 180 + (i % 3) * 40;
                    const x = Math.cos(angle) * r;
                    const y = Math.sin(angle) * r;
                    return (
                      <span
                        key={i}
                        className="transform-spark absolute h-2 w-2 rounded-full"
                        style={{
                          transform: `translate(${x}px, ${y}px)`,
                          background:
                            'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,154,216,0.6) 40%, transparent 70%)',
                          filter: 'blur(0.5px)',
                        }}
                      />
                    );
                  })}
                </div>

                {/* Radial glow */}
                <div
                  className="transform-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,154,216,0.4) 0%, rgba(166,200,255,0.25) 40%, transparent 70%)',
                    mixBlendMode: 'screen',
                    filter: 'blur(40px)',
                  }}
                  aria-hidden
                />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <span className="transform-total-label block text-[0.6rem] tracking-[0.32em] uppercase text-white/55 font-medium mb-4">
                    Stack Value
                  </span>

                  <div className="relative inline-block">
                    <span className="transform-total font-display font-medium text-[clamp(4rem,9vw,8rem)] leading-none tracking-[-0.05em] text-gradient-rainbow shimmer tabular-nums">
                      €{TOTAL.toLocaleString('en-IE')}
                    </span>
                    <span
                      className="transform-strike absolute left-[-6%] right-[-6%] top-1/2 -translate-y-1/2 h-[6px] md:h-[10px] rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, #ff9ad8 0%, #a6c8ff 50%, #80ffea 100%)',
                        boxShadow: '0 0 24px rgba(255,154,216,0.55)',
                      }}
                      aria-hidden
                    />
                  </div>

                  <div className="my-3 h-8 w-px bg-white/0" />

                  <div className="relative">
                    <span className="transform-twenty font-display font-medium text-[clamp(6rem,14vw,12rem)] leading-none tracking-[-0.05em] text-gradient-rainbow shimmer tabular-nums">
                      €{PRICE}
                    </span>
                  </div>

                  <span className="transform-twenty-label mt-4 inline-flex items-center gap-3 py-1.5 px-3 rounded-full border border-white/15 text-[0.62rem] tracking-[0.3em] uppercase text-white/70 font-medium">
                    <span className="h-1 w-1 rounded-full bg-white/80" />
                    One time · Today
                  </span>

                  <a
                    href="#cta"
                    className="transform-cta mt-8 inline-flex items-center justify-center gap-3 py-4 px-7 rounded-full bg-white text-black font-medium tracking-[-0.01em] hover:bg-white/90 transition"
                  >
                    Get the System — €{PRICE}
                    <span className="text-lg">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[0.58rem] tracking-[0.36em] uppercase text-white/35 font-medium pointer-events-none">
          Scroll · stack assembling
        </div>
      </div>

      {/* ── Mobile fallback ─────────────────────────────────────────── */}
      <div className="md:hidden px-6 pt-12 pb-24">
        <ol className="flex flex-col">
          {items.map((it) => (
            <li key={it.n} className="py-7 border-t border-white/10 last:border-b">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[0.62rem] tracking-[0.22em] uppercase text-white/45">
                  {it.n}
                </span>
                <span className="font-display font-medium text-[1.2rem] text-gradient flex-1">
                  {it.title}
                </span>
                <span className="font-display font-medium text-gradient-rainbow shimmer">
                  €{it.value}
                </span>
              </div>
              <p className="mt-3 text-[0.9rem] leading-[1.6] text-white/55 font-light">{it.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 glass-panel-strong p-7 relative overflow-hidden text-center">
          <div className="rainbow-ring" aria-hidden />
          <span className="block text-[0.6rem] tracking-[0.32em] uppercase text-white/55 mb-2">
            Stack value
          </span>
          <span className="font-display font-medium text-[3rem] leading-none tracking-[-0.04em] text-gradient-rainbow shimmer block">
            €{TOTAL.toLocaleString('en-IE')}
          </span>
          <div className="my-4 h-px bg-white/15" />
          <span className="block text-[0.6rem] tracking-[0.32em] uppercase text-white/55 mb-2">
            Your price today
          </span>
          <span className="font-display font-medium text-[4rem] leading-none tracking-[-0.045em] text-gradient-rainbow shimmer block">
            €{PRICE}
          </span>
          <a
            href="#cta"
            className="mt-7 inline-flex items-center justify-center gap-3 py-3.5 px-6 rounded-full bg-white text-black font-medium tracking-[-0.01em]"
          >
            Get the System — €{PRICE}
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Spotlight visual mockups ─────────────────────────────────────── */

function VisualForVariant({ variant }: { variant: Item['visual'] }) {
  switch (variant) {
    case 'workflow':
      return <WorkflowVisual />;
    case 'prompts':
      return <PromptsVisual />;
    case 'examples':
      return <ExamplesVisual />;
    case 'stack':
      return <StackVisual />;
    case 'direction':
      return <DirectionVisual />;
  }
}

/* ── A tiny redacted-line skeleton — used across visuals to imply content without revealing it ── */
function RedactedBar({ w = '100%', h = 8, dim = 0.18 }: { w?: string; h?: number; dim?: number }) {
  return (
    <span
      className="block rounded-full"
      style={{
        width: w,
        height: h,
        background: `linear-gradient(90deg, rgba(255,255,255,${dim}) 0%, rgba(255,255,255,${dim * 0.45}) 100%)`,
        filter: 'blur(1.5px)',
      }}
    />
  );
}

function LockBadge({ label = 'Locked preview' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.52rem] tracking-[0.26em] uppercase text-white/45 font-mono">
      <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" aria-hidden>
        <path
          d="M7 11V7a5 5 0 1110 0v4M5 11h14v10H5V11z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </span>
  );
}

function WorkflowVisual() {
  return (
    <div className="absolute inset-0 p-6 flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/45 font-medium">
          The Process
        </span>
        <LockBadge label="Inside" />
      </div>

      <div className="relative mt-6 mb-auto flex-1">
        {/* Vertical spine */}
        <span
          className="absolute left-[15px] top-2 bottom-2 w-px"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.05) 100%)',
          }}
        />
        <ul className="relative flex flex-col gap-3.5">
          {[0, 1, 2, 3, 4].map((i) => {
            const active = i === 2;
            return (
              <li key={i} className="flex items-center gap-3.5">
                <span
                  className={`relative h-[10px] w-[10px] rounded-full ${active ? 'bg-white' : 'bg-white/25'}`}
                >
                  {active && (
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        boxShadow: '0 0 12px rgba(255,255,255,0.8)',
                      }}
                    />
                  )}
                </span>
                <div className="flex-1 flex items-center gap-3">
                  <RedactedBar w={active ? '88%' : '62%'} h={7} dim={active ? 0.35 : 0.16} />
                </div>
                {active && (
                  <span className="text-[0.5rem] tracking-[0.24em] uppercase text-white/65 font-mono">
                    you are here
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent my-3" />
      <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/35 font-mono">
        Step-by-step inside
      </span>
    </div>
  );
}

function PromptsVisual() {
  return (
    <div className="absolute inset-0 p-6 flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/45 font-medium">
          The Library
        </span>
        <LockBadge />
      </div>

      <div className="relative mt-4 flex-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-x-0 glass-panel p-3.5 flex flex-col gap-2"
            style={{
              top: `${i * 26}px`,
              transform: `rotate(${(i - 1) * 1.5}deg)`,
              zIndex: 3 - i,
              opacity: 1 - i * 0.12,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[0.5rem] tracking-[0.22em] uppercase text-white/55 font-mono">
                Prompt · 0{i + 1}
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background:
                    'linear-gradient(135deg, #ff9ad8 0%, #a6c8ff 100%)',
                }}
              />
            </div>
            <RedactedBar w="92%" h={6} />
            <RedactedBar w="78%" h={6} />
            <RedactedBar w="64%" h={6} />
          </div>
        ))}
      </div>

      <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/35 font-mono mt-auto">
        The vocabulary inside
      </span>
    </div>
  );
}

function ExamplesVisual() {
  return (
    <div className="absolute inset-0 p-6 flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/45 font-medium">
          The Receipts
        </span>
        <LockBadge label="Preview blurred" />
      </div>

      <div className="relative mt-3 flex-1 rounded-lg overflow-hidden border border-white/10 bg-gradient-to-b from-[#0c0c12] to-[#070709]">
        <div className="flex items-center gap-1.5 px-2.5 py-2 border-b border-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        </div>
        {/* Blurred site silhouette */}
        <div className="p-3 space-y-2.5 relative" style={{ filter: 'blur(1.2px)' }}>
          <div className="h-7 rounded bg-gradient-to-r from-white/12 to-white/[0.04]" />
          <div className="h-14 rounded bg-gradient-to-br from-white/10 to-white/[0.02]" />
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-5 rounded bg-white/[0.06]" />
            <div className="h-5 rounded bg-white/[0.06]" />
            <div className="h-5 rounded bg-white/[0.06]" />
          </div>
          <div className="h-7 rounded bg-white/[0.04]" />
        </div>
        {/* Lock overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="inline-flex items-center gap-2 py-1.5 px-3 rounded-full backdrop-blur-md text-[0.55rem] tracking-[0.24em] uppercase text-white/85 font-medium"
            style={{
              background: 'rgba(10,10,14,0.55)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
          >
            <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden>
              <path
                d="M7 11V7a5 5 0 1110 0v4M5 11h14v10H5V11z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Client work · NDA-safe preview
          </span>
        </div>
      </div>

      <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/35 font-mono mt-3">
        Real, paying briefs
      </span>
    </div>
  );
}

function StackVisual() {
  return (
    <div className="absolute inset-0 p-6 flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/45 font-medium">
          The Toolkit
        </span>
        <LockBadge />
      </div>

      <div className="mt-auto mb-auto grid grid-cols-2 gap-2.5">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const accent = i === 1 || i === 4;
          return (
            <div
              key={i}
              className="glass-panel py-3 px-3 flex flex-col gap-2"
              style={accent ? { borderColor: 'rgba(255,255,255,0.22)' } : undefined}
            >
              <div className="flex items-center justify-between">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    background: accent
                      ? 'linear-gradient(135deg, #ff9ad8 0%, #a6c8ff 100%)'
                      : 'rgba(255,255,255,0.35)',
                  }}
                />
                <span className="text-[0.45rem] tracking-[0.24em] uppercase text-white/30 font-mono">
                  0{i + 1}
                </span>
              </div>
              <RedactedBar w="72%" h={5} dim={accent ? 0.32 : 0.16} />
              <RedactedBar w="46%" h={4} dim={0.1} />
            </div>
          );
        })}
      </div>

      <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/35 font-mono mt-2">
        Inside the studio kit
      </span>
    </div>
  );
}

function DirectionVisual() {
  const swatches = ['#0a0a0a', '#1a1a22', '#a6c8ff', '#ff9ad8', '#ffd28a'];
  return (
    <div className="absolute inset-0 p-6 flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-[0.55rem] tracking-[0.28em] uppercase text-white/45 font-medium">
          The Taste
        </span>
        <LockBadge label="Inside" />
      </div>

      {/* Abstract moodboard composition */}
      <div className="mt-4 flex gap-1 rounded-md overflow-hidden h-10">
        {swatches.map((s, i) => (
          <div key={i} className="flex-1" style={{ background: s }} />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="aspect-square rounded-md bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/10" style={{ filter: 'blur(1.5px)' }} />
        <div className="aspect-square rounded-md bg-gradient-to-tr from-white/12 to-white/[0.03] border border-white/10" style={{ filter: 'blur(1.5px)' }} />
        <div className="aspect-square rounded-md bg-gradient-to-bl from-white/8 to-white/[0.02] border border-white/10" style={{ filter: 'blur(1.5px)' }} />
      </div>

      <p className="mt-4 font-serif italic text-[0.85rem] leading-[1.4] text-white/75">
        &ldquo;Cinema, not catalog. Restraint, not minimalism.&rdquo;
      </p>

      <span className="mt-auto text-[0.55rem] tracking-[0.28em] uppercase text-white/35 font-mono">
        Principles inside
      </span>
    </div>
  );
}
