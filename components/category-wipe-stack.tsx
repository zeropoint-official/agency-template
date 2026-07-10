"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";

/*
 * Category Wipe Stack — full-screen category slides sit frozen on top of each
 * other, and as you scroll a straight horizontal line wipes each one away from
 * the bottom up: the old slide visible above the line, the next showing
 * through below it.
 *
 * The wipe is a .clip/.fixed transform pair — never an animated clip-path.
 * .cw-clip (static overflow: hidden) translates yPercent 0 → -100 while
 * .cw-fixed counter-translates 0 → +100, same duration, ease: 'none' on both,
 * so the content stays visually pinned while the window shrinks from the
 * bottom. Pinning is CSS sticky on a tall track, never a ScrollTrigger pin.
 */

export type WipeBeat = {
  /** Stable key (also used for the heading id). */
  key: string;
  /** Beat title (rendered as an H2). */
  title: string;
  /** Lead paragraph. */
  paragraph: string;
  /** CTA label. */
  ctaLabel: string;
  /** CTA destination. */
  href: string;
  /** Full-bleed background image (~2560px wide). */
  bg: string;
  /** Centre-column portrait image (~4:5, ~800px wide). */
  portrait: string;
  portraitAlt: string;
};

export type CategoryWipeStackProps = {
  /** 2–5 beats (defaults tuned for 4 — scale --wipe-track-h and the z-index rules with count). */
  beats: WipeBeat[];
};

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Timeline distribution knobs (relative units — the CSS track height sets the real scroll
 *  distance; these only control the dwell↔wipe split. More WIPE = slower wipe. */
const HOLD = 0.5;
const WIPE = 1.4;

export function CategoryWipeStack({ beats }: CategoryWipeStackProps) {
  const trackRef = useRef<HTMLElement>(null);
  const clipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fixedRefs = useRef<(HTMLDivElement | null)[]>([]);

  useIso(() => {
    const track = trackRef.current;
    if (!track) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    /* Desktop + motion only; mobile takes the static stacked fallback. */
    mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
      track.classList.add("cw-active");

      const ctx = gsap.context(() => {
        /* ONE scrubbed timeline: hold on beat 0, then per transition wipe the upper beat away
           (clip up + content counter-translating down), hold on the revealed beat, repeat. */
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            /* Numeric scrub: the wipe eases toward the scroll position over ~1.1s — softer
               than 1:1 tracking. */
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        let t = HOLD;
        for (let k = 0; k < beats.length - 1; k++) {
          const clip = clipRefs.current[k];
          const fixed = fixedRefs.current[k];
          if (!clip || !fixed) continue;
          tl.fromTo(clip, { yPercent: 0 }, { yPercent: -100, duration: WIPE }, t);
          tl.fromTo(fixed, { yPercent: 0 }, { yPercent: 100, duration: WIPE }, t);
          t += WIPE + HOLD;
        }
        /* Trailing hold so the last beat rests before the pin releases. */
        tl.to({}, { duration: HOLD }, t - HOLD);
      }, track);

      return () => {
        ctx.revert();
        track.classList.remove("cw-active");
      };
    });

    return () => mm.revert();
  }, [beats.length]);

  return (
    <section ref={trackRef} className="cw-track">
      <style>{css}</style>
      <div className="cw-stage">
        {beats.map((beat, i) => (
          <article key={beat.key} className="cw-beat" aria-labelledby={`cw-${beat.key}`}>
            <div
              className="cw-clip"
              ref={(el) => {
                clipRefs.current[i] = el;
              }}
            >
              <div
                className="cw-fixed"
                ref={(el) => {
                  fixedRefs.current[i] = el;
                }}
              >
                {/* Full-bleed background + legibility scrim. */}
                <div className="cw-bg" aria-hidden="true">
                  <Image
                    src={beat.bg}
                    alt=""
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    className="cw-bgImg"
                  />
                  <div className="cw-scrim" />
                </div>

                {/* The centred 3-column composition. */}
                <div className="cw-container">
                  <div className="cw-colTitle">
                    <h2 id={`cw-${beat.key}`} className="cw-title">
                      {beat.title}
                    </h2>
                  </div>

                  <div className="cw-colImage">
                    <Image
                      src={beat.portrait}
                      alt={beat.portraitAlt}
                      fill
                      sizes="(max-width: 768px) 86vw, 26vw"
                      className="cw-portrait"
                    />
                  </div>

                  <div className="cw-colText">
                    <p className="cw-paragraph">{beat.paragraph}</p>
                    <a className="cw-cta" href={beat.href}>
                      {beat.ctaLabel} <span aria-hidden="true">&#9670;</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const css = `
.cw-track {
  position: relative;
  width: 100%;
  background: var(--wipe-bg, #100c08);
  color: var(--wipe-fg, #fafafa);
}

/* BASE (fallback): each beat is one full screen, stacked in normal flow. */
.cw-beat {
  position: relative;
  min-height: 100svh;
}

/* The clip window + counter-translated content. Absolute in BOTH modes; only transforms
   (and stage positioning) change when active. */
.cw-clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.cw-fixed {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

/* ===== Background + scrim ===== */
.cw-bg { position: absolute; inset: 0; }
.cw-bgImg { object-fit: cover; }
.cw-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    color-mix(in srgb, var(--wipe-bg, #100c08) 30%, transparent) 0%,
    color-mix(in srgb, var(--wipe-bg, #100c08) 45%, transparent) 55%,
    color-mix(in srgb, var(--wipe-bg, #100c08) 66%, transparent) 100%
  );
}

/* ===== The centred 3-column container ===== */
.cw-container {
  position: relative;
  z-index: 1;
  width: var(--wipe-container-w, min(80vw, 2400px));
  height: var(--wipe-container-h, min(62svh, 42rem));
  display: grid;
  /* Three EQUAL columns — a long title must never push the portrait;
     min-width: 0 on the children lets it wrap inside its fixed share. */
  grid-template-columns: repeat(3, 1fr);
  gap: var(--wipe-gap, clamp(2rem, 3vw, 4rem));
}
.cw-colTitle, .cw-colImage, .cw-colText { min-width: 0; }

.cw-colTitle { display: flex; align-items: flex-start; }
.cw-title {
  margin: 0;
  font-family: var(--wipe-font-heading, system-ui, sans-serif);
  font-weight: var(--wipe-fw-heading, 100);
  font-size: var(--wipe-fs-title, clamp(2.1rem, 1.7rem + 2vw, 3.2rem));
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: var(--wipe-fg, #fafafa);
  text-wrap: balance;
  overflow-wrap: break-word;
}

.cw-colImage {
  position: relative;
  overflow: hidden;
  background: color-mix(in srgb, var(--wipe-fg, #fafafa) 10%, var(--wipe-bg, #100c08));
}
.cw-portrait { object-fit: cover; }

.cw-colText {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  gap: 2rem;
}
.cw-paragraph {
  margin: 0;
  font-family: var(--wipe-font-body, system-ui, sans-serif);
  font-size: var(--wipe-fs-body, clamp(1rem, 0.96rem + 0.2vw, 1.125rem));
  line-height: 1.65;
  color: var(--wipe-fg, #fafafa);
}

/* Simple inverted-fill CTA (the source uses a shared Button with a cube-roll hover). */
.cw-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.6rem;
  background: var(--wipe-fg, #fafafa);
  color: var(--wipe-bg, #100c08);
  font-family: var(--wipe-font-body, system-ui, sans-serif);
  font-size: var(--wipe-fs-sm, clamp(0.875rem, 0.85rem + 0.12vw, 0.95rem));
  letter-spacing: 0.02em;
  text-transform: uppercase;
  text-decoration: none;
}
.cw-cta:focus-visible {
  outline: 2px solid var(--wipe-fg, #fafafa);
  outline-offset: 2px;
}

/* ===== ACTIVE (added by JS): the pinned, scrubbed wipe stack ===== */
.cw-track.cw-active {
  height: var(--wipe-track-h, 500svh); /* tuned for 4 beats — ~125svh per beat */
}
.cw-active .cw-stage {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: clip;
  isolation: isolate;
}
/* Beats overlap; beat 0 on top, last at the bottom. Extend for more than 4 beats. */
.cw-active .cw-beat {
  position: absolute;
  inset: 0;
  min-height: 0;
}
.cw-active .cw-beat:nth-child(1) { z-index: 4; }
.cw-active .cw-beat:nth-child(2) { z-index: 3; }
.cw-active .cw-beat:nth-child(3) { z-index: 2; }
.cw-active .cw-beat:nth-child(4) { z-index: 1; }
.cw-active .cw-clip,
.cw-active .cw-fixed { will-change: transform; }

/* CLICK-THROUGH FIX: stacked full-viewport beats would swallow clicks even after being
   wiped. Articles ignore pointer events; only the container re-enables them — a wiped beat's
   container sits outside its clip window (overflow clips hit-testing), so only the visible
   beat intercepts. */
.cw-active .cw-beat { pointer-events: none; }
.cw-active .cw-container { pointer-events: auto; }

/* ===== Mobile / fallback (<=768): stacked cards, single readable column ===== */
@media (max-width: 768px) {
  .cw-container {
    width: min(86vw, 80rem);
    height: auto;
    grid-template-columns: 1fr;
    gap: 2rem;
    padding-block: clamp(3rem, 6vw, 6rem);
  }
  .cw-colTitle { justify-content: flex-start; }
  .cw-colImage { width: 100%; aspect-ratio: 4 / 5; }
  .cw-colText { justify-content: flex-start; }
}
`;
