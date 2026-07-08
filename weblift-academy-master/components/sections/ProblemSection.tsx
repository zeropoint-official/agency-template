'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/utils/gsap';

type Problem = {
  n: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  img: string;
  accent: string;
};

const problems: Problem[] = [
  {
    n: '01',
    eyebrow: 'Pattern / Hero Déjà Vu',
    title: 'One layout, every single tab.',
    body: 'Same hero, same three columns, same flat gradient. Default Claude Code output ships templates dressed up as websites — and clients can spot the pattern from the first scroll.',
    bullets: ['Bootstrap-grade hierarchy', 'Center-stacked everything', 'Zero point of view'],
    img: '/generic_websites/generic_ai_1.jpeg',
    accent: 'from-[#ffd28a] via-[#ff9ad8] to-[#a6c8ff]',
  },
  {
    n: '02',
    eyebrow: 'Pattern / Static Stack',
    title: 'A page that refuses to move.',
    body: 'Premium sites guide your eye like a film. Defaults give you a stack of static cards with a single fade-in on scroll — and call it animation. No pacing, no payoff.',
    bullets: ['Fade-up on every element', 'No timeline, no thesis', 'Motion as decoration'],
    img: '/generic_websites/generic_website_2.jpeg',
    accent: 'from-[#a6c8ff] via-[#80ffea] to-[#ffd28a]',
  },
  {
    n: '03',
    eyebrow: 'Pattern / Glass Over Glass',
    title: 'Hierarchy lost in blur.',
    body: 'Random blur, random color, random hierarchy. Headlines fight their backgrounds, contrast fails WCAG, and the page never tells you where to look. Just busy.',
    bullets: ['Backdrop-blur on everything', 'Failing contrast', 'No type system'],
    img: '/generic_websites/generic_website_3.jpeg',
    accent: 'from-[#ff9ad8] via-[#b388ff] to-[#5ec8ff]',
  },
  {
    n: '04',
    eyebrow: 'Pattern / Project Not Product',
    title: 'Looks built — not worth paying for.',
    body: 'Clients can spot generic. The work does not close. You leave money — and creative range — on the table while better-positioned studios eat the brief.',
    bullets: ['Reads as side project', 'Loses on first impression', 'No premium pricing'],
    img: '/generic_websites/generic_website_4.jpeg',
    accent: 'from-[#b388ff] via-[#5ec8ff] to-[#80ffea]',
  },
];

const total = problems.length;

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Header entrance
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
        '.problem-intro',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );

      // Reveal each left-side panel as it enters
      gsap.utils.toArray<HTMLElement>('.problem-panel').forEach((panel) => {
        gsap.fromTo(
          panel.querySelectorAll('.reveal'),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: panel, start: 'top 70%' },
          }
        );
      });

      // WIPE TRANSITION: each subsequent image clips in from the right
      // as its corresponding left panel moves through the viewport.
      for (let i = 1; i < total; i++) {
        gsap.fromTo(
          `.wipe-img-${i}`,
          { clipPath: 'inset(0 0 0 100%)' },
          {
            clipPath: 'inset(0 0 0 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: `.problem-panel-${i}`,
              start: 'top 75%',
              end: 'top 25%',
              scrub: 0.5,
            },
          }
        );

      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative z-10 w-full bg-[#050505] text-white"
    >

      {/* HEADER */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10 pt-28 md:pt-40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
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

      {/* STICKY STAGE */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10 mt-20 md:mt-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* LEFT — scrolling panels */}
          <div className="md:col-span-6">
            {problems.map((p, i) => (
              <article
                key={p.n}
                className={`problem-panel problem-panel-${i} min-h-screen flex flex-col justify-center py-20`}
              >
                <div className="flex items-center gap-3 reveal">
                  <span
                    className={`font-display text-[1.4rem] leading-none font-medium bg-clip-text text-transparent bg-gradient-to-br ${p.accent}`}
                  >
                    {p.n}
                  </span>
                  <span className="text-[0.62rem] tracking-[0.28em] uppercase text-white/55 font-medium">
                    {p.eyebrow}
                  </span>
                </div>

                <h3 className="reveal mt-6 font-display font-medium leading-[0.96] tracking-[-0.035em] text-gradient text-[clamp(2rem,3.4vw,3.4rem)] max-w-[16ch]">
                  {p.title}
                </h3>

                <p className="reveal mt-6 max-w-[44ch] text-[1rem] leading-[1.7] text-white/65 font-light">
                  {p.body}
                </p>

                <ul className="reveal mt-8 space-y-3">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-3 text-[0.85rem] tracking-[0.02em] text-white/70"
                    >
                      <span className={`h-px w-6 bg-gradient-to-r ${p.accent}`} />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Mobile-only image (sticky stage hidden on mobile) */}
                <div className="md:hidden mt-10 relative aspect-video w-full overflow-hidden rounded-[1.25rem] border border-white/10">
                  <Image src={p.img} alt="" fill className="object-cover" sizes="100vw" />
                </div>
              </article>
            ))}
          </div>

          {/* RIGHT — sticky image stack with wipe */}
          <div className="hidden md:block md:col-span-6">
            <div
              ref={stickyRef}
              className="sticky top-0 h-screen flex items-center"
            >
              <div className="relative w-full aspect-video max-h-[82vh] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40 backdrop-blur-md">
                {problems.map((p, i) => (
                  <div
                    key={p.n}
                    className={`wipe-img wipe-img-${i} absolute inset-0`}
                    style={{
                      zIndex: i + 1,
                      clipPath: i === 0 ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)',
                      willChange: 'clip-path',
                    }}
                  >
                    <Image
                      src={p.img}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                      priority={i === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <span
                      className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${p.accent}`}
                      style={{ opacity: 0.7 }}
                      aria-hidden
                    />
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${p.accent}`}
                      style={{ opacity: 0.4 }}
                      aria-hidden
                    />

                  </div>
                ))}

                <div className="noise-overlay absolute inset-0 pointer-events-none" style={{ zIndex: total + 2 }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CLOSING LINE */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10 pb-28 md:pb-40">
        <div className="mt-20 md:mt-32 max-w-[44ch] mx-auto text-center">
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

