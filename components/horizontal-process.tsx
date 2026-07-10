"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect, useRef } from "react";

/*
 * Horizontal Process Strip — a full-screen dark stage where the section title
 * pins top-left while giant numbered milestones slide horizontally past it,
 * alternating top/bottom in a zig-zag, as a thin metallic progress line fills
 * along the bottom edge.
 *
 * Vertical scroll is converted into horizontal travel: the track's height is
 * measured from the actual content width, so one screen of vertical scroll
 * equals one screen of horizontal travel — the scrub feels 1:1 (ease: 'none',
 * scrub: true — that mapping IS the feel). Pinning is CSS sticky on the tall
 * track, never a ScrollTrigger pin.
 */

export type ProcessStep = {
  /** The giant editorial number label, e.g. "01". */
  label: string;
  /** Short step heading (renders uppercase). */
  heading: string;
  /** One supporting paragraph. */
  body: string;
};

export type HorizontalProcessProps = {
  /** Section title (renders uppercase) — pinned top-left while the steps scroll past. */
  heading: string;
  /** 2+ steps; 4-6 reads best. Zig-zag: even indexes park top, odd park bottom. */
  steps: ProcessStep[];
};

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const MOTION_QUERY = "(min-width: 769px) and (prefers-reduced-motion: no-preference)";

