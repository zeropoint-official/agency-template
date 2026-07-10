"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ContactSection — § the final CTA + lead form, and the site footer.
 * Minimal underline inputs on ink; submit opens a pre-filled email until a
 * backend/CRM is wired in. Closes with a hairline footer.
 */

const inputCls =
  "w-full border-b border-white/15 bg-transparent py-4 font-light text-white placeholder:text-white/30 outline-none transition-colors focus:border-[rgba(139,92,246,0.7)]";

export default function ContactSection() {
  const root = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", business: "", email: "", message: "" });

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(".ct-rise", {
        opacity: 0,
        y: 44,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Until a CRM endpoint exists, open a pre-filled email.
    const body = encodeURIComponent(
      `Name: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:info@kona-verse.com?subject=${encodeURIComponent(
      "Strategy session — " + (form.business || form.name)
    )}&body=${body}`;
  };

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-ink">
      <div className="relative mx-auto max-w-[1400px] px-6 pb-14 pt-24 md:px-12 md:pt-40">
        <div className="grid gap-14 md:grid-cols-2 md:gap-24">
          {/* left — the ask */}
          <div>
            <div className="ct-rise mb-8 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
              <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
              <span>§ 07 — Start the build</span>
            </div>
            <h2 className="ct-rise max-w-[12ch] font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-white text-[clamp(2.2rem,5.6vw,4.4rem)]">
              Let&rsquo;s build your{" "}
              <span className="text-accent shimmer">brand world</span>
            </h2>
            <p className="ct-rise mt-8 max-w-[42ch] font-light leading-[1.7] text-white/55 text-[clamp(0.98rem,1.1vw,1.1rem)]">
              One call. We&rsquo;ll map exactly what your business needs — and
              show you what it could look like.
            </p>
            <div className="ct-rise mt-10 flex flex-col gap-3 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-white/50">
              <a href="mailto:info@kona-verse.com" className="transition-colors hover:text-white">
                info@kona-verse.com
              </a>
              <span>Fort Lauderdale · South Florida</span>
            </div>
          </div>

          {/* right — the form */}
          <form onSubmit={submit} className="ct-rise flex flex-col gap-2">
            <label className="sr-only" htmlFor="ct-name">Name</label>
            <input id="ct-name" className={inputCls} placeholder="Your name" value={form.name} onChange={set("name")} required />
            <label className="sr-only" htmlFor="ct-biz">Business</label>
            <input id="ct-biz" className={inputCls} placeholder="Business name" value={form.business} onChange={set("business")} />
            <label className="sr-only" htmlFor="ct-email">Email</label>
            <input id="ct-email" type="email" className={inputCls} placeholder="Email" value={form.email} onChange={set("email")} required />
            <label className="sr-only" htmlFor="ct-msg">Message</label>
            <textarea id="ct-msg" rows={3} className={`${inputCls} resize-none`} placeholder="What are you building?" value={form.message} onChange={set("message")} />
            <button type="submit" className="grad-cta mt-8 self-start text-sm">
              Schedule your strategy session <span aria-hidden>→</span>
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
