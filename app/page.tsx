import HeroBrandWorld from "@/components/HeroBrandWorld";
import TrustBar from "@/components/TrustBar";
import WhoWeServe from "@/components/WhoWeServe";
import ProcessJourney from "@/components/ProcessJourney";
import ServicesStack from "@/components/ServicesStack";

export default function Home() {
  return (
    <main className="bg-ink">
      {/* ── § 01 · Hero — the brand world assembles as you scroll
            (Three.js particle globe + the three hero copy beats). ── */}
      <HeroBrandWorld />

      {/* Proof strip — count-up gradient stats on the dark surface. */}
      <TrustBar />

      {/* ── § 02 · Who we serve — daylight paper section, industry cards. ── */}
      <WhoWeServe />

      {/* ── § 03 · Our process — the scroll-video push into the VIVIA studio,
            one process step per room (see components/ProcessJourney.tsx). ── */}
      <ProcessJourney />

      {/* ── § 04 · Our services — sticky stacking deck of the four systems. ── */}
      <ServicesStack />
    </main>
  );
}
