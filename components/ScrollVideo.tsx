"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type FrameSet = {
  /** folder under /public, no trailing slash, e.g. "/frames/desktop" */
  dir: string;
  /** exact number of frames ffmpeg exported into that folder */
  count: number;
  /** zero-padding of the frame number — 4 means frame_0001.jpg */
  pad?: number;
  /** file extension without the dot */
  ext?: string;
};

type ScrollVideoProps = {
  desktop: FrameSet;
  /** omit if you only have one video — desktop frames are used everywhere */
  mobile?: FrameSet;
  /**
   * How long the section pins for, as a multiple of the viewport height.
   * 3 → you scroll 300vh worth before the section releases. Higher = slower playback.
   */
  scrollLength?: number;
  /**
   * Fade + lift the overlay (children) out over the first portion of the scroll,
   * so an intro headline greets you on the first frame then dissolves as the
   * camera pushes in. Value is the progress (0–1) at which the overlay is fully
   * gone. 0 / undefined disables it (overlay stays put the whole way).
   */
  overlayFadeOut?: number;
  /** show the built-in mono progress HUD (progress hairline + percentage readout) */
  hud?: boolean;
  /**
   * Called on every scroll update with the section's progress (0–1). Use it to
   * scrub a paused GSAP timeline for choreographed overlay copy without any
   * React re-renders. Fires once with 0 on init so the overlay starts in sync.
   */
  onProgress?: (progress: number) => void;
  /** optional overlay (headline, etc.) rendered above the video */
  children?: React.ReactNode;
  className?: string;
};

function frameUrl(set: FrameSet, i: number) {
  const pad = set.pad ?? 4;
  const ext = set.ext ?? "jpg";
  // ffmpeg numbers frames starting at 1
  const n = String(i + 1).padStart(pad, "0");
  return `${set.dir}/frame_${n}.${ext}`;
}

export default function ScrollVideo({
  desktop,
  mobile,
  scrollLength = 3,
  overlayFadeOut = 0,
  hud = false,
  onProgress,
  children,
  className = "",
}: ScrollVideoProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const hudBarRef = useRef<HTMLDivElement>(null);
  const hudPctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    // Pick the frame set: mobile frames under 768px if provided, else desktop.
    const isMobile =
      !!mobile && window.matchMedia("(max-width: 767px)").matches;
    const set = isMobile ? mobile! : desktop;

    // Preload every frame as an <img>. We draw whichever is ready.
    const images: HTMLImageElement[] = new Array(set.count);
    const state = { frame: 0 };

    // Size the canvas to its container in device pixels for crispness.
    function resizeCanvas() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(rect.width * dpr);
      canvas!.height = Math.round(rect.height * dpr);
      ctx2d!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Draw one frame, "cover"-fitting it to the canvas (no distortion).
    function draw(index: number) {
      const img = images[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const rect = canvas!.getBoundingClientRect();
      const cw = rect.width;
      const ch = rect.height;
      const ir = img.naturalWidth / img.naturalHeight;
      let dw = cw;
      let dh = ch;
      if (ir > cw / ch) {
        dh = ch;
        dw = ch * ir;
      } else {
        dw = cw;
        dh = cw / ir;
      }
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx2d!.clearRect(0, 0, cw, ch);
      ctx2d!.drawImage(img, dx, dy, dw, dh);
    }

    resizeCanvas();

    for (let i = 0; i < set.count; i++) {
      const img = new Image();
      img.src = frameUrl(set, i);
      img.onload = () => {
        // Paint the first frame as soon as it arrives so the section isn't blank.
        if (i === 0) draw(0);
        // If the current scroll target just finished loading, paint it.
        if (i === state.frame) draw(i);
      };
      images[i] = img;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Drive the overlay fade + HUD + external choreography off scroll progress.
    function applyProgress(progress: number) {
      onProgress?.(progress);
      if (overlayFadeOut > 0 && overlayRef.current) {
        const p = Math.min(1, progress / overlayFadeOut);
        overlayRef.current.style.opacity = String(1 - p);
        overlayRef.current.style.transform = `translateY(${-p * 6}vh)`;
      }
      if (hud) {
        if (hudBarRef.current)
          hudBarRef.current.style.transform = `scaleX(${progress})`;
        if (hudPctRef.current)
          hudPctRef.current.textContent =
            String(Math.round(progress * 100)).padStart(3, "0");
      }
    }

    let trigger: ScrollTrigger | null = null;

    // Put the overlay choreography in its starting position immediately.
    applyProgress(0);

    if (prefersReduced) {
      // No scrubbing — just show the first frame and bail.
      const onReady = () => draw(0);
      if (images[0]?.complete) onReady();
      else images[0].addEventListener("load", onReady, { once: true });
    } else {
      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${scrollLength * 100}%`,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const target = Math.min(
            set.count - 1,
            Math.round(self.progress * (set.count - 1))
          );
          if (target !== state.frame) {
            state.frame = target;
            draw(target);
          }
          applyProgress(self.progress);
        },
      });
    }

    const onResize = () => {
      resizeCanvas();
      draw(state.frame);
    };
    window.addEventListener("resize", onResize);

    // Make sure layout is measured after pin-spacers are inserted.
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener("resize", onResize);
      trigger?.kill();
    };
  }, [desktop, mobile, scrollLength, overlayFadeOut, hud, onProgress]);

  return (
    <div
      ref={sectionRef}
      className={`relative h-screen w-full overflow-hidden bg-ink ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />

      {children ? (
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 will-change-[opacity,transform]"
        >
          {children}
        </div>
      ) : null}

      {hud ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-6 md:px-10 md:pb-8">
          <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/45">
            <span>VIVIA — Design · Build · Automate</span>
            <span className="tabular-nums">
              Entering <span ref={hudPctRef}>000</span>%
            </span>
          </div>
          <div className="mt-3 h-px w-full overflow-hidden bg-white/10">
            <div
              ref={hudBarRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#6ea8ff] via-[#5b6cff] to-[#a86bff]"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
