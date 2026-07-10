"use client";

import { useEffect, useState } from "react";

/**
 * SiteNav — a minimal fixed top bar rebuilt in the Eleos style: mono, uppercase,
 * tight tracking; logo far-left, links centered, an underlined arrow-CTA far-right.
 * Transparent over the hero, with a frosted state once you scroll off the top.
 *
 * Motion/system extracted from eleos.la; all copy/branding below is VIVIA's own.
 * The entrance (fade-in) is driven by SiteIntro via the [data-nav] hook.
 */

// ← replace with your content
const CONTENT = {
  logo: "VIVIA",
  links: [
    { label: "Who we serve", href: "#serve" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
  ],
  cta: { label: "Book a call", href: "#contact" },
};

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-nav
      className="fixed inset-x-0 top-0 z-[998] opacity-0"
      style={{
        // dark frosted backing once scrolled so the cream type stays legible
        // over both the dark hero and the alternating sections below
        background: scrolled ? "rgba(8,5,15,0.55)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid transparent",
        transition:
          "background 400ms ease, backdrop-filter 400ms ease, border-color 400ms ease",
      }}
    >
      <nav
        className="mx-auto grid h-14 w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-6 md:h-16 md:px-12"
        style={{
          fontFamily: "var(--font-jbmono), ui-monospace, monospace",
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          color: "var(--color-foreground)",
        }}
      >
        {/* logo — far left */}
        <a
          href="#top"
          className="justify-self-start text-[0.95rem] font-bold tracking-[-0.03em]"
        >
          {CONTENT.logo}
          <span className="text-accent">.</span>
        </a>

        {/* links — centered */}
        <div className="hidden items-center gap-8 justify-self-center text-[0.78rem] font-semibold md:flex lg:gap-10">
          {CONTENT.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 transition-opacity duration-200 hover:opacity-100"
              style={{ opacity: 0.72 }}
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        {/* CTA — far right, underlined with arrow (Eleos style) */}
        <a
          href={CONTENT.cta.href}
          className="group inline-flex items-center gap-2 justify-self-end text-[0.78rem] font-semibold"
        >
          <span className="relative py-1">
            {CONTENT.cta.label}
            <span className="absolute bottom-0 left-0 h-px w-full origin-right bg-current transition-transform duration-300 group-hover:scale-x-0" />
          </span>
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </nav>
    </header>
  );
}
