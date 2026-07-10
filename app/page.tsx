import SiteIntro from "@/components/SiteIntro";
import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import WhoWeServe from "@/components/WhoWeServe";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import PromiseSection from "@/components/PromiseSection";
import PricingSection from "@/components/PricingSection";
import AICharacterSection from "@/components/AICharacterSection";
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

        {/* ── § 01 · Hero — cursor-shatter layers; assembles its outro quote
              during its own fade-out, then releases into normal scroll. ── */}
        <div data-hero>
          <Hero heading="VIVIA — Design. Build. Automate." />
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

          {/* ── § 06 · Pricing — five glass tiers (3 + 2 centered). ── */}
          <PricingSection />

          {/* ── § 07 · AI character — coming-soon hologram teaser. ── */}
          <AICharacterSection />

          {/* ── § 08 · Contact — final CTA + lead form. ── */}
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
        social={[
          { platform: "instagram", href: "https://instagram.com", label: "Instagram" },
          { platform: "facebook", href: "https://facebook.com", label: "Facebook" },
          { platform: "youtube", href: "https://youtube.com", label: "YouTube" },
          { platform: "linkedin", href: "https://linkedin.com", label: "LinkedIn" },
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
