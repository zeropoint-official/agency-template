You are setting up a brand-new Next.js project. I am running you from inside an
EMPTY (or almost empty) project folder, and I want the finished Next.js app to live
directly in THIS folder — not in a sub-folder.

The catch: `create-next-app` refuses to scaffold into a non-empty directory and, the
way I want you to run it, it will create its own `my-app/` sub-folder. So the job is
two parts: (1) scaffold the latest Next.js into `my-app/`, then (2) move everything
out of `my-app/` up into the current directory and delete the now-empty `my-app/`.

Follow these steps exactly.

STEP 0 — Confirm where you are
- Run `pwd` and `ls -la` so we both agree on the current directory and what is in it.
- The only files you should expect to see are things like a `.git/` folder, this
  prompt, a README, or nothing at all. If you see real source files, STOP and ask me
  before continuing — I do not want to overwrite existing work.

STEP 1 — Scaffold the latest Next.js into `my-app/`
- Use the latest version of Next.js. Do NOT pin an old version from memory — always
  pull the newest with the `latest` tag.
- Create it in a sub-folder called `my-app` using these defaults (this is my stack):
  - TypeScript: yes
  - ESLint: yes
  - Tailwind CSS: yes
  - `src/` directory: NO (I keep `app/` at the project root)
  - App Router: yes
  - Turbopack: yes
  - Import alias: yes, the default `@/*`
- Run it non-interactively so it doesn't stop to ask me questions:

  npx create-next-app@latest my-app --ts --eslint --tailwind --app --no-src-dir --turbopack --import-alias "@/*" --use-npm --yes

  (If my project already has a lockfile that tells you a different package manager —
  pnpm or yarn — use that flag instead of `--use-npm`. Check first.)

STEP 2 — Move everything from `my-app/` into the current directory
- Move ALL files AND folders out of `my-app/`, including dotfiles like `.gitignore`,
  `.eslintrc`/`eslint.config.*`, and any `.vscode`. Do not miss hidden files.
- A reliable way on macOS/Linux:

  shopt -s dotglob nullglob
  mv my-app/* my-app/.* . 2>/dev/null || true
  shopt -u dotglob

  Then verify `my-app/` is empty and remove it:

  rmdir my-app

- Handle collisions sensibly:
  - If the current folder is already a git repo (`.git/` exists), do NOT overwrite it
    with the one Next.js generated. Keep my existing `.git/`. If `my-app/` created its
    own `.git/`, delete `my-app/.git` before moving, so my history stays intact.
  - If a `README.md` already exists here, keep mine and discard the generated one (or
    merge if mine is empty).
  - `.gitignore` from Next.js is the one we want — bring it over.

STEP 3 — Make it run from here
- Confirm the final structure is a normal Next.js app at the root: `package.json`,
  `app/`, `tsconfig.json`, `next.config.*`, `tailwind`/`postcss` config, etc., with
  NO leftover `my-app/` folder.
- Install dependencies if they aren't already (`npm install`).
- Start the dev server (`npm run dev`) and confirm it boots cleanly on
  http://localhost:3000 with no errors in the terminal.

STEP 4 — Report back
- Show me the final top-level `ls -la`.
- Tell me the exact Next.js version that got installed (from `package.json`).
- Confirm the dev server is running and the starter page loads.

Important rules:
- This is NOT the Next.js you may remember — APIs and config conventions change between
  versions. After scaffolding, if you need to write or change any config, read the
  generated files and the installed docs first instead of assuming old conventions.
- Never delete anything outside `my-app/` without asking me.
- If `create-next-app` errors because the folder isn't empty, tell me what's in the way
  rather than force-deleting my files.













  You are building a scroll-driven background video section. As the visitor scrolls the
section up and down, a video plays forwards and backwards in the background, perfectly
locked to the scroll position — like the Apple AirPods / iPhone product pages. We do
NOT use a <video> element for this (scrubbing a real video backwards is janky and
unreliable across browsers). Instead we export the video to a sequence of image frames
with ffmpeg and paint the right frame onto a <canvas> for the current scroll position.

I will give you one or two source videos:
- A DESKTOP video (landscape, e.g. 16:9).
- Optionally a MOBILE video (portrait, e.g. 9:16). If I give you both, build BOTH and
  load the correct set based on screen size. If I only give you one, use it for all
  screens.

═══════════════════════════════════════════════════════════════════════════════
PART A — Export the frames with ffmpeg (highest quality possible)
═══════════════════════════════════════════════════════════════════════════════

First check ffmpeg is installed: `ffmpeg -version`. If it isn't, tell me to install it
(`brew install ffmpeg` on macOS) and stop.

Create the output folders inside `public/`:
  public/frames/desktop/
  public/frames/mobile/      (only if I gave you a mobile video)

Export DESKTOP frames at the highest quality, numbered and zero-padded:

  ffmpeg -i desktop.mp4 -vf "fps=30,scale=1600:-2:flags=lanczos" -qscale:v 1 public/frames/desktop/frame_%04d.jpg

Export MOBILE frames (only if I gave you a mobile video):

  ffmpeg -i mobile.mp4 -vf "fps=30,scale=800:-2:flags=lanczos" -qscale:v 1 public/frames/mobile/frame_%04d.jpg

Notes on the ffmpeg settings — adjust with me, don't guess silently:
- `-qscale:v 1` is the best-quality JPEG. If I ask for absolute maximum quality and
  don't care about file size, switch the output to PNG instead
  (`frame_%04d.png`, drop `-qscale:v`). PNG is lossless but the folder gets large.
- `fps=30` controls smoothness vs. number of frames. 30 is smooth. Drop to 24 or 20 if
  the source is long and the frame folder gets too heavy (every frame is downloaded by
  the browser). Tell me the final frame COUNT for each set after exporting — I need it
  for the component below.
- `scale=1600:-2` caps width at 1600px (plenty for a full-bleed background) and keeps
  the aspect ratio (`-2` keeps height even). Lower it to ~1280 if the set is too heavy.
  For mobile, 800px wide is enough.
- Keep the frame count reasonable. As a rule of thumb aim for roughly 120–300 frames
  per set. A 6-second clip at 30fps = ~180 frames, which is a good target. If a set
  ends up much larger than ~300 frames, lower the fps and re-export.

After exporting, run `ls public/frames/desktop | wc -l` (and the mobile one) and TELL
ME the exact frame count for each — you must hard-code these counts in the component.

═══════════════════════════════════════════════════════════════════════════════
PART B — The ScrollVideo component
═══════════════════════════════════════════════════════════════════════════════

This uses GSAP ScrollTrigger to pin the section and scrub a frame index from the scroll
position, and it is designed to be driven by Lenis smooth scroll on desktop (Part C).
Heavy work (pinning + canvas) runs on desktop; mobile gets a lighter version.

Create `/components/ScrollVideo.tsx`:

```tsx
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
  children,
  className = "",
}: ScrollVideoProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    let loaded = 0;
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
      const cr = cw / ch;
      let dw = cw;
      let dh = ch;
      if (ir > cr) {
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
        loaded++;
        // Paint the first frame as soon as it arrives so the section isn't blank.
        if (i === 0) draw(0);
      };
      images[i] = img;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let trigger: ScrollTrigger | null = null;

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
  }, [desktop, mobile, scrollLength]);

  return (
    <div ref={sectionRef} className={`relative h-screen w-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />
      {children ? (
        <div className="pointer-events-none absolute inset-0">{children}</div>
      ) : null}
    </div>
  );
}
```

Usage (`app/page.tsx` or wherever the section belongs):

```tsx
import ScrollVideo from "@/components/ScrollVideo";

export default function Page() {
  return (
    <>
      {/* ...sections above... */}

      <ScrollVideo
        desktop={{ dir: "/frames/desktop", count: 180 }}  // ← use YOUR real count
        mobile={{ dir: "/frames/mobile", count: 150 }}     // ← omit if no mobile video
        scrollLength={3}
      >
        {/* optional overlay content, sits above the video */}
        <div className="flex h-full items-center justify-center">
          <h2 className="font-display text-5xl font-bold tracking-tight text-white">
            Your headline
          </h2>
        </div>
      </ScrollVideo>

      {/* ...sections below... */}
    </>
  );
}
```

REPLACE the `count` values with the exact frame counts ffmpeg gave you in Part A.

═══════════════════════════════════════════════════════════════════════════════
PART C — Lenis smooth scroll (DESKTOP ONLY)
═══════════════════════════════════════════════════════════════════════════════

Lenis makes the scrubbing buttery on desktop. We deliberately DO NOT run it on
touch/mobile devices — native momentum scrolling there is better and Lenis fights it.

Install: `npm i lenis gsap @gsap/react` (gsap may already be installed — check
package.json first).

Add a smooth-scroll provider and mount it in the root layout. Create
`/components/SmoothScroll.tsx`:

```tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    // Desktop, non-touch, motion-OK only.
    const isDesktop = window.matchMedia(
      "(min-width: 768px) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reduced) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });

    // Keep ScrollTrigger in sync with Lenis.
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  return null;
}
```

Mount it once in `app/layout.tsx`, inside <body>, above {children}:

```tsx
import SmoothScroll from "@/components/SmoothScroll";
// ...
<body>
  <SmoothScroll />
  {children}
