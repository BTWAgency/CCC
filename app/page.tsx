import { BenefitsSection } from "@/components/sections/benefits-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ProofSection } from "@/components/sections/proof-section";
import { ServicesSection } from "@/components/sections/services-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { TransitionMicroSection } from "@/components/sections/transition-micro-section";
import { TrustStrip } from "@/components/sections/trust-strip";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#eef2f7] text-[#0f172a]">
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <ServicesSection />
        <BenefitsSection />
        <ProcessSection />
        <ProofSection />
        <TransitionMicroSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
