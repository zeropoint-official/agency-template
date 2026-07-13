"use client";

import { useEffect, useRef, useState } from "react";
import HeroStage from "./HeroStage";
import HeroOutroQuote from "./HeroOutroQuote";

/**
 * HeroPortal — full-bleed looping portal video with a minimal copy block,
 * pinned through a scroll-scrubbed outro (HeroStage):
 *   1. on scroll the whole frame zooms toward the portal + blurs while it
 *      fades to the ink ground
 *   2. the outro quote assembles from a word-scatter (HeroOutroQuote)
 *   3. the proof stats step in bottom-left, one per scroll notch, then the
 *      pin releases into the next section
 *
 * The video (dark storm sky, neon portal, VIVIA glyph) carries the section;
 * everything layered on top stays out of the portal's way: copy is anchored
 * to the bottom-left, meta labels sit in the corners, and a scrim fades the
 * frame into the ink surface below so the next section reads as one canvas.
 *
 * Mobile-first: 100svh stage, bottom-stacked copy, safe-area padding.
 * Entrance hooks: [data-split] lines are risen by SiteIntro after the panels
 * clear (same choreography as the rest of the page).
 */

const CONTENT = {
  kicker: "Web · Social · AI Automation",
  headline: ["Design. Build.", "Automate."],
  place: "South Florida",
  scroll: "Scroll",
  outro: "We don’t just build websites. We build brand worlds that win.",
};

/** Ticking local (EST) clock — mounts empty, then updates each second. */
function LocalClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time || "00:00:00"}
    </span>
  );
}

/* Portrait cut for phones; the widescreen portal loop everywhere else.
   Streamed from Cloudflare R2 (range requests) instead of bundling ~MBs of
   mp4 into the deploy. The src is only ever set client-side so a phone
   never downloads both. */
const VIDEO_SRC = {
  desktop: "https://pub-aa0fd8d68b214268a209deacc9084bf2.r2.dev/hero-portal.mp4",
  mobile:
    "https://pub-aa0fd8d68b214268a209deacc9084bf2.r2.dev/hero-portal-mobile.mp4",
};

export default function HeroPortal() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mq = window.matchMedia("(max-width: 767px)"); // Tailwind's md breakpoint

    // Pick the cut for the current breakpoint; re-pick if it changes
    // (e.g. tablet rotation crossing md).
    const applySrc = () => {
      const want = mq.matches ? VIDEO_SRC.mobile : VIDEO_SRC.desktop;
      if (v.src.endsWith(want)) return;
      v.src = want;
      v.load();
      if (reduce) {
        v.pause();
      } else {
        // iOS low-power mode blocks autoplay; nudge it and fall back to the poster.
        v.play().catch(() => {});
      }
    };
    applySrc();
    mq.addEventListener("change", applySrc);

    // When autoplay is blocked (iOS Low Power Mode, Android data saver) the
    // browser leaves the poster up with an inert play glyph. Any tap on the
    // page counts as a gesture, so use the first one to kick the loop off.
    const resume = () => {
      if (!reduce && v.paused) v.play().catch(() => {});
    };
    window.addEventListener("pointerdown", resume, { passive: true });
    window.addEventListener("touchend", resume, { passive: true });

    return () => {
      mq.removeEventListener("change", applySrc);
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("touchend", resume);
    };
  }, []);

  return (
    <section id="top" className="relative bg-ink">
      <HeroStage
        fadeVh={230}
        zoomTo={1.16}
        blurPx={18}
        overlay={<HeroOutroQuote text={CONTENT.outro} />}
      >
        {/* ── the portal loop ── */}
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          poster="/assets/hero-portal-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden
          tabIndex={-1}
        />

        {/* legibility scrims — light at the top for the nav, heavier at the
            bottom where the copy sits, dissolving into the ink section below */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-28"
          style={{
            background: "linear-gradient(180deg, rgba(8,5,15,0.55), transparent)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[42svh]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(8,5,15,0.5) 60%, #08050f 100%)",
          }}
        />

        {/* ── title card — mono meta line with a live EST clock over a
              hairline, then the original stacked headline (aura on
              "Automate.") at a restrained size, bottom-left. ── */}
        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-[max(2.75rem,env(safe-area-inset-bottom))] md:px-12 md:pb-12">
          {/* meta line */}
          <div
            className="flex items-baseline justify-between text-[0.62rem] font-medium uppercase tracking-[0.24em] text-white/45 md:text-[0.66rem]"
            style={{ fontFamily: "var(--font-jbmono), ui-monospace, monospace" }}
          >
            <span data-split>{CONTENT.kicker}</span>
            <span data-split className="hidden md:block" aria-hidden>
              {CONTENT.scroll} ↓
            </span>
            <span className="hidden sm:block">
              {CONTENT.place} — <LocalClock />
            </span>
          </div>

          {/* hairline */}
          <div
            aria-hidden
            className="mb-5 mt-3 h-px w-full md:mb-6"
            style={{ background: "rgba(255,255,255,0.14)" }}
          />

          {/* headline — as the original, just not huge */}
          <h1
            data-split
            className="font-display font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[clamp(1.9rem,5.5vw,3.6rem)]"
          >
            <span className="text-gradient">{CONTENT.headline[0]}</span>
            <br />
            <span className="text-accent shimmer">{CONTENT.headline[1]}</span>
          </h1>
        </div>
      </HeroStage>
    </section>
  );
}
