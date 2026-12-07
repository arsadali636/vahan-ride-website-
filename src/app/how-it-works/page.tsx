import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { SmartphoneShowcase3D } from "@/components/app-showcase/SmartphoneShowcase3D";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how customers use the VahanRide Customer App to choose a vehicle, enter pickup and destination, and review booking details.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#142B45] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Customer App Workflow
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            How VahanRide Works
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-white/80">
            A clear, simple booking experience for everyday rides and local
            goods transportation.
          </p>
        </div>
      </section>

      <HowItWorksSection />
      <SmartphoneShowcase3D />

      <section className="py-12 bg-white border-t border-[#E6E8EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">
              Have questions about booking?
            </h2>
            <p className="text-sm text-[#606875]">
              Check our FAQs or reach out to our team directly.
            </p>
          </div>
          <Link
            href="/faqs"
            className="inline-flex items-center gap-2 rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2457A6] min-h-[48px]"
          >
            <span>Read FAQs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