</body>
```

If a SmoothScroll/Lenis provider already exists in the project, REUSE it — do not add a
second one. Just make sure it is desktop-only and wired to ScrollTrigger as above.

═══════════════════════════════════════════════════════════════════════════════
Implementation rules — do not violate
═══════════════════════════════════════════════════════════════════════════════
- Always tell me the exact frame COUNT for each set after exporting, and hard-code it.
- Do NOT scrub a real <video> element. The canvas frame approach is the whole point.
- The frame folders live in `public/frames/...` so they are served as static files.
- Keep each frame set within ~120–300 frames; re-export at a lower fps if it's heavier.
- Lenis is DESKTOP-ONLY (`(min-width: 768px) and (pointer: fine)`), never on touch.
- Respect `prefers-reduced-motion`: show a single static frame, no pin, no scrub.
- Do NOT add CSS scroll-snap anywhere on the page — it fights ScrollTrigger pinning.
- On mobile, if you exported a separate mobile set, it is used automatically; otherwise
  the desktop frames are reused. Either way the section still pins and scrubs unless
  reduced-motion is on.












  You are given a task to integrate an existing React component in the codebase.

The codebase should support:
- Next.js (App Router or Pages)
- Tailwind CSS
- TypeScript

If it doesn't, provide instructions on how to install Tailwind or TypeScript.

Determine the default path for components. If it is not /components, provide instructions
on why it is important to create that folder.

Copy-paste this component to /components/ParallaxStackingProjects.tsx:

```tsx
"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ── Types ── */

export interface StackProject {
  id: string;
  year: string;
  title: string;
  href: string;
  image: string;
  description?: string;
  tags?: string[];
  tech?: string[];
  linkLabel?: string;
}

interface ParallaxStackingProjectsProps {
  projects: StackProject[];
  theme?: "dark" | "light";
}

/* giats.me projects treatment — a solid dark fill behind each card's image. On
   giats this dark layer is a site-wide WebGL fluid shader; here a solid fill keeps
   the frosted veil (and the rounded corners) reading dark, and the light card copy
   legible, on either theme. */
const GIATS_BG = "#0a0a0a";

/* ── Theme tokens — only the surrounding surface differs by theme; the cards are
   always dark-backed (GIATS_BG) with light copy. ── */

const THEMES = {
  dark: { pageBg: "#000", frame: "#000" },
  light: { pageBg: "#f4f3ee", frame: "#f4f3ee" },
} as const;

/* ── Component ── */

