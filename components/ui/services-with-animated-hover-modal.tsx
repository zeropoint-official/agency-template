"use client";

import gsap from "gsap";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/*
 * Services hover-modal list — minimal service rows; hovering a row scales in a
 * floating preview panel that glides after the cursor (gsap.quickTo), with the
 * slide deck inside snapping to the hovered row's image, plus an accent cursor
 * bubble labelled "View". Positioning is fixed + clientX/Y so the panel is
 * immune to positioned ancestors and scroll offset.
 */

export type HoverService = {
  title: string;
  /** Right-hand row label (mono, uppercase). */
  tag: string;
  /** Slide backing colour behind the preview image. */
  color: string;
  /** Preview image (~700px wide works well). */
  image: string;
  href: string;
};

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

export default function ServicesHoverList({ items }: { items: HoverService[] }) {
  const [modal, setModal] = useState({ active: false, index: 0 });

  return (
    <div className="relative">
      <div className="flex w-full flex-col">
        {items.map((item, index) => (
          <Row key={item.title} index={index} item={item} setModal={setModal} />
        ))}
      </div>
      <Modal modal={modal} items={items} />
    </div>
  );
}

function Row({
  index,
  item,
  setModal,
}: {
  index: number;
  item: HoverService;
  setModal: React.Dispatch<React.SetStateAction<{ active: boolean; index: number }>>;
}) {
  return (
    <a
      href={item.href}
      className="group flex w-full cursor-pointer flex-col justify-between gap-2 border-t border-white/10 py-9 transition-all duration-200 last:border-b hover:opacity-60 md:flex-row md:items-center md:py-12"
      onMouseEnter={() => setModal({ active: true, index })}
      onMouseLeave={() => setModal({ active: false, index })}
    >
      <h3 className="m-0 font-display font-semibold uppercase leading-none tracking-[-0.015em] text-white transition-transform duration-300 text-[clamp(1.9rem,4.6vw,3.9rem)] group-hover:translate-x-2.5">
        {item.title}
      </h3>
      <p
        className="text-[0.62rem] uppercase tracking-[0.28em] text-white/45 transition-transform duration-300 group-hover:translate-x-2.5"
        style={{ fontFamily: "var(--font-jbmono), monospace" }}
      >
        {item.tag}
      </p>
    </a>
  );
}

function Modal({
  modal,
  items,
}: {
  modal: { active: boolean; index: number };
  items: HoverService[];
}) {
  const { active, index } = modal;
  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalContainer.current || !cursor.current || !cursorLabel.current) return;

    // Move container
    const xMoveContainer = gsap.quickTo(modalContainer.current, "left", {
      duration: 0.8,
      ease: "power3",
    });
    const yMoveContainer = gsap.quickTo(modalContainer.current, "top", {
      duration: 0.8,
      ease: "power3",
    });
    // Move cursor bubble
    const xMoveCursor = gsap.quickTo(cursor.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    const yMoveCursor = gsap.quickTo(cursor.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    // Move cursor label
    const xMoveCursorLabel = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    const yMoveCursorLabel = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.45,
      ease: "power3",
    });

    const handleMouseMove = (e: MouseEvent) => {
      // fixed positioning → viewport coords, immune to ancestors/scroll
      const { clientX, clientY } = e;
      xMoveContainer(clientX);
      yMoveContainer(clientY);
      xMoveCursor(clientX);
      yMoveCursor(clientY);
      xMoveCursorLabel(clientX);
      yMoveCursorLabel(clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* preview panel — slides deck snaps to the hovered index */}
      <motion.div
        ref={modalContainer}
        animate={active ? "enter" : "closed"}
        initial="initial"
        variants={scaleAnimation}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[330px] w-[400px] items-center justify-center overflow-hidden md:flex"
      >
        <div
          className="absolute h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ top: `${index * -100}%` }}
        >
          {items.map((item) => (
            <div
              key={item.title}
              className="flex h-full w-full items-center justify-center"
              style={{ backgroundColor: item.color }}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={340}
                height={250}
                className="h-auto w-[300px] object-cover"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* accent cursor bubble + label */}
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
        View
      </motion.div>
    </>
  );
}
