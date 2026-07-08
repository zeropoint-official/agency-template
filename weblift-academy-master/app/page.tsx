import Hero from "@/components/sections/Hero";
import ProblemSection from "@/components/sections/ProblemSection";
import RealizationSection from "@/components/sections/RealizationSection";
import OfferSection from "@/components/sections/OfferSection";
import ValueStackSection from "@/components/sections/ValueStackSection";
import ProofSection from "@/components/sections/ProofSection";
import OutcomeSection from "@/components/sections/OutcomeSection";
import PriceSection from "@/components/sections/PriceSection";
import FaqSection from "@/components/sections/FaqSection";
import FinalCtaSection from "@/components/sections/FinalCtaSection";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      {/* Shared parent: Hero is `position: sticky` inside here, so ProblemSection
          (z-10) can scroll up over it while the Hero stays pinned on its last frame. */}
      <div className="relative">
        <Hero />
        <ProblemSection />
      </div>
      <RealizationSection />
      <OfferSection />
      <ValueStackSection />
      <ProofSection />
      <OutcomeSection />
      <PriceSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