export default function ParallaxStackingProjects({
  projects,
  theme = "dark",
}: ParallaxStackingProjectsProps) {
  const t = THEMES[theme];
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 768);
      setWindowHeight(window.innerHeight);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Setup GSAP animations — matching giats.me exactly
  useEffect(() => {
    if (typeof window === "undefined" || !windowHeight) return;

    const root = rootRef.current;
    if (!root) return;

    const cardHeight = isMobile ? windowHeight * 0.5 : windowHeight;

    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Animate each canvas EXCEPT the last one (slice 0 to -1)
        canvasRefs.current.slice(0, -1).forEach((canvas, index) => {
          if (!canvas) return;

          gsap.set(canvas, { yPercent: 0 });

          gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: `top+=${cardHeight * index}`,
              end: `+=${cardHeight * (projects.length - 1)}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }).to(canvas, {
            yPercent: 100,
            ease: "none",
          });
        });
      }, root);

      return () => ctx.revert();
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [windowHeight, isMobile, projects.length]);

  // Calculate projectsWrap height — giats.me formula
  const getProjectsWrapHeight = (index: number): string => {
    if (isMobile) {
      return index === projects.length - 1
        ? "100svh"
        : `${100 + 50 * index}svh`;
    }
    return index === projects.length - 1
      ? "200svh"
      : `${200 + 100 * index}svh`;
  };

  // Calculate projectsWrap top position
  const getProjectsWrapTop = (index: number): string => {
    if (isMobile) {
      if (index === projects.length - 1) return "-50svh";
      return index === 0 ? "0px" : "-50svh";
    }
    return index === 0 ? "0px" : "-100svh";
  };

  const padIndex = (i: number) => String(i + 1).padStart(2, "0");

  // Round only the outer corners of the whole stack: top corners on the first
  // background image, bottom corners on the last. Applied to both the image and
  // the glass veil so they round together.
  const cornerRadius = (i: number) => {
    const r = isMobile ? "0.75rem" : "1.5rem";
    return {
      borderTopLeftRadius: i === 0 ? r : undefined,
      borderTopRightRadius: i === 0 ? r : undefined,
      borderBottomLeftRadius: i === projects.length - 1 ? r : undefined,
      borderBottomRightRadius: i === projects.length - 1 ? r : undefined,
    };
  };

  return (
    <section
      ref={rootRef}
      style={{
        position: "relative",
        width: "100%",
        display: "block",
        backgroundColor: t.pageBg,
        paddingLeft: isMobile ? "1rem" : "clamp(1rem, 4vw, 5rem)",
        paddingRight: isMobile ? "1rem" : "clamp(1rem, 4vw, 5rem)",
        paddingTop: 0,
        paddingBottom: isMobile ? "2rem" : "clamp(48px, 8vh, 120px)",
        contain: "paint",
      }}
    >
      {/* Inner Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "block",
          margin: "0 auto",
          borderRadius: isMobile ? "0.75rem" : "1.5rem",
          boxShadow: `0 0 0 ${isMobile ? "0.75rem" : "1.5rem"} ${t.frame}`,
        }}
      >
        {projects.map((project, index) => (
          <Link
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title}`}
            className="proj-card"
            style={{
              display: "block",
              position: "relative",
              width: "100%",
              height: isMobile ? "50svh" : "100svh",
              padding: 0,
              cursor: "pointer",
              contain: "paint", // CRUCIAL — clips both canvas AND sticky content
              // Dark surface the image sits on at rest (giats has its fluid shader
              // here); the glass veil over the image provides the dimming, and this
              // dark backing is what keeps the frosted veil reading dark (not grey)
              // on both themes. Cards are square + gapless so the stack reads as one
              // continuous panel — only the first/last background image rounds its
              // outer corners.
              backgroundColor: GIATS_BG,
            }}
          >
            {/* ── Projects Wrap — the pinned copy, painted in front of the canvas ──
                This div is position: absolute and extends FAR beyond the card
                (via calculated height/top). The sticky child inside pins to the
                viewport while scrolling. Because the parent card has contain: paint,
                the sticky content is only VISIBLE within the card's bounds — creating
                the illusion that one front card swaps content as backgrounds change. */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                width: "100%",
                pointerEvents: "none",
                // no zIndex / willChange here — keeping this layer free of a
                // stacking context lets the title's mix-blend reach the canvas
                height: getProjectsWrapHeight(index),
                top: getProjectsWrapTop(index),
              }}
            >
              {/* Sticky Container — stays fixed while scrolling */}
              <div
                style={{
                  position: "sticky",
                  top: isMobile ? "25vh" : "0",
                  width: "100%",
                  height: isMobile ? "50svh" : "100svh",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {isMobile ? (
                  /* ── Mobile layout ── */
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                    }}
                  >
                    {/* Watermark number */}
                    <div
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 16,
                        fontFamily: "var(--font-monument), sans-serif",
                        fontWeight: 800,
                        fontSize: 100,
                        lineHeight: 1,
                        color: "rgba(255,255,255,0.07)",
                        userSelect: "none",
                        pointerEvents: "none",
                      }}
                    >
                      {padIndex(index)}
                    </div>

                    {/* Front image */}
                    <div
                      style={{
                        position: "absolute",
                        width: "83%",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -55%)",
                        aspectRatio: "16/9",
                      }}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        style={{
                          borderRadius: "0.5rem",
                          boxShadow: "0 4px 30px rgba(0,0,0,0.5)",
                        }}
                        sizes="83vw"
                      />
                    </div>

                    {/* Bottom label */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        paddingBottom: 24,
                        gap: 4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-geist-mono), monospace",
                          fontSize: 10,
                          letterSpacing: "0.25em",
                          textTransform: "uppercase",
                          color: "rgba(255,255,255,0.7)",
                        }}
                      >
                        {project.year}
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-monument), sans-serif",
                          fontWeight: 800,
                          fontSize: 18,
                          color: "#ffffff",
                          textAlign: "center",
                          margin: 0,
                          padding: "0 16px",
                        }}
                      >
                        {project.title}
                      </h3>
                    </div>
                  </div>
                ) : (
                  /* ── Desktop layout ── */
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      padding: "0 clamp(2rem, 8vw, 8rem)",
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      alignItems: "center",
                      boxSizing: "border-box",
                    }}
                  >
                    {/* Left: title & meta */}
                    <div
                      className="proj-text-group"
                      style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        gap: 16,
                      }}
                    >
                      {/* Watermark number */}
                      <div
                        style={{
                          position: "absolute",
                          top: "-3rem",
                          left: "-1rem",
                          fontFamily: "var(--font-monument), sans-serif",
                          fontWeight: 800,
                          fontSize: "clamp(150px, 18vw, 260px)",
                          lineHeight: 1,
                          /* white tones, legible on any background — theme colour
                             ignored here */
                          color: "rgba(255,255,255,0.07)",
                          userSelect: "none",
                          pointerEvents: "none",
                        }}
                      >
                        {padIndex(index)}
                      </div>

                      <span
                        style={{
                          fontFamily: "var(--font-geist-mono), monospace",
                          fontSize: 11,
                          letterSpacing: "0.3em",
                          textTransform: "uppercase",
                          color: "rgba(255,255,255,0.7)",
                        }}
                      >
                        {project.year}
                      </span>

                      <h3
                        style={{
                          fontFamily: "var(--font-monument), sans-serif",
                          fontWeight: 800,
                          fontSize: "clamp(2rem, 5vw, 5rem)",
                          lineHeight: 0.9,
                          textTransform: "uppercase",
                          color: "#ffffff",
                          margin: 0,
                          mixBlendMode: "difference", // inverts against the photo behind it
                        }}
                      >
                        {project.title}
                      </h3>

                      {project.tags && project.tags.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            gap: 8,
                            flexWrap: "wrap",
                            marginTop: 4,
                          }}
                        >
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                fontFamily:
                                  "var(--font-geist-mono), monospace",
                                fontSize: 10,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                padding: "4px 12px",
                                borderRadius: 999,
                                border: "1px solid rgba(255,255,255,0.3)",
                                color: "rgba(255,255,255,0.85)",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right: image preview */}
                    <div
                      style={{
                        position: "absolute",
                        right: "clamp(2rem, 8vw, 8rem)",
                        width: "48%",
                        aspectRatio: "1920/900",
                      }}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        style={{
                          borderRadius: "0.75rem",
                          boxShadow: "0 8px 60px rgba(0,0,0,0.6)",
                        }}
                        sizes="50vw"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── Canvas — background image that peels downward ── */}
            <div
              ref={(el) => {
                canvasRefs.current[index] = el;
              }}
              className="proj-canvas"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: -1, // sit behind the pinned copy so the title can mix-blend against it
                willChange: "transform",
              }}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                style={cornerRadius(index)}
                sizes="100vw"
                priority={index < 2}
              />
              {/* Glassy dark veil — fades on hover (desktop); on touch there's no
                  hover so it simply stays, dimming the background image. */}
              <div
                className="proj-overlay"
                style={{ position: "absolute", inset: 0, ...cornerRadius(index) }}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
