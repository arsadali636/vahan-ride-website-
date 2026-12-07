import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TRUST_PILLARS = [
  {
    title: "Clear Booking Information",
    description:
      "Review your selected vehicle category and available booking details inside the Customer App before confirming.",
  },
  {
    title: "Transparent Policies",
    description:
      "Dedicated Privacy Policy, Terms & Conditions, and Cancellation & Refund Policy pages are published for clarity.",
  },
  {
    title: "Direct Support Channels",
    description:
      "Reach out via our Contact page for customer inquiries; verified support channels will be updated as operations expand.",
  },
];

export function SafetyTrustSection() {
  return (
    <section
      aria-labelledby="safety-trust-heading"
      className="py-20 lg:py-24 bg-[#F6F7F8] border-t border-[#E6E8EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              Trust &amp; Transparency
            </p>
            <h2
              id="safety-trust-heading"
              className="text-3xl sm:text-4xl font-bold text-[#111827] leading-tight"
            >
              Your Journey Matters.
            </h2>
            <p className="text-base text-[#606875] leading-relaxed">
              We focus on clear communication, transparent policies, and honest
              information across every part of the VahanRide experience.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] hover:text-[#142B45] shrink-0"
          >
            <span>Contact support</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="border-t border-[#111827]/15 pt-6 space-y-2.5"
            >
              <h3 className="text-lg font-bold text-[#111827]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#606875] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
