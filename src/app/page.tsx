import React from "react";
import { FAQ_ITEMS } from "@/data/faqs";
import { HeroSection } from "@/components/sections/HeroSection";
import { CoreServicesSection } from "@/components/sections/CoreServicesSection";
import { VehicleShowcaseSection } from "@/components/sections/VehicleShowcaseSection";
import { CarpoolHomepageSection } from "@/components/sections/CarpoolHomepageSection";
import { CourierHomepageSection } from "@/components/sections/CourierHomepageSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { WhyVahanRideSection } from "@/components/sections/WhyVahanRideSection";
import { SmartphoneShowcase3D } from "@/components/app-showcase/SmartphoneShowcase3D";
import { SafetyTrustSection } from "@/components/sections/SafetyTrustSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoreServicesSection />
      <VehicleShowcaseSection />
      <CarpoolHomepageSection />
      <CourierHomepageSection />
      <HowItWorksSection />
      <WhyVahanRideSection />
      <SmartphoneShowcase3D />
      <SafetyTrustSection />
      <FaqAccordion items={FAQ_ITEMS} showViewAllLink />
      <FinalCtaSection />
    </>
  );
}
