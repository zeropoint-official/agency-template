'use client';

import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/utils/gsap';
import { StackedCards } from '@/components/ui/glass-cards';

type Chapter = {
  brand: string;
  type: string;
  city: string;
  img: string;
  fee: number;
  scroll: string;
  desc: string;
  year: string;
};

const chapters: Chapter[] = [
  {
    brand: 'AURUM',
    type: 'Luxury Jewelry',
    city: 'Athens',
    img: '/general/Cinematic_close-up_of_a_matte_drop.jpeg',
    fee: 4800,
    scroll: 'Hero scrub · pinned chapters',
    desc: 'A 7-minute scroll experience replacing their entire e-commerce homepage. Built in 12 days.',
    year: '25',
  },
  {
    brand: 'NOCTIS',
    type: 'Creative Studio',
    city: 'Berlin',
    img: '/general/Abstract_cinematic_long_exposure_of_202605211711.jpeg',
    fee: 3200,
    scroll: 'Editorial scroll · cinematic intro',
    desc: 'Studio reel reimagined as a single continuous scrollytelling sequence. Won them three new clients.',
    year: '25',
  },
  {
    brand: 'MARIS',
    type: 'Boutique Hotel',
    city: 'Crete',
    img: '/general/Cinematic_wide_shot_interior_of_202605211710.jpeg',
    fee: 5400,
    scroll: 'Pinned chapters · parallax stack',
    desc: 'A coastal narrative — eight chapters of sticky cinema replacing a generic booking landing.',
    year: '26',
  },
  {
    brand: 'HALO',
    type: 'Eyewear',
    city: 'Milan',
    img: '/general/Cinematic_portrait_of_a_solitary_202605211710.jpeg',
    fee: 2900,
    scroll: 'Sticky lookbook · product reveal',
    desc: 'A frame-by-frame product reveal that doubled time-on-site and tripled add-to-cart on launch week.',
    year: '26',
  },
];

const TOTAL_FEE = chapters.reduce((s, c) => s + c.fee, 0);

const brands = [
  'AURUM', 'NOCTIS', 'MARIS', 'HALO', 'KAIROS', 'OBSCURA', 'LUMA', 'IDEM',
  'AURUM', 'NOCTIS', 'MARIS', 'HALO', 'KAIROS', 'OBSCURA', 'LUMA', 'IDEM',
];

