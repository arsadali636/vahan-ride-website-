import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PROPOSED_STEPS = [
  {
    step: "01",
    title: "Open the VahanRide Customer App",
    description: "Launch the VahanRide Customer App on your smartphone.",
  },
  {
    step: "02",
    title: "Choose an available vehicle",
    description: "Select E-Rickshaw, Auto, Car, or Load Vehicle.",
  },
  {
    step: "03",
    title: "Enter pickup and destination",
    description: "Set your pickup point and destination for your trip.",
  },
  {
    step: "04",
    title: "Review booking details",
    description: "Check available trip and fare information before confirming.",
  },
  {
    step: "05",
    title: "Confirm your ride",
    description: "Complete your booking using the supported app workflow.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-20 lg:py-28 bg-white border-t border-[#E6E8EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              How It Works
            </p>
            <h2
              id="how-it-works-heading"
              className="text-3xl sm:text-4xl font-bold text-[#111827] leading-tight"
            >
              Your Journey Starts Here.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#606875] leading-relaxed">
            A clear, five-step flow designed to help commuters and local
            businesses book the right vehicle without complexity.
          </p>
        </div>

        {/* Clean editorial horizontal timeline with hairline rules */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 border-t border-[#E6E8EB] pt-10">
          {PROPOSED_STEPS.map((item) => (
            <li key={item.step} className="space-y-3">
              <span className="inline-block text-xs font-semibold tracking-widest text-[#2457A6]">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-[#111827] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#606875] leading-relaxed">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E6E8EB] pt-6 text-xs text-[#606875]">
          <p>
            Proposed presentation structure. Exact in-app booking steps depend on
            the live Customer App workflow.
          </p>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-1.5 font-semibold text-[#2457A6] hover:text-[#142B45] shrink-0"
          >
            <span>Explore the full workflow</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