```

demo.tsx
```tsx
import ParallaxStackingProjects, {
  type StackProject,
} from "@/components/ParallaxStackingProjects";

const PROJECTS: StackProject[] = [
  {
    id: "aurora",
    year: "2024",
    title: "Aurora Studio",
    href: "https://example.com",
    image: "/projects/aurora.jpg",
    tags: ["Web Design", "Branding"],
  },
  {
    id: "monolith",
    year: "2024",
    title: "Monolith",
    href: "https://example.com",
    image: "/projects/monolith.jpg",
    tags: ["Web Development"],
  },
  {
    id: "atelier",
    year: "2024",
    title: "Atelier Nord",
    href: "https://example.com",
    image: "/projects/atelier.jpg",
    tags: ["E-commerce", "Web Design"],
  },
  {
    id: "horizon",
    year: "2024",
    title: "Horizon House",
    href: "https://example.com",
    image: "/projects/horizon.jpg",
    tags: ["Web Design"],
  },
];

export default function Showcase() {
  return (
    <section style={{ background: "#f4f3ee" }}>
      {/* Optional section heading — drop or restyle to match your site */}
      <div
        style={{
          padding:
            "clamp(4rem, 10vw, 10rem) clamp(1.5rem, 8vw, 8rem) clamp(2rem, 4vw, 4rem)",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-monument), sans-serif",
            fontWeight: 800,
            fontSize: "clamp(3rem, 10vw, 10rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            color: "#161616",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          Selected
          <br />
          <span style={{ color: "rgba(22,22,22,0.18)" }}>Work</span>
        </h2>
      </div>

      <ParallaxStackingProjects projects={PROJECTS} theme="light" />
    </section>
  );
}
```

Install NPM dependencies:
```bash
npm i gsap
```

Optional — for the smooth, weighted scroll feel the effect is designed around, also wire up Lenis
(the scrub works on native scroll too, it just feels less buttery):
```bash
npm i lenis
```

CSS variables / classes to set in your global stylesheet (or swap with hardcoded values in the component):
```css
/* REQUIRED — these .proj-* rules carry the glass veil + desktop hover. Without
   them the background image won't sit behind the frosted dark veil at rest, the
   veil won't fade on hover (desktop), and the year/tag copy won't flip to dark. */
.proj-canvas {
  will-change: transform;
  opacity: 1;                   /* image at full brightness; the glass veil dims it */
}
/* Glassy dark veil over the background image — visible at rest, fades on hover */
.proj-overlay {
  background: rgba(8, 8, 8, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: opacity 0.6s cubic-bezier(0.4, 0, 0.1, 1);
  will-change: opacity;
}
.proj-card:hover .proj-overlay {
  opacity: 0;                   /* veil fades to reveal the sharp, bright image */
}
.proj-text-group span {
  transition: all 0.6s cubic-bezier(0.4, 0, 0.1, 1);
  text-shadow: none;
}
.proj-card:hover .proj-text-group span {
  color: #161616 !important;    /* year/tag copy flips to dark over the bright image */
  text-shadow: 2px 2px 2px #f4f3ee;
}

/* OPTIONAL fonts — the component reads these with safe fallbacks. Set them to
   your own faces, or leave them unset and they fall back to sans-serif / monospace.
   --font-monument  → the big titles + watermark numbers
   --font-geist-mono → the small year / tag labels */
:root {
  /* --font-monument: "Your Display Font", sans-serif; */
  /* --font-geist-mono: "Your Mono Font", monospace; */
}
```

If you use Lenis, wire it once at the page/layout level (skip it for users who prefer reduced motion):
```tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return <>{children}</>;
}
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's arguments (the `projects` array and the `theme` prop) and its responsive state
 3. Identify any required context providers or hooks and install them (GSAP is required; Lenis is optional)
 4. Questions to Ask
  - How many projects? 3–5 works best (the effect needs at least 2; the last one is the resting frame).
  - For each project: a wide cover image, a title, a year, optional tags, and a link (href).
  - Light theme or dark theme? (`theme="light"` for a warm off-white surface, `theme="dark"` for black.)
  - Is GSAP already installed? (check package.json before running npm install)
  - Do you want the smooth-scroll feel? If so, is Lenis already wired at the layout level, or should I add it?
  - Should the cards link out (new tab) or be non-clickable for now? (set href to "#" for non-clickable)

Steps to integrate
 0. Copy-paste the component to /components/ParallaxStackingProjects.tsx
 1. Install gsap if not already present (and lenis if you want the smooth-scroll feel)
 2. Add the required .proj-* classes to your global stylesheet (globals.css)
 3. Put your project cover images in /public and pass them via each project's `image`
 4. Render <ParallaxStackingProjects projects={...} theme="light" /> where you want the section, optionally under a heading (see demo)
 5. Optionally set --font-monument / --font-geist-mono to your fonts; otherwise they fall back cleanly
 6. Scroll the section top-to-bottom and confirm each project peels away to reveal the next, with the last one holding

Critical rules — do not violate these or the effect will break or look wrong:
 - Every card AND the outer section use contain: paint. This is LOAD-BEARING — it clips both the
   peeling background "canvas" and the sticky copy to each card's own box, which is what creates the
   single-framed-window illusion. Remove it and the sticky content bleeds across the whole page and
   the peel reveals nothing.
 - The LAST card's canvas is intentionally NOT animated (the code animates canvasRefs.slice(0, -1)).
   It's the final resting frame. Don't "fix" this by animating all of them.
 - The .proj-* global CSS classes are required (see CSS block). They live in globals.css, not inline —
   without them the frosted glass veil won't show at rest or fade on hover, and the year/tag copy
   won't flip to dark.
 - The glass veil (.proj-overlay) uses backdrop-filter: blur — keep the -webkit- prefix for Safari,
   and keep it as the LAST child of the canvas (above the <Image>) so it actually frosts the image.
 - The desktop title uses mixBlendMode: "difference" to invert against the photo. For that to work the
   canvas sits at zIndex: -1 and the pinned copy's layers (projectsWrap / sticky / text-group) must NOT
   create their own stacking context — that's why they have no z-index, no transform, and no will-change.
   If you re-add any of those to that chain (or wrap the title in a new transformed/opacity layer), the
   blend will stop reaching the image and the title will look flat.
 - Do NOT change the per-card height (100svh desktop / 50svh mobile), the projectsWrap height/top
   formulas, or the ScrollTrigger start/end math — together they control how long each card stays
   pinned and when each peel starts/ends. "Simplifying" them desyncs the stack.
 - Keep the mobile branch (window.innerWidth < 768): it uses half-height cards (cardHeight = innerHeight * 0.5)
   and a centered front image. Don't force the desktop layout onto mobile — the scroll math depends on the
   half-height. The glass veil is shared with desktop; on touch there's no hover, so it stays on permanently
   (which is the intended mobile dimming).
 - Cards are square and gapless (no per-card border-radius, no margin between them) so the stack reads as
   one continuous framed panel; only the first background image rounds its top corners and the last rounds
   its bottom corners (see cornerRadius()). Apply the same radius to the image AND the .proj-overlay so they
   round together — otherwise the square veil pokes past the rounded image corners.
 - Use a wide cover image per project (the desktop background canvas is full-bleed and the right-hand
   preview is ~1920/900). Portrait images will crop hard.
 - The watermark number and the projectsWrap are pointerEvents: none so they never block the card's
   link. Keep that, or clicks on the project will be swallowed.








   You are given a task to integrate an existing React component in the codebase.

The codebase should support:
- Next.js (App Router or Pages)
- Tailwind CSS
- TypeScript

If it doesn't, provide instructions on how to install Tailwind or TypeScript.

Determine the default path for components. If it is not /components, provide instructions
on why it is important to create that folder.

Copy-paste this component to /components/FanOutCard.tsx:

```tsx
"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";

/**
 * FanOutCard
 *
 * A card with a stack of "prints" hidden behind its main image. On hover the
 * prints deal out into a fan (one up, two left, two right) with a back-ease
 * overshoot and a staggered start, while the main image scales up slightly. On
 * leave they collapse back behind the card.
 */

type FanPos = { x: number; y: number; rot: number };

// Fan target offsets (px) + rotation, in order: top, left-in, left-out, right-in, right-out.
// A contained upward arc, calibrated for a ~300px-wide card — scale these if you
// change the card width or the prints fan too far / not enough.
const FAN: FanPos[] = [
  { x: 0, y: -290, rot: 0 },
  { x: -200, y: -120, rot: -10 },
  { x: -255, y: -10, rot: -20 },
  { x: 200, y: -120, rot: 10 },
  { x: 255, y: -10, rot: 20 },
];

type FanOutCardProps = {
  /** main (front) image */
  image: string;
  /** images that deal out from behind — up to 5 (cycles FAN positions) */
  prints: string[];
  title?: string;
  tagline?: string;
  href?: string;
  /** override the fan target offsets (px) */
  fan?: FanPos[];
};

export default function FanOutCard({
  image,
  prints,
  title,
  tagline,
  href = "#",
  fan = FAN,
}: FanOutCardProps) {
  const stage = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const fp = gsap.utils.toArray<HTMLElement>(".fan-print", stage.current!);
      // Stacked behind the front image, centred, hidden.
      gsap.set(fp, { xPercent: -50, yPercent: -50, x: 0, y: 0, rotate: 0, scale: 0.82, opacity: 0 });

      const timeline = gsap.timeline({ paused: true });
      timeline.to(".booth-img", { scale: 1.03, duration: 0.5, ease: "power3.out" }, 0);
      fp.forEach((p, i) => {
        const t = fan[i] ?? fan[0];
        timeline.to(
          p,
          { x: t.x, y: t.y, rotate: t.rot, scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.5)" },
          0.05 + i * 0.05
        );
      });
      tl.current = timeline;
    }, stage);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = () => tl.current?.play();
  const reverse = () => tl.current?.reverse();

  // Touch fallback: tap toggles the fan (hover doesn't fire on touch devices).
  const toggle = () => {
    const t = tl.current;
    if (!t) return;
    t.reversed() || t.progress() === 0 ? t.play() : t.reverse();
  };

  return (
    <a href={href} className="flex flex-col items-center">
      <div
        ref={stage}
        className="relative"
        style={{ width: "min(72vw, 300px)", aspectRatio: "2 / 3" }}
        onMouseEnter={play}
        onMouseLeave={reverse}
        onClick={(e) => {
          // let touch users fan without navigating on the first tap
          if (window.matchMedia("(hover: none)").matches) {
            e.preventDefault();
            toggle();
          }
        }}
      >
        {/* prints — behind the front image, centred */}
        {prints.map((src, i) => (
          <div key={i} className="fan-print absolute left-1/2 top-1/2 z-10 w-[42%]" style={{ aspectRatio: "4 / 5" }}>
            <div className="relative h-full w-full overflow-hidden border-[6px] border-[var(--fan-print-border,#fff)] bg-[var(--fan-print-bg,#fff)] shadow-2xl ring-1 ring-[var(--fan-print-ring,rgba(54,48,42,0.1))]">
              <img src={src} alt="" className="h-full w-full object-cover" />
            </div>
          </div>
        ))}

        {/* front image — on top, prints emerge from behind it */}
        <div className="booth-img relative z-20 h-full w-full overflow-hidden">
          <img src={image} alt={title ?? ""} className="h-full w-full object-cover" />
        </div>
      </div>

      {title ? (
        <h3 className="mt-6 text-xl tracking-tight text-[var(--fan-title,#f6f3ec)]" style={{ fontFamily: "var(--fan-display-font, inherit)" }}>
          {title}
        </h3>
      ) : null}
      {tagline ? (
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--fan-tagline,rgba(246,243,236,0.55))]">{tagline}</p>
      ) : null}
    </a>
  );
}
```

demo.tsx
```tsx
import FanOutCard from "@/components/FanOutCard";

export default function Showcase() {
  return (
    <section className="flex flex-wrap justify-center gap-x-24 gap-y-32 bg-[#1f1a15] px-6 py-32">
      <FanOutCard
        image="/showcase/garden-front.jpg"
        prints={[
          "/showcase/garden-1.jpg",
          "/showcase/garden-2.jpg",
          "/showcase/garden-3.jpg",
          "/showcase/garden-4.jpg",
          "/showcase/garden-5.jpg",
        ]}
        title="The Garden Booth"
        tagline="Weddings · Events"
        href="/booths/garden"
      />
    </section>
  );
}
```

Install NPM dependencies:
```bash
npm i gsap
```

CSS variables to set in your global stylesheet (or swap with hardcoded values in the component):
```css
:root {
  --fan-print-border: #ffffff;               /* white frame around each print */
  --fan-print-bg: #ffffff;                   /* print backing */
  --fan-print-ring: rgba(54, 48, 42, 0.1);   /* subtle edge ring on each print */
  --fan-title: #f6f3ec;                      /* title colour */
  --fan-tagline: rgba(246, 243, 236, 0.55);  /* tagline colour */
  --fan-display-font: inherit;               /* font for the title */
}
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's arguments and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
  - What is the main (front) image for each card?
  - What are the "print" images that deal out from behind (up to 5 per card)?
  - Title, tagline, and link for each card?
  - Is GSAP already installed? (check package.json before running npm install)
  - How wide is the card in your layout? The default FAN offsets are tuned for ~300px; if you
    resize the card, you'll likely want to pass scaled `fan` offsets.

Steps to integrate
 0. Copy-paste the component to /components/FanOutCard.tsx
 1. Install gsap if not already present
 2. Put your front image + up to five print images in /public and pass them via `image` / `prints`
 3. Set title, tagline, href as needed
 4. Set the --fan-* CSS variables in your global stylesheet, or replace var(--fan-…) with values
 5. Give each card breathing room — the prints fan OUTSIDE the card bounds (see rules)

Critical rules — do not violate these or the effect will break or look wrong:
 - The stage has NO overflow-hidden on purpose — the prints fan out beyond the card. Don't wrap it
   in an overflow-hidden/clipping container, and leave space around each card in your grid (the
   default fan reaches ~290px up and ~255px to each side of a 300px card).
 - Prints start stacked behind the front image (scale 0.82, opacity 0, centred). The front image
   is z-20 and the prints z-10 so they emerge from behind it — keep that z-order.
 - The motion is a paused GSAP timeline: back.out(1.5) overshoot, 0.55s per print, staggered by
   0.05s, with the front image easing to scale 1.03. Hover plays it, leave reverses it. Don't
   replace the timeline with CSS transitions or you lose the overshoot + stagger.
 - Keep the touch fallback: on (hover: none) devices the first tap fans the prints and prevents
   navigation; without it, phone users would just follow the link and never see the effect.
 - The FAN offsets are calibrated for a ~300px-wide card. If you change the width, pass a scaled
   `fan` prop rather than editing distances inline, so the arc stays proportional.












   You are given a task to integrate an existing React component in the codebase.

The codebase should support:
- Next.js (App Router or Pages)
- Tailwind CSS
- TypeScript

If it doesn't, provide instructions on how to install Tailwind or TypeScript.

Determine the default path for components. If it is not /components, provide instructions
on why it is important to create that folder.

Copy-paste this component to /components/ScatterHero.tsx:

```tsx
"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * ScatterHero
 *
 * A photo collage scatters off-screen (sides fly out, top scrolls up) while a
 * small bottom-center photo zooms up to fill the screen, and a brand title
 * rises in letter-by-letter over it; then the photo sticks and darkens as the
 * next section scrolls over it.
 */

type Tiles = {
  topLeft: string;
  topCenter: string;
  topRight: string;
  bottomLeft: string;
  bottomRight: string;
  /** The bottom-center photo that zooms up to fill the screen */
  hero: string;
};

type ScatterHeroProps = {
  headline?: string;
  /** Words that rise in letter-by-letter over the filling photo */
  brandReveal?: string;
  cta?: { label: string; href: string };
  tiles?: Tiles;
  alt?: Partial<Record<keyof Tiles, string>>;
  /** The section(s) that scroll up and overlap the sticky photo (drives the darken) */
  children?: React.ReactNode;
};

const PH = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const DEFAULT_TILES: Tiles = {
  topLeft: PH("hero-tl", 600, 1000),
  topCenter: PH("hero-top", 1200, 450),
  topRight: PH("hero-tr", 600, 1000),
  bottomLeft: PH("hero-bl", 600, 1000),
  bottomRight: PH("hero-br", 600, 1000),
  hero: PH("hero-center", 1600, 900),
};

export default function ScatterHero({
  headline = "Your headline goes here",
  brandReveal = "Your Brand Name",
  cta = { label: "Enquire", href: "#" },
  tiles = DEFAULT_TILES,
  alt = {},
  children,
}: ScatterHeroProps) {
  const root = useRef<HTMLElement>(null);
  const heroScale = useRef<HTMLDivElement>(null);
  const heroOverlay = useRef<HTMLDivElement>(null);
  const overlap = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const vw = () => window.innerWidth;
      const vh = () => window.innerHeight;

      const mm = gsap.matchMedia();

      // Reduced motion → snap to the END state: full-screen photo + brand title,
      // collage scattered off, headline gone. (Matches where the scroll lands.)
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(heroScale.current, { scale: 1, y: 0, transformOrigin: "center center" });
        gsap.set(".hero-left", { x: () => -vw() * 0.6, y: () => -vh() * 1.15 });
        gsap.set(".hero-right", { x: () => vw() * 0.6, y: () => -vh() * 1.15 });
        gsap.set(".hero-up", { y: () => -vh() * 1.15 });
        gsap.set(".hero-letter", { opacity: 1, yPercent: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Rest pose: photo scaled small (0.4) and dropped so only its top edge peeks in.
        gsap.set(heroScale.current, { scale: 0.4, y: () => vh() * 0.5, transformOrigin: "center center" });

        const letters = gsap.utils.toArray<HTMLElement>(".hero-letter");
        gsap.set(letters, { opacity: 0, yPercent: 110 });

        // PHASE 1 — collage scatter + photo grows to fill; brand title rises in.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=100%", scrub: true },
        });
        tl.to(".hero-left", { x: () => -vw() * 0.6, y: () => -vh() * 1.15, duration: 1.3 }, 0)
          .to(".hero-right", { x: () => vw() * 0.6, y: () => -vh() * 1.15, duration: 1.3 }, 0)
          .to(heroScale.current, { scale: 1, y: 0, duration: 1.3 }, 0)
          .to(".hero-up", { y: () => -vh() * 1.15, duration: 0.6 }, 0)
          .to(letters, { opacity: 1, yPercent: 0, duration: 0.25, stagger: { amount: 0.45 } }, 0.6);

        // PHASE 2 — darken the (sticking) photo as the next content overlaps it.
        if (overlap.current && overlap.current.childElementCount > 0) {
          gsap.fromTo(
            heroOverlay.current,
            { opacity: 0 },
            {
              opacity: 0.88,
              ease: "none",
              scrollTrigger: { trigger: overlap.current, start: "top bottom", end: "top center", scrub: true },
            }
          );
        }
      });
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  const displayFont = { fontFamily: "var(--hero-display-font, inherit)" } as const;

  return (
    <section ref={root} className="relative bg-[var(--hero-bg,#f6f3ec)] text-[var(--hero-fg,#36302a)]">
      {/* STICKY STAGE — the photo sticks here while the next section scrolls over it */}
      <div className="sticky top-0 z-0 h-screen w-full overflow-hidden">
        {/* photo scales 0.4 → 1; the brand title lives INSIDE so it zooms with the image */}
        <div ref={heroScale} className="absolute inset-0 z-0">
          <img className="h-full w-full object-cover" src={tiles.hero} alt={alt.hero ?? ""} />
          {/* center scrim so the title stays crisp over a bright photo */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(70% 55% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 75%)" }}
          />
          {/* brand title — letters rise in, scales with the photo */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center">
            <h2
              aria-label={brandReveal}
              className="max-w-[18ch] text-balance text-[clamp(2.5rem,8vw,6.5rem)] leading-[1.05] tracking-tight text-[var(--hero-on-dark,#f6f3ec)]"
              style={{ ...displayFont, textShadow: "0 2px 30px rgba(0,0,0,0.45)" }}
            >
              {brandReveal.split(/(\s+)/).map((token, ti) =>
                /\s+/.test(token) ? (
                  <span key={`s-${ti}`}> </span>
                ) : (
                  <span key={`w-${ti}`} aria-hidden="true" className="inline-block overflow-clip pb-[0.08em] align-bottom">
                    {Array.from(token).map((ch, ci) => (
                      <span key={ci} className="hero-letter inline-block will-change-[transform,opacity]">
                        {ch}
                      </span>
                    ))}
                  </span>
                )
              )}
            </h2>
          </div>
        </div>

        {/* black overlay — fades in during the handoff */}
        <div ref={heroOverlay} className="absolute inset-0 z-[1] bg-black opacity-0" />

        {/* collage tiles */}
        <div className="hero-left absolute left-[2vw] top-[7%] z-10 aspect-[3/5] w-[26vw] overflow-hidden md:left-[1.5vw] md:w-[15vw]">
          <img src={tiles.topLeft} alt={alt.topLeft ?? ""} className="h-full w-full object-cover" />
        </div>
        <div className="hero-up absolute left-1/2 top-0 z-10 aspect-[8/3] w-[40vw] -translate-x-1/2 overflow-hidden">
          <img src={tiles.topCenter} alt={alt.topCenter ?? ""} className="h-full w-full object-cover" />
        </div>
        <div className="hero-right absolute right-[2vw] top-[7%] z-10 aspect-[3/5] w-[26vw] overflow-hidden md:right-[1.5vw] md:w-[15vw]">
          <img src={tiles.topRight} alt={alt.topRight ?? ""} className="h-full w-full object-cover" />
        </div>
        <div className="hero-left absolute bottom-[6%] left-[2vw] z-10 aspect-[3/5] w-[26vw] overflow-hidden md:bottom-[4%] md:left-[1.5vw] md:w-[15vw]">
          <img src={tiles.bottomLeft} alt={alt.bottomLeft ?? ""} className="h-full w-full object-cover" />
        </div>
        <div className="hero-right absolute bottom-[6%] right-[2vw] z-10 aspect-[3/5] w-[26vw] overflow-hidden md:bottom-[4%] md:right-[1.5vw] md:w-[15vw]">
          <img src={tiles.bottomRight} alt={alt.bottomRight ?? ""} className="h-full w-full object-cover" />
        </div>

        {/* headline + CTA — scrolls up with the top image */}
        <div className="hero-up absolute inset-x-0 top-[34%] z-20 flex flex-col items-center px-6 text-center">
          <h1 className="max-w-[14ch] text-balance text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.02] tracking-tight" style={displayFont}>
            {headline}
          </h1>
          <a
            href={cta.href}
            className="mt-8 inline-flex items-center rounded-sm px-8 py-3 text-sm uppercase tracking-wide transition-colors bg-[var(--hero-cta-bg,#36302a)] text-[var(--hero-on-dark,#f6f3ec)] hover:bg-[var(--hero-cta-bg-hover,#574c3f)]"
          >
            {cta.label}
          </a>
        </div>
      </div>

      {/* Phase-1 scroll runway — lets the scatter/scale scrub finish before overlap */}
      <div className="h-screen" aria-hidden />

      {/* Nested content scrolls UP and overlaps the sticky photo (drives the darken) */}
      <div ref={overlap} className="relative z-10">
        {children}
      </div>
    </section>
  );
}
```

demo.tsx
```tsx
import ScatterHero from "@/components/ScatterHero";

export default function Home() {
  return (
    <ScatterHero
      headline="Spaces that hold their breath."
      brandReveal="ATELIER NORD"
      cta={{ label: "Enquire", href: "/contact" }}
      tiles={{
        topLeft: "/hero/portrait-1.jpg",
        topCenter: "/hero/banner.jpg",
        topRight: "/hero/portrait-2.jpg",
        bottomLeft: "/hero/portrait-3.jpg",
        bottomRight: "/hero/portrait-4.jpg",
        hero: "/hero/centerpiece.jpg",
      }}
    >
      {/* Your NEXT section goes here — it scrolls up over the photo and darkens it. */}
      <section className="min-h-screen bg-[#f6f3ec] px-6 py-32">
        {/* ...the rest of your page... */}
      </section>
    </ScatterHero>
  );
}
```

Install NPM dependencies:
```bash
npm i gsap
```

CSS variables to set in your global stylesheet (or swap with hardcoded values in the component):
```css
:root {
  --hero-bg: #f6f3ec;            /* section background behind the collage */
  --hero-fg: #36302a;           /* headline color on the light background */
  --hero-on-dark: #f6f3ec;      /* brand-title + CTA text (sits on the dark photo) */
  --hero-cta-bg: #36302a;       /* CTA button background */
  --hero-cta-bg-hover: #574c3f; /* CTA button hover */
  --hero-display-font: inherit; /* set to your display/serif font for headline + brand title */
}
```

Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's arguments and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
  - Which six images go in the collage — four portrait corners, one wide top banner,
    and the bottom-center "hero" photo that zooms up to fill the screen?
  - What is the headline, the brand name (for the letter reveal), and the CTA label + link?
  - What section comes AFTER the hero? (it must be passed as children)
  - Is GSAP already installed? (check package.json before running npm install)
  - Does the project use a smooth-scroll library like Lenis? If so, wire it to ScrollTrigger:
    lenis.on("scroll", ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

Steps to integrate
 0. Copy-paste the component to /components/ScatterHero.tsx
 1. Install gsap if not already present
 2. Put your six images in /public and point the `tiles` prop at them (the `hero` one is the
    bottom-center photo that zooms to full screen — use a strong landscape shot)
 3. Set headline, brandReveal, and cta to your content
 4. Pass your NEXT page section as children of <ScatterHero> (this is required — see rules)
 5. Set the CSS variables in your global stylesheet, or replace var(--hero-…) with hardcoded values
 6. Place <ScatterHero> as the very first thing on the page

Critical rules — do not violate these or the effect will break or look wrong:
 - YOU MUST pass children (your next section). PHASE 2 (the photo darkening on handoff) only runs
   when overlap.current has child elements. With no children, the hero plays its scatter/zoom and
   then just… stops — the darken is silently skipped.
 - DO NOT move the brand title out of the heroScale wrapper. It lives INSIDE that div on purpose
   so it zooms together with the photo. Pulled out, the title stops scaling with the image.
 - KEEP both h-screen blocks: the sticky stage (h-screen) AND the separate "Phase-1 scroll runway"
   (the empty h-screen div). Together they create the scroll distance the scrub needs. Remove the
   runway and the scatter finishes almost instantly.
 - KEEP the sticky wrapper (sticky top-0 h-screen). The whole effect depends on the photo staying
   pinned while content scrolls over it.
 - The `hero` tile is the bottom-center photo — give it a real landscape image; it's the centrepiece.
 - DO NOT remove the prefers-reduced-motion branch. It snaps reduced-motion visitors to the finished
   end-state instead of leaving them on a broken half-rendered frame.