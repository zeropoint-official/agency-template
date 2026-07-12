"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ContactSection — § the final CTA + lead form. An editorial ledger form:
 * numbered hairline rows (index · group label · fields), borderless inputs
 * in large type, service + budget pills, and a full-width display-type
 * submit row — the same row language as the pricing/services ledgers.
 * Full-viewport so anchor jumps land cleanly (no half-revealed footer
 * below). Submit POSTs to /api/contact, which emails the admins and
 * sends the lead a confirmation via Resend.
 */

const SERVICES = [
  "Website design",
  "Social media",
  "Branding",
  "AI automation",
  "The full package",
];

const BUDGETS = ["Under $1.5k", "$1.5k – $3k", "$3k – $5k", "$5k – $10k", "$10k+", "Not sure yet"];

/* Large borderless inputs — the row supplies the frame. 16px+ so iOS
   doesn't zoom on focus. */
const inputCls =
  "w-full bg-transparent py-1.5 text-[1.05rem] font-light text-white caret-[#8b5cf6] outline-none placeholder:text-white/25 md:text-[1.25rem]";

const microLabelCls = "mb-1.5 block font-mono text-[0.56rem] uppercase tracking-[0.24em] text-white/40";

function FieldRow({
  n,
  label,
  children,
}: {
  n: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ct-row group relative border-b border-white/10 py-7 transition-colors duration-500 focus-within:border-white/25 md:py-9">
      {/* focus wash — same gradient rise as the pricing rows */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -mx-6 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 md:-mx-12"
        style={{
          background:
            "linear-gradient(90deg, rgba(139,92,246,0.06), rgba(34,211,238,0.025) 55%, transparent 85%)",
        }}
      />
      <div className="relative md:grid md:grid-cols-12 md:gap-8">
        <div className="flex items-baseline gap-4 md:col-span-3">
          <span className="font-mono text-[0.62rem] tracking-[0.3em] text-white/35 transition-colors duration-500 group-focus-within:text-accent-cyan">
            {n}
          </span>
          <span className="font-display text-[0.95rem] font-semibold uppercase tracking-[0.04em] text-white/80 transition-colors duration-500 group-focus-within:text-white">
            {label}
          </span>
        </div>
        <div className="mt-5 md:col-span-9 md:mt-0">{children}</div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const root = useRef<HTMLElement>(null);
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    message: "",
  });
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(".ct-rise", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".ct-row").forEach((row, i) => {
        gsap.from(row, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const toggleService = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending" || status === "sent") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          services,
          budget: budget ?? "",
          // honeypot — stays empty for humans
          website: (e.target as HTMLFormElement).website?.value ?? "",
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const pillCls = (on: boolean) =>
    `px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition-all duration-300 ${
      on
        ? "border border-transparent bg-[#f4f2fa] text-[#08050f]"
        : "border border-white/15 text-white/55 hover:border-white/45 hover:text-white"
    }`;

  return (
    <section
      id="contact"
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink"
    >
      {/* ambient light */}
      <div className="accent-blur pointer-events-none absolute -left-40 top-24 h-[520px] w-[520px] rounded-full opacity-70" />
      <div className="cyan-blur pointer-events-none absolute -right-40 bottom-16 h-[440px] w-[440px] rounded-full" />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 py-20 md:px-12 md:py-28">
        {/* ── header — headline left, lead + meta right ── */}
        <div className="md:grid md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <div className="ct-rise mb-7 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
              <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
              <span>§ 07 — Start the build</span>
            </div>
            <h2 className="ct-rise max-w-[14ch] font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-white text-[clamp(2.1rem,5vw,4rem)]">
              Let&rsquo;s build your{" "}
              <span className="text-accent shimmer">brand world</span>
            </h2>
          </div>
          <div className="ct-rise mt-6 md:col-span-4 md:mt-0">
            <p className="max-w-[40ch] font-light leading-[1.7] text-white/55 text-[clamp(0.95rem,1.05vw,1.08rem)]">
              One call. We&rsquo;ll map exactly what your business needs — and
              show you what it could look like.
            </p>
            <div className="mt-5 flex items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-white/45">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                  style={{ background: "var(--color-accent-cyan)" }}
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ background: "var(--accent-grad)" }}
                />
              </span>
              Replies within 24 hours
            </div>
          </div>
        </div>

        {/* ── the ledger form ── */}
        <form onSubmit={submit} className="mt-14 border-t border-white/10 md:mt-20">
          {/* honeypot — invisible to humans, tempting to bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <FieldRow n="01" label="Who you are">
            <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
              <div>
                <label className={microLabelCls} htmlFor="ct-name">
                  Name <span className="text-accent">*</span>
                </label>
                <input
                  id="ct-name"
                  className={inputCls}
                  placeholder="Your name"
                  autoComplete="name"
                  value={form.name}
                  onChange={set("name")}
                  required
                />
              </div>
              <div>
                <label className={microLabelCls} htmlFor="ct-biz">
                  Business
                </label>
                <input
                  id="ct-biz"
                  className={inputCls}
                  placeholder="Business name"
                  autoComplete="organization"
                  value={form.business}
                  onChange={set("business")}
                />
              </div>
            </div>
          </FieldRow>

          <FieldRow n="02" label="How to reach you">
            <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
              <div>
                <label className={microLabelCls} htmlFor="ct-email">
                  Email <span className="text-accent">*</span>
                </label>
                <input
                  id="ct-email"
                  type="email"
                  className={inputCls}
                  placeholder="you@business.com"
                  autoComplete="email"
                  value={form.email}
                  onChange={set("email")}
                  required
                />
              </div>
              <div>
                <label className={microLabelCls} htmlFor="ct-phone">
                  Phone <span className="text-white/30">— optional</span>
                </label>
                <input
                  id="ct-phone"
                  type="tel"
                  className={inputCls}
                  placeholder="(555) 000-0000"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={set("phone")}
                />
              </div>
            </div>
          </FieldRow>

          <FieldRow n="03" label="What you need">
            <div className="flex flex-wrap gap-2.5">
              {SERVICES.map((s) => {
                const on = services.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    aria-pressed={on}
                    className={pillCls(on)}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </FieldRow>

          <FieldRow n="04" label="Budget">
            <div className="flex flex-wrap gap-2.5">
              {BUDGETS.map((b) => {
                const on = budget === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(on ? null : b)}
                    aria-pressed={on}
                    className={pillCls(on)}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </FieldRow>

          <FieldRow n="05" label="The project">
            <div>
              <label className="sr-only" htmlFor="ct-msg">
                Tell us about the project
              </label>
              <textarea
                id="ct-msg"
                rows={3}
                className={`${inputCls} resize-none leading-[1.6]`}
                placeholder="Where you are, where you want to go, and what's getting in the way…"
                value={form.message}
                onChange={set("message")}
              />
            </div>
          </FieldRow>

          {/* ── the submit — full-width paper bar, unmistakably a button ── */}
          <div className="ct-rise pt-10 md:pt-12">
            {status === "sent" ? (
              <div
                className="relative block w-full overflow-hidden px-6 py-6 text-left md:px-10 md:py-8"
                style={{ background: "var(--accent-grad)" }}
                role="status"
              >
                <span className="block font-display font-bold uppercase leading-[1.05] tracking-[-0.01em] text-[#08050f] text-[clamp(1.15rem,2.6vw,2rem)]">
                  Message received &#10003;
                </span>
                <span className="mt-2 block font-mono text-[0.56rem] uppercase tracking-[0.24em] text-[#08050f]/70">
                  Check your inbox — confirmation on the way · We reply within 24 hours
                </span>
              </div>
            ) : (
              <button
                type="submit"
                disabled={status === "sending"}
                className="group relative block w-full cursor-pointer overflow-hidden bg-[#f4f2fa] px-6 py-6 text-left transition-colors duration-300 hover:bg-white disabled:cursor-wait disabled:opacity-70 md:px-10 md:py-8"
              >
                <span className="relative flex items-center justify-between gap-6">
                  <span>
                    <span className="block font-display font-bold uppercase leading-[1.05] tracking-[-0.01em] text-[#08050f] text-[clamp(1.15rem,2.6vw,2rem)]">
                      {status === "sending"
                        ? "Sending…"
                        : "Schedule your strategy session"}
                    </span>
                    <span className="mt-2 block font-mono text-[0.56rem] uppercase tracking-[0.24em] text-[#08050f]/60">
                      Free strategy call · No commitment required
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 text-[1.05rem] text-[#08050f] transition-transform duration-500 group-hover:translate-x-1"
                  >
                    &#9670;
                  </span>
                </span>
              </button>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="mt-4 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-[#f87171]"
              >
                Something went wrong — please try again or email us directly.
              </p>
            )}
          </div>
        </form>

        {/* ── meta strip ── */}
        <div className="ct-rise mt-10 flex flex-wrap gap-x-12 gap-y-4 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-white/45">
          <a href="mailto:info@viviaagency.com" className="transition-colors hover:text-white">
            info@viviaagency.com
          </a>
          <span>Fort Lauderdale · South Florida</span>
        </div>
      </div>
    </section>
  );
}