export default function ProofSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const chapterIndexRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // ── Section header entrance ────────────────────────────────────────
    gsap.fromTo(
      '.proof-heading .heading-line > span',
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
      '.proof-lead, .proof-stat',
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );

    // ── Horizontal cinematic scroller ──────────────────────────────────
    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;

    const slides = gsap.utils.toArray<HTMLElement>('.chapter-slide');
    const totalSlides = slides.length;

    // The master horizontal sweep — drives everything inside the pin
    const horizontalTween = gsap.to(track, {
      xPercent: -100 * (totalSlides - 1) / totalSlides * (totalSlides / (totalSlides)) * 1, // = -100 * (n-1)/n
      x: () => -1 * (track.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth + window.innerHeight * 0.4}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          // Progress bar fill
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
          // Chapter index (1-indexed, based on which slide is most centered)
          const idx = Math.min(
            totalSlides,
            Math.floor(self.progress * totalSlides) + 1
          );
          if (chapterIndexRef.current) {
            chapterIndexRef.current.textContent = String(idx).padStart(2, '0');
          }
        },
      },
    });

    // Per-slide: image depth-parallax & copy choreography, driven by the
    // master horizontal tween via containerAnimation
    slides.forEach((slide, i) => {
      const img = slide.querySelector('.chapter-img');
      const imgWrap = slide.querySelector('.chapter-img-wrap');
      const copy = slide.querySelectorAll<HTMLElement>('.chapter-copy > *');
      const brand = slide.querySelector('.chapter-brand');
      const fee = slide.querySelector('.chapter-fee');

      // Image depth parallax — scale-only so no horizontal translation can expose
      // an edge of the frame. The image (w:100% left:0) exactly fills the wrap.
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      }

      // Frame zoom-out (image gets larger as it enters, settles as centered)
      if (imgWrap) {
        gsap.fromTo(
          imgWrap,
          { scale: 0.85, rotate: i % 2 === 0 ? -1.5 : 1.5 },
          {
            scale: 1,
            rotate: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: horizontalTween,
              start: 'left 80%',
              end: 'center center',
              scrub: true,
            },
          }
        );
      }

      // Copy slide-in (left side of card)
      if (copy.length) {
        gsap.fromTo(
          copy,
          { yPercent: 60, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: horizontalTween,
              start: 'left 70%',
              end: 'center 40%',
              scrub: true,
            },
          }
        );
      }

      // Brand wordmark drifts left (parallax)
      if (brand) {
        gsap.fromTo(
          brand,
          { xPercent: 30, opacity: 0 },
          {
            xPercent: -30,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      }

      // Per-slide fee count-up as that slide centers — feeds the global counter
      const prevTotal = chapters.slice(0, i).reduce((s, c) => s + c.fee, 0);
      const targetTotal = prevTotal + chapters[i].fee;

      const proxy = { v: prevTotal };
      gsap.to(proxy, {
        v: targetTotal,
        ease: 'none',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = `€${Math.round(proxy.v).toLocaleString('en-IE')}`;
          }
          if (fee) {
            (fee as HTMLElement).textContent = `€${Math.round(
              proxy.v - prevTotal
            ).toLocaleString('en-IE')}`;
          }
        },
        scrollTrigger: {
          trigger: slide,
          containerAnimation: horizontalTween,
          start: 'left 60%',
          end: 'center center',
          scrub: 0.4,
        },
      });
    });

    // ── Brand marquee ──────────────────────────────────────────────────
    const marquee = sectionRef.current?.querySelector('.marquee-track') as HTMLElement | null;
    if (marquee) {
      gsap.to(marquee, {
        xPercent: -50,
        duration: 36,
        ease: 'none',
        repeat: -1,
      });
    }

    // Refresh after fonts/images settle
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="relative w-full bg-[#050505] text-white"
    >
      {/* ── Section intro (normal scroll) ──────────────────────────────── */}
      <div className="relative px-6 md:px-10 pt-28 md:pt-40 pb-16 md:pb-24 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16 md:mb-20">
            <h2 className="proof-heading md:col-span-12 md:col-start-1 font-display font-medium text-[clamp(2.4rem,5.6vw,5rem)] leading-[1] tracking-[-0.045em]">
              <span className="heading-line block overflow-hidden">
                <span className="inline-block text-gradient">The same system,</span>
              </span>
              <span className="heading-line block overflow-hidden mt-1">
                <span className="inline-block">
                  <span className="text-white/40">shipped at </span>
                  <span className="text-gradient-rainbow shimmer">agency prices</span>
                  <span className="text-white/40">.</span>
                </span>
              </span>
            </h2>

            <div className="md:col-start-7 md:col-span-6">
              <p className="proof-lead mt-2 max-w-[58ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-white/65 font-light">
                Four live client sites, built using the exact workflow in the
                PDF. Scroll across — every chapter is a real project, every
                number is what the client actually paid.
              </p>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {[
              { k: `€${TOTAL_FEE.toLocaleString('en-IE')}+`, v: 'In client projects' },
              { k: '12', v: 'Sites shipped' },
              { k: '2 weeks', v: 'Average delivery' },
              { k: '100%', v: 'Hand-directed with AI' },
            ].map((s) => (
              <div key={s.v} className="proof-stat bg-[#050505] p-6 md:p-8">
                <span className="block font-display font-medium text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none tracking-[-0.03em] text-gradient">
                  {s.k}
                </span>
                <span className="mt-2 block text-[0.7rem] tracking-[0.22em] uppercase text-white/55">
                  {s.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Pinned horizontal cinematic scroller (Desktop) ────────────── */}
      <div
        ref={pinRef}
        className="hidden md:block relative h-screen w-full overflow-hidden bg-black"
      >
        {/* HUD: top chapter bar */}
        <div className="absolute top-0 left-0 right-0 z-30 px-6 md:px-10 py-5 md:py-6 flex items-center justify-between gap-6 text-[0.62rem] tracking-[0.28em] uppercase font-medium text-white/65 pointer-events-none">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-[6px] w-[6px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-white" />
              </span>
              Case
            </span>
            <span className="text-white font-display text-[0.95rem] tracking-[-0.01em]">
              <span ref={chapterIndexRef} className="tabular-nums">01</span>
              <span className="text-white/35"> / {String(chapters.length).padStart(2, '0')}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white/55">Cumulative</span>
            <span
              ref={counterRef}
              className="font-display text-[clamp(1rem,1.4vw,1.3rem)] tracking-[-0.02em] text-gradient-rainbow shimmer tabular-nums"
            >
              €0
            </span>
          </div>
        </div>

        {/* HUD: bottom progress scrubber */}
        <div className="absolute bottom-0 left-0 right-0 z-30 px-6 md:px-10 py-5 md:py-6 pointer-events-none">
          <div className="flex items-center gap-3 mb-3 text-[0.6rem] tracking-[0.28em] uppercase text-white/45 font-medium">
            <span>Scroll · horizontal</span>
            <span className="flex-1 h-px bg-white/10" />
            <span>Live client work</span>
          </div>
          <div className="relative h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
            <div
              ref={progressRef}
              className="absolute inset-0 origin-left bg-gradient-to-r from-[#ff9ad8] via-[#a6c8ff] to-[#80ffea]"
              style={{ transform: 'scaleX(0)' }}
            />
            {/* Chapter ticks */}
            <div className="absolute inset-0 flex justify-between">
              {chapters.map((_, i) => (
                <span
                  key={i}
                  className="h-[2px] w-px bg-white/40"
                  style={{ marginLeft: i === 0 ? 0 : -1 }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Edge gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 z-20 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 z-20 bg-gradient-to-l from-black via-black/40 to-transparent" />

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="absolute inset-0 flex"
          style={{ willChange: 'transform' }}
        >
          {chapters.map((c, i) => (
            <article
              key={c.brand}
              className="chapter-slide relative shrink-0 w-screen h-screen flex items-center"
            >
              {/* Massive ghost brand behind everything */}
              <span
                className="chapter-brand pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-medium leading-none tracking-[-0.07em] text-transparent select-none whitespace-nowrap"
                style={{
                  fontSize: 'clamp(14rem, 28vw, 28rem)',
                  WebkitTextStroke: '1px rgba(255,255,255,0.06)',
                }}
                aria-hidden
              >
                {c.brand}
              </span>

              <div className="relative z-10 w-full h-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center px-8 md:px-20 py-24">
                {/* Copy block */}
                <div className="chapter-copy md:col-span-5 flex flex-col gap-7 max-w-[44ch]">
                  <span className="block text-[0.65rem] tracking-[0.32em] uppercase text-white/55 font-medium">
                    Case {String(i + 1).padStart(2, '0')} · &apos;{c.year}
                  </span>

                  <h3 className="font-display font-medium text-[clamp(3.2rem,5.6vw,5rem)] leading-[0.92] tracking-[-0.045em] text-gradient">
                    {c.brand}
                  </h3>

                  <div className="hairline" aria-hidden />

                  <div className="flex items-baseline justify-between gap-6">
                    <div>
                      <span className="block text-[0.65rem] tracking-[0.28em] uppercase text-white/50">
                        {c.type}
                      </span>
                      <span className="mt-1 block text-[0.95rem] text-white/70">{c.city}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[0.6rem] tracking-[0.28em] uppercase text-white/50">
                        Project fee
                      </span>
                      <span
                        className="chapter-fee mt-1 block font-display font-medium text-[clamp(1.8rem,2.4vw,2.2rem)] leading-none tracking-[-0.025em] text-gradient-rainbow shimmer tabular-nums"
                      >
                        €{c.fee.toLocaleString('en-IE')}
                      </span>
                    </div>
                  </div>

                  <p className="text-[0.98rem] leading-[1.65] text-white/65 font-light">
                    {c.desc}
                  </p>

                  <span className="inline-flex w-fit items-center gap-2 py-1.5 px-3 rounded-full border border-white/15 text-[0.62rem] tracking-[0.24em] uppercase text-white/75">
                    <span className="h-1 w-1 rounded-full bg-white/80" />
                    {c.scroll}
                  </span>
                </div>

                {/* Image stage */}
                <div className="md:col-span-7 relative">
                  <div className="chapter-img-wrap relative aspect-[5/6] md:aspect-[4/5] w-full max-h-[78vh] mx-auto overflow-hidden rounded-[1.5rem] glass-panel-strong">
                    <div className="rainbow-ring" aria-hidden />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.img}
                      alt={c.brand}
                      className="chapter-img absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/55 via-transparent to-transparent pointer-events-none" />

                    {/* Corner stamp */}
                    <div className="absolute top-5 right-5 flex flex-col items-end gap-1 text-[0.6rem] tracking-[0.28em] uppercase text-white/85 font-medium">
                      <span className="py-1 px-2.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15">
                        Live
                      </span>
                      <span className="mt-1 text-white/55">{c.city} · &apos;{c.year}</span>
                    </div>

                    {/* Bottom film-strip caption */}
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-white/65">
                        FRAME · {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-white/65">
                        {c.type.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide-edge index */}
              <span
                className="absolute left-5 md:left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-center font-display text-[0.62rem] tracking-[0.32em] uppercase text-white/35"
              >
                {String(i + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
              </span>
            </article>
          ))}
        </div>
      </div>

      {/* ── Stacked Glass Cards (Mobile) ──────────────────────────────── */}
      <div className="block md:hidden">
        <StackedCards cards={chapters} />
      </div>

      {/* ── Closing strip: pull quote ─────────────────────────────────── */}
      <div className="relative px-6 md:px-10 py-24 md:py-32 overflow-hidden">
        <div className="relative z-10 max-w-[64ch] mx-auto text-center">
          <span className="block text-[0.6rem] tracking-[0.32em] uppercase text-white/45 font-medium mb-8">
            Studios who&apos;ve seen the work
          </span>
          <p className="font-serif italic font-normal text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.3] tracking-[-0.015em] text-gradient">
            &ldquo;This is the workflow we tried to build internally for six months
            — sitting in a single PDF for the cost of lunch.&rdquo;
          </p>
          <span className="mt-8 block text-[0.7rem] tracking-[0.22em] uppercase text-white/55">
            — Creative Director, Berlin studio
          </span>
        </div>
      </div>

      {/* ── Brand marquee ─────────────────────────────────────────────── */}
      <div className="relative pb-28 md:pb-40 px-6 md:px-10">
        <div className="text-center mb-8">
          <span className="text-[0.62rem] tracking-[0.32em] uppercase text-white/45 font-medium">
            Brands that bought the work
          </span>
        </div>
        <div className="relative overflow-hidden">
          <div className="marquee-track flex gap-16 w-max">
            {brands.map((b, i) => (
              <span
                key={i}
                className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em] text-white/30 hover:text-white transition-colors"
              >
                {b}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent" />
        </div>
      </div>
    </section>
  );
}
