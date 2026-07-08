'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/utils/gsap';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  // Playhead lives in a ref so the render loop can read it independently of the timeline lifecycle
  const playheadRef = useRef({ frame: 0 });

  // State
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [totalFrames, setTotalFrames] = useState(169); // Default to desktop frames count

  // Handle Resize and Mobile Detection
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      if (mobile !== isMobile) {
        setIsMobile(mobile);
        setTotalFrames(mobile ? 193 : 169);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobile]);

  // Preload Images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    const prefix = isMobile ? '/frames/mobile' : '/frames/desktop';

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(4, '0');
      img.src = `${prefix}/frame_${frameNum}.jpg`;
      img.onerror = () => console.error(`Failed to load ${img.src}`);
      loadedImages.push(img);
    }

    setImages(loadedImages);
  }, [isMobile, totalFrames]);

  // ── Scrub timeline — Hero is pinned via CSS `position: sticky` (see JSX below),
  // so the next section (ProblemSection, z-10) can scroll over the still-pinned hero.
  useGSAP(() => {
    if (!containerRef.current || !spacerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * 5}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
      },
    });

    // Fade text out over the first ~6% of the scroll (≈36vh), scrubbed in sync with frames
    const overlayItems = [titleRef.current, subtitleRef.current].filter(Boolean);
    if (overlayItems.length) {
      tl.to(overlayItems, {
        autoAlpha: 0,
        y: -20,
        filter: 'blur(6px)',
        ease: 'power2.in',
        duration: 0.06,
      }, 0);
    }

    // Frame scrub finishes at ~80% of the scrub range so the last frame holds
    // for the remaining ~100vh of scroll before ProblemSection covers the hero.
    tl.to(playheadRef.current, {
      frame: totalFrames - 1,
      snap: 'frame',
      ease: 'none',
      duration: 0.8,
    }, 0);

    // The spacer adds ~500vh of flow height. Refresh so downstream ScrollTriggers
    // (ProblemSection panels, ValueStack, Proof, etc.) recompute against the new layout.
    ScrollTrigger.refresh();
  }, { scope: containerRef, dependencies: [totalFrames] });

  // ── Canvas render loop — separate effect, depends on images but not on the pin ──
  useGSAP(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastDrawnFrame = -1;
    let canvasWidth = 0;
    let canvasHeight = 0;

    const render = () => {
      const currentFrame = Math.round(playheadRef.current.frame);
      const safeIndex = Math.max(0, Math.min(currentFrame, images.length - 1));
      const img = images[safeIndex];

      if (img && img.complete && img.naturalWidth > 0) {
        if (
          currentFrame !== lastDrawnFrame ||
          canvas.width !== canvasWidth ||
          canvas.height !== canvasHeight
        ) {
          const canvasRatio = canvas.width / canvas.height;
          const imgRatio = img.naturalWidth / img.naturalHeight;

          let drawWidth = canvas.width;
          let drawHeight = canvas.height;
          let offsetX = 0;
          let offsetY = 0;

          if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
          } else {
            drawHeight = canvas.height;
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
          }

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

          lastDrawnFrame = currentFrame;
          canvasWidth = canvas.width;
          canvasHeight = canvas.height;
        }
      }
    };

    gsap.ticker.add(render);

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    return () => {
      gsap.ticker.remove(render);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, { scope: containerRef, dependencies: [images] });

  // ── Overlay entrance ──
  useGSAP(() => {
    const overlayItems = [titleRef.current, subtitleRef.current].filter(Boolean);
    if (overlayItems.length) {
      gsap.fromTo(
        overlayItems,
        { autoAlpha: 0, y: 28, filter: 'blur(8px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.35,
        }
      );
    }
  }, { scope: containerRef });

  return (
    <>
    <section ref={containerRef} id="hero" className="w-full h-screen bg-black overflow-hidden sticky top-0 z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* Vignette to lift overlay legibility */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(120%_80%_at_70%_85%,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.2)_45%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] z-10 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

      {/* Top-left wordmark */}
      <div className="absolute top-6 left-6 md:top-8 md:left-10 z-20 flex items-center gap-2.5">
        <span className="relative inline-block h-2 w-2 rounded-full bg-white">
          <span className="absolute inset-0 rounded-full bg-white blur-[4px] opacity-70" />
        </span>
        <span className="text-[0.7rem] tracking-[0.28em] uppercase text-white/85 font-medium">
          Weblift Academy
        </span>
      </div>

      {/* Bottom-right overlay: title + subtitle */}
      <div
        ref={overlayRef}
        className="absolute z-20 right-6 left-6 bottom-16 md:right-10 md:left-auto md:bottom-14 md:max-w-[640px] flex flex-col items-start md:items-end text-left md:text-right"
      >
        <h1
          ref={titleRef}
          className="font-display font-medium text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.045em] text-gradient will-change-transform"
        >
          Build websites that{' '}
          <span className="text-gradient-rainbow shimmer">scroll</span>
          <br className="hidden md:block" /> like a film, not a template.
        </h1>

        <p
          ref={subtitleRef}
          className="mt-5 max-w-[44ch] text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] text-white/70 font-light will-change-transform"
        >
          The exact agency workflow for cinematic, scrollytelling client sites —
          built with Claude Code, Next.js, GSAP &amp; Lenis. Distilled into a
          single PDF system.
        </p>
      </div>

    </section>
    {/* Scroll spacer — drives the frame scrub while the sticky hero stays pinned.
        Once the user scrolls past this, ProblemSection (the next sibling in the
        shared `relative` wrapper in page.tsx) starts covering the hero. */}
    <div ref={spacerRef} aria-hidden className="h-[500vh] w-full pointer-events-none" />
    </>
  );
}
