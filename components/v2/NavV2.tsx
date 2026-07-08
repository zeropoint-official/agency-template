/**
 * NavV2 — fixed glass navigation for Homepage V2.
 *
 * Pure markup (no JS): a blurred ink bar with the wordmark, anchor links to
 * the page's sections, and the single primary CTA. Links hide on mobile where
 * the CTA carries the whole job.
 */

const LINKS = [
  { href: "#serve", label: "Who we serve" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
] as const;

export default function NavV2() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-10"
      >
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
            VIVIA
          </span>
          <span className="hidden font-mono text-[0.55rem] uppercase tracking-[0.28em] text-white/40 sm:inline">
            Design · Build · Automate
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-white/55 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="grad-cta !px-4 !py-2.5 text-[0.78rem] md:!px-5"
        >
          Schedule intro call
        </a>
      </nav>
    </header>
  );
}
