'use client';

import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';

export default function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [card, setCard] = useState('');
  const [exp, setExp] = useState('');
  const [cvc, setCvc] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    gsap.fromTo(
      '.cta-heading .heading-line > span',
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );

    gsap.fromTo(
      '.cta-anim',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, { scope: sectionRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !card || !exp || !cvc) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative w-full overflow-hidden bg-[#050505] px-6 md:px-10 py-32 md:py-48 text-white"
    >

      <div className="relative z-10 mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left: pitch */}
        <div className="lg:col-span-6">
          <h2 className="cta-heading font-display font-medium text-[clamp(2.6rem,5.6vw,4.8rem)] leading-[0.98] tracking-[-0.045em]">
            <span className="heading-line block overflow-hidden">
              <span className="inline-block text-gradient">Build cinematic.</span>
            </span>
            <span className="heading-line block overflow-hidden mt-1">
              <span className="inline-block">
                <span className="text-white/40">Ship </span>
                <span className="text-gradient-rainbow shimmer">
                  premium
                </span>
                <span className="text-white/40">.</span>
              </span>
            </span>
            <span className="heading-line block overflow-hidden mt-1">
              <span className="inline-block text-gradient">Charge accordingly.</span>
            </span>
          </h2>

          <p className="cta-anim mt-7 max-w-[52ch] text-[clamp(1rem,1.1vw,1.1rem)] leading-[1.65] text-white/65 font-light">
            One PDF. One workflow. The exact system I use on every paying client
            project. Yours in the next thirty seconds.
          </p>

          <div className="cta-anim mt-10 flex items-baseline gap-4">
            <span className="font-display font-medium text-[clamp(3rem,5vw,4.4rem)] leading-none tracking-[-0.045em] text-gradient-rainbow shimmer">
              €20
            </span>
            <span className="text-white/45 line-through font-display text-[1.2rem]">€2,150</span>
            <span className="text-[0.65rem] tracking-[0.22em] uppercase text-white/55">
              one-time
            </span>
          </div>

          <ul className="cta-anim mt-10 space-y-3 text-[0.95rem] text-white/65 font-light">
            {[
              'Instant PDF delivery to your inbox',
              'Lifetime access · including v1 revisions',
              '30-day no-questions refund window',
            ].map((line) => (
              <li key={line} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#ff9ad8] to-[#a6c8ff]" />
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="cta-anim relative glass-panel-strong p-7 md:p-10 overflow-hidden"
          >
            <div className="rainbow-ring" aria-hidden />

            {!submitted ? (
              <>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[0.65rem] tracking-[0.28em] uppercase text-white/55 font-medium">
                    Checkout
                  </span>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-white/45 inline-flex items-center gap-2">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
                      <path
                        d="M6 10V8a6 6 0 0112 0v2m-9 4h6m-9-4h12v10H6V10z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Secure
                  </span>
                </div>

                <label className="block">
                  <span className="block text-[0.62rem] tracking-[0.24em] uppercase text-white/55 mb-2">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 focus:bg-white/[0.06] transition"
                  />
                </label>

                <label className="block mt-5">
                  <span className="block text-[0.62rem] tracking-[0.24em] uppercase text-white/55 mb-2">
                    Card number
                  </span>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    value={card}
                    onChange={(e) => setCard(e.target.value)}
                    placeholder="1234 1234 1234 1234"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 focus:bg-white/[0.06] transition font-mono tracking-wider"
                  />
                </label>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-[0.62rem] tracking-[0.24em] uppercase text-white/55 mb-2">
                      Expiry
                    </span>
                    <input
                      type="text"
                      required
                      value={exp}
                      onChange={(e) => setExp(e.target.value)}
                      placeholder="MM / YY"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 focus:bg-white/[0.06] transition font-mono"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[0.62rem] tracking-[0.24em] uppercase text-white/55 mb-2">
                      CVC
                    </span>
                    <input
                      type="text"
                      required
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      placeholder="123"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 focus:bg-white/[0.06] transition font-mono"
                    />
                  </label>
                </div>

                <div className="hairline my-8" aria-hidden />

                <div className="flex items-center justify-between mb-6">
                  <span className="text-[0.7rem] tracking-[0.2em] uppercase text-white/55">
                    Total
                  </span>
                  <span className="font-display font-medium text-[1.6rem] tracking-[-0.02em] text-gradient">
                    €20.00
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="relative w-full overflow-hidden inline-flex items-center justify-center gap-3 py-4 px-6 rounded-full bg-white text-black font-medium tracking-[-0.01em] hover:bg-white/90 transition disabled:opacity-60"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-3">
                      <span className="h-4 w-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                      Processing
                    </span>
                  ) : (
                    <>
                      Get the System — €20
                      <span className="text-lg">→</span>
                    </>
                  )}
                </button>

                <p className="mt-5 text-[0.7rem] tracking-[0.14em] uppercase text-white/40 text-center">
                  Demo form · Real checkout via Stripe in production
                </p>
              </>
            ) : (
              <div className="py-10 text-center">
                <div className="mx-auto w-14 h-14 rounded-full glass-panel grid place-items-center mb-6">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white">
                    <path
                      d="M5 12l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="font-display font-medium text-[1.6rem] leading-[1.1] tracking-[-0.025em] text-gradient">
                  You&apos;re in.
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.6] text-white/65 font-light max-w-[34ch] mx-auto">
                  Check {email || 'your inbox'} — the PDF is on its way. Open
                  it on a laptop, with coffee.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-32 md:mt-40 max-w-[1400px] mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[0.7rem] tracking-[0.22em] uppercase text-white/45">
        <span>© Weblift Academy · 2026</span>
        <span>Built with the system it sells.</span>
      </div>
    </section>
  );
}
