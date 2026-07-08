"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ServicesTabsV2 — § 02, the services carousel from the copy doc.
 *
 * A vertical tab rail on the left (with an auto-advance progress line) drives
 * a single panel on the right: description + the concern → benefit ledger for
 * the active service. Auto-advances every 8s; pauses while hovered; any tab
 * click takes over. On mobile the rail sits above the panel.
 */

type Service = {
  n: string;
  name: string;
  tag: string;
  desc: string;
  rows: { concern: string; benefit: string }[];
  cta: string;
};

const SERVICES: Service[] = [
  {
    n: "01",
    name: "Website design",
    tag: "Cinematic · Conversion-focused",
    desc: "Most local businesses are invisible online. We build cinematic, conversion-focused websites that make your business the obvious choice — before a competitor even gets a callback.",
    rows: [
      {
        concern: "Your website looks like it was built in 2009",
        benefit: "A cinematic custom design that makes competitors nervous",
      },
      {
        concern: "People visit your site and disappear forever",
        benefit: "Conversion architecture that turns browsers into booked calls",
      },
      {
        concern: "Your agency ghosts you after launch",
        benefit: "Dedicated support that actually picks up the phone",
      },
      {
        concern: "Your site looks generic with nothing custom to show for it",
        benefit:
          "Custom graphics, icons, and visual assets designed specifically for your site — nothing stock, nothing generic",
      },
    ],
    cta: "See what we build",
  },
  {
    n: "02",
    name: "Social media",
    tag: "750M+ views · Content systems",
    desc: "We don't guess at content — we've generated 750M+ views and we know exactly what stops the scroll, builds trust, and turns followers into paying customers. Now we're bringing that same system to your local business.",
    rows: [
      {
        concern: "You post consistently but get zero engagement",
        benefit:
          "Professional editing that hooks viewers in the first 3 seconds",
      },
      {
        concern: "Your social profiles look abandoned and unbranded",
        benefit:
          "Full FB & IG brand buildout — profile, highlights, bio, and CTA links",
      },
      {
        concern: "Your videos look amateur and get ignored",
        benefit:
          "Cinematic content plus branded graphic templates so every post looks like it came from a world-class creative studio",
      },
      {
        concern: "You don't know how to grow or what to post",
        benefit:
          "1-on-1 social media coaching so you understand exactly what drives results",
      },
    ],
    cta: "Let's grow your audience",
  },
  {
    n: "03",
    name: "Branding",
    tag: "Complete brand worlds",
    desc: "Your brand isn't just a logo — it's a world. Every color, font, message, and visual tells your customer exactly who you are before you say a word. We build complete Brand Worlds that create unforgettable experiences, drive referrals, and make your business the one everyone talks about.",
    rows: [
      {
        concern: "Your logo looks generic and forgettable",
        benefit:
          "A custom logo that represents who you are and commands respect",
      },
      {
        concern: "Your brand looks different everywhere you show up",
        benefit:
          "A complete Brand World — colors, fonts, messaging, and guidelines built for total consistency",
      },
      {
        concern: "Your trucks and uniforms don't reflect your quality",
        benefit:
          "Vehicle wraps, uniforms, business cards, and print materials — every touchpoint designed to match your Brand World",
      },
      {
        concern: "You don't know where to start or how to pull it all together",
        benefit:
          "A 1-on-1 branding consultation with an expert who builds your vision from the ground up",
      },
    ],
    cta: "Build my brand world",
  },
  {
    n: "04",
    name: "AI automation",
    tag: "Runs 24/7 · Never sleeps",
    desc: "Most businesses are still doing manually what AI can do in seconds. We build the systems that follow up with leads at 2am, book appointments while you sleep, and handle the repetitive work that's costing you hours every week — so you can focus on what actually requires you.",
    rows: [
      {
        concern: "Leads come in and nobody follows up fast enough",
        benefit:
          "AI-powered lead response that texts and emails within 60 seconds — every time",
      },
      {
        concern: "Your team wastes hours on scheduling and back-and-forth",
        benefit:
          "Automated appointment booking that fills your calendar without a single phone call",
      },
      {
        concern: "You're paying for a CRM nobody actually uses",
        benefit:
          "A fully built CRM pipeline customized to your business — automated from day one",
      },
      {
        concern: "You don't know what AI can actually do for your business",
        benefit:
          "A 1-on-1 automation audit so you know exactly where you're leaking time and money",
      },
    ],
    cta: "Build my automation system",
  },
];

const AUTO_ADVANCE_MS = 8000;