export function HorizontalProcess({ heading, steps }: HorizontalProcessProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useIso(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const stepsEl = stepsRef.current;
    const fill = fillRef.current;
    if (!section || !track || !stepsEl) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERY, () => {
      /* Needs at least 2 steps — with fewer there is nothing to travel. */
      if (stepsEl.children.length < 2) return;

      track.classList.add("hp-active");
      const viewport = stepsEl.parentElement as HTMLElement;

      const getTravel = () => Math.max(0, stepsEl.scrollWidth - viewport.offsetWidth);
      /* A dead zone after pinning: the stage holds on step 01 for ~half a screen
         of scroll before horizontal travel begins, so the first step gets a
         settled beat instead of sliding away the instant the strip pins. */
      const getHold = () => window.innerHeight * 0.5;
      /* Track height = hold + content travel + one viewport, so vertical scroll
         distance == horizontal travel during the moving part, a ~1:1 scrub.
         Re-measured on every ScrollTrigger refresh (resize/zoom). */
      const measure = () => {
        track.style.height = getHold() + getTravel() + window.innerHeight + "px";
      };
      ScrollTrigger.addEventListener("refreshInit", measure);
      measure();

      const ctx = gsap.context(() => {
        gsap.to(stepsEl, {
          x: () => -getTravel(),
          ease: "none",
          scrollTrigger: {
            trigger: track,
            /* Travel starts only after the hold; the CSS-sticky stage is already
               pinned, so the extra distance reads as a pause on step 01. */
            start: () => "top+=" + getHold() + " top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            /* The progress fill is written directly, transform-only — never
               tweened, never width. */
            onUpdate: (self) => {
              if (fill) fill.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      }, track);

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", measure);
        track.style.removeProperty("height");
        ctx.revert();
        track.classList.remove("hp-active");
        if (fill) fill.style.removeProperty("transform");
      };
    });

    return () => mm.revert();
  }, [steps.length]);

  return (
    <section ref={sectionRef} className="hp-section" aria-labelledby="hp-heading">
      <style>{css}</style>
      <div ref={trackRef} className="hp-track">
        <div className="hp-stage">
          <h2 id="hp-heading" className="hp-title">
            {heading}
          </h2>

          <div className="hp-viewport">
            <ol ref={stepsRef} className="hp-steps">
              {steps.map((s, i) => (
                /* Zig-zag starts TOP so step 01 sits just below the pinned
                   title and is visible the moment the section scrolls in. */
                <li key={s.label} className="hp-step" data-align={i % 2 === 0 ? "top" : "bottom"}>
                  <div className="hp-group">
                    <span className="hp-num" aria-hidden="true">
                      {s.label}
                    </span>
                    <div className="hp-content">
                      <h3 className="hp-stepHeading">{s.heading}</h3>
                      <p className="hp-stepBody">{s.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="hp-progress" aria-hidden="true">
            <span ref={fillRef} className="hp-progressFill" />
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
.hp-section {
  position: relative;
  background: var(--proc-bg, #100c08);
  color: var(--proc-fg, #fafafa);
  /* No bottom padding: when pinned, the stage ends exactly at the viewport bottom so the
     section hands off cleanly to what follows (the fallback's spacing lives on .hp-stage). */
  padding-block: var(--proc-section-y, clamp(3rem, 6vw, 6rem)) 0;
}
.hp-track { position: relative; }

/* ===== DEFAULT (fallback): a plain vertical list ===== */
.hp-stage {
  position: relative;
  width: 100%;
  max-width: var(--proc-container, min(max(80rem, 76vw), 2400px));
  margin-inline: auto;
  padding-inline: var(--proc-gutter, clamp(1.25rem, 5vw, 4rem));
  padding-bottom: var(--proc-section-y, clamp(3rem, 6vw, 6rem));
}
.hp-title {
  margin: 0 0 4rem;
  font-family: var(--proc-font-heading, system-ui, sans-serif);
  font-weight: var(--proc-fw-heading, 100);
  font-size: var(--proc-fs-title, clamp(2.6rem, 1.4rem + 3.6vw, 4.4rem));
  line-height: 1.1;
  letter-spacing: -0.015em;
  text-transform: uppercase;
  color: var(--proc-fg, #fafafa);
}
.hp-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4rem;
}
.hp-step { position: relative; }
.hp-group {
  display: flex;
  align-items: flex-start;
  gap: clamp(1.5rem, 3vw, 3rem);
}
.hp-num {
  font-family: var(--proc-font-heading, system-ui, sans-serif);
  font-weight: var(--proc-fw-heading, 100);
  font-size: clamp(4rem, 12vw, 7rem); /* fallback size — active mode goes giant */
  line-height: 0.85;
  letter-spacing: -0.03em;
  color: var(--proc-fg, #fafafa);
  font-variant-numeric: tabular-nums;
}
.hp-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 40ch;
}
.hp-stepHeading {
  margin: 0;
  font-family: var(--proc-font-heading, system-ui, sans-serif);
  font-weight: var(--proc-fw-heading, 100);
  font-size: var(--proc-fs-step, clamp(1.6rem, 1.4rem + 1vw, 2.1rem));
  line-height: 1.1;
  letter-spacing: -0.015em;
  text-transform: uppercase;
  color: var(--proc-fg, #fafafa);
}
.hp-stepBody {
  margin: 0;
  font-family: var(--proc-font-body, system-ui, sans-serif);
  font-size: var(--proc-fs-body, clamp(1rem, 0.96rem + 0.2vw, 1.125rem));
  line-height: 1.65;
  color: var(--proc-muted, #a6a7ab);
}

/* Progress bar only exists in the pinned mode. */
.hp-progress { display: none; }

/* ===== .hp-active: the pinned horizontal stage (desktop + motion) ===== */
.hp-track.hp-active {
  position: relative; /* height set in JS = content travel + one viewport */
}
.hp-active .hp-stage {
  --title-clear: clamp(6rem, 14vh, 9rem); /* top-parked steps start below the pinned title */
  --progress-bottom: clamp(1.25rem, 3.5vh, 2.25rem); /* line floats a touch above the bottom edge */
  --progress-clear: calc(var(--progress-bottom) + clamp(1.5rem, 4vh, 3rem));
  position: sticky;
  top: var(--proc-nav-offset, 0px);
  height: calc(100svh - var(--proc-nav-offset, 0px));
  width: 100%;
  max-width: none;
  margin-inline: 0;
  padding: 0; /* stage bottom == viewport bottom */
  overflow: hidden;
}

/* Pinned title — stays top-left while the steps scroll past. */
.hp-active .hp-title {
  position: absolute;
  top: clamp(1.5rem, 4vh, 3rem);
  left: var(--proc-gutter, clamp(1.25rem, 5vw, 4rem));
  margin: 0;
  z-index: 2;
}
.hp-active .hp-viewport {
  position: absolute;
  inset: 0;
  overflow: clip;
}

/* The translating step row. */
.hp-active .hp-steps {
  flex-direction: row;
  flex-wrap: nowrap;
  width: max-content;
  height: 100%;
  gap: var(--proc-step-gap, clamp(3rem, 8vw, 8rem));
  padding-inline: max(var(--proc-gutter, clamp(1.25rem, 5vw, 4rem)), 6vw);
  will-change: transform;
}
.hp-active .hp-step {
  width: var(--proc-step-w, min(90vw, 54rem));
  height: 100%;
  flex: none;
}

/* Number + content, centred on each other, parked top or bottom (the zig-zag). */
.hp-active .hp-group {
  position: absolute;
  left: 0;
  right: 0;
  align-items: center;
  gap: clamp(1.5rem, 3vw, 3rem);
}
.hp-active .hp-step[data-align='bottom'] .hp-group {
  bottom: var(--progress-clear);
  top: auto;
}
.hp-active .hp-step[data-align='top'] .hp-group {
  top: var(--title-clear);
  bottom: auto;
}
.hp-active .hp-num {
  font-size: var(--proc-fs-num, clamp(7rem, 15vw, 13rem));
  line-height: 0.82;
}
.hp-active .hp-content { max-width: 40ch; }

/* Bottom progress line + growing fill (transform-only; scaled in JS by scroll progress). */
.hp-active .hp-progress {
  display: block;
  position: absolute;
  left: 0;
  right: 0;
  bottom: var(--progress-bottom);
  height: 2px;
  background: var(--proc-border, rgba(250, 250, 250, 0.18));
  overflow: hidden;
  z-index: 2;
}
.hp-progressFill {
  position: absolute;
  inset: 0;
  background: var(--proc-accent, #e5e4e2);
  transform: scaleX(0);
  transform-origin: left;
  will-change: transform;
}

/* ===== Mobile (<=768px): static vertical list, number over content ===== */
@media (max-width: 768px) {
  .hp-group {
    flex-direction: column;
    gap: 1.5rem;
  }
  .hp-num {
    font-size: clamp(4rem, 22vw, 6rem);
  }
}
`;
