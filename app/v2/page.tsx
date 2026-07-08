import type { Metadata } from "next";
import NavV2 from "@/components/v2/NavV2";
import HeroV2 from "@/components/v2/HeroV2";
import TrustBarV2 from "@/components/v2/TrustBarV2";
import WhoWeServeV2 from "@/components/v2/WhoWeServeV2";
import ServicesTabsV2 from "@/components/v2/ServicesTabsV2";
import ProcessV2 from "@/components/v2/ProcessV2";
import PromiseV2 from "@/components/v2/PromiseV2";
import PricingV2 from "@/components/v2/PricingV2";
import AICharacterV2 from "@/components/v2/AICharacterV2";
import ContactV2 from "@/components/v2/ContactV2";

export const metadata: Metadata = {
  title: "VIVIA — Step Inside the Build · Design. Build. Automate.",
  description:
    "Most agencies hand you a website and disappear. VIVIA builds your brand world — design, social media, and automation engineered to grow your business. South Florida's premier AI agency.",
  // Draft page: keep it out of search while v1 is live.
  robots: { index: false, follow: false },
};

/**
 * Homepage V2 — the full funnel from the approved copy doc.
 * Surface rhythm: ink → ink-2 → paper → ink → footage → paper → ink → ink-2 → ink.
 * Every CTA on the page funnels into #contact.
 */
export default function HomeV2() {
  return (
    <main className="bg-ink">
      <NavV2 />

      {/* Hero — the three approved frames as one pinned scroll sequence. */}
      <HeroV2 />

      {/* Proof strip — count-up gradient stats. */}
      <TrustBarV2 />

      {/* § 01 · Who we serve — expanding industry accordion on paper. */}
      <WhoWeServeV2 />

      {/* § 02 · Our services — the concerns→benefits carousel. */}
      <ServicesTabsV2 />

      {/* § 03 · Our process — the scroll-video push into the VIVIA studio. */}
      <ProcessV2 />

      {/* § 04 · Our promise — the founders' letter. */}
      <PromiseV2 />

      {/* § 05 · Pricing — five tiers, 3 + 2, flagship framed. */}
      <PricingV2 />

      {/* § 06 · AI character — coming soon, early access. */}
      <AICharacterV2 />

      {/* § 07 · CTA lead form + footer. */}
      <ContactV2 />
    </main>
  );
}
