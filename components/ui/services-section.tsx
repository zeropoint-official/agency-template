"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { motion, AnimatePresence, type Variants } from "framer-motion";

/*
 * Services — expandable rows + hover preview, merged:
 *   · CLICK a row and it expands in place into a full hero panel (image,
 *     scrims, giant two-line headline, description, benefit list, gradient
 *     stat, CTA) — one row open at a time, height animates to fit content.
 *   · HOVER a closed row and a floating preview panel glides after the cursor
 *     with an accent "Open" bubble (gsap.quickTo, fixed + clientX/Y so it's
 *     immune to positioned ancestors and scroll).
 */

export type ExpandService = {
  n: string;
  label: string;
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  shortBody: string;
  /** Full description shown inside the open panel. */
  body: string;
  /** Benefit bullets shown inside the open panel. */
  points: string[];
  /** CTA label inside the open panel (links to #contact). */
  ctaLabel: string;
  stat: string;
  statLabel: string;
  hero: string;
  /** Backing colour behind the hover preview image. */
  color: string;
  thumbs: string[];
};

const ACCENT_TEXT =
  "bg-gradient-to-r from-[#8b5cf6] via-[#5f6bff] to-[#22d3ee] bg-clip-text text-transparent";

const scaleAnimation: Variants = {
  initial: { scale: 0, x: "-50%", y: "-50%" },
  enter: {
    scale: 1,
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
    x: "-50%",
    y: "-50%",
  },
  closed: {
    scale: 0,
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] },
    x: "-50%",
    y: "-50%",
  },
};

