import { Hero } from "@/components/marketing/Hero";
import { FeatureGrid } from "@/components/marketing/FeatureGrid";
import { VoicesShowcase } from "@/components/marketing/VoicesShowcase";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { CodeShowcase } from "@/components/marketing/CodeShowcase";
import { Stats } from "@/components/marketing/Stats";
import { CtaBand } from "@/components/marketing/CtaBand";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <Stats />
      <VoicesShowcase />
      <HowItWorks />
      <CodeShowcase />
      <CtaBand />
    </>
  );
}
