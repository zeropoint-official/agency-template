"use client";

import { useEffect, useRef } from "react";

/**
 * CustomCursor — a site-wide cursor that echoes the hero's shatter/chromatic
 * effect: a soft core with a purple↔cyan chromatic-aberration split that grows
 * with pointer velocity (like the shader's `uVel`-driven chroma), plus a
 * trailing ring. Follows with eased lag (the hero's momentum feel).
 *
 * Only active on fine-pointer (mouse) devices; touch keeps the native cursor.
 */
export default function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const rDot = useRef<HTMLSpanElement>(null);
  const cDot = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    document.documentElement.classList.add("has-custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const cur = { x: target.x, y: target.y };
    const rng = { x: target.x, y: target.y };
    let hidden = true;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (hidden) {
        hidden = false;
        if (core.current) core.current.style.opacity = "1";
        if (ring.current) ring.current.style.opacity = "1";
      }
    };
    const onLeave = () => {
      hidden = true;
      if (core.current) core.current.style.opacity = "0";
      if (ring.current) ring.current.style.opacity = "0";
    };
    // grow the ring over interactive targets
    const onOver = (e: PointerEvent) => {
      const t = (e.target as HTMLElement)?.closest?.("a,button,[role=button],input,textarea,label");
      if (ring.current) ring.current.dataset.active = t ? "1" : "";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    let raf = 0;
    const render = () => {
      const px = cur.x, py = cur.y;
      cur.x += (target.x - cur.x) * 0.22;
      cur.y += (target.y - cur.y) * 0.22;
      rng.x += (target.x - rng.x) * 0.14;
      rng.y += (target.y - rng.y) * 0.14;

      // velocity → chromatic split amount + direction
      const vx = cur.x - px, vy = cur.y - py;
      const speed = Math.hypot(vx, vy);
      const amt = Math.min(speed * 0.55, 12);
      const nx = speed > 0.01 ? vx / speed : 0;
      const ny = speed > 0.01 ? vy / speed : 0;
      const ox = (nx * amt).toFixed(2);
      const oy = (ny * amt).toFixed(2);

      if (core.current)
        core.current.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0) translate(-50%, -50%)`;
      if (ring.current)
        ring.current.style.transform = `translate3d(${rng.x}px, ${rng.y}px, 0) translate(-50%, -50%)`;
      if (rDot.current) rDot.current.style.transform = `translate(${ox}px, ${oy}px)`;
      if (cDot.current) cDot.current.style.transform = `translate(${-ox}px, ${-oy}px)`;

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  const dot =
    "absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform";

  return (
    <>
      {/* trailing ring */}
      <div
        ref={ring}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[10000] h-9 w-9 rounded-full opacity-0 will-change-transform"
        style={{
          border: "1px solid rgba(244,242,250,0.5)",
          transition: "opacity 0.3s ease, width 0.25s ease, height 0.25s ease",
        }}
      />
      {/* chromatic core: purple + cyan split blended over a white core */}
      <div
        ref={core}
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-2.5 w-2.5 opacity-0 will-change-transform"
        style={{ mixBlendMode: "screen" }}
      >
        <span
          ref={rDot}
          className={dot}
          style={{ background: "#8b5cf6", filter: "blur(1px)", willChange: "transform" }}
        />
        <span
          ref={cDot}
          className={dot}
          style={{ background: "#22d3ee", filter: "blur(1px)", willChange: "transform" }}
        />
        <span className={dot} style={{ background: "#ffffff" }} />
      </div>
    </>
  );
}
