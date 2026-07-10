"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * PricingSection — § Pricing. Editorial rate ledger: four hairline rows
 * (index · service · description · gradient price), each click-to-expand
 * into a "what's included" breakdown + CTA, then the Full Brand Package as
 * a gradient-bordered flagship panel with a ghost "05" numeral and spec
 * strip. Copy from VIVIA_Website_Copy_FINAL.pdf.
 */

const TIERS = [
  {
    n: "01",
    name: "Website design",
    desc: "A cinematic, conversion-focused website that makes your business the obvious choice before a competitor gets a callback.",
    price: "$1,797",
    pre: "Starting at",
    note: "+ $197/mo hosting & support",
    includes: [
      "A cinematic custom design that makes competitors nervous",
      "Conversion architecture that turns browsers into booked calls",
      "Custom graphics, icons, and visual assets — nothing stock",
      "Dedicated support that actually picks up the phone",
    ],
  },
  {
    n: "02",
    name: "Social media",
    desc: "750M+ views generated. Full profile buildouts to ongoing content that grows your audience.",
    price: "$497",
    pre: "Starting at",
    note: "Custom quote based on scope",
    includes: [
      "Professional editing that hooks viewers in the first 3 seconds",
      "Full FB & IG brand buildout — profile, highlights, bio, CTA links",
      "Cinematic content plus branded graphic templates",
      "1-on-1 social media coaching so you know what drives results",
    ],
  },
  {
    n: "03",
    name: "Branding",
    desc: "A complete Brand World — logo, colors, fonts, messaging, and print assets built to make your business unforgettable.",
    price: "$1,497",
    pre: "Starting at",
    note: "Custom quote based on scope",
    includes: [
      "A custom logo that represents who you are and commands respect",
      "Colors, fonts, messaging, and guidelines for total consistency",
      "Vehicle wraps, uniforms, business cards, and print materials",
      "A 1-on-1 branding consultation with an expert",
    ],
  },
  {
    n: "04",
    name: "AI automation",
    desc: "Lead follow-up, appointment booking, email automation, and CRM pipelines that run 24/7 — never miss another opportunity.",
    price: "Call for pricing",
    pre: "",
    note: "Schedule a strategy call for your custom package",
    includes: [
      "AI-powered lead response that texts and emails within 60 seconds",
      "Automated appointment booking that fills your calendar",
      "A fully built CRM pipeline customized to your business",
      "A 1-on-1 automation audit — find where you're leaking time & money",
    ],
  },
];

const BUNDLE = {
  n: "05",
  name: "Full brand package",
  desc: "All four services working together. The complete VIVIA experience — design, content, brand, and automation as one cohesive system.",
  price: "Custom quote",
  pre: "Let’s build a",
  note: "Schedule a strategy call",
  systems: ["Website design", "Social media", "Branding", "AI automation"],
};

