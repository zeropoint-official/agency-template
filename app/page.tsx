import SiteIntro from "@/components/SiteIntro";
import SiteNav from "@/components/SiteNav";
import HeroPortal from "@/components/HeroPortal";
import WhoWeServe from "@/components/WhoWeServe";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import PromiseSection from "@/components/PromiseSection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import { RevealFooter } from "@/components/reveal-footer";

export default function Home() {
  return (
    <>
      {/* The opaque, raised page layer — it covers the fixed footer while
          reading; scrolling past the end slides it up and uncovers the footer. */}
      <main
        className="relative z-[1] bg-ink"
        style={{ ["--hero-fade-color" as string]: "#08050f" }}
      >
        {/* Load entrance (staggered panel reveal → nav fade → hero copy line-rise)
            + the fixed Eleos-style navbar. */}
        <SiteIntro />
        <SiteNav />

        {/* ── § 01 · Hero — full-bleed portal video loop with a minimal
              bottom-left copy block; on scroll it pins, zooms + blurs into
              the ink ground, assembles the outro quote, then steps the proof
              stats in before releasing into normal scroll. ── */}
        <div data-hero>
          <HeroPortal />
        </div>

        <div className="relative z-10" style={{ background: "#08050f" }}>
          {/* ── § 02 · Who we serve — paper section, industry cards w/ parallax. ── */}
          <WhoWeServe />

          {/* ── § 03 · Our services — parallax stacking deck. ── */}
          <ServicesSection />

          {/* ── § 04 · Our process — horizontal strip, pinned title + zig-zag steps. ── */}
          <ProcessSection />

          {/* ── § 05 · Our promise — founder letter + rotating guarantee stamp. ── */}
          <PromiseSection />

          {/* ── § 06 · Pricing — editorial rate ledger + flagship bundle panel. ── */}
          <PricingSection />

          {/* ── § 07 · Contact — final CTA + lead form. ── */}
          <ContactSection />
        </div>
      </main>

      {/* ── Footer — fixed beneath the page; the scroll past the content
            uncovers it (bg parallax → glass card → wordmark glyph build →
            social → nav → hairline → meta → CTA). ── */}
      <RevealFooter
        headline="Step inside the build."
        sub="Design, social media, and automation — engineered to grow your business. South Florida first."
        buttonLabel="Book a call"
        ctaHref="#contact"
        links={[
          { label: "Who we serve", href: "#serve" },
          { label: "Services", href: "#services" },
          { label: "Process", href: "#process" },
          { label: "Pricing", href: "#pricing" },
          { label: "Contact", href: "#contact" },
        ]}
        legalLinks={[
          { label: "Privacy", href: "#" },
          { label: "Terms", href: "#" },
        ]}
        rights="All rights reserved"
        copyrightName="VIVIA · South Florida"
        wordmark="VIVIA"
        bgImage="/hero/bg.png"
      />
    </>
  );
}