export default function ServicesExpandable({ items }: { items: ExpandService[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [modal, setModal] = useState({ active: false, index: 0 });

  return (
    <div className="relative">
      <div className="border-t border-white/10">
        {items.map((s, i) => {
          const isActive = activeIndex === i;
          return (
            <div key={s.n} className="group relative overflow-hidden border-b border-white/10">
              <motion.div
                animate={{ height: isActive ? "auto" : 104 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full overflow-hidden"
              >
                {/* OPEN PANEL — in normal flow so the row grows to fit its copy */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="relative"
                    >
                      {/* backdrop image + scrims */}
                      <div className="absolute inset-0" aria-hidden>
                        <Image src={s.hero} alt="" fill className="object-cover" sizes="100vw" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#08050f]/95 via-[#08050f]/70 to-[#08050f]/80" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08050f]/85 via-[#08050f]/30 to-[#08050f]/45" />
                      </div>

                      <div className="relative mx-auto max-w-[1400px] px-6 py-8 md:px-10 md:py-10">
                        {/* top strip — index + kicker | close */}
                        <div className="flex items-start justify-between gap-6">
                          <div className="flex items-center gap-3">
                            <span className={`font-display text-[1.4rem] font-semibold leading-none ${ACCENT_TEXT}`}>
                              {s.n}
                            </span>
                            <span
                              className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-white/70"
                              style={{ fontFamily: "var(--font-jbmono), monospace" }}
                            >
                              {s.kicker}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveIndex(null)}
                            className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.28em] text-white/55 transition-colors hover:text-white"
                            style={{ fontFamily: "var(--font-jbmono), monospace" }}
                          >
                            Close <span aria-hidden>✕</span>
                          </button>
                        </div>

                        {/* headline + stat */}
                        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-10">
                          <h3 className="max-w-[18ch] font-display font-semibold uppercase leading-[0.96] tracking-[-0.02em] text-white text-[clamp(2rem,4.6vw,4.2rem)]">
                            {s.headlineTop}
                            <br />
                            <span className="text-white/60">{s.headlineBottom}</span>
                          </h3>
                          <div className="flex shrink-0 flex-col gap-1.5 md:items-end md:text-right">
                            <span className={`font-display font-semibold leading-none text-[clamp(1.8rem,3.4vw,3rem)] ${ACCENT_TEXT}`}>
                              {s.stat}
                            </span>
                            <span
                              className="text-[0.62rem] uppercase tracking-[0.28em] text-white/55"
                              style={{ fontFamily: "var(--font-jbmono), monospace" }}
                            >
                              {s.statLabel}
                            </span>
                          </div>
                        </div>

                        {/* description + benefit list */}
                        <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-12">
                          <p className="max-w-[46ch] font-light leading-[1.7] text-white/70 text-[clamp(0.95rem,1.05vw,1.05rem)] md:col-span-5">
                            {s.body}
                          </p>
                          <ul className="grid content-start gap-x-8 gap-y-4 sm:grid-cols-2 md:col-span-7">
                            {s.points.map((p) => (
                              <li
                                key={p}
                                className="flex items-start gap-3 text-[0.88rem] font-light leading-[1.55] text-white/75"
                              >
                                <span
                                  aria-hidden
                                  className="mt-[4px] inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                                  style={{ background: "var(--accent-grad)" }}
                                >
                                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                    <path d="M1.5 4.2 3.2 6 6.5 2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </span>
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* CTA row */}
                        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                          <a href="#contact" className="grad-cta text-sm">
                            {s.ctaLabel} <span aria-hidden>&#9670;</span>
                          </a>
                          <span
                            className="hidden text-[0.6rem] uppercase tracking-[0.28em] text-white/40 md:block"
                            style={{ fontFamily: "var(--font-jbmono), monospace" }}
                          >
                            {s.n} / 04 — In focus
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* CLOSED ROW — absolute so it never affects the open height */}
                <AnimatePresence initial={false}>
                  {!isActive && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => {
                        setActiveIndex(i);
                        setModal({ active: false, index: i });
                      }}
                      onMouseEnter={() => setModal({ active: true, index: i })}
                      onMouseLeave={() => setModal((m) => ({ ...m, active: false }))}
                      aria-expanded={false}
                      className="absolute inset-0 flex w-full cursor-pointer items-center text-left focus:outline-none"
                    >
                      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10">
                        <div className="flex items-center justify-between gap-4 md:grid md:grid-cols-12 md:gap-6">
                          <div className="flex items-center gap-4 md:col-span-1 md:justify-start">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors group-hover:border-white/40">
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1" />
                              </svg>
                            </span>
                          </div>
                          <div className="md:col-span-4">
                            <h3 className="font-display font-semibold uppercase leading-[1.05] tracking-[-0.015em] text-white text-[clamp(1.3rem,1.9vw,1.9rem)] transition-transform duration-300 group-hover:translate-x-2">
                              {s.label}
                            </h3>
                            <span
                              className="mt-1.5 block text-[0.6rem] uppercase tracking-[0.32em] text-white/40"
                              style={{ fontFamily: "var(--font-jbmono), monospace" }}
                            >
                              {s.n} — {s.kicker}
                            </span>
                          </div>
                          <div className="hidden md:col-span-4 md:block">
                            <p className="max-w-[44ch] text-[0.92rem] font-light leading-[1.6] text-white/50">
                              {s.shortBody}
                            </p>
                          </div>
                          <div className="hidden md:col-span-3 md:block">
                            <div className="flex items-center justify-end gap-1.5">
                              {s.thumbs.slice(0, 4).map((src, j) => (
                                <div
                                  key={j}
                                  className="relative h-12 w-12 overflow-hidden rounded-md border border-white/10 md:h-14 md:w-14"
                                >
                                  <Image
                                    src={src}
                                    alt=""
                                    fill
                                    sizes="56px"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          );
        })}
      </div>

      <HoverPreview modal={modal} items={items} />
    </div>
  );
}

/* Floating hover preview + accent cursor bubble (fixed + clientX/Y). */
function HoverPreview({
  modal,
  items,
}: {
  modal: { active: boolean; index: number };
  items: ExpandService[];
}) {
  const { active, index } = modal;
  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalContainer.current || !cursor.current || !cursorLabel.current) return;

    const xC = gsap.quickTo(modalContainer.current, "left", { duration: 0.8, ease: "power3" });
    const yC = gsap.quickTo(modalContainer.current, "top", { duration: 0.8, ease: "power3" });
    const xB = gsap.quickTo(cursor.current, "left", { duration: 0.5, ease: "power3" });
    const yB = gsap.quickTo(cursor.current, "top", { duration: 0.5, ease: "power3" });
    const xL = gsap.quickTo(cursorLabel.current, "left", { duration: 0.45, ease: "power3" });
    const yL = gsap.quickTo(cursorLabel.current, "top", { duration: 0.45, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      xC(clientX);
      yC(clientY);
      xB(clientX);
      yB(clientY);
      xL(clientX);
      yL(clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <motion.div
        ref={modalContainer}
        animate={active ? "enter" : "closed"}
        initial="initial"
        variants={scaleAnimation}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[300px] w-[380px] items-center justify-center overflow-hidden md:flex"
      >
        <div
          className="absolute h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ top: `${index * -100}%` }}
        >
          {items.map((item) => (
            <div
              key={item.n}
              className="flex h-full w-full items-center justify-center"
              style={{ backgroundColor: item.color }}
            >
              <Image
                src={item.hero}
                alt={item.label}
                width={320}
                height={220}
                className="h-auto w-[280px] object-cover"
              />
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        ref={cursor}
        animate={active ? "enter" : "closed"}
        initial="initial"
        variants={scaleAnimation}
        className="pointer-events-none fixed left-0 top-0 z-[61] hidden h-20 w-20 items-center justify-center rounded-full text-white md:flex"
        style={{ background: "var(--color-accent-mid, #5f6bff)" }}
      />
      <motion.div
        ref={cursorLabel}
        animate={active ? "enter" : "closed"}
        initial="initial"
        variants={scaleAnimation}
        className="pointer-events-none fixed left-0 top-0 z-[62] hidden h-20 w-20 items-center justify-center rounded-full bg-transparent text-[0.66rem] uppercase tracking-[0.2em] text-white md:flex"
        style={{ fontFamily: "var(--font-jbmono), monospace" }}
      >
        Open
      </motion.div>
    </>
  );
}
