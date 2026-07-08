"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ContactV2 — § 07, the lead form every CTA on the page funnels into,
 * plus the page footer.
 *
 * The form is client-side only for now (no backend wired): submitting shows
 * the confirmation state. Swap handleSubmit for the real endpoint / CRM hook
 * when it exists.
 */

const SERVICE_OPTIONS = [
  "Website design",
  "Social media",
  "Branding",
  "AI automation",
  "Full brand package",
  "AI character — early access",
  "Not sure yet",
] as const;

const PROMISES = [
  "Free 30-minute strategy session — no commitment",
  "We reply within 24 hours, usually faster",
  "You talk to the founders, not a sales rep",
] as const;

const inputCls =
  "w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3.5 text-white placeholder:text-white/30 transition focus:border-[var(--color-accent)] focus:bg-white/[0.06] focus:outline-none";
const labelCls =
  "mb-2 block font-mono text-[0.6rem] uppercase tracking-[0.26em] text-white/55";

export default function ContactV2() {
  const root = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".rise-inner", { y: 0, yPercent: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        ".ct2-head .rise-inner",
        { y: 0, yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 75%", once: true },
        }
      );
      gsap.from(".ct2-fade", {
        opacity: 0,
        y: 26,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={root} className="relative bg-ink text-white">
      <div className="accent-blur pointer-events-none absolute left-[15%] top-[-6rem] h-[28rem] w-[28rem] opacity-60" />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-24 md:px-10 md:pt-40">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
          {/* ── Left: the pitch ── */}
          <div className="md:col-span-5">
            <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]" />
              <span>§ 07 — Schedule your intro call</span>
            </div>

            <h2 className="ct2-head font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-[clamp(2rem,5.4vw,4rem)]">
              <span className="rise-line">
                <span className="rise-inner text-gradient">
                  Let&rsquo;s build your
                </span>
              </span>
              <span className="rise-line">
                <span className="rise-inner">
                  <span className="text-accent shimmer">brand world.</span>
                </span>
              </span>
            </h2>

            <p className="ct2-fade mt-8 max-w-[46ch] font-light leading-[1.7] text-white/60 text-[clamp(1rem,1.1vw,1.12rem)]">
              Tell us where your business is and where you want it to go.
              We&rsquo;ll come to the call with a plan — you decide if we build
              it together.
            </p>

            <ul className="ct2-fade mt-9 flex flex-col gap-3.5">
              {PROMISES.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 font-light text-white/75 text-[0.95rem]"
                >
                  <span
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: "var(--accent-grad)" }}
                  />
                  {p}
                </li>
              ))}
            </ul>

            <p className="ct2-fade mt-10 font-mono text-[0.6rem] uppercase tracking-[0.28em] text-white/40">
              VIVIA · South Florida · 26.1° N · 80.1° W
            </p>
          </div>

          {/* ── Right: the form ── */}
          <div className="md:col-span-7">
            <div className="ct2-fade relative overflow-hidden rounded-[1.25rem] border border-white/12 bg-ink-2 p-7 md:p-10">
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "var(--accent-grad)" }}
              />

              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-white/55">
                      Intro call request
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-white/40">
                      ~30 min · Free
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className={labelCls}>Your name</span>
                      <input
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Alex Rivera"
                        className={inputCls}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Business name</span>
                      <input
                        type="text"
                        name="business"
                        placeholder="Rivera Cooling & Air"
                        className={inputCls}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Email</span>
                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        placeholder="alex@business.com"
                        className={inputCls}
                      />
                    </label>
                    <label className="block">
                      <span className={labelCls}>Phone</span>
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="(305) 555-0134"
                        className={inputCls}
                      />
                    </label>
                  </div>

                  <label className="mt-5 block">
                    <span className={labelCls}>What do you need?</span>
                    <select
                      name="service"
                      defaultValue=""
                      required
                      className={`${inputCls} appearance-none [&>option]:bg-ink`}
                    >
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="mt-5 block">
                    <span className={labelCls}>
                      Where is your business right now?
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="What's working, what isn't, and what you want to happen next…"
                      className={`${inputCls} resize-none`}
                    />
                  </label>

                  <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" className="grad-cta text-sm">
                      Schedule my intro call →
                    </button>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-white/40">
                      No spam · No pressure · No junior team
                    </span>
                  </div>
                </form>
              ) : (
                <div className="py-14 text-center">
                  <div className="mx-auto mb-7 grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/[0.05]">
                    <svg viewBox="0 0 24 24" className="text-accent h-6 w-6">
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
                  <h3 className="font-display text-2xl font-bold uppercase">
                    Request received.
                  </h3>
                  <p className="mx-auto mt-4 max-w-[38ch] font-light leading-[1.65] text-white/65">
                    We&rsquo;ll reach out within 24 hours to lock in your
                    strategy session. Keep an eye on your inbox — and your
                    phone.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Footer ── */}
        <footer className="mt-24 border-t border-white/10 py-10 md:mt-32">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-lg font-bold tracking-[0.18em]">
                VIVIA
              </span>
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.26em] text-white/40">
                Design. Build. Automate.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[0.58rem] uppercase tracking-[0.24em] text-white/45">
              <a href="#serve" className="transition-colors hover:text-white">
                Who we serve
              </a>
              <a
                href="#services"
                className="transition-colors hover:text-white"
              >
                Services
              </a>
              <a href="#pricing" className="transition-colors hover:text-white">
                Pricing
              </a>
              <a href="#top" className="transition-colors hover:text-white">
                Back to top ↑
              </a>
            </div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-white/35">
              © 2026 VIVIA · South Florida
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