export default function PricingSection() {
  const root = useRef<HTMLElement>(null);
  const [openTier, setOpenTier] = useState<string | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(".price-head", {
        opacity: 0,
        y: 36,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".price-row").forEach((row, i) => {
        gsap.from(row, {
          opacity: 0,
          y: 32,
          duration: 0.9,
          ease: "power3.out",
          delay: i * 0.06,
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>(".price-rule").forEach((rule) => {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: rule, start: "top 94%", once: true },
        });
      });
      gsap.from(".price-flagship", {
        opacity: 0,
        y: 48,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".price-flagship", start: "top 88%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" ref={root} className="relative overflow-hidden bg-ink">
      {/* ambient light — one violet, one cyan, both barely there */}
      <div className="accent-blur pointer-events-none absolute -left-48 top-40 h-[480px] w-[480px] rounded-full opacity-60" />
      <div className="cyan-blur pointer-events-none absolute -right-40 bottom-32 h-[420px] w-[420px] rounded-full" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-40">
        {/* ── header — eyebrow, headline left, lead offset right ── */}
        <div className="price-head md:grid md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
              <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
              <span>§ 06 — Pricing</span>
            </div>
            <h2 className="max-w-[22ch] font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-white text-[clamp(2rem,5vw,4rem)]">
              Built for local businesses{" "}
              <span className="text-accent shimmer">serious about growth</span>
            </h2>
          </div>
          <p className="mt-6 max-w-[40ch] font-light leading-[1.7] text-white/55 text-[clamp(0.95rem,1.05vw,1.08rem)] md:col-span-4 md:mt-0">
            No hidden fees. No long-term contracts. Just a brand that works.
          </p>
        </div>

        {/* ── the rate ledger — four full-row links ── */}
        <div className="mt-16 md:mt-24">
          <div className="price-rule hairline" />
          {TIERS.map((t) => {
            const isOpen = openTier === t.n;
            return (
              <div key={t.n}>
                <div className="price-row relative">
                  <button
                    type="button"
                    onClick={() => setOpenTier(isOpen ? null : t.n)}
                    aria-expanded={isOpen}
                    className="group relative block w-full cursor-pointer py-8 text-left transition-colors duration-500 focus:outline-none md:py-10"
                  >
                    {/* hover wash — a faint gradient rising from the left */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 -mx-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:-mx-10"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(139,92,246,0.07), rgba(34,211,238,0.03) 55%, transparent 85%)",
                      }}
                    />
                    <div className="relative grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center md:gap-8">
                      {/* index → becomes a plus that rotates to × when open */}
                      <span className="flex items-center gap-3 md:col-span-1">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                            isOpen
                              ? "rotate-45 border-[rgba(139,92,246,0.7)] text-white"
                              : "border-white/15 text-white/60 group-hover:border-white/40"
                          }`}
                        >
                          <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                            <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
                          </svg>
                        </span>
                        <span className="font-mono text-[0.62rem] tracking-[0.3em] text-white/35 transition-colors duration-500 group-hover:text-accent-cyan">
                          {t.n}
                        </span>
                      </span>

                      {/* service name */}
                      <h3 className="font-display font-bold uppercase leading-[1.05] tracking-[-0.015em] text-white transition-transform duration-500 group-hover:translate-x-2 text-[clamp(1.4rem,2.4vw,2.1rem)] md:col-span-4">
                        {t.name}
                      </h3>

                      {/* description */}
                      <p className="max-w-[40ch] font-light leading-[1.65] text-white/50 text-[0.92rem] md:col-span-4">
                        {t.desc}
                      </p>

                      {/* price block */}
                      <div className="md:col-span-3 md:text-right">
                        {t.pre && (
                          <p className="mb-1 font-mono text-[0.58rem] uppercase tracking-[0.26em] text-white/40">
                            {t.pre}
                          </p>
                        )}
                        <p className="text-accent font-display font-bold leading-none tracking-[-0.02em] text-[clamp(1.6rem,2.4vw,2.2rem)]">
                          {t.price}
                        </p>
                        <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.2em] text-white/35">
                          {t.note}
                        </p>
                      </div>
                    </div>

                    {/* expand cue — slides in on hover */}
                    <span className="pointer-events-none absolute right-0 top-6 hidden items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.26em] text-white/60 opacity-0 transition-all duration-500 group-hover:-translate-x-1 group-hover:opacity-100 md:flex">
                      {isOpen ? (
                        <>Close <span aria-hidden>✕</span></>
                      ) : (
                        <>What&rsquo;s included <span aria-hidden>+</span></>
                      )}
                    </span>
                  </button>

                  {/* expanded breakdown */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-8 md:pb-12">
                          <div className="hidden md:col-span-1 md:block" />
                          <div className="md:col-span-7">
                            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/40">
                              What&rsquo;s included
                            </p>
                            <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                              {t.includes.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-3 text-[0.88rem] font-light leading-[1.55] text-white/70"
                                >
                                  <span
                                    aria-hidden
                                    className="mt-[4px] inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                                    style={{ background: "var(--accent-grad)" }}
                                  >
                                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                      <path d="M1.5 4.2 3.2 6 6.5 2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                  </span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex flex-col items-start justify-end gap-4 md:col-span-4 md:items-end">
                            <a href="#contact" className="grad-cta text-sm">
                              Get started <span aria-hidden>&#9670;</span>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="price-rule hairline" />
              </div>
            );
          })}
        </div>

        {/* ── the flagship — full brand package, gradient-framed ── */}
        <div className="price-flagship mt-16 md:mt-24">
          <div
            className="rounded-[1.5rem] p-px"
            style={{
              background:
                "linear-gradient(120deg, rgba(139,92,246,0.55), rgba(95,107,255,0.2) 45%, rgba(34,211,238,0.5))",
            }}
          >
            <div
              className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-ink-2 px-8 py-12 md:px-14 md:py-16"
              style={{ backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
            >
              {/* ghost numeral */}
              <span
                aria-hidden
                className="text-ghost-stroke pointer-events-none absolute -right-6 -top-10 select-none font-display font-bold leading-none text-[clamp(10rem,22vw,20rem)]"
              >
                05
              </span>
              {/* inner glow */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-px"
                style={{
                  background:
                    "radial-gradient(70% 90% at 8% 0%, rgba(139,92,246,0.14), transparent 60%)",
                }}
              />

              <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/40">
                    <span className="text-accent">{BUNDLE.n}</span> · The complete VIVIA
                    experience
                  </span>
                  <h3 className="mt-6 max-w-[14ch] font-display font-bold uppercase leading-[1.04] tracking-[-0.015em] text-white text-[clamp(1.8rem,3.4vw,3rem)]">
                    {BUNDLE.name}
                  </h3>
                  <p className="mt-5 max-w-[46ch] font-light leading-[1.7] text-white/55 text-[0.95rem]">
                    {BUNDLE.desc}
                  </p>

                  {/* spec strip — the four systems inside */}
                  <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-4">
                    {BUNDLE.systems.map((s, i) => (
                      <div key={s} className="bg-ink-2 px-4 py-3">
                        <p className="font-mono text-[0.52rem] uppercase tracking-[0.24em] text-white/35">
                          Sys / 0{i + 1}
                        </p>
                        <p className="mt-1 text-[0.78rem] font-medium text-white/75">{s}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 md:text-right">
                  <p className="mb-1 font-mono text-[0.58rem] uppercase tracking-[0.26em] text-white/40">
                    {BUNDLE.pre}
                  </p>
                  <p className="text-accent font-display font-bold leading-none tracking-[-0.02em] text-[clamp(2.2rem,3.6vw,3.2rem)]">
                    {BUNDLE.price}
                  </p>
                  <div className="mt-8 md:flex md:justify-end">
                    <a href="#contact" className="grad-cta text-sm">
                      {BUNDLE.note} <span aria-hidden>&#9670;</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── closing line ── */}
        <p className="mt-16 text-center md:mt-24">
          <span className="font-serif text-[clamp(1.15rem,1.8vw,1.5rem)] italic text-white/70">
            Not sure which tier is right?{" "}
          </span>
          <a
            href="#contact"
            className="font-serif text-[clamp(1.15rem,1.8vw,1.5rem)] italic text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-[rgba(139,92,246,0.8)]"
          >
            Let&rsquo;s talk
          </a>
        </p>
      </div>
    </section>
  );
}
