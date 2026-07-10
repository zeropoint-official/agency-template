"use client";

import { useEffect, useRef } from "react";

/**
 * Pins the hero for a stretch of scroll while blurring + slightly scaling it and
 * fading it to a solid colour — so it dissolves out just as the next section
 * scrolls up beneath it. Wrap the <HeroCanvas> as children; this owns pin + fade.
 *
 * Tokens:
 *   --hero-bg          (#08090d) backdrop behind the canvas during load / WebGL-fail
 *   --hero-fade-color  (#000000) the colour the hero dissolves into on scroll
 */
export default function HeroStage({
  children,
  /** extra scroll (in vh) the hero stays pinned while it fades out */
  fadeVh = 90,
  /** optional layer rendered ABOVE the fade (e.g. a quote that resolves as the
   *  hero dissolves). Pinned with the hero; scatter it against [data-hero-stage]. */
  overlay,
  /** scale the hero zooms to across the first half of the pin */
  zoomTo = 1.06,
  /** blur (px) the hero reaches across the first half of the pin */
  blurPx = 16,
}: {
  children: React.ReactNode;
  fadeVh?: number;
  overlay?: React.ReactNode;
  zoomTo?: number;
  blurPx?: number;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const fadeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    const fade = fadeRef.current;
    if (!stage || !wrap || !fade) return;

    let raf = 0;
    const apply = () => {
      raf = 0;
      const total = stage.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-stage.getBoundingClientRect().top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      // Reach solid colour by ~mid-pin so the overlay quote reads on a clean
      // ground while the back half of the pin holds it.
      fade.style.opacity = String(Math.min(p * 2.2, 1));
      wrap.style.filter = `blur(${(Math.min(p * 2, 1) * blurPx).toFixed(2)}px)`;
      wrap.style.transform = `scale(${(1 + Math.min(p * 2, 1) * (zoomTo - 1)).toFixed(3)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [zoomTo, blurPx]);

  return (
    <div
      ref={stageRef}
      data-hero-stage
      className="relative"
      style={{ height: `calc(100svh + ${fadeVh}vh)` }}
    >
      <div
        className="sticky top-0 h-svh w-full overflow-hidden"
        style={{ background: "var(--hero-bg, #08090d)" }}
      >
        <div
          ref={wrapRef}
          className="absolute inset-0 h-full w-full origin-center will-change-[filter,transform]"
        >
          {children}
        </div>
        <div
          ref={fadeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--hero-fade-color, #000000)", opacity: 0 }}
        />
        {/* overlay layer — sits above the fade, pinned with the hero */}
        {overlay}
      </div>
    </div>
  );
}
