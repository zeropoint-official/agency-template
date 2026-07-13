"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ContactSection — § the final CTA + lead form, in a classic split layout:
 * info on the left (headline, pitch, direct contact, what happens next),
 * a proper form card on the right — bordered fields, labels, service +
 * budget chips, full-width submit. The card keeps the site's flat, sharp
 * language: ink surfaces, hairline borders, mono micro-labels, a single
 * gradient hairline across the card's top edge.
 * Submit POSTs to /api/contact, which emails the admins and sends the
 * lead a confirmation via Resend.
 */

const SERVICES = [
  "Website design",
  "Social media",
  "Branding",
  "AI automation",
  "The full package",
];

const BUDGETS = ["Under $1.5k", "$1.5k – $3k", "$3k – $5k", "$5k – $10k", "$10k+", "Not sure yet"];

const NEXT_STEPS = [
  { label: "We reply", detail: "Within 24 hours, a real person — not an autoresponder." },
  { label: "Strategy call", detail: "Free, 30 minutes. We map what your business actually needs." },
  { label: "The plan", detail: "A clear scope and price — you decide from there." },
];

/* Real field boxes — visible border, quiet fill, accent focus ring.
   16px+ text so iOS doesn't zoom on focus. */
const inputCls =
  "w-full border border-white/12 bg-white/[0.04] px-4 py-3 text-[1rem] font-light text-white caret-[#8b5cf6] outline-none transition-colors duration-300 placeholder:text-white/25 hover:border-white/20 focus:border-[#8b5cf6]/70 focus:bg-white/[0.06]";

const labelCls =
  "mb-2 block font-mono text-[0.58rem] uppercase tracking-[0.22em] text-white/45";

function Field({
  id,
  label,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelCls} htmlFor={id}>
        {label}{" "}
        {required && <span className="text-accent">*</span>}
        {optional && <span className="normal-case tracking-normal text-white/30">— optional</span>}
      </label>
      {children}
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
      gsap.from(".ct-card", {
        opacity: 0,
        y: 48,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.15,
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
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
    `px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-all duration-300 ${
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
        <div className="md:grid md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* ── left — the pitch + direct lines ── */}
          <div className="md:col-span-5">
            <div className="ct-rise mb-7 flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-white/45">
              <span className="h-px w-10" style={{ background: "var(--accent-grad)" }} />
              <span>§ 07 — Start the build</span>
            </div>

            <h2 className="ct-rise max-w-[14ch] font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] text-white text-[clamp(2.1rem,4.5vw,3.6rem)]">
              Let&rsquo;s build your{" "}
              <span className="text-accent shimmer">brand world</span>
            </h2>

            <p className="ct-rise mt-6 max-w-[42ch] font-light leading-[1.7] text-white/55 text-[clamp(0.95rem,1.05vw,1.08rem)]">
              One call. We&rsquo;ll map exactly what your business needs — and
              show you what it could look like.
            </p>

            <div className="ct-rise mt-6 flex items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-white/45">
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

            {/* what happens next */}
            <div className="ct-rise mt-12 border-t border-white/10">
              {NEXT_STEPS.map((step, i) => (
                <div
                  key={step.label}
                  className="flex items-baseline gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-[0.6rem] tracking-[0.3em] text-white/35">
                    0{i + 1}
                  </span>
                  <div>
                    <span className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.04em] text-white/85">
                      {step.label}
                    </span>
                    <p className="mt-0.5 text-[0.85rem] font-light leading-[1.6] text-white/45">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* direct lines */}
            <div className="ct-rise mt-8 flex flex-col gap-2.5 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-white/45">
              <a
                href="mailto:info@viviaagency.com"
                className="w-fit transition-colors hover:text-white"
              >
                info@viviaagency.com
              </a>
              <span>Fort Lauderdale · South Florida</span>
            </div>
          </div>

          {/* ── right — the form card ── */}
          <div className="ct-card mt-12 md:col-span-7 md:mt-0">
            <div className="relative border border-white/10 bg-white/[0.025] p-6 sm:p-8 md:p-10">
              {/* gradient hairline — the card's one flourish */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "var(--accent-grad)" }}
              />

              {status === "sent" ? (
                <div role="status" className="py-10 text-center md:py-16">
                  <span
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-[1.4rem] text-[#08050f]"
                    style={{ background: "var(--accent-grad)" }}
                    aria-hidden
                  >
                    &#10003;
                  </span>
                  <p className="mt-6 font-display font-bold uppercase leading-[1.1] text-white text-[clamp(1.3rem,2.4vw,1.9rem)]">
                    Message received
                  </p>
                  <p className="mx-auto mt-3 max-w-[36ch] text-[0.92rem] font-light leading-[1.7] text-white/55">
                    Check your inbox — a confirmation is on the way. We reply
                    within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit}>
                  {/* honeypot — invisible to humans, tempting to bots */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute left-[-9999px] h-0 w-0 opacity-0"
                  />

                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-6">
                    <Field id="ct-name" label="Name" required>
                      <input
                        id="ct-name"
                        className={inputCls}
                        placeholder="Your name"
                        autoComplete="name"
                        value={form.name}
                        onChange={set("name")}
                        required
                      />
                    </Field>
                    <Field id="ct-biz" label="Business">
                      <input
                        id="ct-biz"
                        className={inputCls}
                        placeholder="Business name"
                        autoComplete="organization"
                        value={form.business}
                        onChange={set("business")}
                      />
                    </Field>
                    <Field id="ct-email" label="Email" required>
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
                    </Field>
                    <Field id="ct-phone" label="Phone" optional>
                      <input
                        id="ct-phone"
                        type="tel"
                        className={inputCls}
                        placeholder="(555) 000-0000"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={set("phone")}
                      />
                    </Field>
                  </div>

                  <fieldset className="mt-7">
                    <legend className={labelCls}>What you need</legend>
                    <div className="flex flex-wrap gap-2">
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
                  </fieldset>

                  <fieldset className="mt-7">
                    <legend className={labelCls}>Budget</legend>
                    <div className="flex flex-wrap gap-2">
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
                  </fieldset>

                  <div className="mt-7">
                    <Field id="ct-msg" label="About the project">
                      <textarea
                        id="ct-msg"
                        rows={4}
                        className={`${inputCls} resize-none leading-[1.6]`}
                        placeholder="Where you are, where you want to go, and what's getting in the way…"
                        value={form.message}
                        onChange={set("message")}
                      />
                    </Field>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-8 w-full cursor-pointer bg-[#f4f2fa] px-6 py-4 text-center font-display text-[0.92rem] font-bold uppercase tracking-[0.08em] text-[#08050f] transition-colors duration-300 hover:bg-white disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                  <p className="mt-3 text-center font-mono text-[0.54rem] uppercase tracking-[0.22em] text-white/35">
                    Free strategy call · No commitment required
                  </p>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="mt-4 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-[#f87171]"
                    >
                      Something went wrong — please try again or email us directly.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
