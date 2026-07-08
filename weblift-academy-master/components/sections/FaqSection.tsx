'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';

const faqs = [
  {
    q: 'Do I need to know how to code?',
    a: "Yes — but not deeply. If you can read a React component and run npm install, you have enough. The system is designed to make Claude Code write the hard parts; you direct the work. If you're a complete non-coder, this is the wrong product for you.",
  },
  {
    q: 'Do I need to be a designer?',
    a: "No, but you need taste. The creative direction section is built to install judgment — references, motion philosophy, type hierarchy — so even if you've never opened Figma, you can brief AI like a studio art director.",
  },
  {
    q: 'What if I\'m a complete beginner?',
    a: 'Be honest with yourself. If you\'ve never shipped a website, this will accelerate you past 90% of the noise, but you\'ll still need to put in real reps. If you\'ve shipped a few sites and they look generic, this is exactly for you.',
  },
  {
    q: 'Isn\'t this just stuff I can Google?',
    a: 'Pieces of it, sure. The point isn\'t any single tip — it\'s the workflow. The order, the prompts, the checkpoints, the way the tools wire together. You can Google flour, eggs, and butter; you still can\'t Google a recipe that produces a croissant.',
  },
  {
    q: 'What exactly do I receive, and how?',
    a: 'A single PDF (~120 pages), delivered to your inbox within seconds of payment. No login, no dashboard, no drip schedule. Yours forever, including future revisions of v1.',
  },
  {
    q: 'Refunds?',
    a: "If you read the system, run it on one project, and it didn't change how you ship — reply to the receipt email and I'll refund you. No screenshots, no forms. I'd rather lose €20 than have you feel ripped off.",
  },
];

export default function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(() => {
    gsap.fromTo(
      '.faq-anim',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative w-full overflow-hidden bg-[#070707] px-6 md:px-10 py-28 md:py-40 text-white"
    >

      <div className="relative z-10 mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <h2 className="faq-anim font-display font-medium text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1] tracking-[-0.04em]">
            <span className="text-gradient">Everything</span>
            <br />
            <span className="text-white/40">you might be </span>
            <span className="text-gradient-rainbow shimmer">
              wondering
            </span>
            <span className="text-white/40">.</span>
          </h2>

          <p className="faq-anim mt-6 text-[0.95rem] leading-[1.65] text-white/55 font-light max-w-[40ch]">
            Still on the fence? Email me directly —{' '}
            <a
              href="mailto:hello@weblift.academy"
              className="text-white/85 underline-offset-4 hover:underline"
            >
              hello@weblift.academy
            </a>
            . I read every message.
          </p>
        </div>

        <div className="lg:col-span-8">
          <ul className="faq-anim flex flex-col">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-t border-white/10 last:border-b">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 py-6 md:py-7 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-medium text-[clamp(1.1rem,1.4vw,1.35rem)] leading-[1.3] tracking-[-0.02em] text-gradient">
                      {f.q}
                    </span>
                    <span
                      className={`shrink-0 mt-1 w-9 h-9 rounded-full glass-panel grid place-items-center transition-transform duration-500 ${
                        isOpen ? 'rotate-45' : 'group-hover:scale-105'
                      }`}
                      aria-hidden
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4">
                        <path
                          d="M12 5v14M5 12h14"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pr-12 max-w-[64ch] text-[0.98rem] leading-[1.7] text-white/65 font-light">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