export default function ServicesTabsV2() {
  const root = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedRef = useRef(false);

  /* Entrance choreography. */
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reducedRef.current) {
        gsap.set(".rise-inner", { y: 0, yPercent: 0, opacity: 1 });
        return;
      }
      gsap.fromTo(
        ".sv2-head .rise-inner",
        { y: 0, yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 72%", once: true },
        }
      );
      gsap.from(".sv2-fade", {
        opacity: 0,
        y: 22,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  /* Auto-advance (skipped for reduced motion). */
  useEffect(() => {
    if (paused || reducedRef.current) return;
    const id = setInterval(
      () => setActive((p) => (p + 1) % SERVICES.length),
      AUTO_ADVANCE_MS
    );
    return () => clearInterval(id);
  }, [active, paused]);

  /* Cross-fade the panel whenever the active tab changes. */
  useEffect(() => {
    if (!panelRef.current || reducedRef.current) return;
    const anim = gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    );
    return () => {
      anim.kill();
    };
  }, [active]);

  const choose = useCallback((i: number) => {
    setActive(i);
  }, []);

  const svc = SERVICES[active];

  return (
    <section id="services" ref={root} className="relative bg-ink text-white">
      <div className="accent-blur pointer-events-none absolute -right-52 top-24 h-[30rem] w-[30rem] opacity-60" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-40">
        {/* eyebrow */}
        <div className="mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]" />
          <span>§ 02 — Our services · 4 systems, one studio</span>
        </div>

        {/* headline */}
        <h2 className="sv2-head font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-[clamp(2rem,6vw,4.6rem)]">
          <span className="rise-line">
            <span className="rise-inner text-gradient">
              Build a brand that
            </span>
          </span>
          <span className="rise-line">
            <span className="rise-inner">
              <span className="text-accent shimmer">commands</span>
              <span className="text-white/35"> attention</span>
            </span>
          </span>
        </h2>

        {/* offset lead */}
        <p className="sv2-fade mt-8 max-w-[52ch] font-light leading-[1.7] text-white/60 text-[clamp(1rem,1.1vw,1.12rem)] md:ml-[41.66%]">
          Website design, social media, branding, and AI automation — four
          systems engineered to work as one. The carousel walks the stack; stay
          on any system that sounds like your week.
        </p>

        {/* ── Rail + panel ── */}
        <div
          className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-12 md:gap-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* rail */}
          <div className="sv2-fade md:col-span-4">
            <div className="flex flex-col">
              {SERVICES.map((s, i) => {
                const isActive = active === i;
                return (
                  <button
                    key={s.n}
                    type="button"
                    onClick={() => choose(i)}
                    aria-pressed={isActive}
                    className={`group relative flex items-start gap-4 border-t border-white/10 py-5 pl-5 text-left transition-colors duration-500 first:border-t-0 md:py-6 ${
                      isActive ? "text-white" : "text-white/45 hover:text-white"
                    }`}
                  >
                    {/* progress spine */}
                    <span className="absolute bottom-0 left-0 top-0 w-[2px] bg-white/10">
                      {isActive && !paused && (
                        <span
                          key={`fill-${i}`}
                          className="absolute left-0 top-0 h-full w-full origin-top"
                          style={{
                            background: "var(--accent-grad)",
                            animation: `v2-tabfill ${AUTO_ADVANCE_MS}ms linear forwards`,
                          }}
                        />
                      )}
                      {isActive && paused && (
                        <span
                          className="absolute left-0 top-0 h-full w-full"
                          style={{ background: "var(--accent-grad)" }}
                        />
                      )}
                    </span>

                    <span className="mt-1.5 font-mono text-[0.6rem] tracking-[0.2em] text-white/35 tabular-nums">
                      /{s.n}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-display text-[clamp(1.3rem,2.2vw,1.9rem)] font-bold uppercase leading-[1.1]">
                        {s.name}
                      </span>
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.26em] text-white/35">
                        {s.tag}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* panel */}
          <div className="sv2-fade md:col-span-8">
            <div
              ref={panelRef}
              className="relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-ink-2 p-7 md:p-12"
            >
              {/* gradient top hairline */}
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "var(--accent-grad)" }}
              />
              {/* ghost index */}
              <span
                aria-hidden
                className="text-ghost-stroke pointer-events-none absolute -right-2 -top-8 select-none font-display font-bold leading-none text-[clamp(6rem,14vw,11rem)]"
              >
                {svc.n}
              </span>

              <p className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/45">
                {svc.n} / 04 · {svc.tag}
              </p>
              <p className="max-w-[62ch] font-light leading-[1.7] text-white/70 text-[clamp(0.98rem,1.1vw,1.1rem)]">
                {svc.desc}
              </p>

              <div className="mb-4 mt-9 hidden grid-cols-2 gap-6 font-mono text-[0.58rem] uppercase tracking-[0.28em] md:grid">
                <span className="text-white/40">Sound familiar?</span>
                <span className="text-accent">With VIVIA</span>
              </div>
              <ul className="flex flex-col">
                {svc.rows.map((row) => (
                  <li
                    key={row.concern}
                    className="grid grid-cols-1 gap-2 border-t border-white/10 py-5 md:grid-cols-2 md:gap-6"
                  >
                    <p className="text-sm leading-relaxed text-white/45">
                      {row.concern}
                    </p>
                    <p className="text-sm leading-relaxed text-white/90">
                      <span className="text-accent mr-2 md:hidden">→</span>
                      {row.benefit}
                    </p>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="group mt-9 inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-white/80 transition-colors hover:text-white"
              >
                <span className="text-accent">→</span>
                <span className="border-b border-white/25 pb-1 transition-colors group-hover:border-[var(--color-accent)]">
                  {svc.cta}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
