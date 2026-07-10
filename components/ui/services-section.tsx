"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { motion, AnimatePresence, type Variants } from "framer-motion";

/*
 * Services — expandable rows + hover preview, merged:
 *   · CLICK a row and it expands in place into a 480px hero panel (image,
 *     scrims, giant two-line headline, gradient stat) — one row open at a time.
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [modal, setModal] = useState({ active: false, index: 0 });

  return (
    <div className="relative">
      <div className="border-t border-white/10">
        {items.map((s, i) => {
          const isActive = activeIndex === i;
          return (
            <div key={s.n} className="group relative overflow-hidden border-b border-white/10">
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(i);
                  setModal({ active: false, index: i });
                }}
                onMouseEnter={() => {
                  if (!isActive) setModal({ active: true, index: i });
                }}
                onMouseLeave={() => setModal((m) => ({ ...m, active: false }))}
                aria-expanded={isActive}
                className="block w-full cursor-pointer text-left focus:outline-none"
              >
                <motion.div
                  animate={{ height: isActive ? 480 : 104 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full overflow-hidden"
                >
                  {/* OPEN PANEL */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0"
                      >
                        <Image src={s.hero} alt="" fill className="object-cover" sizes="100vw" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#08050f]/90 via-[#08050f]/40 to-[#08050f]/75" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08050f]/70 via-transparent to-[#08050f]/35" />
                        <div
                          className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-between px-6 py-6 md:px-10 md:py-10"
                          style={{ height: 480 }}
                        >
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
                            <span
                              className="text-[0.62rem] uppercase tracking-[0.28em] text-white/55"
                              style={{ fontFamily: "var(--font-jbmono), monospace" }}
                            >
                              In focus
                            </span>
                          </div>
                          <div className="flex items-end justify-between gap-10">
                            <h3 className="max-w-[16ch] font-display font-semibold uppercase leading-[0.94] tracking-[-0.02em] text-white text-[clamp(2.2rem,5.8vw,5.2rem)]">
                              {s.headlineTop}
                              <br />
                              <span className="text-white/60">{s.headlineBottom}</span>
                            </h3>
                            <div className="hidden shrink-0 flex-col items-end gap-1.5 text-right md:flex">
                              <span className={`font-display font-semibold leading-none text-[clamp(2rem,3.4vw,3rem)] ${ACCENT_TEXT}`}>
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
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* CLOSED PANEL */}
                  <AnimatePresence>
                    {!isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center"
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
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </button>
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
