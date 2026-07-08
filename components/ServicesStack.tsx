"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ServicesStack — the four services as a sticky stacking deck.
 *
 * Each service is a full ink card that slides up and stacks over the previous
 * one as you scroll. The stacking is native CSS `position: sticky`, so it
 * works identically on mobile with zero JS; on desktop GSAP adds a scrub that
 * gently scales and dims each covered card so the deck reads with depth.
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
        benefit: "Professional editing that hooks viewers in the first 3 seconds",
      },
      {
        concern: "Your social profiles look abandoned and unbranded",
        benefit: "Full FB & IG brand buildout — profile, highlights, bio, and CTA links",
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
        benefit: "A custom logo that represents who you are and commands respect",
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

export default function ServicesStack() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".rise-inner", { yPercent: 0, opacity: 1 });
        return;
      }

      gsap.to(".svc-head .rise-inner", {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
      gsap.from(".svc-lead", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });

      // Desktop polish: covered cards recede as the next one slides over.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const wraps = gsap.utils.toArray<HTMLElement>(".svc-wrap");
        wraps.forEach((wrap, i) => {
          const next = wraps[i + 1];
          if (!next) return;
          const card = wrap.querySelector(".svc-card");
          if (!card) return;
          gsap.to(card, {
            scale: 0.95,
            filter: "brightness(0.55)",
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top bottom",
              end: "top top+=120",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });
        });
        return () => {};
      });

      return () => mm.revert();
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-4 py-24 md:px-10 md:py-40">
        {/* eyebrow */}
        <div className="mb-8 flex items-center gap-3 px-2 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-ink/45 md:px-0">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          <span>§ 04 — Our services · 4 systems, one studio</span>
        </div>

        {/* headline */}
        <h2 className="svc-head px-2 font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-[clamp(2rem,6vw,4.6rem)] md:px-0">
          <span className="rise-line">
            <span className="rise-inner text-ink">Build a brand that</span>
          </span>
          <span className="rise-line">
            <span className="rise-inner">
              <span className="text-accent shimmer">commands</span>
              <span className="text-ink/35"> attention</span>
            </span>
          </span>
        </h2>

        {/* offset lead */}
        <p className="svc-lead mt-8 max-w-[52ch] px-2 font-light leading-[1.7] text-ink/60 text-[clamp(1rem,1.1vw,1.12rem)] md:ml-[41.66%] md:px-0">
          Website design, social media, branding, and AI automation — four
          systems engineered to work as one. Scroll the deck; each card is a
          piece of your brand world.
        </p>

        {/* ── The deck ── */}
        <div className="relative mt-16 md:mt-24">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.n}
              className="svc-wrap sticky"
              style={{ top: `calc(4rem + ${i} * 0.8rem)` }}
            >
              <article className="svc-card relative mb-6 origin-top overflow-hidden rounded-[1.25rem] bg-ink text-white shadow-[0_24px_80px_rgba(8,5,15,0.35)] will-change-transform">
                {/* gradient top hairline */}
                <div
                  className="h-px w-full"
                  style={{ background: "var(--accent-grad)" }}
                />
                {/* ghost index */}
                <span
                  aria-hidden
                  className="text-ghost-stroke pointer-events-none absolute -right-3 -top-6 select-none font-display font-bold leading-none text-[clamp(7rem,18vw,15rem)]"
                >
                  {svc.n}
                </span>

                <div className="relative grid grid-cols-1 gap-10 p-6 pt-10 md:grid-cols-12 md:gap-12 md:p-14">
                  {/* left: identity */}
                  <div className="md:col-span-5">
                    <p className="mb-4 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/45">
                      {svc.n} / 04 · {svc.tag}
                    </p>
                    <h3 className="font-display font-bold uppercase leading-[1.02] text-[clamp(1.8rem,4vw,3.2rem)]">
                      {svc.name}
                    </h3>
                    <p className="mt-6 max-w-[44ch] font-light leading-[1.7] text-white/60 text-[clamp(0.95rem,1.05vw,1.08rem)]">
                      {svc.desc}
                    </p>
                    <a
                      href="#serve"
                      className="group mt-8 inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-white/80 transition-colors hover:text-white"
                    >
                      <span className="text-accent">→</span>
                      <span className="border-b border-white/25 pb-1 transition-colors group-hover:border-[var(--color-accent)]">
                        {svc.cta}
                      </span>
                    </a>
                  </div>

                  {/* right: concerns → benefits */}
                  <div className="md:col-span-7">
                    <div className="mb-4 hidden grid-cols-2 gap-6 font-mono text-[0.58rem] uppercase tracking-[0.28em] md:grid">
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
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* closing line + CTA */}
        <div className="mt-16 flex flex-col items-center gap-8 text-center md:mt-28">
          <p className="max-w-[26ch] font-serif text-[clamp(1.6rem,3.4vw,2.8rem)] italic leading-[1.2] text-ink/80">
            One studio. One system.{" "}
            <span className="text-ink/40">Your whole brand world.</span>
          </p>
          <a href="#serve" className="grad-cta text-sm">
            Schedule your strategy session
          </a>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink/40">
            VIVIA — Design. Build. Automate.
          </p>
        </div>
      </div>
    </section>
  );
}
